// Copyright 2025 Sven Victor
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

package aiapi

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-kit/log/level"
	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/middleware"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/service"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
	"github.com/sven-victor/ez-utils/log"
)

// AIChatController handles AI chat functionality
type AIChatController struct {
	service *service.Service
}

// NewAIChatController creates a new AI chat controller
func NewAIChatController(service *service.Service) *AIChatController {
	return &AIChatController{service: service}
}

// RegisterRoutes registers AI chat routes
func (c *AIChatController) RegisterRoutes(router *gin.RouterGroup) {
	chat := router.Group("/chat")
	{
		chat.GET("/sessions", c.ListChatSessions)
		chat.POST("/sessions", middleware.RequirePermission("ai:chat:create"), c.CreateChatSession)
		chat.GET("/sessions/:sessionId", c.GetChatSession)
		chat.DELETE("/sessions/:sessionId", c.DeleteChatSession)
		chat.POST("/sessions/:sessionId", middleware.RequirePermission("ai:chat:create"), c.StreamChat)
		chat.PUT("/sessions/:sessionId/title", middleware.RequirePermission("ai:chat:create"), c.GenerateChatSessionTitle)
		chat.POST("/attachments", middleware.RequirePermission("ai:chat:create"), c.UploadChatAttachment)
	}
}

// CreateChatSessionRequest represents the request to create a chat session
type CreateChatSessionRequest struct {
	Title string `json:"title" binding:"required"`
	// Initial session messages. Use role "prompt" for page/context instructions
	// that should reach the model but stay hidden from the chat history UI;
	// role "system" is downgraded to "prompt" on persistence (session history
	// never feeds the agent system prompt).
	Messages  []ai.SimpleChatMessage `json:"messages"`
	ModelID   string                 `json:"model_id"`
	Anonymous bool                   `json:"anonymous"`
}

// ClientToolDefinition represents a client-side tool definition sent from the browser.
type ClientToolDefinition struct {
	Name        string      `json:"name"`
	Description string      `json:"description"`
	Parameters  interface{} `json:"parameters"`
}

// ClientToolResult represents the result of a client-side tool execution.
type ClientToolResult struct {
	ToolCallID string `json:"tool_call_id"`
	Content    string `json:"content"`
}

type ClientToolDefinitionList []ClientToolDefinition

func (l ClientToolDefinitionList) HasTool(name string) bool {
	for _, tool := range l {
		if tool.Name == name {
			return true
		}
	}
	return false
}

// SendMessageRequest represents the request to send a message
type SendMessageRequest struct {
	Content                string                   `json:"content"`
	Parts                  []ai.ChatPart            `json:"parts,omitempty" validate:"optional"` // ordered text, image, audio, and skill nodes
	Domains                []string                 `json:"domains"`                  // optional: load skills for these domains (plus core) as system context
	SkillIDs               []string                 `json:"skill_ids"`                // optional: load these specific skills by id
	EphemeralSystemPrompts []string                 `json:"ephemeral_system_prompts"` // page-level system prompts, memory-only (not persisted)
	ClientTools            ClientToolDefinitionList `json:"client_tools"`             // client-side tool definitions (JSON Schema)
	ClientToolResults      []ClientToolResult       `json:"client_tool_results"`      // results from client-side tool execution
	HITLDecisions          []ai.HITLDecision        `json:"hitl_decisions"`           // decisions for pending approval and choice cards
}

var clientToolNameRegex = regexp.MustCompile(`^ui_[a-zA-Z0-9_]+$`)

// partsAllowEmptyContent reports whether parts include image, audio, or file.
// Those parts are a valid message body when DeriveContent is empty.
func partsAllowEmptyContent(parts []ai.ChatPart) bool {
	for _, p := range parts {
		if p.Type == "image" || p.Type == "audio" || p.Type == "file" {
			return true
		}
	}
	return false
}

// GenerateChatSessionTitleRequest represents the request to generate or update a chat session title
type GenerateChatSessionTitleRequest struct {
	Title string `json:"title"` // Optional: if provided, use this title; otherwise generate automatically
}

// ChatStreamEvent represents a server-sent event for chat streaming
type ChatStreamEvent struct {
	Type string      `json:"type"`
	Data interface{} `json:"data"`
}

