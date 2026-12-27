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
	"encoding/base64"
	"encoding/json"
	"fmt"
	"strings"

	"github.com/google/uuid"
	"github.com/invopop/jsonschema"
	"github.com/sashabaranov/go-openai"
	"github.com/sven-victor/ez-agent/message"
	"github.com/sven-victor/ez-agent/tool"
	mcp "github.com/sven-victor/ez-agent/tool/mcp"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-console/pkg/util"
	orderedmap "github.com/wk8/go-ordered-map/v2"
)

// MCPToolSet implements the ToolSet interface for MCP protocol
type MCPToolSet struct {
	name        string
	description string
	endpoint    string
	protocol    string
	authType    string
	username    string
	password    string
	token       string
	config      map[string]interface{}
	client      *mcp.Client
}

func resolveMCPSecret(value, endpoint string) (string, error) {
	if value == "" {
		return "", nil
	}
	if !util.IsEncrypted(value) {
		return value, nil
	}
	plain, _, err := util.ResolveBoundSecret(value, endpoint)
	if err != nil {
		return "", err
	}
	return plain, nil
}

func (m *MCPToolSet) dialClient() (*mcp.Client, error) {
	if m.client == nil {
		var opts []mcp.Option
		if headers := mcpArgsHeaders(m.config); len(headers) > 0 {
			opts = append(opts, mcp.WithHeaders(headers))
		}
		if proxy := mcpArgsProxy(m.config); proxy != "" {
			opts = append(opts, mcp.WithProxy(proxy))
		}

		authType := strings.ToLower(strings.TrimSpace(m.authType))
		if authType == "" {
			if m.username != "" && m.password != "" {
				authType = "basic"
			} else if m.token != "" {
				authType = "bearer"
			} else {
				authType = "none"
			}
		}

		switch authType {
		case "none":
			// no auth headers
		case "basic":
			password, err := resolveMCPSecret(m.password, m.endpoint)
			if err != nil {
				return nil, fmt.Errorf("failed to decrypt password: %w", err)
			}
			if m.username == "" || password == "" {
				return nil, fmt.Errorf("username and password are required for basic auth")
			}
			opts = append(opts, mcp.WithHeaders(map[string]string{
				"Authorization": "Basic " + base64.StdEncoding.EncodeToString([]byte(m.username+":"+password)),
			}))
		case "bearer":
			token, err := resolveMCPSecret(m.token, m.endpoint)
			if err != nil {
				return nil, fmt.Errorf("failed to decrypt token: %w", err)
			}
			if token == "" {
				return nil, fmt.Errorf("token is required for bearer auth")
			}
			opts = append(opts, mcp.WithHeaders(map[string]string{
				"Authorization": "Bearer " + token,
			}))
		default:
			return nil, fmt.Errorf("unsupported auth_type: %s", m.authType)
		}

		switch m.protocol {
		case "http":
			client, err := mcp.DialHTTP(context.Background(), m.endpoint, opts...)
			if err != nil {
				return nil, fmt.Errorf("failed to create MCP client: %w", err)
			}
			m.client = client
		case "sse":
			client, err := mcp.DialSSE(context.Background(), m.endpoint, opts...)
			if err != nil {
				return nil, fmt.Errorf("failed to create MCP client: %w", err)
			}
			m.client = client
		default:
			return nil, fmt.Errorf("unsupported protocol: %s", m.protocol)
		}
	}
	return m.client, nil
}

// mcpArgsHeaders reads optional HTTP headers from args.
// Accepted keys: "headers" (preferred) or "header".
func mcpArgsHeaders(args map[string]interface{}) map[string]string {
	if len(args) == 0 {
		return nil
	}
	raw, ok := args["headers"]
	if !ok || raw == nil {
		raw, ok = args["header"]
		if !ok || raw == nil {
			return nil
		}
	}
	switch v := raw.(type) {
	case map[string]string:
		if len(v) == 0 {
			return nil
		}
		out := make(map[string]string, len(v))
		for k, val := range v {
			if k == "" {
				continue
			}
			out[k] = val
		}
		return out
	case map[string]interface{}:
		if len(v) == 0 {
			return nil
		}
		out := make(map[string]string, len(v))
		for k, val := range v {
			if k == "" || val == nil {
				continue
			}
			switch s := val.(type) {
			case string:
				out[k] = s
			case fmt.Stringer:
				out[k] = s.String()
			default:
				out[k] = fmt.Sprint(s)
			}
		}
		if len(out) == 0 {
			return nil
		}
		return out
	default:
		return nil
	}
}

