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
	"context"
	"errors"
	"testing"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-agent/message"
	"github.com/sven-victor/ez-agent/run"
	"github.com/sven-victor/ez-agent/tool"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

type checkingAdHoc struct {
	toolset.ToolSet
	fn func(name, args string) (bool, error)
}

func (c checkingAdHoc) ShouldApproval(_ context.Context, name, args string) (bool, error) {
	return c.fn(name, args)
}

func (c checkingAdHoc) ListTools(ctx context.Context) ([]openai.Tool, error) {
	return c.ToolSet.ListTools(ctx)
}

func TestInterrupterInteractiveStopsApproval(t *testing.T) {
	reg := newToolSetsRegistry(func() context.Context { return context.Background() }, func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{
			"mcp3": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "delete_user", Parameters: map[string]any{"type": "object"}},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				t.Fatal("approval tool must not run before a decision")
				return "", nil
			})),
		}, nil
	}, nil)
	st := &run.State{}
	intr := newUIToolInterrupter(hitlInterrupterConfig{
		Registry: reg,
		Mode:     HITLModeInteractive,
		Catalog:  HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval}},
	})
	stop, err := intr.BeforeTools(context.Background(), st, []tool.Call{
		{ID: "c1", Name: "mcp3_delete_user", Input: []byte(`{"id":"u1"}`)},
	})
	if err != nil || !stop {
		t.Fatalf("stop=%v err=%v", stop, err)
	}
}

func TestInterrupterInteractiveShouldApprovalArgs(t *testing.T) {
	executed := false
	base := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "refund", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		executed = true
		return "ok", nil
	}))
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"bill1": checkingAdHoc{ToolSet: base, fn: func(_ string, args string) (bool, error) {
			return args == `{"amount":100}`, nil
		}}}, nil
	}
	reg := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, nil)
	intr := newUIToolInterrupter(hitlInterrupterConfig{
		Registry: reg,
		Mode:     HITLModeInteractive,
		ToolSets: provider,
	})
	st := &run.State{}
	stop, err := intr.BeforeTools(context.Background(), st, []tool.Call{
		{ID: "c1", Name: "bill1_refund", Input: []byte(`{"amount":1}`)},
	})
	if err != nil || stop {
		t.Fatalf("low amount must not interrupt, stop=%v err=%v", stop, err)
	}
	if executed {
		t.Fatal("interrupter must leave free tools for the loop")
	}

	stop, err = intr.BeforeTools(context.Background(), st, []tool.Call{
		{ID: "c2", Name: "bill1_refund", Input: []byte(`{"amount":100}`)},
	})
	if err != nil || !stop {
		t.Fatalf("high amount must interrupt, stop=%v err=%v", stop, err)
	}
}

func TestInterrupterRejectOnlyReturnsWithoutWriting(t *testing.T) {
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"bill1": checkingAdHoc{ToolSet: toolset.NewAdHocToolSet(), fn: func(string, string) (bool, error) {
			return false, errors.New("policy down")
		}}}, nil
	}
	reg := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, nil)
	st := &run.State{}
	intr := newUIToolInterrupter(hitlInterrupterConfig{
		Registry: reg,
		Mode:     HITLModeInteractive,
		ToolSets: provider,
	})
	stop, err := intr.BeforeTools(context.Background(), st, []tool.Call{
		{ID: "c1", Name: "bill1_refund", Input: []byte(`{}`)},
	})
	if err != nil || stop {
		t.Fatalf("reject-only must not interrupt, stop=%v err=%v", stop, err)
	}
	if len(st.Messages) != 0 {
		t.Fatalf("interrupter must not append results, messages=%d", len(st.Messages))
	}
}

func TestInteractiveLoopRegistryCheckerError(t *testing.T) {
	called := false
	base := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "refund", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		called = true
		return "ok", nil
	}))
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"bill1": checkingAdHoc{ToolSet: base, fn: func(string, string) (bool, error) {
			return false, errors.New("policy down")
		}}}, nil
	}
	inner := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, nil)
	reg := loopToolRegistry(inner, HITLModeInteractive, nil, provider, func() context.Context { return context.Background() })
	h, ok := reg.Lookup("bill1_refund")
	if !ok {
		t.Fatal("lookup")
	}
	res, err := h(context.Background(), tool.Call{ID: "c1", Name: "bill1_refund", Input: []byte(`{}`)})
	if err != nil {
		t.Fatal(err)
	}
	if called {
		t.Fatal("checker error must not execute inner tool")
	}
	if res.OK || res.ToolUseID != "c1" {
		t.Fatalf("res=%#v", res)
	}
	text := res.Content[0].(message.Text)
	if text.Text != ApprovalCheckFailedToolResultContent {
		t.Fatalf("%q", text.Text)
	}
}