// ToolCallStatus represents the status of a tool call
type ToolCallStatus struct {
	ID         string                 `json:"id"`
	Name       string                 `json:"name"`
	Status     string                 `json:"status"` // pending, running, completed, failed
	Parameters map[string]interface{} `json:"parameters,omitempty"`
	Result     string                 `json:"result,omitempty"`
	Error      string                 `json:"error,omitempty"`
	StartTime  time.Time              `json:"start_time"`
	EndTime    *time.Time             `json:"end_time,omitempty"`
}

// ListChatSessions lists chat sessions for the current user
//
//	@Summary		List chat sessions
//	@Description	List chat sessions for the current user with pagination
//	@ID             listChatSessions
//	@Tags			AI/Chat
//	@Accept			json
//	@Produce		json
//	@Param			current		query		int		false	"Current page number"	default(1)
//	@Param			page_size	query		int		false	"Page size"				default(10)
//	@Success		200	{object}	util.PaginationResponse[model.AIChatSession]
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/ai/chat/sessions [get]
func (c *AIChatController) ListChatSessions(ctx *gin.Context) {
	current, _ := strconv.Atoi(ctx.DefaultQuery("current", "1"))
	pageSize, _ := strconv.Atoi(ctx.DefaultQuery("page_size", "10"))

	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	sessions, total, err := c.service.GetUserChatSessions(ctx, organizationID, userID.(string), current, pageSize)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithSuccessList(ctx, http.StatusOK, sessions, total, current, pageSize)
}

// CreateChatSession creates a new chat session
//
//	@Summary		Create chat session
//	@Description	Create a new chat session. Initial messages with role "system" are stored as role "prompt": hidden from chat history but sent to the model as leading user context.
//	@ID             createChatSession
//	@Tags			AI/Chat
//	@Accept			json
//	@Produce		json
//	@Param			request	body		CreateChatSessionRequest	true	"Chat session data"
//	@Success		201	{object}	util.Response[model.AIChatSession]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/ai/chat/sessions [post]
func (c *AIChatController) CreateChatSession(ctx *gin.Context) {
	var req CreateChatSessionRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}

	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	// Use the chat-purpose model when the request does not name one.
	// The purpose falls back to the organization default model.
	modelID := req.ModelID
	if modelID == "" {
		chatModel, err := c.service.ResolveAIModel(ctx, organizationID, model.AIPurposeChat)
		if err != nil {
			util.RespondWithError(ctx, util.NewError("E5001", err))
			return
		}
		modelID = chatModel.ResourceID
	}

	session, err := c.service.CreateChatSession(ctx, organizationID, userID.(string), req.Title, modelID, req.Messages, req.Anonymous)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithSuccess(ctx, http.StatusCreated, session)
}

// GetChatSession gets a chat session by ID
//
//	@Summary		Get chat session
//	@Description	Get a chat session by ID
//	@ID             getChatSession
//	@Tags			AI/Chat
//	@Accept			json
//	@Produce		json
//	@Param			sessionId	path		string	true	"Chat session ID"
//	@Success		200	{object}	util.Response[model.AIChatSession]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/ai/chat/sessions/{sessionId} [get]
func (c *AIChatController) GetChatSession(ctx *gin.Context) {
	sessionID := ctx.Param("sessionId")
	if sessionID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Session ID is required"))
		return
	}
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}

	session, err := c.service.GetChatSession(ctx, organizationID, userID.(string), sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	messages, err := c.service.GetSimpleChatMessages(ctx, organizationID, userID.(string), sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	session.Messages = messages

	util.RespondWithSuccess(ctx, http.StatusOK, session)
}

// DeleteChatSession deletes a chat session
//
//	@Summary		Delete chat session
//	@Description	Delete a chat session and all its messages
//	@ID             deleteChatSession
//	@Tags			AI/Chat
//	@Accept			json
//	@Produce		json
//	@Param			sessionId	path		string	true	"Chat session ID"
//	@Success		200	{object}	util.Response[util.MessageData]
//	@Failure		404	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/ai/chat/sessions/{sessionId} [delete]
func (c *AIChatController) DeleteChatSession(ctx *gin.Context) {
	sessionID := ctx.Param("sessionId")
	if sessionID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Session ID is required"))
		return
	}

	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}

	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}
	err := c.service.DeleteChatSession(ctx, organizationID, userID.(string), sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithMessage(ctx, "Chat session deleted successfully")
}

