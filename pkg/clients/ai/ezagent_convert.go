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

package ai

import (
	"encoding/json"
	"strings"
	"unicode/utf8"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-agent/message"
	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-console/pkg/model"
)

// ChatMessagesToAgent converts OpenAI-style ChatMessages to ez-agent messages.
// Consecutive role=tool messages are merged into a single RoleUser message with ToolResult parts.
// Without Caps, file parts fall back to UTF-8 text inject.
func ChatMessagesToAgent(msgs []ChatMessage) []message.Message {
	return ChatMessagesToAgentWithCaps(msgs, aimodel.Capabilities{})
}

// ChatMessagesToAgentWithCaps is ChatMessagesToAgent with provider Caps for file parts.
// When DocumentIn is true, file parts become message.Document; otherwise UTF-8 text inject.
func ChatMessagesToAgentWithCaps(msgs []ChatMessage, caps aimodel.Capabilities) []message.Message {
	out := make([]message.Message, 0, len(msgs))
	i := 0
	for i < len(msgs) {
		m := msgs[i]
		switch m.Role {
		case model.AIChatMessageRoleTool:
			results, next := collectToolResults(msgs, i)
			out = append(out, message.NewToolResultMessage(results...))
			i = next
		case model.AIChatMessageRoleAssistant:
			out = append(out, chatAssistantToAgent(m))
			i++
		case model.AIChatMessageRoleSystem:
			// System prompts are handled via agent.WithSystem; skip here.
			i++
		case model.AIChatMessageRolePrompt:
			out = append(out, chatUserToAgent(m, caps))
			i++
		default:
			out = append(out, chatUserToAgent(m, caps))
			i++
		}
	}
	return out
}

// chatUserToAgent emits text, skill names, image, audio, and file parts in order.
// Skill parts become plain text so the model sees the display name.
// Media parts without bytes become a short text placeholder so no empty blob
// reaches a provider. An empty parts list stays plain text.
func chatUserToAgent(m ChatMessage, caps aimodel.Capabilities) message.Message {
	if len(m.Parts) == 0 {
		return message.NewUserText(m.Content)
	}
	parts := make([]message.Part, 0, len(m.Parts))
	for _, p := range m.Parts {
		switch p.Type {
		case "text":
			parts = append(parts, message.Text{Text: p.Text})
		case "skill":
			if p.Name != "" {
				parts = append(parts, message.Text{Text: p.Name})
			}
		case "image":
			if blob, ok := mediaBlob(p); ok {
				parts = append(parts, message.Image{Blob: blob})
			} else {
				parts = append(parts, message.Text{Text: MediaUnavailableText(p.Type)})
			}
		case "audio":
			if blob, ok := mediaBlob(p); ok {
				parts = append(parts, message.Audio{Blob: blob})
			} else {
				parts = append(parts, message.Text{Text: MediaUnavailableText(p.Type)})
			}
		case "file":
			parts = append(parts, filePartToAgent(p, caps))
		}
	}
	if len(parts) == 0 {
		return message.NewUserText(m.Content)
	}
	return message.NewUserParts(parts...)
}

func filePartToAgent(p ChatPart, caps aimodel.Capabilities) message.Part {
	if len(p.Bytes) == 0 || len(p.Bytes) > MaxChatFileBytes {
		return message.Text{Text: MediaUnavailableText("file")}
	}
	// Text/code (and other non-PDF) files always inject as UTF-8 text.
	// OpenAI-compatible Document adapters treat non-PDF blobs as images and
	// reject .log/.txt/.py uploads with "unsupported image".
	if !isPDFMIME(p.MIME) {
		if !utf8.Valid(p.Bytes) {
			return message.Text{Text: MediaUnavailableText("file")}
		}
		return message.Text{Text: FilePartAsText(p.Name, p.Bytes)}
	}
	if caps.DocumentIn {
		if blob, ok := mediaBlobWithin(p, MaxChatFileBytes); ok {
			return message.Document{Blob: blob}
		}
		return message.Text{Text: MediaUnavailableText("file")}
	}
	if !utf8.Valid(p.Bytes) {
		return message.Text{Text: MediaUnavailableText("file")}
	}
	return message.Text{Text: FilePartAsText(p.Name, p.Bytes)}
}

func isPDFMIME(mime string) bool {
	mime = strings.ToLower(strings.TrimSpace(strings.Split(mime, ";")[0]))
	return mime == "application/pdf"
}

