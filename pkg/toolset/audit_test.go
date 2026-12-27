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

package toolset

import (
	"context"
	"errors"
	"testing"
)

type auditCheckerToolSet struct {
	stubToolSet
	need bool
	name string
	args string
}

func (a *auditCheckerToolSet) ShouldAudit(_ context.Context, name string, args string) bool {
	a.name = name
	a.args = args
	return a.need
}

type approvalAndListerToolSet struct {
	stubToolSet
	need  bool
	err   error
	names []string
}

func (a *approvalAndListerToolSet) ShouldApproval(_ context.Context, _ string, _ string) (bool, error) {
	return a.need, a.err
}

func (a *approvalAndListerToolSet) ApprovalToolNames() []string { return a.names }

func TestShouldAuditFromUnwrapsWrappers(t *testing.T) {
	inner := &auditCheckerToolSet{need: true}
	filtered := NewAllowedToolNamesToolSet(inner, map[string]struct{}{"query": {}})
	wrapped := NewBindingAwareToolSet(filtered, "res", "mcp")
	checker, ok := ShouldAuditFrom(wrapped)
	if !ok {
		t.Fatal("expected ShouldAudit through wrappers")
	}
	if !checker.ShouldAudit(context.Background(), "query", `{"q":1}`) {
		t.Fatal("expected true")
	}
	if inner.name != "query" || inner.args != `{"q":1}` {
		t.Fatalf("forwarded name=%q args=%q", inner.name, inner.args)
	}
}

func TestShouldAuditFromAbsent(t *testing.T) {
	if _, ok := ShouldAuditFrom(stubToolSet{}); ok {
		t.Fatal("stub must not report ShouldAudit")
	}
}

func TestCallNeedsAuditPrefersShouldAudit(t *testing.T) {
	set := &auditAndApprovalToolSet{audit: true, approval: false}
	need, err := CallNeedsAudit(context.Background(), set, "query", `{}`)
	if err != nil || !need {
		t.Fatalf("need=%v err=%v", need, err)
	}

	set = &auditAndApprovalToolSet{audit: false, approval: true}
	need, err = CallNeedsAudit(context.Background(), set, "query", `{}`)
	if err != nil || need {
		t.Fatalf("ShouldAudit false must win, need=%v err=%v", need, err)
	}
}

type auditAndApprovalToolSet struct {
	stubToolSet
	audit    bool
	approval bool
}

func (a *auditAndApprovalToolSet) ShouldAudit(context.Context, string, string) bool { return a.audit }
func (a *auditAndApprovalToolSet) ShouldApproval(context.Context, string, string) (bool, error) {
	return a.approval, nil
}
func (a *auditAndApprovalToolSet) ApprovalToolNames() []string { return []string{"query"} }

func TestCallNeedsAuditFallsBackToShouldApproval(t *testing.T) {
	set := &approvalAndListerToolSet{need: true, names: []string{"other"}}
	need, err := CallNeedsAudit(context.Background(), NewBindingAwareToolSet(set, "res", "demo"), "refund", `{"amount":9}`)
	if err != nil || !need {
		t.Fatalf("need=%v err=%v", need, err)
	}

	set.need = false
	need, err = CallNeedsAudit(context.Background(), set, "other", `{}`)
	if err != nil || need {
		t.Fatalf("ApprovalToolNames must be ignored when ShouldApproval exists, need=%v err=%v", need, err)
	}
}

func TestCallNeedsAuditShouldApprovalErrorStillAudits(t *testing.T) {
	set := &approvalAndListerToolSet{err: errors.New("check failed")}
	need, err := CallNeedsAudit(context.Background(), set, "refund", `{}`)
	if !need {
		t.Fatal("approval-check error after execution must still audit")
	}
	if err == nil {
		t.Fatal("expected approval-check error")
	}
}

func TestCallNeedsAuditFallsBackToApprovalToolNames(t *testing.T) {
	set := listerToolSet{names: []string{"delete_user"}}
	need, err := CallNeedsAudit(context.Background(), set, "delete_user", `{}`)
	if err != nil || !need {
		t.Fatalf("listed name need=%v err=%v", need, err)
	}
	need, err = CallNeedsAudit(context.Background(), set, "list_users", `{}`)
	if err != nil || need {
		t.Fatalf("unlisted name need=%v err=%v", need, err)
	}
}

func TestCallNeedsAuditAbsentMethods(t *testing.T) {
	need, err := CallNeedsAudit(context.Background(), stubToolSet{}, "now", `{}`)
	if err != nil || need {
		t.Fatalf("need=%v err=%v", need, err)
	}
}

func TestToolAuditMetaAndToolCallIDRoundTrip(t *testing.T) {
	meta := ToolAuditMeta{
		Source:         ToolAuditSourceMCP,
		OrganizationID: "org-1",
		ActorType:      ToolAuditActorUser,
		UserID:         "user-1",
		Username:       "alice",
		IP:             "127.0.0.1",
		UserAgent:      "test",
		MCPSessionID:   "grant-1",
	}
	ctx := WithToolAuditMeta(context.Background(), meta)
	got, ok := ToolAuditMetaFrom(ctx)
	if !ok || got.UserID != "user-1" || got.MCPSessionID != "grant-1" {
		t.Fatalf("meta=%#v ok=%v", got, ok)
	}
	ctx = WithToolCallID(ctx, "call-1")
	if ToolCallIDFrom(ctx) != "call-1" {
		t.Fatalf("tool_call_id=%q", ToolCallIDFrom(ctx))
	}
	if _, ok := ToolAuditMetaFrom(ctx); !ok {
		t.Fatal("tool_call_id must keep audit meta")
	}
}
