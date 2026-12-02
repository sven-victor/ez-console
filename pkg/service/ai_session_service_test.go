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

package service

import (
	"encoding/json"
	"errors"
	"fmt"
	"testing"
	"time"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-agent/message"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
)

func TestChatMessagesToAgentRoundTripToolBatch(t *testing.T) {
	in := []ai.ChatMessage{
		{Role: model.AIChatMessageRoleUser, Content: "hi"},
		{
			Role: model.AIChatMessageRoleAssistant,
			ToolCalls: []ai.ToolCall{
				{ID: "a", Type: openai.ToolTypeFunction, Function: ai.FunctionCall{Name: "echo", Arguments: `{"text":"x"}`}},
				{ID: "b", Type: openai.ToolTypeFunction, Function: ai.FunctionCall{Name: "ui_nav", Arguments: `{}`}},
			},
		},
		{Role: model.AIChatMessageRoleTool, Content: `{"text":"x"}`, ToolCallID: "a"},
	}
	agentMsgs := ai.ChatMessagesToAgent(in)
	if len(agentMsgs) != 3 {
		t.Fatalf("expected 3 agent messages, got %d", len(agentMsgs))
	}
	if agentMsgs[1].Role != message.RoleAssistant || len(message.ToolUses(agentMsgs[1])) != 2 {
		t.Fatalf("assistant tool uses: %#v", agentMsgs[1])
	}
	if agentMsgs[2].Role != message.RoleUser {
		t.Fatalf("tool results role: %s", agentMsgs[2].Role)
	}
	back := ai.AgentMessagesToChat(agentMsgs)
	if len(back) != 3 {
		t.Fatalf("round-trip len=%d", len(back))
	}
	if back[2].ToolCallID != "a" {
		t.Fatalf("tool call id=%s", back[2].ToolCallID)
	}
}

func TestChatMessagesFromModelAllKeepsImageOnly(t *testing.T) {
	rows := []model.AIChatMessage{{
		Role:    model.AIChatMessageRoleUser,
		Content: "",
		Metadata: ai.MetadataWithParts(nil, []ai.ChatPart{{
			Type:   "image",
			FileID: "file-1",
			MIME:   "image/jpeg",
			Name:   "a.jpg",
		}}),
	}}
	out := ChatMessagesFromModelAll(rows)
	if len(out) != 1 || len(out[0].Parts) != 1 || out[0].Parts[0].Type != "image" || out[0].Parts[0].FileID != "file-1" {
		t.Fatalf("%#v", out)
	}
}

func TestApplyPendingPartsUpdateZeroRows(t *testing.T) {
	parts := []ai.ChatPart{{Type: "image", FileID: "file-1", MIME: "image/jpeg", Name: "a.jpg"}}
	store := &dbSessionStore{pendingParts: parts}
	err := store.applyPendingPartsUpdate(0, nil)
	if err == nil || err.Error() != "session append parts: no message row updated" {
		t.Fatalf("zero rows: %v", err)
	}
	if len(store.pendingParts) != 1 || store.pendingParts[0].FileID != "file-1" {
		t.Fatalf("pending parts: %#v", store.pendingParts)
	}

	writeErr := fmt.Errorf("db down")
	err = store.applyPendingPartsUpdate(0, writeErr)
	if !errors.Is(err, writeErr) || len(store.pendingParts) != 1 {
		t.Fatalf("write error: err=%v parts=%#v", err, store.pendingParts)
	}

	if err := store.applyPendingPartsUpdate(1, nil); err != nil {
		t.Fatal(err)
	}
	if store.pendingParts != nil {
		t.Fatalf("pending parts kept: %#v", store.pendingParts)
	}
}

func TestMergePartsOnReplace(t *testing.T) {
	existing := ai.MetadataWithParts(nil, []ai.ChatPart{{
		Type:   "image",
		FileID: "file-1",
		MIME:   "image/jpeg",
		Name:   "a.jpg",
	}})
	got := mergeReplacementMetadata(existing, nil)
	parts := ai.PartsFromMetadata(got)
	if len(parts) != 1 || parts[0].Type != "image" || parts[0].FileID != "file-1" {
		t.Fatalf("%#v", parts)
	}
}

