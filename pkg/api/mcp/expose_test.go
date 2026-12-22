package mcpapi

import (
	"context"
	"encoding/json"
	"strings"
	"testing"

	"github.com/google/jsonschema-go/jsonschema"
	"github.com/modelcontextprotocol/go-sdk/mcp"
	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

const (
	utilsResourceID  = "eb732990-f887-11f1-85ae-1b1f34f52286"
	secondResourceID = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee"
)

func TestExposeMCPToolsUsesLogicalNameAndToolsetID(t *testing.T) {
	sets := toolset.ToolSets{
		"utils1": toolset.NewBindingAwareToolSet(&toolset.UtilsToolSet{}, utilsResourceID, "utils"),
	}
	exposed, err := exposeMCPTools(context.Background(), sets)
	if err != nil {
		t.Fatal(err)
	}
	sleep := findExposed(t, exposed, "sleep")
	if sleep.Name != "sleep" {
		t.Fatalf("exposed name = %q", sleep.Name)
	}
	for _, tool := range exposed {
		if strings.Contains(tool.Name, "utils1_") {
			t.Fatalf("MCP tool name still prefixed: %s", tool.Name)
		}
	}
	props := objectProps(t, sleep.InputSchema)
	idSchema, ok := props[mcpToolsetIDParam].(map[string]any)
	if !ok {
		t.Fatalf("sleep schema missing %s: %#v", mcpToolsetIDParam, sleep.InputSchema)
	}
	enum := stringEnums(t, idSchema["enum"])
	if len(enum) != 1 || enum[0] != utilsResourceID {
		t.Fatalf("toolset_id enum = %#v", enum)
	}
	required := stringEnums(t, sleep.InputSchema["required"])
	if !containsAll(required, "seconds", mcpToolsetIDParam) {
		t.Fatalf("required = %#v", required)
	}
	if err := resolveExposedSchema(sleep.InputSchema); err != nil {
		t.Fatal(err)
	}
}

func TestExposeMCPToolsMergesSameSchemaIntoEnum(t *testing.T) {
	sets := toolset.ToolSets{
		"mcp2": toolset.NewBindingAwareToolSet(fakeToolSet("Weather", "Weather tools", "query", map[string]any{
			"type": "object",
			"properties": map[string]any{
				"sql": map[string]any{"type": "string"},
			},
			"required": []any{"sql"},
		}), secondResourceID, "mcp"),
		"mcp1": toolset.NewBindingAwareToolSet(fakeToolSet("Inventory", "Inventory tools", "query", map[string]any{
			"type": "object",
			"properties": map[string]any{
				"sql": map[string]any{"type": "string"},
			},
			"required": []any{"sql"},
		}), utilsResourceID, "mcp"),
	}
	exposed, err := exposeMCPTools(context.Background(), sets)
	if err != nil {
		t.Fatal(err)
	}
	if len(exposed) != 1 {
		t.Fatalf("exposed %d tools, want 1", len(exposed))
	}
	query := exposed[0]
	if query.Name != "query" {
		t.Fatalf("name = %q", query.Name)
	}
	if _, ok := query.InputSchema["oneOf"]; ok {
		t.Fatalf("identical schemas should share one object schema, got %#v", query.InputSchema)
	}
	enum := stringEnums(t, objectProps(t, query.InputSchema)[mcpToolsetIDParam].(map[string]any)["enum"])
	if !containsAll(enum, utilsResourceID, secondResourceID) {
		t.Fatalf("enum = %#v", enum)
	}
	desc, _ := objectProps(t, query.InputSchema)[mcpToolsetIDParam].(map[string]any)["description"].(string)
	if !strings.Contains(desc, "Inventory") || !strings.Contains(desc, "Weather") {
		t.Fatalf("toolset_id description = %q", desc)
	}
}

func TestExposeMCPToolsUsesOneOfWhenSchemasDiffer(t *testing.T) {
	sets := toolset.ToolSets{
		"mcp1": toolset.NewBindingAwareToolSet(fakeToolSet("SQL", "SQL", "query", map[string]any{
			"type": "object",
			"properties": map[string]any{
				"sql": map[string]any{"type": "string"},
			},
			"required": []any{"sql"},
		}), utilsResourceID, "mcp"),
		"mcp2": toolset.NewBindingAwareToolSet(fakeToolSet("Search", "Search", "query", map[string]any{
			"type": "object",
			"properties": map[string]any{
				"filter": map[string]any{"type": "string"},
			},
			"required": []any{"filter"},
		}), secondResourceID, "mcp"),
	}
	exposed, err := exposeMCPTools(context.Background(), sets)
	if err != nil {
		t.Fatal(err)
	}
	query := findExposed(t, exposed, "query")
	if query.InputSchema["type"] != "object" {
		t.Fatalf("oneOf schema type = %#v, want object", query.InputSchema["type"])
	}
	branches, ok := query.InputSchema["oneOf"].([]any)
	if !ok || len(branches) != 2 {
		t.Fatalf("oneOf = %#v", query.InputSchema["oneOf"])
	}
	consts := map[string]bool{}
	for _, branch := range branches {
		obj, ok := branch.(map[string]any)
		if !ok {
			t.Fatalf("branch = %#v", branch)
		}
		idSchema := objectProps(t, obj)[mcpToolsetIDParam].(map[string]any)
		id, _ := idSchema["const"].(string)
		consts[id] = true
	}
	if !consts[utilsResourceID] || !consts[secondResourceID] {
		t.Fatalf("branch consts = %#v", consts)
	}
	if err := resolveExposedSchema(query.InputSchema); err != nil {
		t.Fatal(err)
	}
}

func TestCallExposedMCPToolStripsToolsetID(t *testing.T) {
	target := &recordingToolSet{
		name: "Utils",
		tools: []openai.Tool{{
			Type: openai.ToolTypeFunction,
			Function: &openai.FunctionDefinition{
				Name: "sleep",
				Parameters: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"seconds": map[string]any{"type": "integer"},
					},
					"required": []any{"seconds"},
				},
			},
		}},
	}
	other := &recordingToolSet{
		name: "Other",
		tools: []openai.Tool{{
			Type: openai.ToolTypeFunction,
			Function: &openai.FunctionDefinition{
				Name: "sleep",
				Parameters: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"seconds": map[string]any{"type": "integer"},
					},
					"required": []any{"seconds"},
				},
			},
		}},
	}
	sets := toolset.ToolSets{
		"utils1": toolset.NewBindingAwareToolSet(target, utilsResourceID, "utils"),
		"utils2": toolset.NewBindingAwareToolSet(other, secondResourceID, "utils"),
	}
	got, err := callExposedMCPTool(context.Background(), sets, "sleep", json.RawMessage(`{"seconds":1,"toolset_id":"`+utilsResourceID+`"}`))
	if err != nil {
		t.Fatal(err)
	}
	if got != "slept" {
		t.Fatalf("result = %q", got)
	}
	if target.gotName != "sleep" {
		t.Fatalf("called name = %q", target.gotName)
	}
	if other.gotName != "" {
		t.Fatalf("other toolset was called with %q", other.gotName)
	}
	var params map[string]any
	if err := json.Unmarshal([]byte(target.gotParams), &params); err != nil {
		t.Fatal(err)
	}
	if _, ok := params[mcpToolsetIDParam]; ok {
		t.Fatalf("toolset_id leaked to toolset: %s", target.gotParams)
	}
	if params["seconds"] != float64(1) {
		t.Fatalf("seconds = %#v", params["seconds"])
	}
}

