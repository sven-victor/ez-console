package toolset

import (
	"context"
	"testing"

	"github.com/sashabaranov/go-openai"
)

type stubToolSet struct{}

func (stubToolSet) GetName() string        { return "stub" }
func (stubToolSet) GetDescription() string { return "" }
func (stubToolSet) Validate() error        { return nil }
func (stubToolSet) Test(context.Context) error {
	return nil
}
func (stubToolSet) Call(context.Context, string, string) (string, error) {
	return "", nil
}
func (stubToolSet) ListTools(context.Context) ([]openai.Tool, error) {
	return nil, nil
}

type checkerToolSet struct {
	stubToolSet
	need bool
	err  error
	name string
	args string
}

func (c *checkerToolSet) ShouldApproval(_ context.Context, name string, args string) (bool, error) {
	c.name = name
	c.args = args
	return c.need, c.err
}

type listerToolSet struct {
	stubToolSet
	names []string
}

func (l listerToolSet) ApprovalToolNames() []string { return l.names }

type wrapToolSet struct {
	stubToolSet
	inner ToolSet
}

func (w wrapToolSet) UnwrapToolSet() ToolSet { return w.inner }

func TestApprovalCheckerFromUnwrapsBindingAndFilter(t *testing.T) {
	inner := &checkerToolSet{need: true}
	wrapped := NewBindingAwareToolSet(wrapToolSet{inner: inner}, "res", "demo")
	checker, ok := ApprovalCheckerFrom(wrapped)
	if !ok {
		t.Fatal("expected checker through wrappers")
	}
	need, err := checker.ShouldApproval(context.Background(), "refund", `{"amount":9}`)
	if err != nil || !need {
		t.Fatalf("need=%v err=%v", need, err)
	}
	if inner.name != "refund" || inner.args != `{"amount":9}` {
		t.Fatalf("forwarded name=%q args=%q", inner.name, inner.args)
	}
}

func TestApprovalCheckerFromAbsentOnListerOnly(t *testing.T) {
	wrapped := NewBindingAwareToolSet(listerToolSet{names: []string{"delete_user"}}, "res", "mcp")
	if _, ok := ApprovalCheckerFrom(wrapped); ok {
		t.Fatal("lister-only toolset must not report ApprovalChecker")
	}
	names := ApprovalToolNamesFrom(wrapped)
	if len(names) != 1 || names[0] != "delete_user" {
		t.Fatalf("%#v", names)
	}
}

func TestLookupExposedStripsMapKey(t *testing.T) {
	inner := listerToolSet{names: []string{"delete_user"}}
	set, logical, ok := ToolSets{"mcp3": inner}.LookupExposed("mcp3_delete_user")
	if !ok || logical != "delete_user" || set == nil {
		t.Fatalf("ok=%v logical=%q set=%v", ok, logical, set)
	}
	if _, _, ok := (ToolSets{"mcp3": inner}).LookupExposed("utils1_now"); ok {
		t.Fatal("unknown prefix must miss")
	}
}

func TestAllowedToolNamesDoesNotImplementApprovalLister(t *testing.T) {
	inner := listerToolSet{names: []string{"delete_user", "list_users"}}
	filtered := NewAllowedToolNamesToolSet(inner, map[string]struct{}{"delete_user": {}})
	if _, ok := filtered.(ApprovalToolLister); ok {
		t.Fatal("allowed-name wrapper must not implement ApprovalToolLister")
	}
	names := ApprovalToolNamesFrom(filtered)
	if len(names) != 2 {
		t.Fatalf("unwrap must see inner lister, got %#v", names)
	}
}