func TestChatMessagesFromModelAllKeepsUnpaired(t *testing.T) {
	rows := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "a", Type: "function", Function: model.AIFunctionCall{Name: "echo", Arguments: `{}`}},
			{ID: "b", Type: "function", Function: model.AIFunctionCall{Name: "ui_x", Arguments: `{}`}},
		}},
		{Role: model.AIChatMessageRoleTool, Content: "ok", ToolCallID: "a"},
	}
	filtered := ChatMessagesFromModel(rows)
	if len(filtered) == 0 || len(filtered[0].ToolCalls) != 1 {
		t.Fatalf("filtered should keep only paired call, got %#v", filtered)
	}
	all := ChatMessagesFromModelAll(rows)
	if len(all) == 0 || len(all[0].ToolCalls) != 2 {
		t.Fatalf("all should keep unpaired calls, got %#v", all)
	}
}

func TestFindUnpairedToolCallsLastAssistantOrphan(t *testing.T) {
	rows := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleUser, Content: "filter disabled users"},
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
	}
	got := FindUnpairedToolCalls(rows)
	if len(got) != 1 || got[0].ID != "call_1" {
		t.Fatalf("expected orphan call_1, got %#v", got)
	}
}

func TestFindUnpairedToolCallsMixedBatchOnlyUnpaired(t *testing.T) {
	rows := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "srv_1", Type: "function", Function: model.AIFunctionCall{Name: "utils1_now", Arguments: `{}`}},
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
		{Role: model.AIChatMessageRoleTool, Content: "2026-10-25", ToolCallID: "srv_1"},
	}
	got := FindUnpairedToolCalls(rows)
	if len(got) != 1 || got[0].ID != "call_1" {
		t.Fatalf("expected only orphan call_1, got %#v", got)
	}
}

func TestFindUnpairedToolCallsAllPaired(t *testing.T) {
	rows := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
		{Role: model.AIChatMessageRoleTool, Content: `{"ok":true}`, ToolCallID: "call_1"},
	}
	if got := FindUnpairedToolCalls(rows); len(got) != 0 {
		t.Fatalf("expected no orphans, got %#v", got)
	}
}

func TestFindUnpairedToolCallsOrphanNotLast(t *testing.T) {
	rows := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
		{Role: model.AIChatMessageRoleUser, Content: "never mind, show roles"},
	}
	got := FindUnpairedToolCalls(rows)
	if len(got) != 1 || got[0].ID != "call_1" {
		t.Fatalf("expected orphan earlier in history, got %#v", got)
	}
}

func TestRepairOrphanToolCallsPlainTextPrependsSyntheticResults(t *testing.T) {
	existing := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
	}
	incoming := []ai.ChatMessage{{Role: model.AIChatMessageRoleUser, Content: "show roles"}}
	got := RepairOrphanToolCalls(existing, incoming, false)
	if len(got) != 2 {
		t.Fatalf("expected [tool, user], got %#v", got)
	}
	if got[0].Role != model.AIChatMessageRoleTool || got[0].ToolCallID != "call_1" {
		t.Fatalf("first incoming should be synthetic tool for call_1, got %#v", got[0])
	}
	if got[0].Content != OrphanToolResultContent {
		t.Fatalf("synthetic content=%q", got[0].Content)
	}
	if got[1].Role != model.AIChatMessageRoleUser || got[1].Content != "show roles" {
		t.Fatalf("user message should follow synthetic tools, got %#v", got[1])
	}
}

func TestRepairOrphanToolCallsSkipsWhenClientResultsPresent(t *testing.T) {
	existing := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
	}
	incoming := []ai.ChatMessage{{
		Role:       model.AIChatMessageRoleTool,
		Content:    `{"ok":true}`,
		ToolCallID: "call_1",
	}}
	got := RepairOrphanToolCalls(existing, incoming, true)
	if len(got) != 1 || got[0].ToolCallID != "call_1" || got[0].Content != `{"ok":true}` {
		t.Fatalf("HITL second turn must not synthesize results, got %#v", got)
	}
}

func TestRepairOrphanToolCallsHistoryPairsAfterSyntheticResults(t *testing.T) {
	rows := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleAssistant, ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users", Arguments: `{}`}},
		}},
	}
	incoming := RepairOrphanToolCalls(rows, []ai.ChatMessage{{
		Role:    model.AIChatMessageRoleUser,
		Content: "show roles",
	}}, false)
	history := append(ChatMessagesFromModelAll(rows), incoming...)
	agentMsgs := ai.ChatMessagesToAgent(history)
	uses := unpairedToolUseIDs(agentMsgs)
	if len(uses) != 0 {
		t.Fatalf("repaired history still has unpaired tool uses: %v", uses)
	}
}

