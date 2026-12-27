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
	"encoding/json"
	"testing"
)

func TestMCPArgsHeaders(t *testing.T) {
	t.Parallel()

	got := mcpArgsHeaders(map[string]interface{}{
		"headers": map[string]interface{}{
			"X-API-Key": "k",
			"X-Tenant":  "t1",
		},
	})
	if got["X-API-Key"] != "k" || got["X-Tenant"] != "t1" {
		t.Fatalf("headers=%v", got)
	}

	got = mcpArgsHeaders(map[string]interface{}{
		"header": map[string]string{"X-Custom": "v"},
	})
	if got["X-Custom"] != "v" {
		t.Fatalf("header alias=%v", got)
	}

	if mcpArgsHeaders(nil) != nil {
		t.Fatal("expected nil for empty args")
	}
	if mcpArgsHeaders(map[string]interface{}{"headers": "bad"}) != nil {
		t.Fatal("expected nil for invalid headers type")
	}
}

func TestMCPArgsProxy(t *testing.T) {
	t.Parallel()

	if got := mcpArgsProxy(map[string]interface{}{"proxy": "  socks5://127.0.0.1:1080  "}); got != "socks5://127.0.0.1:1080" {
		t.Fatalf("proxy=%q", got)
	}
	if got := mcpArgsProxy(map[string]interface{}{}); got != "" {
		t.Fatalf("empty proxy=%q", got)
	}
}

func TestMCPToolSetFactoryCreateToolSetArgs(t *testing.T) {
	t.Parallel()

	raw, err := json.Marshal(map[string]interface{}{
		"endpoint": "https://example.com/mcp",
		"protocol": "http",
		"token":    "secret",
		"args": map[string]interface{}{
			"headers": map[string]interface{}{"X-API-Key": "k"},
			"proxy":   "http://127.0.0.1:7890",
		},
	})
	if err != nil {
		t.Fatal(err)
	}

	inst, err := (&MCPToolSetFactory{}).CreateToolSet(string(raw))
	if err != nil {
		t.Fatal(err)
	}
	mcpTS, ok := inst.(*MCPToolSet)
	if !ok {
		t.Fatalf("type=%T", inst)
	}
	if mcpTS.endpoint != "https://example.com/mcp" || mcpTS.token != "secret" {
		t.Fatalf("basic fields: %+v", mcpTS)
	}
	if mcpArgsHeaders(mcpTS.config)["X-API-Key"] != "k" {
		t.Fatalf("args headers not loaded: %#v", mcpTS.config)
	}
	if mcpArgsProxy(mcpTS.config) != "http://127.0.0.1:7890" {
		t.Fatalf("args proxy not loaded: %#v", mcpTS.config)
	}
}

func TestPresentMCPToolParametersWrapsToolsetID(t *testing.T) {
	t.Parallel()

	plain := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"seconds": map[string]any{"type": "integer"},
		},
		"required": []any{"seconds"},
	}
	if _, wrapped := presentMCPToolParameters(plain).(map[string]any)["properties"].(map[string]any)["args"]; wrapped {
		t.Fatal("schema without toolset_id should stay flat")
	}

	remote := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"seconds":    map[string]any{"type": "integer"},
			"toolset_id": map[string]any{"type": "string"},
		},
		"required": []any{"seconds", "toolset_id"},
	}
	got := presentMCPToolParameters(remote).(map[string]any)
	props := got["properties"].(map[string]any)
	argsSchema, ok := props["args"].(map[string]any)
	if !ok {
		t.Fatalf("wrapped schema = %#v", got)
	}
	if _, ok := props["toolset_id"]; ok {
		t.Fatal("wrapper must not declare toolset_id; the expose layer adds it")
	}
	innerProps := argsSchema["properties"].(map[string]any)
	if _, ok := innerProps["toolset_id"]; !ok || innerProps["seconds"] == nil {
		t.Fatalf("args schema = %#v", argsSchema)
	}

	forwarded, err := forwardMCPToolArguments(remote, `{"args":{"seconds":1,"toolset_id":"eb732990-f887-11f1-85ae-1b1f34f52286"}}`)
	if err != nil {
		t.Fatal(err)
	}
	var inner map[string]any
	if err := json.Unmarshal([]byte(forwarded), &inner); err != nil {
		t.Fatal(err)
	}
	if inner["seconds"] != float64(1) || inner["toolset_id"] != "eb732990-f887-11f1-85ae-1b1f34f52286" {
		t.Fatalf("forwarded = %s", forwarded)
	}
	rawSchema, err := json.Marshal(remote)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := forwardMCPToolArguments(json.RawMessage(rawSchema), `{"args":{"seconds":1,"toolset_id":"eb732990-f887-11f1-85ae-1b1f34f52286"}}`); err != nil {
		t.Fatal(err)
	}
	if _, err := forwardMCPToolArguments(remote, `{"seconds":1,"toolset_id":"eb732990-f887-11f1-85ae-1b1f34f52286"}`); err == nil {
		t.Fatal("expected args to be required when the remote schema defines toolset_id")
	}

	flat, err := forwardMCPToolArguments(plain, `{"seconds":1}`)
	if err != nil {
		t.Fatal(err)
	}
	if flat != `{"seconds":1}` {
		t.Fatalf("flat forwarded = %s", flat)
	}
}

