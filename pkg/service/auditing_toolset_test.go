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
	"errors"
	"strings"
	"testing"

	"github.com/glebarez/sqlite"
	"github.com/sashabaranov/go-openai"
	"github.com/stretchr/testify/require"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"gorm.io/gorm"
)

type recordingToolSet struct {
	result string
	err    error
	calls  int
	name   string
	args   string
}

func (r *recordingToolSet) GetName() string        { return "rec" }
func (r *recordingToolSet) GetDescription() string { return "" }
func (r *recordingToolSet) Validate() error        { return nil }
func (r *recordingToolSet) Test(context.Context) error {
	return nil
}
func (r *recordingToolSet) Call(_ context.Context, name, parameters string) (string, error) {
	r.calls++
	r.name = name
	r.args = parameters
	return r.result, r.err
}
func (r *recordingToolSet) ListTools(context.Context) ([]openai.Tool, error) {
	return nil, nil
}

type listingAuditToolSet struct {
	recordingToolSet
	names      []string
	omitTitles bool
}

func (l *listingAuditToolSet) ApprovalToolNames() []string { return l.names }
func (l *listingAuditToolSet) DisplayTitles() map[string]string {
	if l.omitTitles {
		return nil
	}
	return map[string]string{"query": "Query {{.id}}"}
}
func (l *listingAuditToolSet) ListTools(context.Context) ([]openai.Tool, error) {
	return []openai.Tool{{
		Type: "function",
		Function: &openai.FunctionDefinition{
			Name:        "query",
			Description: "Query a record",
		},
	}}, nil
}

type checkingAuditToolSet struct {
	recordingToolSet
	need bool
	err  error
}

func (c *checkingAuditToolSet) ShouldApproval(_ context.Context, name, args string) (bool, error) {
	return c.need && name == "refund" && strings.Contains(args, "100"), c.err
}
func (c *checkingAuditToolSet) ApprovalToolNames() []string { return []string{"other"} }

type explicitAuditToolSet struct {
	recordingToolSet
	audit bool
}

func (e *explicitAuditToolSet) ShouldAudit(context.Context, string, string) bool { return e.audit }
func (e *explicitAuditToolSet) ApprovalToolNames() []string                      { return []string{"delete_user"} }
func (e *explicitAuditToolSet) DisplayTitles() map[string]string {
	return map[string]string{"query": "Query"}
}

func userAuditCtx() context.Context {
	return toolset.WithToolAuditMeta(context.Background(), toolset.ToolAuditMeta{
		Source:         toolset.ToolAuditSourceAIChat,
		OrganizationID: "org-1",
		ActorType:      toolset.ToolAuditActorUser,
		UserID:         "user-1",
		Username:       "alice",
		IP:             "127.0.0.1",
		UserAgent:      "test-agent",
		SessionID:      "sess-1",
	})
}

func loadAuditRows(t *testing.T, db *gorm.DB) []model.AuditLog {
	t.Helper()
	var rows []model.AuditLog
	require.NoError(t, db.Order("id").Find(&rows).Error)
	return rows
}

func requestMap(t *testing.T, row model.AuditLog) map[string]any {
	t.Helper()
	raw, err := json.Marshal(row.Details.Request)
	require.NoError(t, err)
	var out map[string]any
	require.NoError(t, json.Unmarshal(raw, &out))
	return out
}