// mcpArgsProxy reads an optional proxy URL from args ("proxy").
// Supported schemes: http, https, socks5, socks5h.
func mcpArgsProxy(args map[string]interface{}) string {
	if len(args) == 0 {
		return ""
	}
	raw, ok := args["proxy"]
	if !ok || raw == nil {
		return ""
	}
	switch v := raw.(type) {
	case string:
		return strings.TrimSpace(v)
	case fmt.Stringer:
		return strings.TrimSpace(v.String())
	default:
		return strings.TrimSpace(fmt.Sprint(v))
	}
}

// MCPRequest represents an MCP request
type MCPRequest struct {
	JSONRPC string                 `json:"jsonrpc"`
	ID      string                 `json:"id"`
	Method  string                 `json:"method"`
	Params  map[string]interface{} `json:"params,omitempty"`
}

func MakeMCPRequest(method string, params map[string]interface{}) MCPRequest {
	return MCPRequest{
		JSONRPC: "2.0",
		ID:      uuid.New().String(),
		Method:  method,
		Params:  params,
	}
}

// MCPResponse represents an MCP response
type MCPResponse struct {
	Result interface{} `json:"result,omitempty"`
	Error  *MCPError   `json:"error,omitempty"`
}

// MCPError represents an MCP error
type MCPError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
}

// MCPTool represents a tool from MCP
type MCPTool struct {
	Name        string                 `json:"name"`
	Description string                 `json:"description"`
	InputSchema map[string]interface{} `json:"inputSchema"`
}

// MCPListToolsResponse represents the response from MCP list tools
type MCPListToolsResponse struct {
	Tools []MCPTool `json:"tools"`
}

// NewMCPToolSet creates a new MCP toolset
func NewMCPToolSet(name, description, endpoint, protocol, authType, username, password, token string, config map[string]interface{}) *MCPToolSet {
	return &MCPToolSet{
		name:        name,
		description: description,
		endpoint:    endpoint,
		protocol:    protocol,
		authType:    authType,
		username:    username,
		password:    password,
		token:       token,
		config:      config,
	}
}

// ApprovalToolNames returns logical tool names from config approval_tools.
func (m *MCPToolSet) ApprovalToolNames() []string {
	if m == nil {
		return nil
	}
	set := model.ApprovalToolNamesFromConfig(m.config)
	if len(set) == 0 {
		return nil
	}
	names := make([]string, 0, len(set))
	for name := range set {
		names = append(names, name)
	}
	return names
}

// ShouldAudit reports whether executing name should write an audit log.
// A non-empty audit_tools list audits only those names. An empty list falls
// back to approval_tools because MCP toolsets do not implement ShouldApproval.
func (m *MCPToolSet) ShouldAudit(_ context.Context, name string, _ string) bool {
	if m == nil {
		return false
	}
	audit := model.AuditToolNamesFromConfig(m.config)
	if len(audit) > 0 {
		_, ok := audit[name]
		return ok
	}
	_, ok := model.ApprovalToolNamesFromConfig(m.config)[name]
	return ok
}

// GetName returns the toolset name
func (m *MCPToolSet) GetName() string {
	return m.name
}

// GetDescription returns the toolset description
func (m *MCPToolSet) GetDescription() string {
	return m.description
}

// Validate validates the toolset configuration
func (m *MCPToolSet) Validate() error {
	if m.endpoint == "" {
		return fmt.Errorf("endpoint is required")
	}
	if m.protocol != "http" && m.protocol != "sse" {
		return fmt.Errorf("unsupported protocol: %s", m.protocol)
	}
	return nil
}

// Test tests the connection to the MCP server
func (m *MCPToolSet) Test(ctx context.Context) error {
	// Test HTTP connection by listing tools
	_, err := m.ListTools(ctx)
	return err
}