func TestInterrupterMixedFreeRejectAndApproval(t *testing.T) {
	nowCalled := false
	refundCalled := false
	now := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "now", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		nowCalled = true
		return "2026-12-24", nil
	}))
	refund := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "refund", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		refundCalled = true
		return "ok", nil
	}))
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{
			"utils1": now,
			"bill1": checkingAdHoc{ToolSet: refund, fn: func(_ string, args string) (bool, error) {
				if args == `{"fail":true}` {
					return false, errors.New("policy down")
				}
				return true, nil
			}},
		}, nil
	}
	reg := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, nil)
	st := &run.State{}
	intr := newUIToolInterrupter(hitlInterrupterConfig{Registry: reg, Mode: HITLModeInteractive, ToolSets: provider})
	stop, err := intr.BeforeTools(context.Background(), st, []tool.Call{
		{ID: "n1", Name: "utils1_now", Input: []byte(`{}`)},
		{ID: "f1", Name: "bill1_refund", Input: []byte(`{"fail":true}`)},
		{ID: "a1", Name: "bill1_refund", Input: []byte(`{"amount":100}`)},
	})
	if err != nil || !stop {
		t.Fatalf("stop=%v err=%v", stop, err)
	}
	if !nowCalled || refundCalled {
		t.Fatalf("nowCalled=%v refundCalled=%v", nowCalled, refundCalled)
	}
}

func TestInterrupterAutoRejectContinuesWithoutCall(t *testing.T) {
	called := false
	reg := newToolSetsRegistry(func() context.Context { return context.Background() }, func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{
			"mcp3": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "delete_user", Parameters: map[string]any{"type": "object"}},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				called = true
				return "deleted", nil
			})),
			"utils1": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "now", Parameters: map[string]any{"type": "object"}},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				return "2026-10-26", nil
			})),
		}, nil
	}, nil)
	st := &run.State{}
	intr := newUIToolInterrupter(hitlInterrupterConfig{
		Registry: reg,
		Mode:     HITLModeAutoReject,
		Catalog:  HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval}},
	})
	stop, err := intr.BeforeTools(context.Background(), st, []tool.Call{
		{ID: "n1", Name: "utils1_now", Input: []byte(`{}`)},
		{ID: "c1", Name: "mcp3_delete_user", Input: []byte(`{"id":"u1"}`)},
	})
	if err != nil || stop {
		t.Fatalf("stop=%v err=%v", stop, err)
	}
	if called {
		t.Fatal("gated tool was executed")
	}
	if len(st.Messages) != 0 {
		t.Fatalf("auto-reject BeforeTools appended %d messages", len(st.Messages))
	}
}

func TestAutoRejectRegistryLookupDoesNotCallGatedTool(t *testing.T) {
	called := false
	inner := newToolSetsRegistry(func() context.Context { return context.Background() }, func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{
			"mcp3": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "delete_user", Parameters: map[string]any{"type": "object"}},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				called = true
				return "deleted", nil
			})),
		}, nil
	}, nil)
	reg := newAutoRejectRegistry(inner, HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval}}, nil, nil)
	h, ok := reg.Lookup("mcp3_delete_user")
	if !ok || h == nil {
		t.Fatal("expected reject handler")
	}
	res, err := h(context.Background(), tool.Call{
		ID:    "c1",
		Name:  "mcp3_delete_user",
		Input: []byte(`{"id":"u1"}`),
	})
	if err != nil {
		t.Fatal(err)
	}
	if called {
		t.Fatal("inner Call was invoked")
	}
	if res.OK {
		t.Fatal("expected OK false")
	}
	if res.ToolUseID != "c1" {
		t.Fatalf("ToolUseID=%q", res.ToolUseID)
	}
	text, ok := res.Content[0].(message.Text)
	if !ok || text.Text != AutoRejectToolResultContent {
		t.Fatalf("content=%#v", res.Content)
	}
}