func TestAuditingToolSetWritesSuccessRow(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: `{"ok":true}`}, names: []string{"query"}}
	set := NewAuditingToolSet(inner, "ts-1")
	ctx := toolset.WithToolCallID(userAuditCtx(), "call-9")

	got, err := set.Call(ctx, "query", `{"password":"secret","id":"1"}`)
	require.NoError(t, err)
	require.Equal(t, `{"ok":true}`, got)

	rows := loadAuditRows(t, db)
	require.Len(t, rows, 1)
	require.Equal(t, "ai:tool:call", rows[0].Action)
	require.Equal(t, "Call AI tool", rows[0].ActionName)
	require.Equal(t, "ts-1", rows[0].RefID)
	require.Equal(t, "success", rows[0].Status)
	require.Equal(t, "user-1", rows[0].UserID)
	req := requestMap(t, rows[0])
	require.Equal(t, "ai_chat", req["source"])
	require.Equal(t, "org-1", req["organization_id"])
	require.Equal(t, "query", req["tool_name"])
	require.Equal(t, "ts-1", req["toolset_id"])
	require.Equal(t, "sess-1", req["session_id"])
	require.Equal(t, "call-9", req["tool_call_id"])
	args, _ := req["arguments"].(map[string]any)
	require.Equal(t, "", args["password"])
	require.Equal(t, "1", args["id"])
	require.Equal(t, `{"ok":true}`, req["result_summary"])
	require.GreaterOrEqual(t, req["duration_ms"].(float64), float64(0))
	require.Equal(t, "Query 1", req["display_title"])
}

func TestAuditingToolSetStoresDisplayTitleFromDescription(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, names: []string{"query"}, omitTitles: true}
	set := NewAuditingToolSet(inner, "ts-1")
	_, err := set.Call(userAuditCtx(), "query", `{"id":"1"}`)
	require.NoError(t, err)
	req := requestMap(t, loadAuditRows(t, db)[0])
	require.Equal(t, "Query a record", req["display_title"])
}

func TestAuditingToolSetWritesFailedRow(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{err: errors.New("Authorization: Bearer abc.def failed")}, names: []string{"query"}}
	set := NewAuditingToolSet(inner, "ts-1")
	_, err := set.Call(userAuditCtx(), "query", `{}`)
	require.Error(t, err)

	rows := loadAuditRows(t, db)
	require.Len(t, rows, 1)
	require.Equal(t, "failed", rows[0].Status)
	req := requestMap(t, rows[0])
	require.Equal(t, "", req["result_summary"])
	require.Contains(t, req["error"], "REDACTED")
}

func TestAuditingToolSetWithoutMetaWritesNothing(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, names: []string{"query"}}
	set := NewAuditingToolSet(inner, "ts-1")
	got, err := set.Call(context.Background(), "query", `{}`)
	require.NoError(t, err)
	require.Equal(t, "ok", got)
	require.Empty(t, loadAuditRows(t, db))
}

func TestAuditingToolSetShouldAuditWins(t *testing.T) {
	db := setupAuditDB(t)
	inner := &explicitAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, audit: true}
	set := NewAuditingToolSet(inner, "ts-1")
	_, err := set.Call(userAuditCtx(), "query", `{}`)
	require.NoError(t, err)
	require.Len(t, loadAuditRows(t, db), 1)

	inner.audit = false
	_, err = set.Call(userAuditCtx(), "delete_user", `{}`)
	require.NoError(t, err)
	require.Len(t, loadAuditRows(t, db), 1)
}

func TestAuditingToolSetMCPAuditTools(t *testing.T) {
	db := setupAuditDB(t)
	listed, err := (&ai.MCPToolSetFactory{}).CreateToolSet(`{"endpoint":"http://example","protocol":"http","audit_tools":["query"],"approval_tools":["delete_user"]}`)
	require.NoError(t, err)
	wrapped := NewAuditingToolSet(&callStub{ToolSet: listed, result: "ok"}, "ts-mcp")
	ctx := toolset.WithToolAuditMeta(context.Background(), toolset.ToolAuditMeta{
		Source: toolset.ToolAuditSourceMCP, OrganizationID: "org-1",
		ActorType: toolset.ToolAuditActorUser, UserID: "user-1", Username: "alice",
	})
	_, err = wrapped.Call(ctx, "query", `{}`)
	require.NoError(t, err)
	_, err = wrapped.Call(ctx, "delete_user", `{}`)
	require.NoError(t, err)
	rows := loadAuditRows(t, db)
	require.Len(t, rows, 1)
	require.Equal(t, "mcp:tool:call", rows[0].Action)
	req := requestMap(t, rows[0])
	require.Equal(t, "query", req["tool_name"])
	require.Equal(t, "mcp", req["source"])
}

