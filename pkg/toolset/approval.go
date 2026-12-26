package toolset

import (
	"context"
	"fmt"
	"strings"
)

// ApprovalChecker is implemented by toolsets that decide per call whether HITL approval is required.
// name is logical, before the {mapKey}_ prefix. args is the JSON argument string passed to Call.
type ApprovalChecker interface {
	ShouldApproval(ctx context.Context, name string, args string) (bool, error)
}

// ApprovalToolLister is implemented by toolsets that declare logical tool names requiring an approval card.
type ApprovalToolLister interface {
	ApprovalToolNames() []string
}

// ToolSetUnwrapper is implemented by filters that hide an inner ToolSet.
type ToolSetUnwrapper interface {
	UnwrapToolSet() ToolSet
}

// UnwrapToolSet walks BindingAwareToolSet and ToolSetUnwrapper until it reaches the concrete toolset.
func UnwrapToolSet(set ToolSet) ToolSet {
	for set != nil {
		if wrapped, ok := set.(*BindingAwareToolSet); ok {
			set = wrapped.Inner
			continue
		}
		if wrapped, ok := set.(ToolSetUnwrapper); ok {
			inner := wrapped.UnwrapToolSet()
			if inner == nil || inner == set {
				return set
			}
			set = inner
			continue
		}
		return set
	}
	return nil
}

// ApprovalCheckerFrom returns the inner ApprovalChecker, if the concrete toolset implements it.
func ApprovalCheckerFrom(set ToolSet) (ApprovalChecker, bool) {
	inner := UnwrapToolSet(set)
	if inner == nil {
		return nil, false
	}
	checker, ok := inner.(ApprovalChecker)
	return checker, ok
}

// ApprovalToolNamesFrom returns logical approval names from the concrete toolset.
// A toolset that implements ApprovalChecker still reports its name list here; HITL catalog build skips those names separately.
func ApprovalToolNamesFrom(set ToolSet) []string {
	inner := UnwrapToolSet(set)
	if inner == nil {
		return nil
	}
	lister, ok := inner.(ApprovalToolLister)
	if !ok {
		return nil
	}
	return lister.ApprovalToolNames()
}

// LookupExposed finds the toolset and logical name for an exposed {mapKey}_{logical} tool name.
func (t ToolSets) LookupExposed(exposed string) (ToolSet, string, bool) {
	for _, key := range t.keys() {
		prefix := fmt.Sprintf("%s_", key)
		if strings.HasPrefix(exposed, prefix) {
			return t[key], strings.TrimPrefix(exposed, prefix), true
		}
	}
	return nil, "", false
}
