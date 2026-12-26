package ai

import (
	"context"
	"errors"
	"testing"

	"github.com/sven-victor/ez-console/pkg/toolset"
)

type classifyChecker struct {
	approvalListToolset
	fn func(name, args string) (bool, error)
}

func (c classifyChecker) ShouldApproval(_ context.Context, name string, args string) (bool, error) {
	return c.fn(name, args)
}

func TestClassifyHITLCallUsesCheckerArgs(t *testing.T) {
	sets := toolset.ToolSets{
		"bill1": classifyChecker{
			approvalListToolset: approvalListToolset{names: []string{"refund"}},
			fn: func(name, args string) (bool, error) {
				if name != "refund" {
					t.Fatalf("logical name %q", name)
				}
				return args == `{"amount":100}`, nil
			},
		},
	}
	ctx := context.Background()
	if got := ClassifyHITLCall(ctx, "bill1_refund", `{"amount":100}`, nil, sets, false); got != HITLClassApproval {
		t.Fatalf("high amount: %s", got)
	}
	if got := ClassifyHITLCall(ctx, "bill1_refund", `{"amount":1}`, HITLCatalog{"bill1_refund": {Mode: HITLCardApproval}}, sets, false); got != HITLClassNone {
		t.Fatalf("checker must override catalog, got %s", got)
	}
}

func TestClassifyHITLCallCheckerErrorRejects(t *testing.T) {
	sets := toolset.ToolSets{
		"bill1": classifyChecker{
			fn: func(string, string) (bool, error) { return false, errors.New("policy down") },
		},
	}
	if got := ClassifyHITLCall(context.Background(), "bill1_refund", `{}`, nil, sets, false); got != HITLClassReject {
		t.Fatalf("got %s", got)
	}
}

func TestClassifyHITLCallFallsBackToCatalog(t *testing.T) {
	cat := HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval}}
	if got := ClassifyHITLCall(context.Background(), "mcp3_delete_user", `{"id":"u1"}`, cat, nil, false); got != HITLClassApproval {
		t.Fatalf("got %s", got)
	}
	if got := ClassifyHITLCall(context.Background(), "ui_choose", `{}`, cat, nil, false); got != HITLClassChoice {
		t.Fatalf("got %s", got)
	}
}

func TestClassifyHITLCallUnwrapsBinding(t *testing.T) {
	inner := classifyChecker{fn: func(string, string) (bool, error) { return true, nil }}
	sets := toolset.ToolSets{"bill1": toolset.NewBindingAwareToolSet(inner, "res", "billing")}
	if got := ClassifyHITLCall(context.Background(), "bill1_refund", `{}`, nil, sets, false); got != HITLClassApproval {
		t.Fatalf("got %s", got)
	}
}

func TestClassifyHITLCallProviderLoadFailed(t *testing.T) {
	cat := HITLCatalog{"mcp3_delete_user": {Mode: HITLCardApproval}}
	if got := ClassifyHITLCall(context.Background(), "mcp3_delete_user", `{}`, cat, nil, true); got != HITLClassApproval {
		t.Fatalf("catalog approval with load failure: got %s", got)
	}
	if got := ClassifyHITLCall(context.Background(), "ui_choose", `{}`, cat, nil, true); got != HITLClassChoice {
		t.Fatalf("ui_choose with load failure: got %s", got)
	}
	if got := ClassifyHITLCall(context.Background(), "bill1_refund", `{}`, nil, nil, true); got != HITLClassReject {
		t.Fatalf("checker tool with load failure: got %s", got)
	}
	if got := ClassifyHITLCall(context.Background(), "utils1_now", `{}`, nil, nil, true); got != HITLClassReject {
		t.Fatalf("unknown server tool with load failure: got %s", got)
	}
}

func TestClassifyHITL(t *testing.T) {
	cat := HITLCatalog{
		"mcp3_delete_user": {Mode: HITLCardApproval, Title: "Delete this user?"},
	}
	cases := []struct {
		name string
		want HITLClass
	}{
		{"ui_choose", HITLClassChoice},
		{"ui_navigate", HITLClassClientAuto},
		{"mcp3_delete_user", HITLClassApproval},
		{"utils1_now", HITLClassNone},
	}
	for _, tc := range cases {
		if got := ClassifyHITL(tc.name, cat); got != tc.want {
			t.Fatalf("%s: got %s want %s", tc.name, got, tc.want)
		}
	}
}

func TestDefaultHITLModeIsAutoReject(t *testing.T) {
	var opts ChatCompletionOptions
	if opts.HITLMode != "" && opts.HITLMode != HITLModeAutoReject {
		t.Fatalf("zero options must mean auto-reject, got %q", opts.HITLMode)
	}
	if ResolveHITLMode(opts.HITLMode) != HITLModeAutoReject {
		t.Fatal("ResolveHITLMode zero value")
	}
}

func TestDefaultHITLOptionsIncludesReject(t *testing.T) {
	opts := DefaultHITLOptions(HITLCardApproval)
	if len(opts) != 2 || opts[0].ID != HITLOptionApprove || opts[1].ID != HITLOptionReject {
		t.Fatalf("%#v", opts)
	}
}
