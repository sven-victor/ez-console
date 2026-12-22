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

package mcpapi

import (
	"context"

	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

type consentToolView struct {
	Name        string `json:"name"`
	Description string `json:"description,omitempty"`
}

type consentToolSetView struct {
	ID    string            `json:"id"`
	Name  string            `json:"name"`
	Tools []consentToolView `json:"tools"`
}

type consentToolsResponse struct {
	ToolSets []consentToolSetView `json:"toolsets"`
}

func allowedToolKey(toolSetID, toolName string) string {
	return toolSetID + "\x00" + toolName
}

func allowedToolIndex(tools []model.MCPOAuthAllowedTool) map[string]struct{} {
	out := make(map[string]struct{}, len(tools))
	for _, tool := range tools {
		if tool.ToolSetID == "" || tool.ToolName == "" {
			continue
		}
		out[allowedToolKey(tool.ToolSetID, tool.ToolName)] = struct{}{}
	}
	return out
}

func listConsentTools(ctx context.Context, sets toolset.ToolSets) []consentToolSetView {
	out := make([]consentToolSetView, 0, len(sets))
	for _, key := range sortedToolSetKeys(sets) {
		set := sets[key]
		if set == nil {
			continue
		}
		resourceID := resourceIDOf(set)
		if resourceID == "" {
			continue
		}
		tools, err := set.ListTools(ctx)
		if err != nil {
			continue
		}
		view := consentToolSetView{
			ID:    resourceID,
			Name:  toolsetLabel(set),
			Tools: make([]consentToolView, 0, len(tools)),
		}
		for _, tool := range tools {
			if tool.Function == nil || tool.Function.Name == "" {
				continue
			}
			view.Tools = append(view.Tools, consentToolView{
				Name:        tool.Function.Name,
				Description: tool.Function.Description,
			})
		}
		if len(view.Tools) == 0 {
			continue
		}
		out = append(out, view)
	}
	return out
}

func flattenConsentTools(sets []consentToolSetView) []model.MCPOAuthAllowedTool {
	var out []model.MCPOAuthAllowedTool
	for _, set := range sets {
		for _, tool := range set.Tools {
			out = append(out, model.MCPOAuthAllowedTool{ToolSetID: set.ID, ToolName: tool.Name})
		}
	}
	return out
}

func validateConsentTools(selected, allowed []model.MCPOAuthAllowedTool) ([]model.MCPOAuthAllowedTool, error) {
	if len(selected) == 0 {
		return nil, errSelectAtLeastOneTool
	}
	index := allowedToolIndex(allowed)
	seen := make(map[string]struct{}, len(selected))
	out := make([]model.MCPOAuthAllowedTool, 0, len(selected))
	for _, tool := range selected {
		if tool.ToolSetID == "" || tool.ToolName == "" {
			return nil, errSelectedToolNotAllowed
		}
		key := allowedToolKey(tool.ToolSetID, tool.ToolName)
		if _, ok := index[key]; !ok {
			return nil, errSelectedToolNotAllowed
		}
		if _, dup := seen[key]; dup {
			continue
		}
		seen[key] = struct{}{}
		out = append(out, tool)
	}
	if len(out) == 0 {
		return nil, errSelectAtLeastOneTool
	}
	return out, nil
}

// filterMCPToolSetsByAllowlist keeps tools that are both role-authorized and
// present on the grant. An empty allowlist is a legacy grant and is unchanged.
func filterMCPToolSetsByAllowlist(ctx context.Context, sets toolset.ToolSets, allowed []model.MCPOAuthAllowedTool) toolset.ToolSets {
	if len(allowed) == 0 || len(sets) == 0 {
		return sets
	}
	bySet := map[string]map[string]struct{}{}
	for _, tool := range allowed {
		if tool.ToolSetID == "" || tool.ToolName == "" {
			continue
		}
		if bySet[tool.ToolSetID] == nil {
			bySet[tool.ToolSetID] = map[string]struct{}{}
		}
		bySet[tool.ToolSetID][tool.ToolName] = struct{}{}
	}
	out := make(toolset.ToolSets, len(sets))
	for key, set := range sets {
		if set == nil {
			continue
		}
		resourceID := resourceIDOf(set)
		names := bySet[resourceID]
		if len(names) == 0 {
			continue
		}
		wrapped, ok := set.(*toolset.BindingAwareToolSet)
		if !ok || wrapped == nil {
			continue
		}
		filtered := toolset.NewAllowedToolNamesToolSet(wrapped.Inner, names)
		out[key] = toolset.NewBindingAwareToolSet(filtered, wrapped.ResourceID, wrapped.ImplType)
	}
	return out
}