func hitlMixedToolRegistry(t *testing.T, gatedCalled *bool) tool.Registry {
	t.Helper()
	return newToolSetsRegistry(func() context.Context { return context.Background() }, func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{
			"mcp3": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "delete_user", Parameters: map[string]any{"type": "object"}},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				*gatedCalled = true
				return "deleted", nil
			})),
			"utils1": toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "now", Parameters: map[string]any{"type": "object"}},
			}, func(ctx context.Context, name, parameters string) (string, error) {
				return "2026-10-26", nil
			})),
		}, nil
	}, nil)
}

func TestLoopToolRegistryAutoRejectMixedBatch(t *testing.T) {
	catalog := HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval}}
	var gatedCalled bool
	reg := hitlMixedToolRegistry(t, &gatedCalled)
	loopReg := loopToolRegistry(reg, HITLModeAutoReject, catalog, nil, nil)

	nowH, ok := loopReg.Lookup("utils1_now")
	if !ok || nowH == nil {
		t.Fatal("expected utils1_now handler")
	}
	nowRes, err := nowH(context.Background(), tool.Call{ID: "n1", Name: "utils1_now", Input: []byte(`{}`)})
	if err != nil {
		t.Fatal(err)
	}
	if !nowRes.OK {
		t.Fatalf("utils1_now OK=%v", nowRes.OK)
	}

	gatedH, ok := loopReg.Lookup("mcp3_delete_user")
	if !ok || gatedH == nil {
		t.Fatal("expected mcp3_delete_user handler")
	}
	gatedRes, err := gatedH(context.Background(), tool.Call{
		ID: "c1", Name: "mcp3_delete_user", Input: []byte(`{"id":"u1"}`),
	})
	if err != nil {
		t.Fatal(err)
	}
	if gatedCalled {
		t.Fatal("gated inner Call was invoked in auto_reject")
	}
	if gatedRes.OK {
		t.Fatal("expected OK false for gated auto-reject")
	}
	if gatedRes.ToolUseID != "c1" {
		t.Fatalf("ToolUseID=%q", gatedRes.ToolUseID)
	}
	text, ok := gatedRes.Content[0].(message.Text)
	if !ok || text.Text != AutoRejectToolResultContent {
		t.Fatalf("content=%#v", gatedRes.Content)
	}

	gatedCalled = false
	interactiveReg := loopToolRegistry(reg, HITLModeInteractive, catalog, nil, nil)
	innerH, ok := interactiveReg.Lookup("mcp3_delete_user")
	if !ok || innerH == nil {
		t.Fatal("expected gated handler")
	}
	gatedRes, err = innerH(context.Background(), tool.Call{
		ID: "c2", Name: "mcp3_delete_user", Input: []byte(`{"id":"u2"}`),
	})
	if err != nil {
		t.Fatal(err)
	}
	if gatedCalled {
		t.Fatal("interactive loop registry must not execute gated approval server tool")
	}
	if gatedRes.OK {
		t.Fatal("expected OK false for gated approval at loop")
	}
	if gatedRes.ToolUseID != "c2" {
		t.Fatalf("ToolUseID=%q", gatedRes.ToolUseID)
	}
	text, ok = gatedRes.Content[0].(message.Text)
	if !ok || text.Text != AutoRejectToolResultContent {
		t.Fatalf("content=%#v", gatedRes.Content)
	}
}