func TestPresentMCPToolParametersWrapsOneOfToolsetID(t *testing.T) {
	t.Parallel()

	remote := map[string]any{
		"oneOf": []any{
			map[string]any{
				"type": "object",
				"properties": map[string]any{
					"sql":        map[string]any{"type": "string"},
					"toolset_id": map[string]any{"const": "id-a"},
				},
				"required": []any{"sql", "toolset_id"},
			},
		},
	}
	got := presentMCPToolParameters(remote).(map[string]any)
	props := got["properties"].(map[string]any)
	if _, ok := props["args"]; !ok {
		t.Fatalf("oneOf schema was not wrapped: %#v", got)
	}
}

func TestMCPConfigSchemaApprovalToolsRemoteSelect(t *testing.T) {
	t.Parallel()

	schema, _, err := (&MCPToolSetFactory{}).GetConfigSchema()
	if err != nil {
		t.Fatal(err)
	}
	raw, err := json.Marshal(schema)
	if err != nil {
		t.Fatal(err)
	}
	var doc map[string]any
	if err := json.Unmarshal(raw, &doc); err != nil {
		t.Fatal(err)
	}
	defs, _ := doc["$defs"].(map[string]any)
	def, _ := defs["MCPToolSetConfig"].(map[string]any)
	props, _ := def["properties"].(map[string]any)
	field, _ := props["approval_tools"].(map[string]any)
	if field["type"] != "array" {
		t.Fatalf("approval_tools type=%v", field["type"])
	}
	if field["x-ui-widget"] != "remoteSelect" {
		t.Fatalf("widget=%v", field["x-ui-widget"])
	}
	source, _ := field["x-data-source"].(map[string]any)
	if source["type"] != "api" || source["method"] != "POST" || source["url"] != "/api/system/toolsets/tools/preview" {
		t.Fatalf("data source=%v", source)
	}
	if source["body_key"] != "config" || source["value_key"] != "name" || source["label_key"] != "name" {
		t.Fatalf("mapping=%v", source)
	}
	params, _ := source["params"].(map[string]any)
	if params["type"] != "mcp" {
		t.Fatalf("params=%v", params)
	}
	ready, _ := source["ready_on"].([]any)
	if len(ready) != 1 || ready[0] != "endpoint" {
		t.Fatalf("ready_on=%v", source["ready_on"])
	}
	if source["load_on_open"] != true {
		t.Fatalf("load_on_open=%v", source["load_on_open"])
	}
}

func TestMCPConfigSchemaAuditToolsRemoteSelect(t *testing.T) {
	t.Parallel()

	schema, _, err := (&MCPToolSetFactory{}).GetConfigSchema()
	if err != nil {
		t.Fatal(err)
	}
	raw, err := json.Marshal(schema)
	if err != nil {
		t.Fatal(err)
	}
	var doc map[string]any
	if err := json.Unmarshal(raw, &doc); err != nil {
		t.Fatal(err)
	}
	defs, _ := doc["$defs"].(map[string]any)
	def, _ := defs["MCPToolSetConfig"].(map[string]any)
	props, _ := def["properties"].(map[string]any)
	field, _ := props["audit_tools"].(map[string]any)
	if field["type"] != "array" {
		t.Fatalf("audit_tools type=%v", field["type"])
	}
	if field["x-ui-widget"] != "remoteSelect" {
		t.Fatalf("widget=%v", field["x-ui-widget"])
	}
	source, _ := field["x-data-source"].(map[string]any)
	if source["type"] != "api" || source["method"] != "POST" || source["url"] != "/api/system/toolsets/tools/preview" {
		t.Fatalf("data source=%v", source)
	}
	if source["load_on_open"] != true {
		t.Fatalf("load_on_open=%v", source["load_on_open"])
	}
}

func TestMCPToolSetShouldAudit(t *testing.T) {
	t.Parallel()

	listed, err := (&MCPToolSetFactory{}).CreateToolSet(`{"endpoint":"http://example","protocol":"http","audit_tools":["query",""],"approval_tools":["delete_user"]}`)
	if err != nil {
		t.Fatal(err)
	}
	mcp, ok := listed.(*MCPToolSet)
	if !ok {
		t.Fatalf("%T", listed)
	}
	if !mcp.ShouldAudit(nil, "query", `{}`) {
		t.Fatal("listed audit tool must be audited")
	}
	if mcp.ShouldAudit(nil, "delete_user", `{}`) {
		t.Fatal("approval-only tool must not be audited when audit_tools is non-empty")
	}

	fallback, err := (&MCPToolSetFactory{}).CreateToolSet(`{"endpoint":"http://example","protocol":"http","audit_tools":[],"approval_tools":["delete_user"]}`)
	if err != nil {
		t.Fatal(err)
	}
	empty, ok := fallback.(*MCPToolSet)
	if !ok {
		t.Fatalf("%T", fallback)
	}
	if !empty.ShouldAudit(nil, "delete_user", `{}`) {
		t.Fatal("empty audit_tools must fall back to approval_tools")
	}
	if empty.ShouldAudit(nil, "query", `{}`) {
		t.Fatal("unlisted fallback tool must not be audited")
	}
}