// Call calls a tool function
func (m *MCPToolSet) Call(ctx context.Context, name string, parameters string) (string, error) {
	client, err := m.dialClient()
	if err != nil {
		return "", fmt.Errorf("failed to dial client: %w", err)
	}

	toolHandler, ok := client.Lookup(name)
	if !ok {
		return "", fmt.Errorf("tool %s not found", name)
	}
	forwarded, err := forwardMCPToolArguments(remoteMCPInputSchema(client.Specs(), name), parameters)
	if err != nil {
		return "", err
	}
	input := json.RawMessage(forwarded)
	result, err := toolHandler(ctx, tool.Call{
		ID:    uuid.New().String(),
		Name:  name,
		Input: input,
	})
	if err != nil {
		return "", fmt.Errorf("failed to call tool: %w", err)
	}
	if !result.OK {
		return "", fmt.Errorf("tool %s failed: %w", name, result.Err)
	}
	if result.Content == nil {
		return "", fmt.Errorf("tool %s returned no content", name)
	}
	if len(result.Content) == 0 {
		return "", fmt.Errorf("tool %s returned no content", name)
	}
	var parts []string
	for _, part := range result.Content {
		if textPart, ok := part.(message.Text); ok {
			parts = append(parts, textPart.Text)
		}
	}
	return strings.Join(parts, "\n"), nil
}

// mcpReceivedToolsetIDParam is the routing field this console injects when it
// exposes tools at /api/mcp. A nested console puts that schema under args so
// the outer console can add its own toolset_id beside it.
const mcpReceivedToolsetIDParam = "toolset_id"

const mcpWrappedArgsParam = "args"

// presentMCPToolParameters wraps a remote schema that already defines toolset_id.
// The original schema becomes the args property. Other schemas are unchanged.
func presentMCPToolParameters(schema any) any {
	if !schemaDefinesToolsetID(schema) {
		return schema
	}
	return map[string]any{
		"type": "object",
		"properties": map[string]any{
			mcpWrappedArgsParam: schema,
		},
		"required":             []string{mcpWrappedArgsParam},
		"additionalProperties": false,
	}
}

// forwardMCPToolArguments returns the JSON object to send to the remote tool.
// Wrapped tools send the inner args object, which still contains the remote toolset_id.
func forwardMCPToolArguments(remoteSchema any, parameters string) (string, error) {
	if !schemaDefinesToolsetID(remoteSchema) {
		return parameters, nil
	}
	var obj map[string]json.RawMessage
	if err := json.Unmarshal([]byte(parameters), &obj); err != nil {
		return "", fmt.Errorf("invalid tool arguments: %w", err)
	}
	raw, ok := obj[mcpWrappedArgsParam]
	if !ok || len(strings.TrimSpace(string(raw))) == 0 || string(raw) == "null" {
		return "", fmt.Errorf("%s is required", mcpWrappedArgsParam)
	}
	var probe any
	if err := json.Unmarshal(raw, &probe); err != nil {
		return "", fmt.Errorf("%s must be a JSON object", mcpWrappedArgsParam)
	}
	if _, ok := probe.(map[string]any); !ok {
		return "", fmt.Errorf("%s must be a JSON object", mcpWrappedArgsParam)
	}
	return string(raw), nil
}

func remoteMCPInputSchema(specs []tool.Spec, name string) any {
	for _, spec := range specs {
		if spec.Name == name {
			return spec.InputSchema
		}
	}
	return nil
}

func schemaDefinesToolsetID(schema any) bool {
	obj, ok := schemaObject(schema)
	if !ok {
		return false
	}
	return schemaObjectDefinesToolsetID(obj)
}

func schemaObjectDefinesToolsetID(obj map[string]any) bool {
	if props, ok := anyMap(obj["properties"]); ok {
		if _, exists := props[mcpReceivedToolsetIDParam]; exists {
			return true
		}
	}
	for _, key := range []string{"oneOf", "anyOf", "allOf"} {
		branches, ok := obj[key].([]any)
		if !ok {
			continue
		}
		for _, branch := range branches {
			if nested, ok := anyMap(branch); ok && schemaObjectDefinesToolsetID(nested) {
				return true
			}
		}
	}
	return false
}