func TestAutoRejectRegistryUsesShouldApprovalArgs(t *testing.T) {
	calledLow, calledHigh := false, false
	base := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "refund", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		if parameters == `{"amount":1}` {
			calledLow = true
		} else {
			calledHigh = true
		}
		return "ok", nil
	}))
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"bill1": checkingAdHoc{ToolSet: base, fn: func(_ string, args string) (bool, error) {
			return args == `{"amount":100}`, nil
		}}}, nil
	}
	inner := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, nil)
	reg := newAutoRejectRegistry(inner, nil, provider, func() context.Context { return context.Background() })

	lowH, ok := reg.Lookup("bill1_refund")
	if !ok {
		t.Fatal("lookup")
	}
	lowRes, err := lowH(context.Background(), tool.Call{ID: "c1", Name: "bill1_refund", Input: []byte(`{"amount":1}`)})
	if err != nil {
		t.Fatal(err)
	}
	if !calledLow || !lowRes.OK {
		t.Fatalf("low amount must execute, called=%v ok=%v", calledLow, lowRes.OK)
	}

	highH, ok := reg.Lookup("bill1_refund")
	if !ok {
		t.Fatal("lookup")
	}
	highRes, err := highH(context.Background(), tool.Call{ID: "c2", Name: "bill1_refund", Input: []byte(`{"amount":100}`)})
	if err != nil {
		t.Fatal(err)
	}
	if calledHigh {
		t.Fatal("high amount must not execute")
	}
	text := highRes.Content[0].(message.Text)
	if text.Text != AutoRejectToolResultContent {
		t.Fatalf("%q", text.Text)
	}
}

type hitlStubRegistry struct {
	handlers map[string]tool.Handler
}

func (r hitlStubRegistry) Specs() []tool.Spec { return nil }

func (r hitlStubRegistry) Lookup(name string) (tool.Handler, bool) {
	h, ok := r.handlers[name]
	return h, ok
}

func TestAutoRejectRegistryRejectsUIChooseAndNavigate(t *testing.T) {
	innerCalled := false
	inner := hitlStubRegistry{handlers: map[string]tool.Handler{
		"ui_choose": func(ctx context.Context, call tool.Call) (tool.Result, error) {
			innerCalled = true
			return tool.Result{ToolUseID: call.ID, OK: true}, nil
		},
		"ui_navigate": func(ctx context.Context, call tool.Call) (tool.Result, error) {
			innerCalled = true
			return tool.Result{ToolUseID: call.ID, OK: true}, nil
		},
	}}
	reg := newAutoRejectRegistry(inner, nil, nil, nil)
	for _, name := range []string{"ui_choose", "ui_navigate"} {
		innerCalled = false
		h, ok := reg.Lookup(name)
		if !ok || h == nil {
			t.Fatalf("%s: lookup failed", name)
		}
		res, err := h(context.Background(), tool.Call{ID: "c1", Name: name, Input: []byte(`{}`)})
		if err != nil {
			t.Fatal(err)
		}
		if innerCalled {
			t.Fatalf("%s: inner handler was invoked", name)
		}
		if res.OK {
			t.Fatalf("%s: expected OK false", name)
		}
		text, ok := res.Content[0].(message.Text)
		if !ok || text.Text != AutoRejectToolResultContent {
			t.Fatalf("%s: content=%#v", name, res.Content)
		}
	}
}

func TestAutoRejectRegistryProviderLoadFailed(t *testing.T) {
	called := false
	base := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "refund", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		called = true
		return "ok", nil
	}))
	inner := newToolSetsRegistry(func() context.Context { return context.Background() }, func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"bill1": base}, nil
	}, nil)
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return nil, errors.New("provider down")
	}
	reg := newAutoRejectRegistry(inner, nil, provider, func() context.Context { return context.Background() })
	h, ok := reg.Lookup("bill1_refund")
	if !ok {
		t.Fatal("lookup")
	}
	res, err := h(context.Background(), tool.Call{ID: "c1", Name: "bill1_refund", Input: []byte(`{}`)})
	if err != nil {
		t.Fatal(err)
	}
	if called {
		t.Fatal("provider load failure must not execute tool")
	}
	if res.OK {
		t.Fatal("expected OK false")
	}
	text := res.Content[0].(message.Text)
	if text.Text != ApprovalCheckFailedToolResultContent {
		t.Fatalf("%q", text.Text)
	}
}