func TestAssignIncreasingMessageTimes(t *testing.T) {
	start := time.Date(2026, 10, 25, 15, 0, 0, 0, time.UTC)
	rows := []*model.AIChatMessage{
		{Role: model.AIChatMessageRoleTool, ToolCallID: "call_1"},
		{Role: model.AIChatMessageRoleUser, Content: "show roles"},
	}
	assignIncreasingMessageTimes(rows, start)
	if !rows[0].MessageTime.Equal(start) {
		t.Fatalf("first time=%s", rows[0].MessageTime)
	}
	if rows[1].MessageTime.Sub(rows[0].MessageTime) != time.Microsecond {
		t.Fatalf("expected 1µs gap, got %s then %s", rows[0].MessageTime, rows[1].MessageTime)
	}
}

func TestHITLCardsFromMetadataJSONScanShape(t *testing.T) {
	raw := []byte(`{"hitl_cards":[{"tool_call_id":"call_1","kind":"choice","title":"How?","tool_name":"ui_choose","arguments":"{}","options":[{"id":"A","label":"Disable"},{"id":"reject","label":"Don't execute"}],"status":"pending"}]}`)
	var meta model.AIChatMessageMetadata
	if err := json.Unmarshal(raw, &meta); err != nil {
		t.Fatal(err)
	}
	cardsRaw, ok := meta["hitl_cards"].([]interface{})
	if !ok || len(cardsRaw) != 1 {
		t.Fatalf("expected []interface{} scan shape, got %T", meta["hitl_cards"])
	}
	if _, ok := cardsRaw[0].(map[string]interface{}); !ok {
		t.Fatalf("expected map elements, got %T", cardsRaw[0])
	}
	got := HITLCardsFromMetadata(meta)
	if len(got) != 1 || got[0].ToolCallID != "call_1" || got[0].Kind != ai.HITLCardChoice || got[0].Status != ai.HITLStatusPending || got[0].ToolName != ai.UIChooseToolName {
		t.Fatalf("%#v", got)
	}
	if len(got[0].Options) != 2 || got[0].Options[0].ID != "A" || got[0].Options[1].ID != ai.HITLOptionReject {
		t.Fatalf("options %#v", got[0].Options)
	}
}

func TestIncludeInSimpleChatHistory(t *testing.T) {
	pending := MetadataWithHITLCards(nil, []ai.HITLCard{{
		ToolCallID: "call_1", Kind: ai.HITLCardChoice, Status: ai.HITLStatusPending,
	}})
	tests := []struct {
		name string
		msg  model.AIChatMessage
		want bool
	}{
		{
			name: "summarized user without tool calls",
			msg:  model.AIChatMessage{Role: model.AIChatMessageRoleUser, Content: "hello", Summarized: true},
			want: true,
		},
		{
			name: "assistant pending hitl cards with tool calls",
			msg: model.AIChatMessage{
				Role: model.AIChatMessageRoleAssistant,
				ToolCalls: model.AIToolCalls{{
					ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_choose"},
				}},
				Metadata: pending,
			},
			want: true,
		},
		{
			name: "assistant client tool calls without cards",
			msg: model.AIChatMessage{
				Role: model.AIChatMessageRoleAssistant,
				ToolCalls: model.AIToolCalls{{
					ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_search_users"},
				}},
			},
			want: false,
		},
		{
			name: "assistant server tool calls without text",
			msg: model.AIChatMessage{
				Role: model.AIChatMessageRoleAssistant,
				ToolCalls: model.AIToolCalls{{
					ID: "call_2", Type: "function", Function: model.AIFunctionCall{Name: "list_users"},
				}},
			},
			want: true,
		},
		{
			name: "assistant text stored with tool calls",
			msg: model.AIChatMessage{
				Role:      model.AIChatMessageRoleAssistant,
				Content:   "Done",
				ToolCalls: model.AIToolCalls{{ID: "call_3", Type: "function", Function: model.AIFunctionCall{Name: "list_users"}}},
			},
			want: true,
		},
		{
			name: "empty assistant content without cards",
			msg:  model.AIChatMessage{Role: model.AIChatMessageRoleAssistant, Content: ""},
			want: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := includeInSimpleChatHistory(tt.msg); got != tt.want {
				t.Fatalf("includeInSimpleChatHistory() = %v, want %v", got, tt.want)
			}
		})
	}
}