func schemaObject(schema any) (map[string]any, bool) {
	switch value := schema.(type) {
	case nil:
		return nil, false
	case map[string]any:
		return value, true
	case json.RawMessage:
		return unmarshalSchemaObject(value)
	case []byte:
		return unmarshalSchemaObject(value)
	default:
		raw, err := json.Marshal(value)
		if err != nil {
			return nil, false
		}
		return unmarshalSchemaObject(raw)
	}
}

func unmarshalSchemaObject(raw []byte) (map[string]any, bool) {
	if len(strings.TrimSpace(string(raw))) == 0 || string(raw) == "null" {
		return nil, false
	}
	var obj map[string]any
	if err := json.Unmarshal(raw, &obj); err != nil {
		return nil, false
	}
	return obj, obj != nil
}

func anyMap(value any) (map[string]any, bool) {
	typed, ok := value.(map[string]any)
	return typed, ok
}

// ListTools lists available tools from the MCP server
func (m *MCPToolSet) ListTools(ctx context.Context) ([]openai.Tool, error) {
	client, err := m.dialClient()
	if err != nil {
		return nil, fmt.Errorf("failed to dial client: %w", err)
	}

	// Convert MCP tools to OpenAI tools
	var openaiTools []openai.Tool
	for _, mcpTool := range client.Specs() {
		openaiTool := openai.Tool{
			Type: openai.ToolTypeFunction,
			Function: &openai.FunctionDefinition{
				Name:        mcpTool.Name,
				Description: mcpTool.Description,
				Parameters:  presentMCPToolParameters(mcpTool.InputSchema),
			},
		}
		openaiTools = append(openaiTools, openaiTool)
	}

	return openaiTools, nil
}

// MCPToolSetConfig is the config shape for the MCP toolset (for JSON Schema reflection).
type MCPToolSetConfig struct {
	Endpoint      string                 `json:"endpoint" jsonschema:"required,title=Endpoint,description=The endpoint of the MCP server"`
	Protocol      string                 `json:"protocol" jsonschema:"required,title=Protocol,description=The protocol of the MCP server,enum=http,enum=websocket,default=http" jsonschema_extras:"x-ui-col-xs=12"`
	AuthType      string                 `json:"auth_type" jsonschema:"required,title=Authentication Type,description=The authentication type,enum=none,enum=basic,enum=bearer,default=basic" jsonschema_extras:"x-ui-col-xs=12"`
	Username      string                 `json:"username,omitempty" jsonschema:"title=Username,description=The username for the MCP server" jsonschema_extras:"x-ui-col-xs=12"`
	Password      string                 `json:"password,omitempty" jsonschema:"title=Password,description=The password for the MCP server,format=password" jsonschema_extras:"x-ui-col-xs=12"`
	Token         string                 `json:"token,omitempty" jsonschema:"title=Bearer Token,description=The bearer token for the MCP server,format=password" jsonschema_extras:"x-ui-col-xs=24"`
	ApprovalTools []string               `json:"approval_tools,omitempty" jsonschema:"title=Approval Tools,description=MCP tools that require an approval card before they run"`
	AuditTools    []string               `json:"audit_tools,omitempty" jsonschema:"title=Audit Tools,description=MCP tools that write an audit log when they run"`
	Args          map[string]interface{} `json:"args,omitempty" jsonschema:"title=Arguments" jsonschema_extras:"x-ui-field=objectEditor"`
}

var mcpConfigFields = []util.ConfigField{
	{
		Name:        "endpoint",
		DisplayName: "Endpoint",
		Description: "The endpoint of the MCP server",
		Type:        util.FieldTypeString,
		Required:    true,
	}, {
		Name:        "username",
		DisplayName: "Username",
		Description: "The username for the MCP server",
		Type:        util.FieldTypeString,
		Required:    false,
	}, {
		Name:        "password",
		DisplayName: "Password",
		Description: "The password for the MCP server",
		Type:        util.FieldTypePassword,
		Required:    false,
	}, {
		Name:        "token",
		DisplayName: "Bearer Token",
		Description: "The bearer token for the MCP server",
		Type:        util.FieldTypePassword,
		Required:    false,
	}, {
		Name:        "protocol",
		DisplayName: "Protocol",
		Description: "The protocol of the MCP server",
		Type:        util.FieldTypeString,
		Required:    true,
		Default:     "http",
		Options: []util.ConfigFieldOptions{
			{
				Label: "HTTP",
				Value: "http",
			},
			{
				Label: "SSE",
				Value: "sse",
			},
		},
	}, {
		Name:        "args",
		DisplayName: "Arguments",
		Description: "Optional MCP client options (headers/header, proxy)",
		Type:        "object",
		Required:    false,
		Default:     "{}",
	},
}

