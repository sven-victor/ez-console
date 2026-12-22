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
	"encoding/json"
	"fmt"
	"slices"
	"strings"

	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-utils/errors"
)

// mcpToolsetIDParam is the required argument that selects which toolset
// instance handles a logical tool name on /api/mcp.
const mcpToolsetIDParam = "toolset_id"

// mcpExposedTool is one MCP tool. Name is the logical tool name.
// InputSchema includes a required toolset_id.
type mcpExposedTool struct {
	Name        string
	Description string
	InputSchema map[string]any
}

type mcpToolVariant struct {
	logicalName string
	resourceID  string
	label       string
	description string
	schema      map[string]any
	schemaKey   string
}

// exposeMCPTools lists authorized tools under their logical names.
// Toolsets that share a logical name collapse into one MCP tool.
// Identical parameter schemas share one object schema whose toolset_id is an enum.
// Different schemas become an object schema with oneOf, and each branch pins toolset_id with const.
// Chat keeps the prefixed names from ToolSets.GetTools.
func exposeMCPTools(ctx context.Context, sets toolset.ToolSets) ([]mcpExposedTool, error) {
	grouped := map[string][]mcpToolVariant{}
	var listErrs errors.Errors
	for _, key := range sortedToolSetKeys(sets) {
		set := sets[key]
		if set == nil {
			continue
		}
		resourceID := resourceIDOf(set)
		if resourceID == "" {
			listErrs.Append(fmt.Errorf("toolset %s has no resource id", key))
			continue
		}
		tools, err := set.ListTools(ctx)
		if err != nil {
			listErrs.Append(fmt.Errorf("list tools for toolset %s: %w", resourceID, err))
			continue
		}
		label := toolsetLabel(set)
		for _, tool := range tools {
			variant, err := newMCPToolVariant(resourceID, label, tool)
			if err != nil {
				listErrs.Append(err)
				continue
			}
			if variant.logicalName == "" {
				continue
			}
			grouped[variant.logicalName] = appendOrReplaceVariant(grouped[variant.logicalName], variant)
		}
	}

	names := make([]string, 0, len(grouped))
	for name := range grouped {
		names = append(names, name)
	}
	slices.Sort(names)

	exposed := make([]mcpExposedTool, 0, len(names))
	for _, name := range names {
		variants := grouped[name]
		slices.SortFunc(variants, func(a, b mcpToolVariant) int {
			return strings.Compare(a.resourceID, b.resourceID)
		})
		tool, err := mergeMCPToolVariants(name, variants)
		if err != nil {
			listErrs.Append(err)
			continue
		}
		exposed = append(exposed, tool)
	}
	if !listErrs.HasError() {
		return exposed, nil
	}
	return exposed, &listErrs
}

func appendOrReplaceVariant(existing []mcpToolVariant, variant mcpToolVariant) []mcpToolVariant {
	for i, item := range existing {
		if item.resourceID == variant.resourceID {
			existing[i] = variant
			return existing
		}
	}
	return append(existing, variant)
}

func newMCPToolVariant(resourceID, label string, tool openai.Tool) (mcpToolVariant, error) {
	if tool.Function == nil || strings.TrimSpace(tool.Function.Name) == "" {
		return mcpToolVariant{}, nil
	}
	name := tool.Function.Name
	schema, err := schemaMap(tool.Function.Parameters)
	if err != nil {
		return mcpToolVariant{}, fmt.Errorf("schema for %s on toolset %s: %w", name, resourceID, err)
	}
	if schemaDefinesToolsetID(schema) {
		return mcpToolVariant{}, fmt.Errorf("tool %s on toolset %s already defines %s", name, resourceID, mcpToolsetIDParam)
	}
	key, err := canonicalJSON(schema)
	if err != nil {
		return mcpToolVariant{}, err
	}
	return mcpToolVariant{
		logicalName: name,
		resourceID:  resourceID,
		label:       label,
		description: tool.Function.Description,
		schema:      schema,
		schemaKey:   key,
	}, nil
}

func mergeMCPToolVariants(name string, variants []mcpToolVariant) (mcpExposedTool, error) {
	if len(variants) == 0 {
		return mcpExposedTool{}, fmt.Errorf("tool %s has no toolsets", name)
	}
	sameSchema := true
	for _, variant := range variants[1:] {
		if variant.schemaKey != variants[0].schemaKey {
			sameSchema = false
			break
		}
	}
	var schema map[string]any
	if sameSchema {
		cloned, err := cloneSchema(variants[0].schema)
		if err != nil {
			return mcpExposedTool{}, err
		}
		ids := make([]string, len(variants))
		for i, variant := range variants {
			ids[i] = variant.resourceID
		}
		schema = injectToolsetID(cloned, map[string]any{
			"type":        "string",
			"description": toolsetIDDescription(variants),
			"enum":        ids,
		})
	} else {
		branches := make([]any, 0, len(variants))
		for _, variant := range variants {
			cloned, err := cloneSchema(variant.schema)
			if err != nil {
				return mcpExposedTool{}, err
			}
			branches = append(branches, injectToolsetID(cloned, map[string]any{
				"type":        "string",
				"description": variant.label,
				"const":       variant.resourceID,
			}))
		}
		// MCP requires every tool input schema to be a JSON Schema object.
		schema = map[string]any{"type": "object", "oneOf": branches}
	}
	return mcpExposedTool{
		Name:        name,
		Description: mergedToolDescription(variants),
		InputSchema: schema,
	}, nil
}