func TestOmitHiddenServerToolCalls(t *testing.T) {
	pending := MetadataWithHITLCards(nil, []ai.HITLCard{{
		ToolCallID: "call_hitl",
		Kind:       ai.HITLCardApproval,
		ToolName:   "delete_user",
		Status:     ai.HITLStatusPending,
	}})
	in := []model.AIChatMessage{
		{Role: model.AIChatMessageRoleUser, Content: "hi"},
		{
			Role: model.AIChatMessageRoleAssistant,
			ToolCalls: model.AIToolCalls{{
				ID: "srv", Function: model.AIFunctionCall{Name: "list_users"},
			}},
		},
		{
			Role:    model.AIChatMessageRoleAssistant,
			Content: "done",
			ToolCalls: model.AIToolCalls{
				{ID: "srv2", Function: model.AIFunctionCall{Name: "list_users"}},
				{ID: "ui1", Function: model.AIFunctionCall{Name: "ui_search_users"}},
			},
		},
		{
			Role:     model.AIChatMessageRoleAssistant,
			Metadata: pending,
			ToolCalls: model.AIToolCalls{
				{ID: "call_hitl", Function: model.AIFunctionCall{Name: "delete_user"}},
				{ID: "ui2", Function: model.AIFunctionCall{Name: "ui_open"}},
				{ID: "srv3", Function: model.AIFunctionCall{Name: "list_roles"}},
			},
		},
	}
	out := omitHiddenServerToolCalls(in)
	if len(out) != 3 {
		t.Fatalf("len=%d, want 3 (server-only row dropped)", len(out))
	}
	if out[0].Role != model.AIChatMessageRoleUser || out[0].Content != "hi" {
		t.Fatalf("user row %#v", out[0])
	}
	if out[1].Content != "done" || len(out[1].ToolCalls) != 1 || out[1].ToolCalls[0].ID != "ui1" {
		t.Fatalf("content row %#v", out[1].ToolCalls)
	}
	if len(out[2].ToolCalls) != 2 || out[2].ToolCalls[0].ID != "call_hitl" || out[2].ToolCalls[1].ID != "ui2" {
		t.Fatalf("hitl row %#v", out[2].ToolCalls)
	}
}

func TestHITLCardsMetadataRoundTrip(t *testing.T) {
	cards := []ai.HITLCard{{
		ToolCallID: "call_1",
		Kind:       ai.HITLCardChoice,
		Title:      "How?",
		ToolName:   ai.UIChooseToolName,
		Status:     ai.HITLStatusPending,
		Options:    []ai.HITLOption{{ID: "A", Label: "Disable"}, {ID: ai.HITLOptionReject, Label: "Don't execute"}},
	}}
	meta := MetadataWithHITLCards(nil, cards)
	got := HITLCardsFromMetadata(meta)
	if len(got) != 1 || got[0].ToolCallID != "call_1" || got[0].Kind != ai.HITLCardChoice {
		t.Fatalf("%#v", got)
	}
}

func TestChatMessagesFromModelKeepsPendingHITLToolCalls(t *testing.T) {
	rows := []model.AIChatMessage{{
		Role: model.AIChatMessageRoleAssistant,
		ToolCalls: model.AIToolCalls{
			{ID: "call_1", Type: "function", Function: model.AIFunctionCall{Name: "ui_choose", Arguments: `{}`}},
		},
		Metadata: MetadataWithHITLCards(nil, []ai.HITLCard{{
			ToolCallID: "call_1", Kind: ai.HITLCardChoice, Status: ai.HITLStatusPending,
		}}),
	}}
	out := ChatMessagesFromModel(rows)
	if len(out) != 1 || len(out[0].ToolCalls) != 1 {
		t.Fatalf("pending HITL tool_calls must be kept for display, got %#v", out)
	}
}

func unpairedToolUseIDs(msgs []message.Message) []string {
	results := make(map[string]struct{})
	var uses []string
	for _, msg := range msgs {
		for _, p := range msg.Parts {
			switch v := p.(type) {
			case message.ToolResult:
				results[v.ToolUseID] = struct{}{}
			}
		}
	}
	for _, msg := range msgs {
		for _, p := range msg.Parts {
			if use, ok := p.(message.ToolUse); ok {
				if _, paired := results[use.ID]; !paired {
					uses = append(uses, use.ID)
				}
			}
		}
	}
	return uses
}