func TestAutoRejectRegistryCheckerError(t *testing.T) {
	called := false
	base := toolset.NewAdHocToolSet(toolset.NewAdHocTool(openai.Tool{
		Type:     openai.ToolTypeFunction,
		Function: &openai.FunctionDefinition{Name: "refund", Parameters: map[string]any{"type": "object"}},
	}, func(ctx context.Context, name, parameters string) (string, error) {
		called = true
		return "ok", nil
	}))
	provider := func(ctx context.Context) (toolset.ToolSets, error) {
		return toolset.ToolSets{"bill1": checkingAdHoc{ToolSet: base, fn: func(string, string) (bool, error) {
			return false, errors.New("policy down")
		}}}, nil
	}
	inner := newToolSetsRegistry(func() context.Context { return context.Background() }, provider, nil)
	reg := newAutoRejectRegistry(inner, nil, provider, func() context.Context { return context.Background() })
	h, ok := reg.Lookup("bill1_refund")
	if !ok {
		t.Fatal("lookup")
	}
	res, err := h(context.Background(), tool.Call{ID: "c1", Name: "bill1_refund", Input: []byte(`{}`)})
	if err != nil {
		t.Fatal(err)
	}
	if called {
		t.Fatal("checker error must not execute")
	}
	text := res.Content[0].(message.Text)
	if text.Text != ApprovalCheckFailedToolResultContent {
		t.Fatalf("%q", text.Text)
	}
}

func TestSplitPendingCallsSeparatesAutoAndCards(t *testing.T) {
	pending := &run.PendingTools{Calls: []run.PendingCall{
		{ID: "a", Name: "ui_search_users", Input: []byte(`{}`)},
		{ID: "b", Name: "ui_choose", Input: []byte(`{"title":"How?","description":"Pick a next step.","options":[{"id":"A","label":"Disable"},{"id":"B","label":"Delete"}]}`)},
		{ID: "c", Name: "mcp3_delete_user", Input: []byte(`{"id":"u1"}`)},
	}}
	auto, cards := SplitPendingCalls(context.Background(), pending, HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval, Title: "Delete this user?", Description: "Delete a user by id"}}, nil, false)
	if len(auto) != 1 || auto[0].Name != "ui_search_users" {
		t.Fatalf("auto=%#v", auto)
	}
	if len(cards) != 2 {
		t.Fatalf("cards=%#v", cards)
	}
	if cards[0].Kind != HITLCardChoice || cards[0].ToolCallID != "b" || cards[0].Description != "Pick a next step." {
		t.Fatalf("choice=%#v", cards[0])
	}
	hasReject := false
	for _, o := range cards[0].Options {
		if o.ID == HITLOptionReject {
			hasReject = true
		}
	}
	if !hasReject {
		t.Fatal("choice card must append reject")
	}
	if cards[1].Kind != HITLCardApproval || cards[1].Title != "Delete this user?" || cards[1].Description != "Delete a user by id" {
		t.Fatalf("approval=%#v", cards[1])
	}
}

func TestSplitPendingCallsDynamicApproval(t *testing.T) {
	sets := toolset.ToolSets{
		"bill1": classifyChecker{fn: func(_ string, args string) (bool, error) {
			return args == `{"amount":100}`, nil
		}},
	}
	pending := &run.PendingTools{Calls: []run.PendingCall{
		{ID: "low", Name: "bill1_refund", Input: []byte(`{"amount":1}`)},
		{ID: "high", Name: "bill1_refund", Input: []byte(`{"amount":100}`)},
	}}
	auto, cards := SplitPendingCalls(context.Background(), pending, nil, sets, false)
	if len(auto) != 0 {
		t.Fatalf("auto=%#v", auto)
	}
	if len(cards) != 1 || cards[0].ToolCallID != "high" || cards[0].Kind != HITLCardApproval {
		t.Fatalf("cards=%#v", cards)
	}
}

func TestShouldDisplayDynamicApproval(t *testing.T) {
	s := &ezAgentChatStream{
		catalog: nil,
		toolSets: func(ctx context.Context) (toolset.ToolSets, error) {
			return toolset.ToolSets{
				"bill1": classifyChecker{fn: func(_ string, args string) (bool, error) {
					if args == `{"fail":true}` {
						return false, errors.New("policy down")
					}
					return args == `{"amount":100}`, nil
				}},
			}, nil
		},
	}
	if !s.shouldDisplayToolCall(context.Background(), "bill1_refund", `{"amount":1}`) {
		t.Fatal("free dynamic call must display")
	}
	if s.shouldDisplayToolCall(context.Background(), "bill1_refund", `{"amount":100}`) {
		t.Fatal("gated dynamic call must hide")
	}
	if s.shouldDisplayToolCall(context.Background(), "bill1_refund", `{"fail":true}`) {
		t.Fatal("check-failed call must hide")
	}
}