func TestCallExposedMCPToolRejectsUnknownToolset(t *testing.T) {
	sets := toolset.ToolSets{
		"utils1": toolset.NewBindingAwareToolSet(&recordingToolSet{
			name: "Utils",
			tools: []openai.Tool{{
				Type:     openai.ToolTypeFunction,
				Function: &openai.FunctionDefinition{Name: "sleep", Parameters: map[string]any{"type": "object"}},
			}},
		}, utilsResourceID, "utils"),
	}
	_, err := callExposedMCPTool(context.Background(), sets, "sleep", json.RawMessage(`{"toolset_id":"`+secondResourceID+`"}`))
	if err == nil {
		t.Fatal("expected error for unknown toolset_id")
	}
	_, err = callExposedMCPTool(context.Background(), sets, "sleep", json.RawMessage(`{"seconds":1}`))
	if err == nil {
		t.Fatal("expected error for missing toolset_id")
	}
}

func TestExposeWrappedMCPArgsKeepsInnerToolsetID(t *testing.T) {
	target := &recordingToolSet{
		name: "Service A",
		desc: "Remote console",
		tools: []openai.Tool{{
			Type: openai.ToolTypeFunction,
			Function: &openai.FunctionDefinition{
				Name:        "sleep",
				Description: "Sleep for a given number of seconds",
				Parameters: map[string]any{
					"type": "object",
					"properties": map[string]any{
						"args": map[string]any{
							"type": "object",
							"properties": map[string]any{
								"seconds":    map[string]any{"type": "integer"},
								"toolset_id": map[string]any{"type": "string"},
							},
							"required": []any{"seconds", "toolset_id"},
						},
					},
					"required":             []any{"args"},
					"additionalProperties": false,
				},
			},
		}},
	}
	sets := toolset.ToolSets{
		"mcp1": toolset.NewBindingAwareToolSet(target, utilsResourceID, "mcp"),
	}
	exposed, err := exposeMCPTools(context.Background(), sets)
	if err != nil {
		t.Fatal(err)
	}
	sleep := findExposed(t, exposed, "sleep")
	props := objectProps(t, sleep.InputSchema)
	if _, ok := props["args"]; !ok {
		t.Fatalf("missing args: %#v", sleep.InputSchema)
	}
	idSchema := props[mcpToolsetIDParam].(map[string]any)
	if enum := stringEnums(t, idSchema["enum"]); len(enum) != 1 || enum[0] != utilsResourceID {
		t.Fatalf("outer toolset_id enum = %#v", idSchema["enum"])
	}

	_, err = callExposedMCPTool(context.Background(), sets, "sleep", json.RawMessage(`{
		"toolset_id": "`+utilsResourceID+`",
		"args": {"seconds": 1, "toolset_id": "`+secondResourceID+`"}
	}`))
	if err != nil {
		t.Fatal(err)
	}
	var forwarded map[string]any
	if err := json.Unmarshal([]byte(target.gotParams), &forwarded); err != nil {
		t.Fatal(err)
	}
	if _, ok := forwarded[mcpToolsetIDParam]; ok {
		t.Fatalf("outer toolset_id leaked into the toolset call: %s", target.gotParams)
	}
	args, ok := forwarded["args"].(map[string]any)
	if !ok {
		t.Fatalf("toolset call = %s", target.gotParams)
	}
	if args["seconds"] != float64(1) || args["toolset_id"] != secondResourceID {
		t.Fatalf("args = %#v", args)
	}
}

