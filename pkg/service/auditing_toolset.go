// Copyright 2026 Sven Victor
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

package service

import (
	"context"
	"encoding/json"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/go-kit/log/level"
	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
	"github.com/sven-victor/ez-utils/log"
)

const (
	auditArgumentsMaxBytes = 8 * 1024
	auditResultMaxBytes    = 2 * 1024

	auditActionMCPCall    = "mcp:tool:call"
	auditActionAICall     = "ai:tool:call"
	auditActionNameMCP    = "Call MCP tool"
	auditActionNameAIChat = "Call AI tool"
)

type auditingToolSet struct {
	inner      toolset.ToolSet
	resourceID string
	audit      AuditLogService
}

// NewAuditingToolSet wraps inner so accepted executions can write an audit row.
func NewAuditingToolSet(inner toolset.ToolSet, resourceID string) toolset.ToolSet {
	if inner == nil {
		return nil
	}
	return &auditingToolSet{
		inner:      inner,
		resourceID: resourceID,
		audit:      &auditLogService{},
	}
}

func (a *auditingToolSet) UnwrapToolSet() toolset.ToolSet { return a.inner }

func (a *auditingToolSet) GetName() string        { return a.inner.GetName() }
func (a *auditingToolSet) GetDescription() string { return a.inner.GetDescription() }
func (a *auditingToolSet) Validate() error        { return a.inner.Validate() }
func (a *auditingToolSet) Test(ctx context.Context) error {
	return a.inner.Test(ctx)
}
func (a *auditingToolSet) ListTools(ctx context.Context) ([]openai.Tool, error) {
	return a.inner.ListTools(ctx)
}

func (a *auditingToolSet) DisplayTitles() map[string]string {
	return toolset.DisplayTitlesFrom(a.inner)
}

func (a *auditingToolSet) Call(ctx context.Context, name string, parameters string) (string, error) {
	started := time.Now()
	result, err := a.inner.Call(ctx, name, parameters)
	a.record(ctx, name, parameters, result, err, time.Since(started))
	return result, err
}

func (a *auditingToolSet) record(ctx context.Context, name, parameters, result string, callErr error, duration time.Duration) {
	meta, ok := toolset.ToolAuditMetaFrom(ctx)
	if !ok {
		return
	}
	logger := log.GetContextLogger(ctx)
	if meta.UserID == "" || meta.Username == "" {
		level.Error(logger).Log("msg", "Skip tool-call audit because actor is missing", "tool", name, "toolset_id", a.resourceID)
		return
	}

	need, decisionErr := toolset.CallNeedsAudit(ctx, a.inner, name, parameters)
	if decisionErr != nil {
		level.Error(logger).Log("msg", "Tool audit decision failed after execution", "tool", name, "toolset_id", a.resourceID, "err", decisionErr.Error())
	}
	if !need {
		return
	}

	action, actionName, ok := auditActionForSource(meta.Source)
	if !ok {
		level.Error(logger).Log("msg", "Skip tool-call audit because source is unknown", "source", meta.Source, "tool", name)
		return
	}

	arguments, argumentsTruncated := auditArgumentsPayload(parameters)
	resultSummary, resultTruncated := "", false
	errText := ""
	status := "success"
	if callErr != nil {
		status = "failed"
		errText, _ = truncateUTF8(util.RedactSensitiveText(callErr.Error()), auditResultMaxBytes)
		if result != "" {
			resultSummary, resultTruncated = truncateUTF8(util.RedactSensitiveText(result), auditResultMaxBytes)
		}
	} else {
		resultSummary, resultTruncated = truncateUTF8(util.RedactSensitiveText(result), auditResultMaxBytes)
	}

	request := map[string]any{
		"source":              meta.Source,
		"organization_id":     meta.OrganizationID,
		"actor_type":          meta.ActorType,
		"toolset_id":          a.resourceID,
		"tool_name":           name,
		"arguments":           arguments,
		"arguments_truncated": argumentsTruncated,
		"result_summary":      resultSummary,
		"result_truncated":    resultTruncated,
		"duration_ms":         duration.Milliseconds(),
		"error":               errText,
		"session_id":          meta.SessionID,
		"tool_call_id":        toolset.ToolCallIDFrom(ctx),
		"mcp_session_id":      meta.MCPSessionID,
		"display_title":       auditDisplayTitle(ctx, a.inner, name, parameters),
	}

	if logErr := a.audit.RecordAudit(ctx, model.AuditLog{
		UserID:     meta.UserID,
		Username:   meta.Username,
		Action:     action,
		ActionName: actionName,
		RefID:      a.resourceID,
		Details:    model.AuditLogDetail{Request: request},
		IP:         meta.IP,
		UserAgent:  meta.UserAgent,
		Status:     status,
		Timestamp:  time.Now(),
	}); logErr != nil {
		level.Error(logger).Log("msg", "Failed to record tool-call audit log", "err", logErr.Error(), "tool", name, "toolset_id", a.resourceID)
	}
}

func auditDisplayTitle(ctx context.Context, set toolset.ToolSet, name, arguments string) string {
	template := ""
	if titles := toolset.DisplayTitlesFrom(set); titles != nil {
		template = titles[name]
	}
	title := strings.TrimSpace(ai.RenderDisplayTitle(template, toolDescription(ctx, set, name), arguments))
	if title == "" {
		return name
	}
	return title
}

func toolDescription(ctx context.Context, set toolset.ToolSet, name string) string {
	if set == nil {
		return ""
	}
	tools, err := set.ListTools(ctx)
	if err != nil {
		return ""
	}
	for _, tool := range tools {
		if tool.Function != nil && tool.Function.Name == name {
			return tool.Function.Description
		}
	}
	return ""
}

func auditActionForSource(source string) (string, string, bool) {
	switch source {
	case toolset.ToolAuditSourceMCP:
		return auditActionMCPCall, auditActionNameMCP, true
	case toolset.ToolAuditSourceAIChat:
		return auditActionAICall, auditActionNameAIChat, true
	default:
		return "", "", false
	}
}

func auditArgumentsPayload(parameters string) (any, bool) {
	var parsed any
	if err := json.Unmarshal([]byte(parameters), &parsed); err != nil {
		redacted := util.RedactSensitiveText(parameters)
		truncated, flag := truncateUTF8(redacted, auditArgumentsMaxBytes)
		return truncated, flag
	}
	redacted := util.RedactSecrets(parsed)
	encoded, err := json.Marshal(redacted)
	if err != nil {
		redactedText := util.RedactSensitiveText(parameters)
		truncated, flag := truncateUTF8(redactedText, auditArgumentsMaxBytes)
		return truncated, flag
	}
	if len(encoded) > auditArgumentsMaxBytes {
		truncated, _ := truncateUTF8(string(encoded), auditArgumentsMaxBytes)
		return truncated, true
	}
	return redacted, false
}

func truncateUTF8(s string, maxBytes int) (string, bool) {
	if maxBytes <= 0 || len(s) <= maxBytes {
		return s, false
	}
	cut := maxBytes
	for cut > 0 && !utf8.RuneStart(s[cut]) {
		cut--
	}
	return s[:cut], true
}