type MCPToolSetFactory struct{}

// GetDescription implements ToolSetFactory.
func (f *MCPToolSetFactory) GetDescription() string {
	return "Model Context Protocol"
}

// GetName implements ToolSetFactory.
func (f *MCPToolSetFactory) GetName() string {
	return "MCP"
}

func (f *MCPToolSetFactory) GetConfigFields() []util.ConfigField {
	return mcpConfigFields
}

// GetConfigSchema implements toolset.ToolSetFactoryV2.
func (f *MCPToolSetFactory) GetConfigSchema() (*jsonschema.Schema, map[string]any, error) {
	schema := jsonschema.Reflect(&MCPToolSetConfig{})
	if schema.Extras == nil {
		schema.Extras = make(map[string]any)
	}
	if def, ok := schema.Definitions["MCPToolSetConfig"]; ok {
		for _, fieldName := range []string{"approval_tools", "audit_tools"} {
			if toolsDef, ok := def.Properties.Get(fieldName); ok && toolsDef != nil {
				if toolsDef.Extras == nil {
					toolsDef.Extras = map[string]any{}
				}
				toolsDef.Extras["x-ui-widget"] = "remoteSelect"
				toolsDef.Extras["x-data-source"] = map[string]any{
					"type":         "api",
					"url":          "/api/system/toolsets/tools/preview",
					"method":       "POST",
					"label_key":    "name",
					"value_key":    "name",
					"body_key":     "config",
					"depends_on":   []string{"endpoint", "protocol", "auth_type", "username", "password", "token", "args"},
					"ready_on":     []string{"endpoint"},
					"params":       map[string]any{"type": "mcp"},
					"cache":        false,
					"load_on_open": true,
				}
			}
		}
		if argsDef, ok := def.Properties.Get("args"); ok && argsDef != nil {
			argsDef.Description = "Optional MCP client options. Supported keys: headers (or header) as an object of HTTP header name/value pairs; proxy as an http/https/socks5/socks5h URL."
			argsDef.Examples = []any{
				map[string]any{
					"title": "Custom headers",
					"value": map[string]any{
						"headers": map[string]string{
							"X-API-Key":   "your-api-key",
							"X-Tenant-ID": "tenant-1",
						},
					},
				},
				map[string]any{
					"title": "HTTP proxy",
					"value": map[string]any{
						"proxy": "http://127.0.0.1:7890",
					},
				},
				map[string]any{
					"title": "SOCKS5 proxy",
					"value": map[string]any{
						"proxy": "socks5://127.0.0.1:1080",
					},
				},
				map[string]any{
					"title": "Headers + proxy",
					"value": map[string]any{
						"headers": map[string]string{
							"X-Custom-Header": "value",
						},
						"proxy": "socks5://user:pass@127.0.0.1:1080",
					},
				},
			}
		}
		authTypeDef, _ := def.Properties.Get("auth_type")
		usernameDef, _ := def.Properties.Get("username")
		passwordDef, _ := def.Properties.Get("password")
		tokenDef, _ := def.Properties.Get("token")
		if authTypeDef != nil && usernameDef != nil && passwordDef != nil && tokenDef != nil {
			if def.Extras == nil {
				def.Extras = make(map[string]any)
			}
			def.Properties.Delete("username")
			def.Properties.Delete("password")
			def.Properties.Delete("token")

			def.Extras["dependencies"] = map[string]*jsonschema.Schema{
				"auth_type": &jsonschema.Schema{
					OneOf: []*jsonschema.Schema{
						&jsonschema.Schema{
							Properties: orderedmap.New[string, *jsonschema.Schema](
								orderedmap.WithInitialData(
									orderedmap.Pair[string, *jsonschema.Schema]{Key: "auth_type", Value: &jsonschema.Schema{
										Enum: []any{"none"},
									}},
								),
							),
							Required: []string{},
						},
						&jsonschema.Schema{
							Properties: orderedmap.New[string, *jsonschema.Schema](
								orderedmap.WithInitialData(
									orderedmap.Pair[string, *jsonschema.Schema]{Key: "auth_type", Value: &jsonschema.Schema{
										Enum: []any{"basic"},
									}},
									orderedmap.Pair[string, *jsonschema.Schema]{Key: "username", Value: usernameDef},
									orderedmap.Pair[string, *jsonschema.Schema]{Key: "password", Value: passwordDef},
								),
							),
							Required: []string{"username", "password"},
						},
						&jsonschema.Schema{
							Properties: orderedmap.New[string, *jsonschema.Schema](
								orderedmap.WithInitialData(
									orderedmap.Pair[string, *jsonschema.Schema]{Key: "auth_type", Value: &jsonschema.Schema{
										Enum: []any{"bearer"},
									}},
									orderedmap.Pair[string, *jsonschema.Schema]{Key: "token", Value: tokenDef},
								),
							),
							Required: []string{"token"},
						},
					},
				},
			}
		}
	}
	uiSchema := map[string]any{
		"ui:width": 1024,
		"ui:field": "LayoutGridField",

		"args": map[string]any{
			"ui:field": "objectEditor",
		},
		"username": map[string]any{
			"ui:autocomplete": "off",
		},
		"password": map[string]any{
			"ui:autocomplete": "new-password",
		},
		"token": map[string]any{
			"ui:autocomplete": "new-password",
		},
		"ui:layoutGrid": map[string]any{
			"ui:row": map[string]any{
				"gutter":    []int{12, 0},
				"className": "row",
				"children": []map[string]map[string]any{{
					"ui:col": {
						"xs":       24,
						"children": []string{"endpoint"},
					},
				}, {
					"ui:col": {
						"xs":       12,
						"children": []string{"protocol"},
					},
				}, {
					"ui:col": {
						"xs":       12,
						"children": []string{"auth_type"},
					},
				}, {
					"ui:col": {
						"xs":       24,
						"children": []string{"token"},
					},
				}, {
					"ui:col": {
						"xs":       12,
						"children": []string{"username"},
					},
				}, {
					"ui:col": {
						"xs":       12,
						"children": []string{"password"},
					},
				}, {
					"ui:col": {
						"xs":       24,
						"children": []string{"approval_tools"},
					},
				}, {
					"ui:col": {
						"xs":       24,
						"children": []string{"audit_tools"},
					},
				}, {
					"ui:col": {
						"xs":       24,
						"children": []string{"args"},
					},
				}},
			},
		},
	}
	return schema, uiSchema, nil
}