func TestExposedSchemaIsAcceptedByMCPServer(t *testing.T) {
	sets := toolset.ToolSets{
		"utils1": toolset.NewBindingAwareToolSet(&toolset.UtilsToolSet{}, utilsResourceID, "utils"),
	}
	exposed, err := exposeMCPTools(context.Background(), sets)
	if err != nil {
		t.Fatal(err)
	}
	registerExposedTools(t, exposed)
}

func TestOneOfExposedSchemaIsAcceptedByMCPServer(t *testing.T) {
	sets := toolset.ToolSets{
		"mcp1": toolset.NewBindingAwareToolSet(fakeToolSet("SQL", "SQL", "now", map[string]any{
			"type": "object",
			"properties": map[string]any{
				"format": map[string]any{"type": "string"},
			},
		}), utilsResourceID, "mcp"),
		"mcp2": toolset.NewBindingAwareToolSet(fakeToolSet("Clock", "Clock", "now", map[string]any{
			"type": "object",
			"properties": map[string]any{
				"timezone": map[string]any{"type": "string"},
			},
		}), secondResourceID, "mcp"),
	}
	exposed, err := exposeMCPTools(context.Background(), sets)
	if err != nil {
		t.Fatal(err)
	}
	now := findExposed(t, exposed, "now")
	if _, ok := now.InputSchema["oneOf"]; !ok {
		t.Fatalf("expected oneOf schema, got %#v", now.InputSchema)
	}
	registerExposedTools(t, exposed)
}