func injectToolsetID(schema map[string]any, idSchema map[string]any) map[string]any {
	props, _ := schema["properties"].(map[string]any)
	if props == nil {
		props = map[string]any{}
		schema["properties"] = props
	}
	props[mcpToolsetIDParam] = idSchema
	if _, ok := schema["type"]; !ok {
		schema["type"] = "object"
	}
	schema["required"] = appendRequired(schema["required"], mcpToolsetIDParam)
	return schema
}

func appendRequired(existing any, name string) []any {
	var required []any
	switch values := existing.(type) {
	case []any:
		required = append(required, values...)
	case []string:
		for _, value := range values {
			required = append(required, value)
		}
	}
	for _, item := range required {
		if value, ok := item.(string); ok && value == name {
			return required
		}
	}
	return append(required, name)
}

func schemaDefinesToolsetID(schema map[string]any) bool {
	props, _ := schema["properties"].(map[string]any)
	_, ok := props[mcpToolsetIDParam]
	return ok
}

func toolsetIDDescription(variants []mcpToolVariant) string {
	var b strings.Builder
	b.WriteString("Resource id of the toolset that provides this tool.")
	for _, variant := range variants {
		fmt.Fprintf(&b, "\n- %s: %s", variant.resourceID, variant.label)
	}
	return b.String()
}

func mergedToolDescription(variants []mcpToolVariant) string {
	first := strings.TrimSpace(variants[0].description)
	same := true
	for _, variant := range variants[1:] {
		if strings.TrimSpace(variant.description) != first {
			same = false
			break
		}
	}
	if same {
		return first
	}
	var b strings.Builder
	for i, variant := range variants {
		if i > 0 {
			b.WriteString("\n")
		}
		fmt.Fprintf(&b, "%s: %s", variant.label, strings.TrimSpace(variant.description))
	}
	return b.String()
}

func toolsetLabel(set toolset.ToolSet) string {
	name := strings.TrimSpace(set.GetName())
	desc := strings.TrimSpace(set.GetDescription())
	if name == "" {
		return desc
	}
	if desc == "" || desc == name {
		return name
	}
	return name + " — " + desc
}

func resourceIDOf(set toolset.ToolSet) string {
	wrapped, ok := set.(*toolset.BindingAwareToolSet)
	if !ok || wrapped == nil {
		return ""
	}
	return strings.TrimSpace(wrapped.ResourceID)
}

func schemaMap(params any) (map[string]any, error) {
	if params == nil {
		return map[string]any{"type": "object", "properties": map[string]any{}}, nil
	}
	raw, err := json.Marshal(params)
	if err != nil {
		return nil, err
	}
	if len(raw) == 0 || string(raw) == "null" {
		return map[string]any{"type": "object", "properties": map[string]any{}}, nil
	}
	var schema map[string]any
	if err := json.Unmarshal(raw, &schema); err != nil {
		return nil, fmt.Errorf("tool parameters must be a JSON object schema: %w", err)
	}
	if schema == nil {
		schema = map[string]any{}
	}
	if _, ok := schema["type"]; !ok {
		if _, hasOneOf := schema["oneOf"]; !hasOneOf {
			schema["type"] = "object"
		}
	}
	if _, ok := schema["properties"]; !ok {
		if _, hasOneOf := schema["oneOf"]; !hasOneOf {
			schema["properties"] = map[string]any{}
		}
	}
	return schema, nil
}

func cloneSchema(schema map[string]any) (map[string]any, error) {
	raw, err := json.Marshal(schema)
	if err != nil {
		return nil, err
	}
	var cloned map[string]any
	if err := json.Unmarshal(raw, &cloned); err != nil {
		return nil, err
	}
	return cloned, nil
}

func canonicalJSON(v any) (string, error) {
	raw, err := json.Marshal(v)
	if err != nil {
		return "", err
	}
	return string(raw), nil
}

func sortedToolSetKeys(sets toolset.ToolSets) []string {
	keys := make([]string, 0, len(sets))
	for key := range sets {
		keys = append(keys, key)
	}
	slices.Sort(keys)
	return keys
}

// callExposedMCPTool routes a logical tool call using toolset_id, then removes
// that field before the underlying toolset sees the arguments.
func callExposedMCPTool(ctx context.Context, sets toolset.ToolSets, logicalName string, input json.RawMessage) (string, error) {
	if strings.TrimSpace(logicalName) == "" {
		return "", fmt.Errorf("tool name is required")
	}
	if len(strings.TrimSpace(string(input))) == 0 || string(input) == "null" {
		return "", fmt.Errorf("%s is required", mcpToolsetIDParam)
	}
	var obj map[string]json.RawMessage
	if err := json.Unmarshal(input, &obj); err != nil {
		return "", fmt.Errorf("invalid tool arguments: %w", err)
	}
	rawID, ok := obj[mcpToolsetIDParam]
	if !ok {
		return "", fmt.Errorf("%s is required", mcpToolsetIDParam)
	}
	var resourceID string
	if err := json.Unmarshal(rawID, &resourceID); err != nil || strings.TrimSpace(resourceID) == "" {
		return "", fmt.Errorf("%s is required", mcpToolsetIDParam)
	}
	resourceID = strings.TrimSpace(resourceID)
	delete(obj, mcpToolsetIDParam)
	if obj == nil {
		obj = map[string]json.RawMessage{}
	}
	remaining, err := json.Marshal(obj)
	if err != nil {
		return "", err
	}
	set := toolSetByResourceID(sets, resourceID)
	if set == nil {
		return "", fmt.Errorf("toolset %s is not authorized for %s", resourceID, logicalName)
	}
	return set.Call(ctx, logicalName, string(remaining))
}

func toolSetByResourceID(sets toolset.ToolSets, resourceID string) toolset.ToolSet {
	for _, set := range sets {
		if resourceIDOf(set) == resourceID {
			return set
		}
	}
	return nil
}