// StreamChat handles streaming chat responses with SSE
//
//	@Summary		Stream chat
//	@Description	Stream chat responses using Server-Sent Events. Accepts content, parts, client_tool_results, or hitl_decisions. Interactive mode emits hitl_pending and ends the stream.
//	@ID             streamChat
//	@Tags			AI/Chat
//	@Accept			json
//	@Produce		text/event-stream
//	@Param			sessionId	path		string	true	"Chat session ID"
//	@Param			request		body		SendMessageRequest	true	"Message data"
//	@Success		200	{object}	ai.ChatStreamEvent	"Event stream"
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/ai/chat/sessions/{sessionId} [post]
func (c *AIChatController) StreamChat(ctx *gin.Context) {
	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}
	logger := log.GetContextLogger(ctx)
	sessionID := ctx.Param("sessionId")
	if sessionID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Session ID is required"))
		return
	}

	var req SendMessageRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		util.RespondWithError(ctx, util.NewError("E4001", err))
		return
	}

	// When parts is non-empty, ignore client content and derive the plain-text projection.
	// Image or audio parts are a valid body even when that projection is empty.
	contentForTurn := req.Content
	if len(req.Parts) > 0 {
		contentForTurn = ai.DeriveContent(req.Parts)
	}
	contentTrimmed := strings.TrimSpace(contentForTurn)
	if contentTrimmed == "" && !partsAllowEmptyContent(req.Parts) && len(req.ClientToolResults) == 0 && len(req.HITLDecisions) == 0 {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Either content, client_tool_results, or hitl_decisions must be provided"))
		return
	}

	// Validate client tool names
	if len(req.ClientTools) > 20 {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Too many client tools (max 20)"))
		return
	}
	for _, ct := range req.ClientTools {
		if !clientToolNameRegex.MatchString(ct.Name) {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001",
				fmt.Sprintf("Invalid client tool name %q: must match ^ui_[a-zA-Z0-9_]+$", ct.Name)))
			return
		}
		if len(ct.Description) > 1000 {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001",
				fmt.Sprintf("Client tool %q description too long (max 1000 chars)", ct.Name)))
			return
		}
	}

	// Validate client tool results
	for _, ctr := range req.ClientToolResults {
		if strings.TrimSpace(ctr.ToolCallID) == "" {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001", "client_tool_results: tool_call_id is required"))
			return
		}
		if strings.TrimSpace(ctr.Content) == "" {
			util.RespondWithError(ctx, util.NewErrorMessage("E4001", "client_tool_results: content is required"))
			return
		}
	}

	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}
	userIDStr := userID.(string)

	// Get chat session
	session, err := c.service.GetChatSession(ctx, organizationID, userIDStr, sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", util.NewErrorMessage("E5001", "Failed to get chat session", err)))
		return
	}

	// Resolve the session model once for media capability checks and for
	// filtering historical audio the active model cannot encode.
	var aiModel *model.AIModel
	if session.ModelID == "" {
		aiModel, err = c.service.GetDefaultAIModel(ctx, organizationID)
	} else {
		aiModel, err = c.service.GetAIModel(ctx, organizationID, session.ModelID)
	}
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	modelCaps := ai.CapsFromConfig(ctx, organizationID, aiModel.Provider, aiModel.Config)

	// Reject unsupported media and resolve owner chat files before PrepareTurn
	// writes a row or the stream is opened.
	parts := req.Parts
	if len(parts) > 0 {
		if err := ai.MediaAllowed(modelCaps, parts); err != nil {
			util.RespondWithError(ctx, util.NewError("E4001", err))
			return
		}
		parts, err = service.ResolveChatFiles(ctx, userIDStr, parts, func(fileID string) (model.File, error) {
			file, lookupErr := c.service.GetFileInfo(ctx, fileID)
			if lookupErr != nil {
				return model.File{}, lookupErr
			}
			return *file, nil
		}, service.ReadChatUpload)
		if err != nil {
			util.RespondWithError(ctx, util.NewError("E4001", err))
			return
		}
		// Resolved parts are trimmed and rebuilt from validated fields only.
		contentForTurn = ai.DeriveContent(parts)
		contentTrimmed = strings.TrimSpace(contentForTurn)
	}

	// Load the skill loader and every explicit SKILL.md before PrepareTurn writes
	// HITL state or runs an approved tool. An unknown, disabled, or foreign skill
	// id is a client error and must not leave a half-started turn behind.
	req.Domains = append(req.Domains, "core", "chat")
	skillLoader, err := c.service.CreateSkillLoader(ctx, organizationID, req.Domains, req.SkillIDs, session.ActivatedSkillIDs)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	activateSkill := func(ctx context.Context, skillID string) {
		if err := c.service.AppendSessionActivatedSkill(ctx, organizationID, userIDStr, sessionID, skillID); err != nil {
			level.Error(logger).Log("msg", "Failed to append session activated skill", "error", err)
		}
	}
	// Preload reports newly loaded ids here. They are written to the session only
	// after PrepareTurn succeeds so a rejected turn does not activate skills.
	var preloaded []string
	skillLoader.OnContentLoaded = func(_ context.Context, skillID string) {
		preloaded = append(preloaded, skillID)
	}
	skillBlock, err := ai.PreloadExplicitSkills(ctx, skillLoader, req.SkillIDs)
	skillLoader.OnContentLoaded = activateSkill
	if err != nil {
		if errors.Is(err, ai.ErrSkillNotAvailable) || errors.Is(err, service.ErrSkillDisabled) {
			util.RespondWithError(ctx, util.NewError("E4001", err))
			return
		}
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	service.AttachToolAuditMeta(ctx, toolset.ToolAuditSourceAIChat, sessionID, "")

	// History is loaded by SessionStore. PrepareTurn builds this turn and
	// updates hitl_cards status in memory, including orphan repair.
	// Approvals persist decided cards before the tool runs. If that save
	// fails, PrepareTurn returns without calling the tool and the row stays pending.
	existingMessages, err := c.service.GetChatMessages(ctx, organizationID, userIDStr, sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", util.NewErrorMessage("E5001", "Failed to get chat messages", err)))
		return
	}
	content := ""
	if contentTrimmed != "" {
		content = contentForTurn
	}
	chatMessages, updated, err := service.PrepareTurn(ctx, existingMessages, service.ChatTurnInput{
		Content:           content,
		Parts:             parts,
		ClientToolResults: chatTurnClientToolResults(req.ClientToolResults),
		HITLDecisions:     req.HITLDecisions,
	}, func(ctx context.Context, name, arguments string) (string, error) {
		ts, err := c.service.GetAuthorizedToolSets(ctx, organizationID)
		if err != nil {
			return "", err
		}
		return ts.CallTool(ctx, name, arguments)
	}, func(messages []model.AIChatMessage) error {
		return c.service.SaveHITLCardsFromMessages(ctx, organizationID, userIDStr, sessionID, messages)
	})
	if err != nil {
		if prepareTurnClientError(err) {
			util.RespondWithError(ctx, util.NewError("E4001", err))
			return
		}
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	if err := c.service.SaveHITLCardsFromMessages(ctx, organizationID, userIDStr, sessionID, updated); err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}
	for _, skillID := range preloaded {
		activateSkill(ctx, skillID)
	}

	// Capture context values for background goroutine
	roles, _ := ctx.Get("roles")

	sessionStore := c.service.GetSessionStore(ctx, organizationID, userIDStr)
	if len(parts) > 0 {
		sessionStore = c.service.StoreWithParts(ctx, organizationID, userIDStr, parts)
	}
	// Past turns may still carry audio parts. Drop them at Load when this model
	// cannot accept input_audio, otherwise every later request keeps failing.
	if !modelCaps.AudioIn {
		sessionStore = ai.WithoutAudioSessionStore(sessionStore)
	}

	options := []ai.WithChatOptions{
		ai.WithChatSession(sessionID, sessionStore),
		ai.WithChatOnSummary(func(ctx context.Context, messages []ai.ChatMessage) {
			// Fired only after successful LLM summarization (AfterSummary), not on condense/offload ReplaceAll.
			// Persistence of the new window is handled by SessionStore.ReplaceAll separately.
			if skillLoader != nil {
				skillLoader.Clear()
				if err := c.service.ClearSessionActivatedSkills(ctx, organizationID, userIDStr, sessionID); err != nil {
					level.Error(logger).Log("msg", "Failed to clear activated skills after summary", "error", err)
				}
			}
		}),

		ai.WithChatOnTokenUsage(func(ctx context.Context, stats ai.TokenUsageStats) {
			if err := c.service.UpdateSessionTokenUsage(ctx, organizationID, userIDStr, sessionID, stats.PromptTokens, stats.CompletionTokens, stats.ActiveTokens); err != nil {
				level.Error(logger).Log("msg", "Failed to update session token usage", "error", err)
			}
		}),
		ai.WithChatAutoSummarization(true),
		ai.WithChatHITLMode(ai.HITLModeInteractive),
	}

	// Inject client tools
	if len(req.ClientTools) > 0 {
		var clientOpenAITools []openai.Tool
		for _, ct := range req.ClientTools {
			clientOpenAITools = append(clientOpenAITools, openai.Tool{
				Type: openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{
					Name:        ct.Name,
					Description: ct.Description,
					Parameters:  ct.Parameters,
				},
			})
		}
		options = append(options, ai.WithChatClientTools(clientOpenAITools))
	}

	// Page prompts and explicit SKILL.md bodies share one ephemeral slice.
	// A second WithChatEphemeralSystemPrompts call would drop the first.
	// The skill block was loaded before PrepareTurn and is not persisted as a chat row.
	ephemeral := append([]string(nil), req.EphemeralSystemPrompts...)
	if skillBlock != "" {
		ephemeral = append(ephemeral, skillBlock)
	}
	if len(ephemeral) > 0 {
		options = append(options, ai.WithChatEphemeralSystemPrompts(ephemeral))
	}

	// Create streaming chat completion
	stream, err := c.service.CreateChatCompletionStream(ctx, organizationID, session.ModelID, chatMessages, skillLoader, options...)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", util.NewErrorMessage("E5001", fmt.Sprintf("Failed to create chat completion stream: %s", err))))
		return
	}
	defer stream.Close()

	// SSE responses can outlive the default server write_timeout (10s). Clear the
	// write deadline for this request so the stream is not killed mid-response.
	if rc := http.NewResponseController(ctx.Writer); rc != nil {
		_ = rc.SetWriteDeadline(time.Time{})
	}

	ctx.Writer.Header().Set("Content-Type", "text/event-stream")
	ctx.Writer.Header().Set("Cache-Control", "no-cache")
	ctx.Writer.Header().Set("Connection", "keep-alive")
	// Server tool_call events follow system_show_tool_calls. Client-tool and
	// HITL events use their own types and are always forwarded.
	showToolCalls, _ := c.service.GetBoolSetting(ctx, model.SettingSystemShowToolCalls, false)
	ctx.Stream(func(w io.Writer) bool {
		event, err := stream.Recv(ctx)
		if err != nil {
			// Clean end: EOF, HITL handoff, or client/server canceled the request.
			if err == io.EOF ||
				errors.Is(err, ai.ErrClientToolHandoff) ||
				errors.Is(err, context.Canceled) ||
				errors.Is(err, context.DeadlineExceeded) {
				return false
			}
			ctx.SSEvent("message", ai.ChatStreamEvent{
				EventType: ai.EventTypeContent,
				Content:   util.RedactSensitiveText(err.Error()),
				Role:      model.AIChatMessageRoleAssistant,
			})
			return false
		}
		if event.EventType == ai.EventTypeToolCall && !showToolCalls {
			return true
		}
		if event.EventType == ai.EventTypeHITLPending || event.EventType == ai.EventTypeClientToolPending {
			// Forward every pending ui_* call, including names not declared in this
			// request (e.g. a tool from a page the user has since left). The browser
			// answers unknown tools with an error result so the tool call is always
			// paired and the model can recover.
			for _, toolCall := range event.ClientToolCalls {
				if !req.ClientTools.HasTool(toolCall.Name) {
					level.Warn(logger).Log("msg", "Model called a client tool not declared in this request", "tool", toolCall.Name, "sessionId", sessionID)
				}
			}
			ctx.SSEvent("message", event)
			return false
		}
		ctx.SSEvent("message", event)
		return true
	})

	go func() {
		bgCtx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
		defer cancel()
		bgCtx = context.WithValue(bgCtx, "organization_id", organizationID)
		if userID != nil {
			bgCtx = context.WithValue(bgCtx, "user_id", userID)
		}
		if roles != nil {
			bgCtx = context.WithValue(bgCtx, "roles", roles)
		}
		title, err := c.service.GenerateChatSessionTitle(bgCtx, organizationID, userID.(string), sessionID, session.ModelID)
		if err != nil {
			level.Error(logger).Log("msg", "Failed to auto-generate chat session title", "error", err, "sessionId", sessionID)
			return
		}
		if err := c.service.UpdateChatSessionTitle(bgCtx, organizationID, userID.(string), sessionID, title); err != nil {
			level.Error(logger).Log("msg", "Failed to update chat session title", "error", err, "sessionId", sessionID)
			return
		}
		level.Info(logger).Log("msg", "Auto-generated chat session title", "sessionId", sessionID, "title", title)
	}()
}