type callStub struct {
	toolset.ToolSet
	result string
}

func (c *callStub) Call(context.Context, string, string) (string, error) {
	return c.result, nil
}

func (c *callStub) ShouldAudit(ctx context.Context, name, arguments string) bool {
	checker, ok := c.ToolSet.(toolset.ShouldAuditChecker)
	return ok && checker.ShouldAudit(ctx, name, arguments)
}

func TestAuditingToolSetMCPEmptyAuditToolsFallsBackToApproval(t *testing.T) {
	db := setupAuditDB(t)
	listed, err := (&ai.MCPToolSetFactory{}).CreateToolSet(`{"endpoint":"http://example","protocol":"http","approval_tools":["delete_user"]}`)
	require.NoError(t, err)
	wrapped := NewAuditingToolSet(&callStub{ToolSet: listed, result: "ok"}, "ts-mcp")
	ctx := toolset.WithToolAuditMeta(context.Background(), toolset.ToolAuditMeta{
		Source: toolset.ToolAuditSourceMCP, OrganizationID: "org-1",
		ActorType: toolset.ToolAuditActorUser, UserID: "user-1", Username: "alice",
	})
	_, err = wrapped.Call(ctx, "delete_user", `{}`)
	require.NoError(t, err)
	_, err = wrapped.Call(ctx, "query", `{}`)
	require.NoError(t, err)
	require.Len(t, loadAuditRows(t, db), 1)
}

func TestAuditingToolSetShouldApprovalFallback(t *testing.T) {
	db := setupAuditDB(t)
	inner := &checkingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, need: true}
	set := NewAuditingToolSet(inner, "ts-1")
	_, err := set.Call(userAuditCtx(), "refund", `{"amount":100}`)
	require.NoError(t, err)
	_, err = set.Call(userAuditCtx(), "refund", `{"amount":1}`)
	require.NoError(t, err)
	_, err = set.Call(userAuditCtx(), "other", `{}`)
	require.NoError(t, err)
	require.Len(t, loadAuditRows(t, db), 1)
}

func TestAuditingToolSetApprovalToolNamesFallback(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, names: []string{"delete_user"}}
	set := NewAuditingToolSet(inner, "ts-1")
	_, err := set.Call(userAuditCtx(), "delete_user", `{}`)
	require.NoError(t, err)
	_, err = set.Call(userAuditCtx(), "list_users", `{}`)
	require.NoError(t, err)
	require.Len(t, loadAuditRows(t, db), 1)
}

func TestAuditingToolSetNoDecisionWritesNothing(t *testing.T) {
	db := setupAuditDB(t)
	inner := &recordingToolSet{result: "now"}
	set := NewAuditingToolSet(inner, "ts-utils")
	_, err := set.Call(userAuditCtx(), "now", `{}`)
	require.NoError(t, err)
	require.Empty(t, loadAuditRows(t, db))
}

func TestAuditingToolSetUnwrapsFilters(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, names: []string{"delete_user"}}
	disabled := newToolSetDisabledToolsFilter(inner, map[string]struct{}{"now": {}})
	audited := NewAuditingToolSet(disabled, "ts-1")
	filtered := newFilteredToolSet(audited, map[string]struct{}{"delete_user": {}})
	wrapped := toolset.NewBindingAwareToolSet(filtered, "ts-1", "mcp")

	checker, ok := toolset.ApprovalCheckerFrom(wrapped)
	require.False(t, ok)
	require.Nil(t, checker)
	names := toolset.ApprovalToolNamesFrom(wrapped)
	require.Equal(t, []string{"delete_user"}, names)

	_, err := wrapped.Call(userAuditCtx(), "delete_user", `{}`)
	require.NoError(t, err)
	require.Len(t, loadAuditRows(t, db), 1)

	_, err = wrapped.Call(userAuditCtx(), "list_users", `{}`)
	require.Error(t, err)
	require.Len(t, loadAuditRows(t, db), 1)
}