func registerExposedTools(t *testing.T, exposed []mcpExposedTool) {
	t.Helper()
	server := mcp.NewServer(&mcp.Implementation{Name: "test", Version: "0"}, nil)
	for _, tool := range exposed {
		mcp.AddTool[json.RawMessage, any](server, &mcp.Tool{
			Name:        tool.Name,
			Description: tool.Description,
			InputSchema: tool.InputSchema,
		}, func(context.Context, *mcp.CallToolRequest, json.RawMessage) (*mcp.CallToolResult, any, error) {
			return &mcp.CallToolResult{}, nil, nil
		})
	}
}

type recordingToolSet struct {
	name      string
	desc      string
	tools     []openai.Tool
	gotName   string
	gotParams string
}

func (r *recordingToolSet) GetName() string            { return r.name }
func (r *recordingToolSet) GetDescription() string     { return r.desc }
func (r *recordingToolSet) Validate() error            { return nil }
func (r *recordingToolSet) Test(context.Context) error { return nil }
func (r *recordingToolSet) ListTools(context.Context) ([]openai.Tool, error) {
	return r.tools, nil
}
func (r *recordingToolSet) Call(_ context.Context, name string, parameters string) (string, error) {
	r.gotName = name
	r.gotParams = parameters
	return "slept", nil
}

func fakeToolSet(name, desc, toolName string, schema map[string]any) toolset.ToolSet {
	return &recordingToolSet{
		name: name,
		desc: desc,
		tools: []openai.Tool{{
			Type: openai.ToolTypeFunction,
			Function: &openai.FunctionDefinition{
				Name:        toolName,
				Description: desc,
				Parameters:  schema,
			},
		}},
	}
}

func findExposed(t *testing.T, tools []mcpExposedTool, name string) mcpExposedTool {
	t.Helper()
	for _, tool := range tools {
		if tool.Name == name {
			return tool
		}
	}
	t.Fatalf("tool %s not exposed", name)
	return mcpExposedTool{}
}

func objectProps(t *testing.T, schema map[string]any) map[string]any {
	t.Helper()
	props, ok := schema["properties"].(map[string]any)
	if !ok {
		t.Fatalf("properties = %#v", schema["properties"])
	}
	return props
}

func stringEnums(t *testing.T, v any) []string {
	t.Helper()
	switch items := v.(type) {
	case []string:
		return items
	case []any:
		out := make([]string, 0, len(items))
		for _, item := range items {
			s, ok := item.(string)
			if !ok {
				t.Fatalf("enum item %#v", item)
			}
			out = append(out, s)
		}
		return out
	default:
		t.Fatalf("enum = %#v", v)
		return nil
	}
}

func containsAll(have []string, want ...string) bool {
	set := map[string]bool{}
	for _, item := range have {
		set[item] = true
	}
	for _, item := range want {
		if !set[item] {
			return false
		}
	}
	return true
}

func resolveExposedSchema(schema map[string]any) error {
	raw, err := json.Marshal(schema)
	if err != nil {
		return err
	}
	var parsed jsonschema.Schema
	if err := json.Unmarshal(raw, &parsed); err != nil {
		return err
	}
	_, err = parsed.Resolve(&jsonschema.ResolveOptions{ValidateDefaults: true})
	return err
}