// mediaBlob wraps the part bytes. ok is false when there are no bytes or they exceed the media cap.
func mediaBlob(p ChatPart) (message.Blob, bool) {
	return mediaBlobWithin(p, MaxChatMediaBytes)
}

func mediaBlobWithin(p ChatPart, maxBytes int) (message.Blob, bool) {
	if len(p.Bytes) == 0 || len(p.Bytes) > maxBytes {
		return message.Blob{}, false
	}
	return message.Blob{
		MIME:     p.MIME,
		Bytes:    p.Bytes,
		Filename: p.Name,
		Size:     int64(len(p.Bytes)),
	}, true
}

func collectToolResults(msgs []ChatMessage, start int) ([]message.ToolResult, int) {
	var results []message.ToolResult
	i := start
	for i < len(msgs) && msgs[i].Role == model.AIChatMessageRoleTool {
		m := msgs[i]
		results = append(results, message.ToolResult{
			ToolUseID: m.ToolCallID,
			OK:        true,
			Parts:     []message.Part{message.Text{Text: m.Content}},
		})
		i++
	}
	return results, i
}

func chatAssistantToAgent(m ChatMessage) message.Message {
	parts := make([]message.Part, 0, 1+len(m.ToolCalls))
	if strings.TrimSpace(m.Content) != "" {
		parts = append(parts, message.Text{Text: m.Content})
	}
	for _, tc := range m.ToolCalls {
		parts = append(parts, message.ToolUse{
			ID:    tc.ID,
			Name:  tc.Function.Name,
			Input: json.RawMessage(tc.Function.Arguments),
		})
	}
	if len(parts) == 0 {
		parts = append(parts, message.Text{Text: ""})
	}
	return message.Message{Role: message.RoleAssistant, Parts: parts}
}

// AgentMessagesToChat converts ez-agent messages to OpenAI-style ChatMessages.
// A RoleUser message with ToolResult parts expands to one role=tool ChatMessage per result.
func AgentMessagesToChat(msgs []message.Message) []ChatMessage {
	out := make([]ChatMessage, 0, len(msgs))
	for _, m := range msgs {
		out = append(out, agentMessageToChat(m)...)
	}
	return out
}

func agentMessageToChat(m message.Message) []ChatMessage {
	if m.Role == message.RoleUser {
		var results []message.ToolResult
		var texts []string
		for _, p := range m.Parts {
			switch v := p.(type) {
			case message.ToolResult:
				results = append(results, v)
			case message.Text:
				if v.Text != "" {
					texts = append(texts, v.Text)
				}
			}
		}
		if len(results) > 0 {
			out := make([]ChatMessage, 0, len(results))
			for _, r := range results {
				out = append(out, ChatMessage{
					Role:       model.AIChatMessageRoleTool,
					Content:    toolResultText(r),
					ToolCallID: r.ToolUseID,
				})
			}
			return out
		}
		return []ChatMessage{{
			Role:    model.AIChatMessageRoleUser,
			Content: strings.Join(texts, ""),
		}}
	}

	var content strings.Builder
	var toolCalls []ToolCall
	idx := 0
	for _, p := range m.Parts {
		switch v := p.(type) {
		case message.Text:
			content.WriteString(v.Text)
		case message.Reasoning:
			// Reasoning is not persisted in the OpenAI-shaped DB rows.
		case message.ToolUse:
			i := idx
			idx++
			args := string(v.Input)
			if args == "" {
				args = "{}"
			}
			toolCalls = append(toolCalls, ToolCall{
				Index: &i,
				ID:    v.ID,
				Type:  openai.ToolTypeFunction,
				Function: FunctionCall{
					Name:      v.Name,
					Arguments: args,
				},
			})
		}
	}
	return []ChatMessage{{
		Role:      model.AIChatMessageRoleAssistant,
		Content:   content.String(),
		ToolCalls: toolCalls,
	}}
}

func toolResultText(r message.ToolResult) string {
	var b strings.Builder
	for _, p := range r.Parts {
		if t, ok := p.(message.Text); ok {
			b.WriteString(t.Text)
		}
	}
	if b.Len() == 0 && r.OK {
		return ""
	}
	if b.Len() == 0 && !r.OK {
		return "tool call failed"
	}
	return b.String()
}
