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
	"context"
	"testing"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/clients/ai"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

type approvalCheckStub struct{}

func (approvalCheckStub) ApprovalToolNames() []string { return []string{"refund"} }
func (approvalCheckStub) ShouldApproval(context.Context, string, string) (bool, error) {
	return true, nil
}
func (approvalCheckStub) GetName() string            { return "checker" }
func (approvalCheckStub) GetDescription() string     { return "" }
func (approvalCheckStub) Validate() error            { return nil }
func (approvalCheckStub) Test(context.Context) error { return nil }
func (approvalCheckStub) Call(context.Context, string, string) (string, error) {
	return "", nil
}
func (approvalCheckStub) ListTools(context.Context) ([]openai.Tool, error) { return nil, nil }

func TestBuildHITLCatalogSkipsCheckerThroughChatWrappers(t *testing.T) {
	inner := approvalCheckStub{}
	disabled := newToolSetDisabledToolsFilter(inner, map[string]struct{}{"other": {}})
	filtered := newFilteredToolSet(disabled, map[string]struct{}{"refund": {}})
	wrapped := toolset.NewBindingAwareToolSet(filtered, "res", "billing")
	cat, err := ai.BuildHITLCatalog(context.Background(), toolset.ToolSets{"bill1": wrapped})
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := cat["bill1_refund"]; ok {
		t.Fatalf("%#v", cat)
	}
}

func TestBuildHITLCatalogReachesMCPThroughChatWrappers(t *testing.T) {
	mcp := ai.NewMCPToolSet("mcp", "d", "http://example", "http", "none", "", "", "", map[string]interface{}{
		"approval_tools": []interface{}{"delete_user"},
	})
	disabled := newToolSetDisabledToolsFilter(mcp, map[string]struct{}{"other": {}})
	filtered := newFilteredToolSet(disabled, map[string]struct{}{"delete_user": {}})
	wrapped := toolset.NewBindingAwareToolSet(filtered, "res", "mcp")
	cat, err := ai.BuildHITLCatalog(context.Background(), toolset.ToolSets{"mcp3": wrapped})
	if err != nil {
		t.Fatal(err)
	}
	if cat["mcp3_delete_user"].Mode != ai.HITLCardApproval {
		t.Fatalf("%#v", cat)
	}
	if cat[ai.UIChooseToolName].Mode != ai.HITLCardChoice {
		t.Fatal("ui_choose missing")
	}
}

func TestBuildHITLCatalogReachesMCPThroughAllowedNames(t *testing.T) {
	mcp := ai.NewMCPToolSet("mcp", "d", "http://example", "http", "none", "", "", "", map[string]interface{}{
		"approval_tools": []interface{}{"delete_user"},
	})
	filtered := toolset.NewAllowedToolNamesToolSet(mcp, map[string]struct{}{"delete_user": {}})
	wrapped := toolset.NewBindingAwareToolSet(filtered, "res", "mcp")
	cat, err := ai.BuildHITLCatalog(context.Background(), toolset.ToolSets{"mcp3": wrapped})
	if err != nil {
		t.Fatal(err)
	}
	if cat["mcp3_delete_user"].Mode != ai.HITLCardApproval {
		t.Fatalf("%#v", cat)
	}
}

func TestChatWrappersDoNotListApprovalTools(t *testing.T) {
	mcp := ai.NewMCPToolSet("mcp", "d", "http://example", "http", "none", "", "", "", map[string]interface{}{
		"approval_tools": []interface{}{"delete_user"},
	})
	disabled := newToolSetDisabledToolsFilter(mcp, map[string]struct{}{"other": {}})
	filtered := newFilteredToolSet(disabled, map[string]struct{}{"delete_user": {}})
	if _, ok := disabled.(toolset.ApprovalToolLister); ok {
		t.Fatal("disabled-tools wrapper must not implement ApprovalToolLister")
	}
	if _, ok := filtered.(toolset.ApprovalToolLister); ok {
		t.Fatal("role name filter must not implement ApprovalToolLister")
	}
	names := toolset.ApprovalToolNamesFrom(filtered)
	if len(names) != 1 || names[0] != "delete_user" {
		t.Fatalf("unwrap must see MCP approval names, got %#v", names)
	}
}

func TestDisplayTitlesForwardThroughChatWrappers(t *testing.T) {
	utils := &toolset.UtilsToolSet{}
	disabled := newToolSetDisabledToolsFilter(utils, map[string]struct{}{"now": {}})
	filtered := newFilteredToolSet(disabled, map[string]struct{}{"sleep": {}})
	wrapped := toolset.NewBindingAwareToolSet(filtered, "res", "utils")
	cat := ai.BuildDisplayTitleCatalog(context.Background(), toolset.ToolSets{"utils3": wrapped})
	if got := cat.Render("utils3_sleep", `{"seconds":2}`); got != "Sleep 2 seconds" {
		t.Fatalf("sleep: %q", got)
	}
	if cat.Has("utils3_now") {
		t.Fatal("disabled tool should be omitted")
	}
	if cat.Has("utils3_random_string") {
		t.Fatal("filtered tool should be omitted")
	}
}