// GenerateChatSessionTitle generates or updates a chat session title
//
//	@Summary		Generate or update chat session title
//	@Description	Generate a title for a chat session based on conversation content, or update with provided title
//	@ID             generateChatSessionTitle
//	@Tags			AI/Chat
//	@Accept			json
//	@Produce		json
//	@Param			sessionId	path		string							true	"Chat session ID"
//	@Param			request		body		GenerateChatSessionTitleRequest	false	"Title data (optional)"
//	@Success		200	{object}	util.Response[model.AIChatSession]
//	@Failure		400	{object}	util.ErrorResponse
//	@Failure		500	{object}	util.ErrorResponse
//	@Router			/api/ai/chat/sessions/{sessionId}/title [put]
func (c *AIChatController) GenerateChatSessionTitle(ctx *gin.Context) {
	sessionID := ctx.Param("sessionId")
	if sessionID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4001", "Session ID is required"))
		return
	}

	// Get organization ID from context
	organizationID := ctx.GetString("organization_id")
	if organizationID == "" {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "Organization not authenticated"))
		return
	}
	// Get current user ID from context
	userID, exists := ctx.Get("user_id")
	if !exists {
		util.RespondWithError(ctx, util.NewErrorMessage("E4012", "User not authenticated"))
		return
	}

	// Get chat session
	session, err := c.service.GetChatSession(ctx, organizationID, userID.(string), sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	var req GenerateChatSessionTitleRequest
	if err := ctx.ShouldBindJSON(&req); err != nil {
		// If no body provided, treat as empty request (will generate title)
		req = GenerateChatSessionTitleRequest{}
	}

	var title string
	if req.Title != "" {
		// Use provided title
		title = req.Title
	} else {
		// Generate title automatically
		generatedTitle, err := c.service.GenerateChatSessionTitle(ctx, organizationID, userID.(string), sessionID, session.ModelID)
		if err != nil {
			util.RespondWithError(ctx, util.NewError("E5001", err))
			return
		}
		title = generatedTitle
	}

	// Update session title
	if err := c.service.UpdateChatSessionTitle(ctx, organizationID, userID.(string), sessionID, title); err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	// Get updated session
	updatedSession, err := c.service.GetChatSession(ctx, organizationID, userID.(string), sessionID)
	if err != nil {
		util.RespondWithError(ctx, util.NewError("E5001", err))
		return
	}

	util.RespondWithSuccess(ctx, http.StatusOK, updatedSession)
}

func chatTurnClientToolResults(in []ClientToolResult) []service.ClientToolResult {
	if len(in) == 0 {
		return nil
	}
	out := make([]service.ClientToolResult, len(in))
	for i, result := range in {
		out[i] = service.ClientToolResult{
			ToolCallID: result.ToolCallID,
			Content:    result.Content,
		}
	}
	return out
}

func prepareTurnClientError(err error) bool {
	if err == nil {
		return false
	}
	msg := err.Error()
	return strings.Contains(msg, "pending HITL cards") ||
		strings.Contains(msg, "client_tool_results cannot satisfy") ||
		strings.Contains(msg, "hitl_decisions")
}

func init() {
	middleware.RegisterPermission("AI Chat", "AI Chat", []model.Permission{
		{
			Code:             "ai:chat:create",
			Name:             "Create AI chat",
			Description:      "Create a new AI chat",
			OrgPermission:    true,
			DefaultRoleNames: []string{"operator"},
		},
	})
}