// MCPToolSetFactory creates a new MCP toolset from configuration
func (f *MCPToolSetFactory) CreateToolSet(configJSON string) (toolset.ToolSet, error) {
	var config struct {
		Name          string                 `json:"name"`
		Description   string                 `json:"description"`
		Endpoint      string                 `json:"endpoint"`
		Protocol      string                 `json:"protocol"`
		AuthType      string                 `json:"auth_type"`
		Username      string                 `json:"username"`
		Password      string                 `json:"password"`
		Token         string                 `json:"token"`
		Args          map[string]interface{} `json:"args"`
		ApprovalTools interface{}            `json:"approval_tools"`
		AuditTools    interface{}            `json:"audit_tools"`
	}

	if err := json.Unmarshal([]byte(configJSON), &config); err != nil {
		return nil, fmt.Errorf("failed to unmarshal MCP config: %w", err)
	}

	args := config.Args
	if config.ApprovalTools != nil {
		if args == nil {
			args = map[string]interface{}{}
		}
		args[model.ToolSetConfigKeyApprovalTools] = config.ApprovalTools
	}
	if config.AuditTools != nil {
		if args == nil {
			args = map[string]interface{}{}
		}
		args[model.ToolSetConfigKeyAuditTools] = config.AuditTools
	}
	return NewMCPToolSet(config.Name, config.Description, config.Endpoint, config.Protocol, config.AuthType, config.Username, config.Password, config.Token, args), nil
}

const (
	ToolSetTypeMCP toolset.ToolSetType = "mcp"
)

func init() {
	// Register the MCP toolset factory
	toolset.RegisterToolSetV2(ToolSetTypeMCP, &MCPToolSetFactory{})
}