func TestAuditingToolSetUnwrapKeepsApprovalChecker(t *testing.T) {
	inner := &checkingAuditToolSet{need: true}
	audited := NewAuditingToolSet(inner, "ts-1")
	checker, ok := toolset.ApprovalCheckerFrom(toolset.NewBindingAwareToolSet(audited, "ts-1", "demo"))
	require.True(t, ok)
	need, err := checker.ShouldApproval(context.Background(), "refund", `{"amount":100}`)
	require.NoError(t, err)
	require.True(t, need)
}

func TestAuditingToolSetShouldApprovalErrorStillAudits(t *testing.T) {
	db := setupAuditDB(t)
	inner := &checkingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, err: errors.New("boom")}
	set := NewAuditingToolSet(inner, "ts-1")
	got, err := set.Call(userAuditCtx(), "refund", `{"amount":100}`)
	require.NoError(t, err)
	require.Equal(t, "ok", got)
	require.Len(t, loadAuditRows(t, db), 1)
}

func TestAuditingToolSetForwardsDisplayTitles(t *testing.T) {
	inner := &explicitAuditToolSet{}
	set := NewAuditingToolSet(inner, "ts-1")
	titles := toolset.DisplayTitlesFrom(toolset.NewBindingAwareToolSet(set, "ts-1", "demo"))
	require.Equal(t, "Query", titles["query"])
}

func TestAuditingToolSetTruncatesOversizedPayloads(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: strings.Repeat("r", 3000)}, names: []string{"query"}}
	set := NewAuditingToolSet(inner, "ts-1")
	args := `{"blob":"` + strings.Repeat("a", 9000) + `"}`
	_, err := set.Call(userAuditCtx(), "query", args)
	require.NoError(t, err)
	req := requestMap(t, loadAuditRows(t, db)[0])
	require.Equal(t, true, req["arguments_truncated"])
	require.Equal(t, true, req["result_truncated"])
	require.LessOrEqual(t, len(req["result_summary"].(string)), 2048)
}

func TestAuditingToolSetServiceAccountActor(t *testing.T) {
	db := setupAuditDB(t)
	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, names: []string{"query"}}
	set := NewAuditingToolSet(inner, "ts-1")
	ctx := toolset.WithToolAuditMeta(context.Background(), toolset.ToolAuditMeta{
		Source: toolset.ToolAuditSourceMCP, OrganizationID: "org-1",
		ActorType: toolset.ToolAuditActorServiceAccount, UserID: "sa-1", Username: "sa-1",
		MCPSessionID: "grant-9",
	})
	_, err := set.Call(ctx, "query", `{}`)
	require.NoError(t, err)
	row := loadAuditRows(t, db)[0]
	require.Equal(t, "sa-1", row.UserID)
	require.Equal(t, "sa-1", row.Username)
	req := requestMap(t, row)
	require.Equal(t, "service_account", req["actor_type"])
	require.Equal(t, "grant-9", req["mcp_session_id"])
}

func TestAuditingToolSetInsertFailureDoesNotChangeResult(t *testing.T) {
	previous := sessionDBOverride
	sessionDBOverride = func(ctx context.Context) *gorm.DB {
		db, err := gorm.Open(sqlite.Open("file:tool-audit-wrap-fail?mode=memory&cache=shared"), &gorm.Config{})
		require.NoError(t, err)
		sqlDB, err := db.DB()
		require.NoError(t, err)
		require.NoError(t, sqlDB.Close())
		return db.WithContext(ctx)
	}
	t.Cleanup(func() { sessionDBOverride = previous })

	inner := &listingAuditToolSet{recordingToolSet: recordingToolSet{result: "ok"}, names: []string{"query"}}
	set := NewAuditingToolSet(inner, "ts-1")
	got, err := set.Call(userAuditCtx(), "query", `{}`)
	require.NoError(t, err)
	require.Equal(t, "ok", got)
}
