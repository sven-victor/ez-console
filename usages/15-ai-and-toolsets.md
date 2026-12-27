# AI and Toolsets

This guide covers the AI model integration and toolsets functionality in EZ-Console, including how to use built-in providers, register custom implementations, and integrate with the frontend chat UI.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [AI Models](#ai-models)
  - [Built-in AI Providers](#built-in-ai-providers)
  - [Model-Level Chat Settings](#model-level-chat-settings)
  - [Model Purposes](#model-purposes)
  - [Using AI Models](#using-ai-models)
  - [Registering Custom AI Models](#registering-custom-ai-models)
  - [AIClientFactoryV2 (JSON Schema)](#aiclientfactoryv2-json-schema)
- [Toolsets](#toolsets)
  - [Tool Name Prefixing](#tool-name-prefixing)
  - [Built-in Toolsets](#built-in-toolsets)
  - [Default (preset) toolsets and skills](#default-preset-toolsets-and-skills)
  - [Companion Skills](#companion-skills)
  - [Using Toolsets](#using-toolsets)
  - [Registering Custom Toolsets](#registering-custom-toolsets)
  - [ToolSetFactoryV2 (JSON Schema)](#toolsetfactoryv2-json-schema)
  - [RBAC Tool Permissions](#rbac-tool-permissions)
  - [Console as MCP Server](#console-as-mcp-server)
- [Skills System](#skills-system)
  - [Skill Structure](#skill-structure)
  - [Skill Domains](#skill-domains)
  - [Progressive Skill Loading](#progressive-skill-loading)
- [Client Tools](#client-tools)
  - [How Client Tools Work](#how-client-tools-work)
  - [Registering Client Tools in the Frontend](#registering-client-tools-in-the-frontend)
  - [Server-Side Client Tool Handling](#server-side-client-tool-handling)
  - [HITL approval and choice cards](#hitl-approval-and-choice-cards)
- [Chat Sessions & Streaming](#chat-sessions--streaming)
  - [Session Management](#session-management)
  - [SSE Streaming Protocol](#sse-streaming-protocol)
  - [Chat Completion Options](#chat-completion-options)
- [Auto-Summarization](#auto-summarization)
- [Debug Tracing](#debug-tracing)
- [JSON Schema Configuration Forms](#json-schema-configuration-forms)
  - [Overview](#json-schema-form-overview)
  - [How It Works End-to-End](#how-it-works-end-to-end)
  - [Schema Extensions (x-ui-* Tags)](#schema-extensions-x-ui--tags)
  - [UI Schema and Layout](#ui-schema-and-layout)
  - [Custom Widgets](#custom-widgets)
  - [Using JsonSchemaConfigForm in Pages](#using-jsonschemaconfigform-in-pages)
- [Frontend Integration](#frontend-integration)
  - [AIContext](#aicontext)
  - [AIChat Component](#aichat-component)
  - [Page-Level AI Integration](#page-level-ai-integration)
  - [Letting the Chat Control Pages](#letting-the-chat-control-pages)
- [Integration Examples](#integration-examples)
- [Best Practices](#best-practices)

## Overview

EZ-Console provides a flexible AI integration system that allows you to:

- **Connect multiple AI providers**: Built-in OpenAI-compatible, Anthropic, and Gemini providers (via [ez-agent](https://github.com/sven-victor/ez-agent)); extensible to custom providers
- **ez-agent runtime**: Chat completions run on ez-agent (`Agent.Run` / `RunStream`) for the tool loop, session memory, summarization, hooks, and HITL interrupters
- **Server-side tool calling**: Role-authorized toolsets (MCP, utils, custom) plus optional progressive skill–tool binding
- **Client-side tool calling**: Browser-executed `ui_*` tools. Auto tools hand off with `client_tool_pending`; `ui_choose` is a choice card and is not auto-run
- **HITL approval and choice cards**: Web chat pauses for approval-gated tools and `ui_choose`. Callers that do not opt in stay on `auto_reject` and continue without executing those tools
- **Streaming responses**: Real-time SSE chat with content deltas, client-tool handoff, and `hitl_pending` card events
- **Skills system**: Markdown instruction packs (`SKILL.md`) with on-demand `get_skill_content` loading
- **Auto-summarization**: ez-agent memory policies (robust one-shot + segmented fallback, optional offload); an optional summary-purpose model
- **Model purposes**: One enabled model per registered use (page chat, summarization, or a custom key). The organization default model stays the fallback
- **Dual MCP roles**: Consume remote MCP servers as toolsets, and expose authorized tools at `/api/mcp`
- **Multi-tenancy**: Organization-scoped models/toolsets, RBAC tool permissions, companion skills for non-preset toolsets
- **Session management**: DB-backed ez-agent `SessionStore`, auto titles, configurable retention
- **Debug tracing**: Optional global AI trace events (LLM/tool/token/summary) via ez-agent hooks
- **Extensibility**: Factory registration for providers (`aimodel.Provider`) and toolsets

## Architecture

The AI system follows a layered architecture. Chat orchestration is **ez-agent–driven**; console code adapts toolsets, sessions, skills, and SSE to that runtime.

```
┌──────────────────────────────────────────────────────────────┐
│                    Frontend (React)                           │
│  AIContext · AIChat.tsx · registerPageAI (ui_* tools)         │
│                           │ SSE / REST                        │
├───────────────────────────┼──────────────────────────────────┤
│                    API Layer (Gin)                            │
│  pkg/api/ai/   — models, chat sessions (SSE), trace           │
│  pkg/api/system/ — toolsets, skills (+ AI tool bindings)      │
│  pkg/api/mcp/  — Streamable HTTP MCP server (authorized tools)│
├───────────────────────────┼──────────────────────────────────┤
│                   Service Layer                               │
│  AIChatService · AISessionService · AIModelService            │
│  ToolSetService · SkillService · AITraceService               │
├───────────────────────────┼──────────────────────────────────┤
│               AI Client Layer (pkg/clients/ai/)               │
│  ┌────────────────────┐  ┌─────────────────────────────────┐ │
│  │ aimodel.Provider   │  │ ClassicChatClient               │ │
│  │ (OpenAI/Anthropic/ │  │ Exchange / ExchangeStream       │ │
│  │  Gemini factories) │  │  → ez-agent Agent.Run(Stream)   │ │
│  └────────────────────┘  │  toolSetsRegistry · HITL        │ │
│                          │  SessionStore · hooks · summarize│ │
│                          └─────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│  Toolset Layer (pkg/toolset/) + adapters                     │
│  ToolSets map  · MCP · Utils · SkillLoader · SkillDriven     │
│  ClientToolsProxy (`ui`) · BindingAware wrappers             │
└──────────────────────────────────────────────────────────────┘
```

**Chat stream path (production):**

```
POST /api/ai/chat/sessions/:id  (content | client_tool_results | hitl_decisions)
  → PrepareTurn (session decisions, approved execution, orphan repair)
  → CreateSkillLoader(domains+skill_ids+activated)  // always appends core, chat
  → mergeAIChatClientOptions
       GetAuthorizedToolSets (RBAC)
       + skill_loader toolset when skills present
       + RefreshToolSetsEachIteration if system_enable_skill_tool_binding
  → ClassicChatClient.ExchangeStream
       PrepareChatCompletionSkillLoader (metadata / SkillDrivenToolset)
       ez-agent Agent.RunStream
         toolSetsRegistry (live Specs/Lookup)
         UI HITL interrupter · SessionStore · summarize · hooks
         (summarize uses the summary-purpose provider when one is bound)
  → SSE: content | hitl_pending | client_tool_pending | error
     (raw tool_call events are produced internally but not forwarded by the controller)
```

**Permission layers (outer → inner):**

1. Role AI tool permissions (`t_role_ai_tool_permissions`)
2. Toolset `config.disabled_tools` (logical names hidden/blocked)
3. Skill AI tool bindings — only when `system_enable_skill_tool_binding` is on and the request has a skill loader with skills
4. Client tools (`ui_*`) — browser HITL; not subject to role toolset RBAC

**Key concepts:**

- Provider factories return `aimodel.Provider` (ez-agent). `ClassicChatClient` wraps the provider and runs `Exchange` / `ExchangeStream` via ez-agent.
- `ToolSets` is `map[string]ToolSet`. Production map keys are **`{type}{gorm numeric id}`** (e.g. `utils1`, `mcp3`), not the type name alone. Exposed tool names are `{key}_{logicalName}` (e.g. `utils1_now`). See [Tool Name Prefixing](#tool-name-prefixing).
- Skill progressive binding uses `SkillDrivenToolset` when binding is enabled; otherwise skills only inject metadata + `get_skill_content`.
- SSE event types: `content`, `tool_call` (internal), `error`, `client_tool_pending`, `hitl_pending`. Web `StreamChat` runs HITL in `interactive` mode. See [HITL approval and choice cards](#hitl-approval-and-choice-cards).

## AI Models

### Built-in AI Providers

Providers are registered in `pkg/clients/ai/` and create ez-agent `aimodel.Provider` instances. Secrets in config (`api_key`, etc.) are encrypted at rest.

#### OpenAI Provider (`openai`)

Supports any OpenAI-compatible API (OpenAI, Azure OpenAI, local LLMs with OpenAI-compatible endpoints).

Configuration fields (provider `config` JSON):

- `api_key` (required, password): API key
- `model_id` (required, string): Model identifier (e.g. `gpt-4`, `gpt-3.5-turbo`)
- `base_url` (optional, string): Custom endpoint (defaults to OpenAI)
- `organization_id` (optional, string): OpenAI organization ID

#### Anthropic Provider (`anthropic`)

Claude models via the Anthropic API (ez-agent Anthropic package).

- `api_key` (required)
- `model_id` (required) — e.g. `claude-sonnet-4-20250514`
- `base_url` (optional)

#### Gemini Provider (`gemini`)

Google Gemini via the ez-agent Gemini package.

- `api_key` (required)
- `model_id` (required) — e.g. `gemini-2.0-flash`
- `base_url` (optional)

### Model-Level Chat Settings

These fields live on the **`AIModel` row** (`t_ai_models`), not inside provider `config` (legacy `config.system_prompt` / `config.max_tokens` are still read as fallbacks):

| Field | Meaning |
|-------|---------|
| `system_prompt` | Prepended to every conversation (applied via `WithChatModelSystemPrompt`) |
| `max_chat_tokens` | Context window for auto-summarization / token limits; `0` = unset (legacy `config.max_tokens` may apply) |
| `max_chat_iterations` | Max tool-loop turns; `0` = client default (**10**) |

`AIChatService` merges these into chat options before caller overrides (`withAIModelChatTokenAndIterationOptions`).

The conversation model’s `system_prompt` is **not** applied to a separate summary-purpose provider. ez-agent’s summarizer uses its own prompt.

### Model Purposes

A purpose names a **use** of a model (page chat, summarization, a future log-analysis job). It is not a column on `t_ai_models`. One model can serve several purposes. Each organization binds at most one model to each purpose.

| Piece | Where |
|-------|--------|
| Purpose registry | `model.RegisterAIPurpose` in `pkg/model/ai_purpose.go` (init-time, duplicate keys panic) |
| Binding row | `t_ai_model_purpose_bindings` — unique `(organization_id, purpose)`, `model_id` is the model `resource_id` |
| List field | `AIModel.purposes` (`gorm:"-"`) — purpose keys currently bound to that model |

`is_default` is unchanged. It is the organization fallback, not a purpose. `ai_enabled` is still true only when an enabled default model exists. A purpose binding does not replace that check.

#### Builtin purposes

| Key | Constant | When it is used |
|-----|----------|-----------------|
| `chat` | `model.AIPurposeChat` | `POST /api/ai/chat/sessions` with an empty `model_id` |
| `summary` | `model.AIPurposeSummary` | Streaming chat auto-summarization, when a binding should replace the conversation provider |

Both have `Fallback: true`.

#### Resolution

`ResolveAIModel(ctx, organizationID, purpose)`:

1. Registered purpose whose binding points at an **enabled** model → that model.
2. Otherwise, if the purpose sets `Fallback` → the enabled organization default (`GetDefaultAIModel`).
3. Otherwise → error (`unknown AI model purpose`, or no model configured).

Callers that already have a model id do not go through this. In particular:

- A chat session stores `model_id` at creation. Later turns and title generation keep using that id.
- `CreateChatCompletion`, `CreateChatCompletionWithoutToolSets`, and `CreateChatCompletionStream` with an empty `modelID` still call `GetDefaultAIModel`. They do **not** resolve `chat`. The HTTP session-create handler is what resolves `chat` before it writes `session.model_id`.

`ResolveSummaryAIModel` is only for the summarizer, and only when auto-summarization is enabled on a stream:

1. No `summary` binding → keep the conversation model (`nil` result).
2. Binding points at the same enabled model as the conversation → keep the conversation model.
3. Binding points at a different enabled model → that model’s provider (`WithChatSummarizerProvider`). Its `system_prompt`, `max_chat_tokens`, and `max_chat_iterations` are not copied onto the chat.
4. Binding is missing or the model is disabled, and `Fallback` is set → the organization default, unless that is already the conversation model.
5. If the default cannot be loaded, summarization stays on the conversation model so the chat still runs.

A disabled model cannot be newly assigned (`AI model must be enabled`). An existing binding whose model is later disabled falls through as above. Deleting a model that still has a binding is rejected (`AI model is assigned to a purpose and cannot be deleted`). Clear the binding first. The default model still cannot be deleted.

#### HTTP API

| Method | Path | Permission | Body |
|--------|------|------------|------|
| GET | `/api/ai/model-purposes` | `ai:models:view` | — |
| PUT | `/api/ai/model-purposes/:purpose` | `ai:models:update` | `{ "model_id": "<uuid>" }` |

An empty `model_id` deletes the binding. Unknown purpose keys, a missing model, and a disabled model return `E4001`.

Each list item (`service.AIModelPurposeView`):

| Field | Meaning |
|-------|---------|
| `key`, `name`, `description` | Registry entry. `name` / `description` are English; the settings UI prefers `models.purposes.<key>.*` |
| `fallback` | Whether an unbound or unusable assignment uses the default model |
| `model_id`, `model_name`, `model_status` | Current binding. Empty `model_id` means unbound |
| `effective_model_id` | Model that would actually run: the binding when it is enabled, otherwise the default when `fallback` is set |
| `using_fallback` | True when `effective_model_id` is not the enabled binding |

`GET /api/ai/models` includes `purposes: string[]` on each row (registry order, then any unknown leftover keys).

#### Settings UI

**System Settings → AI Models** (`AIModelSettings`):

- **Assign purposes**, next to Debug, opens a modal. One row per registered purpose, with a clearable model select. Only enabled models are selectable. An empty value shows the current default model’s name as the placeholder (`Default: …`). OK saves changed rows only (`PUT` per purpose). Viewers (`ai:models:view`) can open the modal; the selects and OK require `ai:models:update`.
- The model table has a **Purposes** column of read-only tags.
- The default switch label is “Use when no purpose is assigned”.
- Delete of a model that still has purposes is blocked in the UI, and the dialog lists those purposes. Clone does not copy purposes.

Add `models.purposes.<key>.label` and `.description` in `web/src/i18n/en-US/ai.ts` and `web/src/i18n/zh-CN/ai.ts`. Other locales fall back to `en-US`, then to the API `name` / `description`.

#### Registering a purpose

Register from the feature package `init`, the same way toolset types are registered. Do not invent keys in the database; a key with no caller never runs.

```go
func init() {
    model.RegisterAIPurpose(model.AIPurposeDefinition{
        Key:         "log_analysis",
        Name:        "Log analysis",
        Description: "Model used to analyze logs.",
        Fallback:    true,
    })
}
```

Resolve it where the feature runs:

```go
aiModel, err := svc.ResolveAIModel(ctx, organizationID, "log_analysis")
```

The settings modal lists the new row after restart. Ship the i18n keys with the feature. `Fallback: false` means an unbound purpose is an error instead of the organization default — use that only when a silent fallback would be wrong.

### Using AI Models

#### 1. Create an AI Model via API

```http
POST /api/ai/models
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "GPT-4 Model",
  "description": "Production GPT-4 model",
  "provider": "openai",
  "config": {
    "api_key": "sk-...",
    "model_id": "gpt-4",
    "base_url": "https://api.openai.com/v1"
  },
  "system_prompt": "You are a helpful assistant.",
  "max_chat_tokens": 128000,
  "max_chat_iterations": 10,
  "is_default": true
}
```

`is_default` marks the organization fallback used when a purpose is unbound or its model is disabled, and when service helpers are called with an empty `modelID`. It is not itself a purpose. See [Model Purposes](#model-purposes).

#### 2. Using AI Models in Your Code

The typical pattern is to use `AIChatService` which resolves the model, creates the client, and injects authorized toolsets automatically:

```go
package main

import (
    "context"
    "fmt"
    "github.com/sven-victor/ez-console/pkg/service"
    "github.com/sven-victor/ez-console/pkg/clients/ai"
    "github.com/sven-victor/ez-console/pkg/model"
)

func useAIModel(ctx context.Context, svc *service.Service) error {
    organizationID := "org-123"

    messages := []ai.ChatMessage{
        {
            Role:    model.AIChatMessageRoleSystem,
            Content: "You are a helpful assistant.",
        },
        {
            Role:    model.AIChatMessageRoleUser,
            Content: "Hello! How are you?",
        },
    }

    // Non-streaming completion without toolsets
    responses, err := svc.CreateChatCompletionWithoutToolSets(ctx, organizationID, "", messages)
    if err != nil {
        return err
    }
    for _, resp := range responses {
        fmt.Printf("Role: %s, Content: %s\n", resp.Role, resp.Content)
    }

    // Non-streaming completion with toolsets (auto-injects authorized toolsets)
    // Pass nil for skillLoader when skills are not needed
    responses, err = svc.CreateChatCompletion(ctx, organizationID, "", messages, nil)
    if err != nil {
        return err
    }
    for _, resp := range responses {
        fmt.Printf("Role: %s, Content: %s\n", resp.Role, resp.Content)
    }

    return nil
}
```

#### 3. Low-Level Client Usage

If you need direct access to the AI client:

```go
func useLowLevelClient(ctx context.Context) error {
    organizationID := "org-123"

    // Get the default AI model
    aiModelSvc := service.NewAIModelService(ctx, nil)
    aiModel, err := aiModelSvc.GetDefaultAIModel(ctx, organizationID)
    if err != nil {
        return err
    }

    // Get the factory (returns ClassicChatClientFactory)
    factory, exists := ai.GetFactory(aiModel.Provider)
    if !exists {
        return fmt.Errorf("unsupported provider: %s", aiModel.Provider)
    }

    // Create the ClassicChatClient
    client, err := factory.CreateClient(ctx, organizationID, aiModel.Config)
    if err != nil {
        return err
    }

    messages := []ai.ChatMessage{
        {Role: model.AIChatMessageRoleUser, Content: "Tell me a joke"},
    }

    // Exchange: ez-agent agent run (tools, session, summarization via options)
    responses, err := client.Exchange(ctx, messages,
        ai.WithChatMaxIterations(10),
        ai.WithChatMaxTokens(4000),
        ai.WithChatAutoSummarization(true),
    )
    if err != nil {
        return err
    }
    for _, resp := range responses {
        fmt.Printf("Response: %s\n", resp.Content)
    }

    return nil
}
```

#### 4. Streaming Chat Completion

```go
func streamAIChat(ctx context.Context, svc *service.Service) error {
    organizationID := "org-123"

    messages := []ai.ChatMessage{
        {Role: model.AIChatMessageRoleUser, Content: "Tell me a story"},
    }

    // Pass nil for skillLoader when skills are not needed
    stream, err := svc.CreateChatCompletionStream(ctx, organizationID, "", messages, nil)
    if err != nil {
        return err
    }
    defer stream.Close()

    for {
        event, err := stream.Recv(ctx)
        if err != nil {
            if err == io.EOF {
                break
            }
            return err
        }

        switch event.EventType {
        case ai.EventTypeContent:
            fmt.Print(event.Content)
        case ai.EventTypeToolCall:
            for _, toolCall := range event.ToolCalls {
                fmt.Printf("[Tool: %s, Status: %s]\n",
                    toolCall.Function.Name, toolCall.Status)
            }
        case ai.EventTypeClientToolPending:
            fmt.Printf("Waiting for client tools: %v\n", event.ClientToolCalls)
        case ai.EventTypeError:
            fmt.Printf("Error: %s\n", event.Content)
        }
    }
    return nil
}
```

### Registering Custom AI Models

To register a custom provider, implement `AIClientFactory` so `CreateClient` returns an ez-agent `aimodel.Provider`. `ClassicChatClient` then wraps that provider and runs the agent loop for you.

`AIClient` (`Chat` / `ChatStream`) remains the console chat interface. **New providers implement `aimodel.Provider`** (`Complete`, `Stream`, `Caps`, `Name`).

#### Step 1: Implement an ez-agent Provider (or adapter)

```go
package customai

import (
    "context"

    "github.com/sven-victor/ez-agent/event"
    aimodel "github.com/sven-victor/ez-agent/model"
)

// CustomProvider implements aimodel.Provider for your API.
type CustomProvider struct {
    apiKey   string
    endpoint string
    modelID  string
}

func (c *CustomProvider) Name() string { return "custom" }

func (c *CustomProvider) Caps() aimodel.Capabilities {
    return aimodel.Capabilities{ /* fill as appropriate */ }
}

func (c *CustomProvider) Complete(ctx context.Context, req aimodel.Request) (aimodel.Result, error) {
    // Map req to your API; return Result with assistant message / tool calls
    return aimodel.Result{}, nil
}

func (c *CustomProvider) Stream(ctx context.Context, req aimodel.Request, yield func(event.Event) error) (aimodel.Result, error) {
    // Stream deltas via yield(event.ModelDelta{...}); return final Result
    return aimodel.Result{}, nil
}
```

`ClassicChatClient.Exchange` / `ExchangeStream` call ez-agent `Agent.Run` / `RunStream` on top of your provider (tool registry, HITL, session store, summarization, hooks).

#### Step 2: Implement AIClientFactory Interface

```go
package customai

import (
    "context"
    "fmt"

    aimodel "github.com/sven-victor/ez-agent/model"
    "github.com/sven-victor/ez-console/pkg/clients/ai"
    "github.com/sven-victor/ez-console/pkg/util"
)

type CustomAIClientFactory struct{}

func (f *CustomAIClientFactory) GetName() string {
    return "Custom AI"
}

func (f *CustomAIClientFactory) GetDescription() string {
    return "Custom AI provider implementation"
}

func (f *CustomAIClientFactory) GetConfigFields() []util.ConfigField {
    return []util.ConfigField{
        {
            Name:        "api_key",
            DisplayName: "API Key",
            Description: "Your API key",
            Type:        util.FieldTypePassword,
            Required:    true,
        },
        {
            Name:        "endpoint",
            DisplayName: "API Endpoint",
            Description: "API endpoint URL",
            Type:        util.FieldTypeString,
            Required:    true,
            Placeholder: "https://api.example.com/v1",
        },
        {
            Name:        "model_id",
            DisplayName: "Model ID",
            Description: "Model identifier",
            Type:        util.FieldTypeString,
            Required:    true,
        },
    }
}

func (f *CustomAIClientFactory) CreateClient(ctx context.Context, organizationID string, config map[string]interface{}) (aimodel.Provider, error) {
    apiKey, _ := config["api_key"].(string)
    endpoint, _ := config["endpoint"].(string)
    modelID, _ := config["model_id"].(string)

    if apiKey == "" || endpoint == "" || modelID == "" {
        return nil, fmt.Errorf("api_key, endpoint, and model_id are required")
    }

    return &CustomProvider{
        apiKey:   apiKey,
        endpoint: endpoint,
        modelID:  modelID,
    }, nil
}
```

#### Step 3: Register the Factory

```go
package customai

import (
    "github.com/sven-victor/ez-console/pkg/clients/ai"
    "github.com/sven-victor/ez-console/pkg/model"
)

const AIModelProviderCustom model.AIModelProvider = "custom"

func init() {
    if err := ai.RegisterFactory(AIModelProviderCustom, &CustomAIClientFactory{}); err != nil {
        panic(err)
    }
}
```

#### Step 4: Import in Your Main Application

```go
package main

import (
    _ "your-module/customai"  // Import to trigger init()
    "github.com/sven-victor/ez-console/server"
)

func main() {
    server.Start()
}
```

### AIClientFactoryV2 (JSON Schema)

`AIClientFactoryV2` extends `AIClientFactory` by adding a `GetConfigSchema()` method that returns a full JSON Schema (plus an optional UI schema). When a factory implements this interface, the service layer uses the JSON Schema directly for the frontend form; otherwise it falls back to converting the legacy `GetConfigFields()` to JSON Schema via `util.ConfigFieldsToJSONSchema`.

**Interface definition** (`pkg/clients/ai/client.go`):

```go
type AIClientFactoryV2 interface {
    AIClientFactory
    GetConfigSchema() (schema *jsonschema.Schema, uiSchema map[string]any, err error)
}
```

**Why use V2?** The legacy `ConfigField`-based approach supports only flat field lists with limited type/widget options. JSON Schema gives you:

- Struct tag–based schema generation via `jsonschema.Reflect()` — single source of truth between config struct and frontend form.
- Rich validation: `required`, `enum`, `format`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `default`.
- Custom UI extensions via `jsonschema_extras` struct tags (e.g. `x-ui-widget=textarea`, `x-ui-placeholder=...`).
- Conditional fields via `dependencies` / `oneOf`.
- Complex layout via a separate `uiSchema` with grid-based positioning.

#### Implementing AIClientFactoryV2

**Step 1: Define a config struct with `jsonschema` tags**

```go
type OpenAIConfig struct {
    APIKey         string `json:"api_key"          jsonschema:"description=OpenAI API key (encrypted),format=password"`
    ModelID        string `json:"model_id"         jsonschema:"description=OpenAI model ID (e.g.\\, gpt-4\\, gpt-3.5-turbo)"`
    BaseURL        string `json:"base_url,omitempty"         jsonschema:"description=Custom API endpoint URL (optional)"`
    OrganizationID string `json:"organization_id,omitempty"  jsonschema:"description=OpenAI organization ID (optional)"`
}
```

> **Note:** `system_prompt`, `max_chat_tokens`, and `max_chat_iterations` are model-level fields on `AIModel`, not part of the OpenAI provider config schema.

Key struct tag syntax (`github.com/invopop/jsonschema`):

| Tag | Purpose | Example |
|-----|---------|---------|
| `jsonschema:"required"` | Mark field as required | Field appears in `required` array |
| `jsonschema:"description=..."` | Field description | Rendered as help text under the input |
| `jsonschema:"format=password"` | String format | Renders as a password input (`type=password`) |
| `jsonschema:"enum=a,enum=b"` | Enum values | Renders as a select/dropdown |
| `jsonschema:"default=value"` | Default value | Pre-fills the form field |
| `jsonschema_extras:"x-ui-widget=textarea"` | Custom UI extension | Maps to `ui:widget` in RJSF (see [Schema Extensions](#schema-extensions-x-ui--tags)) |
| `jsonschema_extras:"x-ui-placeholder=..."` | Placeholder text | Shown as input placeholder |

**Step 2: Implement GetConfigSchema**

```go
type MyProviderFactory struct{}

func (f *MyProviderFactory) GetConfigSchema() (*jsonschema.Schema, map[string]any, error) {
    schema := jsonschema.Reflect(&OpenAIConfig{})
    // Return nil uiSchema for default layout; or provide a custom one
    return schema, nil, nil
}

// Compile-time interface check
var _ ai.AIClientFactoryV2 = (*MyProviderFactory)(nil)
```

`jsonschema.Reflect()` inspects the struct fields and tags, producing a complete JSON Schema object that the frontend `JsonSchemaConfigForm` can render directly.

**Step 3: Register via RegisterFactoryV2**

```go
func init() {
    ai.RegisterFactoryV2(model.AIModelProviderMyProvider, &MyProviderFactory{})
}
```

`RegisterFactoryV2` is a convenience wrapper around `RegisterFactory` — it stores the factory in the same registry. The difference is at consumption time: `AIModelService.GetAITypeDefinitions` checks if the factory satisfies `AIClientFactoryV2` via type assertion:

```go
if v2, ok := factory.(ai.AIClientFactoryV2); ok {
    schema, uiSchema, err := v2.GetConfigSchema()
    // use JSON Schema directly
} else {
    // fallback: convert GetConfigFields() → JSON Schema
    schema = util.ConfigFieldsToJSONSchema(factory.GetConfigFields())
}
```

The returned `AITypeDefinition` (with `config_schema` and `ui_schema`) is served via `GET /api/ai/models/types` and consumed by the frontend settings page.

#### Keeping GetConfigFields as Fallback

Even when implementing V2, you should still provide `GetConfigFields()` — it serves as documentation and fallback for environments that don't support JSON Schema rendering. The V2 schema takes priority when available.

## Toolsets

Toolsets allow AI models to call external tools and APIs during chat completions. Each toolset is a collection of related tools.

### Tool Name Prefixing

The `ToolSets` type is `map[string]ToolSet`. When tools are exposed to the model, function names are prefixed with the map key:

```
{mapKey}_{logicalToolName}
```

**Production chat** builds map keys as **`{toolsetType}{gorm numeric ID}`** (stable per DB row), for example:

| Map key | Logical tool | Exposed name |
|---------|--------------|--------------|
| `utils1` | `now` | `utils1_now` |
| `mcp3` | `query` | `mcp3_query` |
| `skill_loader` | `get_skill_content` | `skill_loader_get_skill_content` |
| `ui` | (client tools keep `ui_*` names) | `ui_get_page_data` |

RBAC and skill bindings use the **logical** tool name (`now`, `query`, or `*`), not the prefixed name. Role/`toolset_id` references use the toolset **resource UUID** (or type/`*` for skill bindings).

You can also put `disabled_tools: ["sleep"]` in a toolset’s config to hide/block logical tools for that instance.

### Built-in Toolsets

#### 1. Utils Toolset

A simple toolset providing utility functions.

**Available Tools:**

- `now`: Get current time in a specified format (default: RFC3339)
- `sleep`: Sleep for a specified duration (max 60 seconds)
- `random_string`: Generate a random string; parameter `string_length`

**Configuration:** No configuration required.

#### 2. MCP Toolset

Model Context Protocol (MCP) toolset for connecting to MCP-compatible servers.

**Configuration Fields:**

- `endpoint` (required): MCP server endpoint URL
- `protocol` (optional): Transport — **`http`** (Streamable HTTP) or **`sse`** (SSE). The admin form may label SSE as `websocket` in the schema enum historically; runtime accepts `http` and `sse` only.
- `auth_type` (optional): `none`, `basic`, or `bearer`
- `username` / `password` (optional): Basic authentication credentials
- `token` (optional): Bearer token (when `auth_type` is `bearer`)
- `args` (optional): Extra MCP client options as a JSON object. Supported keys:
  - `headers` (or alias `header`): object of HTTP header name → value pairs sent with HTTP/SSE requests
  - `proxy`: proxy URL for HTTP/SSE (`http`, `https`, `socks5`, `socks5h`)
- `disabled_tools` (optional): array of logical tool names to hide from the model
- `approval_tools` (optional): array of logical tool names that require an approval card before they run. Same name shape as `disabled_tools` (before the `{key}_` prefix). See [HITL approval and choice cards](#hitl-approval-and-choice-cards).
- `audit_tools` (optional): array of logical tool names that write an audit log when they execute. Same name shape as `approval_tools`. When the list is non-empty, only those names are audited. When it is empty, audit falls back to `approval_tools`. See [Console as MCP Server](#console-as-mcp-server).

Form-level auth (`username`/`password` or `token`) is applied after `args.headers`, so it overrides an `Authorization` header from `args` when both are set.

**`args` examples:**

```json
{
  "headers": {
    "X-API-Key": "your-api-key",
    "X-Tenant-ID": "tenant-1"
  }
}
```

```json
{
  "proxy": "http://127.0.0.1:7890"
}
```

```json
{
  "headers": {
    "X-Custom-Header": "value"
  },
  "proxy": "socks5://user:pass@127.0.0.1:1080"
}
```

In the admin UI, the Arguments editor exposes these as loadable schema examples.

#### 3. Skill Loader Toolset (Runtime)

An internal toolset injected at runtime when skills are loaded via domains or skill IDs. Not configurable from the admin UI — the production chat handler calls **`SkillService.CreateSkillLoader`** which returns an **`*ai.SkillLoader`**; the skill loader's metadata and `get_skill_content` tool are wired into the chat automatically by `CreateChatCompletionStream` / `CreateChatCompletion`.

**Available Tools:**

- `get_skill_content`: Read the content of a skill by ID, optionally specifying a sub-path. Exposed to the model as **`skill_loader_get_skill_content`** (map key `skill_loader` + tool name).

Production code sets **`skillLoader.OnContentLoaded`** so a successful load updates session **`activated_skill_ids`** (via `AppendSessionActivatedSkill`) when **`system_enable_skill_tool_binding`** is used. See **`usages/16-skills.md`** → *Skills and organization tools loading*.

### Default (preset) toolsets and skills

Besides registering a **factory** with `RegisterToolSet`, the product can declare **preset rows** that are created or reconciled automatically:

- **Per organization**: Each org gets matching **`t_tool_set`** rows for every registered preset toolset (e.g. the built-in **utils** toolset).
- **Global**: Preset **skills** live once in **`t_skill`** (not per org); per-org **AI tool bindings** for those skills are created when missing.

#### When sync runs

- **Server startup**: `Service.SyncPresetResources` runs after the app is up (`server/server.go`). It syncs all preset skills globally, then for **each organization** ensures preset toolsets and default skill bindings exist (`pkg/service/preset_sync.go`).
- **New organization**: After an organization is created, `SyncPresetResourcesForOrganization` runs for that org so preset toolsets and bindings appear without a full restart (`pkg/api/system/organization_controller.go`).

#### How to register presets in code

| API | Purpose |
|-----|---------|
| `toolset.RegisterToolSet` / `RegisterToolSetV2` | Register the type factory. Pass `toolset.DisallowManualCreate()` when extra rows of that type are meaningless (the create form hides the type and `POST /api/system/toolsets` returns `E4001`). Default is manual creation allowed. |
| `preset.RegisterPresetToolSet` / `preset.RegisterPresetTools` | Declare a built-in toolset row (`PresetKey`, `Type`, `Name`, `Description`, optional `DefaultConfig`). Call from `init()` next to `RegisterToolSet` for the same type. |
| `preset.RegisterPresetSkill` | Declare a global preset skill (`PresetKey`, metadata, optional `DefaultBindings` by **toolset type** + tool name or `*`). Call from `init()` (e.g. `pkg/preset/skills_builtin.go`). |

Specs are defined in `pkg/preset/spec.go`; the registry is in `pkg/preset/registry.go`.

#### Shipped defaults (current tree)

1. **Utils toolset (per org)** — registered in `pkg/toolset/utils_toolset.go`:
   - `PresetKey`: `utils`
   - `Type`: `utils`
   - Display name/description: built-in utilities (time, sleep, random string).
   - Rows have **`is_preset = true`**; name, description, type, and missing **DefaultConfig** keys are reconciled on each sync while keeping existing org-specific config values. The type is registered with **`DisallowManualCreate()`**, so the console create form does not offer it and the create API rejects it. In the console you can still **enable or disable** the toolset (status); edit and delete are disabled for preset rows (with explanatory tooltips). The toolset list defaults to user rows; **All toolsets** includes preset rows (`GET /api/system/toolsets?is_preset=false` hides them; omit the query for both).

2. **“Built-in utilities” skill (global)** — registered in `pkg/preset/skills_builtin.go`:
   - `PresetKey`: `builtin-utils`
   - Domain **`core`**, category **`system`**.
   - Default bindings (when **`system_enable_skill_tool_binding`** is used): toolset type **`utils`**, tool **`*`** (all utils tools). Bindings are stored in **`t_skill_ai_tool_bindings`** with **`toolset_id`** set to the **type string** `utils` (the same column also stores real toolset UUIDs for user-defined bindings). Resolution matches by toolset type or resource ID.

Preset skills can be **enabled or disabled** for AI chat via **`PUT /api/system/skills/:id/status`**; disabled skills are not offered in metadata. See [AI Agent Skills](./16-skills.md) → *Default (preset) skills* for model fields, API summary, and console behavior.

#### Extending

Add another `preset.RegisterPresetTools(...)` (or `RegisterPresetToolSet`) in the same `init()` as your `RegisterToolSet`, and/or `RegisterPresetSkill` in a new `init()` file under `pkg/preset/`. Use a unique `PresetKey` per spec. After code changes, deploy/restart so sync runs.

### Companion Skills

Every **non-preset** toolset automatically gets a **companion skill** (org-scoped, `is_preset=true`, `preset_key=toolset:{toolset_resource_id}`):

- Domain **`chat`**, category **`toolset`**
- SKILL.md describes the toolset and its tools
- Default AI tool binding points at that toolset’s resource ID (`tool_name=*`)
- Created/updated on toolset create/update; deleted when the toolset is deleted
- Synced for an org via `ToolSetService.SyncToolsetCompanionSkillsForOrganization`

When skill–tool binding is enabled and the user activates the companion skill via `get_skill_content`, the model receives that toolset’s tools (subject to RBAC). See also [AI Agent Skills](./16-skills.md).

### Using Toolsets

#### 1. Create a Toolset via API

```http
POST /api/system/toolsets
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "MCP Weather Tools",
  "description": "Weather information tools via MCP",
  "type": "mcp",
  "config": {
    "endpoint": "https://mcp-server.example.com",
    "protocol": "http",
    "auth_type": "bearer",
    "token": "your-token-here",
    "args": {
      "headers": {
        "X-Tenant-ID": "tenant-1"
      },
      "proxy": "socks5://127.0.0.1:1080"
    }
  }
}
```

#### 2. Using Toolsets with AI in Code

```go
func useAIWithToolsets(ctx context.Context, svc *service.Service) error {
    organizationID := "org-123"

    messages := []ai.ChatMessage{
        {Role: model.AIChatMessageRoleUser, Content: "What's the current time?"},
    }

    // Option A: Use CreateChatCompletion which auto-injects authorized toolsets
    // Pass nil for skillLoader when skills are not needed.
    // For tool-call audit, ctx must contain "user" (model.User) or "service_account_id".
    responses, err := svc.CreateChatCompletion(ctx, organizationID, "", messages, nil,
        ai.WithChatMaxIterations(10),
    )
    if err != nil {
        return err
    }

    for _, resp := range responses {
        fmt.Printf("Role: %s, Content: %s\n", resp.Role, resp.Content)
    }

    // Option B: Manual toolset injection via provider
    toolSetSvc := service.NewToolSetService()
    toolSets, err := toolSetSvc.GetAuthorizedToolSets(ctx, organizationID)
    if err != nil {
        return err
    }

    responses, err = svc.CreateChatCompletionWithoutToolSets(ctx, organizationID, "", messages,
        ai.WithChatToolSetsProvider(toolset.NewStaticToolSetsProvider(toolSets)),
        ai.WithChatMaxIterations(10),
    )

    return err
}
```

### Registering Custom Toolsets

To create a custom toolset, implement the `ToolSet` and `ToolSetFactory` interfaces.

#### Step 1: Implement ToolSet Interface

```go
package customtoolset

import (
    "context"
    "encoding/json"
    "fmt"

    "github.com/sashabaranov/go-openai"
    "github.com/sashabaranov/go-openai/jsonschema"
    "github.com/sven-victor/ez-console/pkg/toolset"
)

type CustomToolSet struct {
    apiKey   string
    endpoint string
}

func (t *CustomToolSet) GetName() string        { return "custom-toolset" }
func (t *CustomToolSet) GetDescription() string  { return "Custom toolset implementation" }

func (t *CustomToolSet) Validate() error {
    if t.apiKey == "" {
        return fmt.Errorf("api_key is required")
    }
    return nil
}

func (t *CustomToolSet) Test(ctx context.Context) error {
    // Verify connectivity to the external service
    return nil
}

// ListTools returns the tool definitions exposed to the AI model
func (t *CustomToolSet) ListTools(ctx context.Context) ([]openai.Tool, error) {
    return []openai.Tool{
        {
            Type: openai.ToolTypeFunction,
            Function: &openai.FunctionDefinition{
                Name:        "fetch_data",
                Description: "Fetch data from the custom service",
                Parameters: jsonschema.Definition{
                    Type: jsonschema.Object,
                    Properties: map[string]jsonschema.Definition{
                        "query": {
                            Type:        jsonschema.String,
                            Description: "Query string",
                        },
                        "limit": {
                            Type:        jsonschema.Integer,
                            Description: "Maximum number of results",
                        },
                    },
                    Required: []string{"query"},
                },
            },
        },
    }, nil
}

// Call executes a tool by name with JSON parameters
func (t *CustomToolSet) Call(ctx context.Context, name string, parameters string) (string, error) {
    switch name {
    case "fetch_data":
        var params struct {
            Query string `json:"query"`
            Limit int    `json:"limit"`
        }
        if err := json.Unmarshal([]byte(parameters), &params); err != nil {
            return "", fmt.Errorf("failed to parse parameters: %w", err)
        }
        result := fmt.Sprintf("Fetched data for query: %s (limit: %d)", params.Query, params.Limit)
        return result, nil
    default:
        return "", fmt.Errorf("tool %s not found", name)
    }
}
```

#### Step 2: Implement ToolSetFactory Interface

```go
package customtoolset

import (
    "encoding/json"
    "fmt"

    "github.com/sven-victor/ez-console/pkg/toolset"
    "github.com/sven-victor/ez-console/pkg/util"
)

type CustomToolSetFactory struct{}

func (f *CustomToolSetFactory) GetName() string        { return "Custom Toolset" }
func (f *CustomToolSetFactory) GetDescription() string { return "Factory for creating custom toolset instances" }

func (f *CustomToolSetFactory) GetConfigFields() []util.ConfigField {
    return []util.ConfigField{
        {
            Name:        "api_key",
            DisplayName: "API Key",
            Description: "Your API key for the custom service",
            Type:        util.FieldTypePassword,
            Required:    true,
        },
        {
            Name:        "endpoint",
            DisplayName: "Endpoint",
            Description: "Service endpoint URL",
            Type:        util.FieldTypeString,
            Required:    true,
            Placeholder: "https://api.example.com",
        },
    }
}

func (f *CustomToolSetFactory) CreateToolSet(configJSON string) (toolset.ToolSet, error) {
    var config map[string]interface{}
    if err := json.Unmarshal([]byte(configJSON), &config); err != nil {
        return nil, fmt.Errorf("failed to parse config: %w", err)
    }

    apiKey, _ := config["api_key"].(string)
    endpoint, _ := config["endpoint"].(string)
    if apiKey == "" || endpoint == "" {
        return nil, fmt.Errorf("api_key and endpoint are required")
    }

    return &CustomToolSet{apiKey: apiKey, endpoint: endpoint}, nil
}
```

#### Step 3: Register and Import

```go
package customtoolset

import "github.com/sven-victor/ez-console/pkg/toolset"

const ToolSetTypeCustom toolset.ToolSetType = "custom"

func init() {
    if err := toolset.RegisterToolSet(ToolSetTypeCustom, &CustomToolSetFactory{}); err != nil {
        panic(err)
    }
}
```

```go
package main

import (
    _ "your-module/customtoolset"  // Import to trigger init()
    "github.com/sven-victor/ez-console/server"
)

func main() {
    server.Start()
}
```

### ToolSetFactoryV2 (JSON Schema)

`ToolSetFactoryV2` is the toolset equivalent of `AIClientFactoryV2`. It extends `ToolSetFactory` with `GetConfigSchema()` for richer frontend form rendering.

**Interface definition** (`pkg/toolset/toolset.go`):

```go
type ToolSetFactoryV2 interface {
    ToolSetFactory
    GetConfigSchema() (schema *jsonschema.Schema, uiSchema map[string]any, err error)
}
```

#### Implementing ToolSetFactoryV2

**Step 1: Define a config struct with `jsonschema` tags**

The MCP toolset is the canonical example of a V2 implementation with conditional fields and layout:

```go
type MCPToolSetConfig struct {
    Endpoint string                 `json:"endpoint"           jsonschema:"required,description=The endpoint of the MCP server"`
    Protocol string                 `json:"protocol"           jsonschema:"required,description=The protocol of the MCP server,enum=http,enum=sse,default=http"`
    AuthType string                 `json:"auth_type"          jsonschema:"required,description=The authentication type,enum=basic,enum=bearer,default=basic"`
    Username string                 `json:"username,omitempty" jsonschema:"description=The username for the MCP server"`
    Password string                 `json:"password,omitempty" jsonschema:"description=The password for the MCP server,format=password"`
    Token    string                 `json:"token,omitempty"    jsonschema:"description=The bearer token for the MCP server,format=password"`
    Args     map[string]interface{} `json:"args,omitempty"     jsonschema_extras:"x-ui-field=objectEditor"` // headers/header + proxy; see GetConfigSchema examples
}
```

**Step 2: Implement GetConfigSchema with conditional fields and layout**

For simple configs, `jsonschema.Reflect()` alone is sufficient. For advanced scenarios (conditional visibility, grid layout), you can post-process the schema and return a custom `uiSchema`:

```go
func (f *MCPToolSetFactory) GetConfigSchema() (*jsonschema.Schema, map[string]any, error) {
    schema := jsonschema.Reflect(&MCPToolSetConfig{})

    // --- Conditional fields via JSON Schema `dependencies` ---
    // Show username/password when auth_type="basic", token when auth_type="bearer"
    if def, ok := schema.Definitions["MCPToolSetConfig"]; ok {
        authTypeDef, _ := def.Properties.Get("auth_type")
        usernameDef, _ := def.Properties.Get("username")
        passwordDef, _ := def.Properties.Get("password")
        tokenDef, _ := def.Properties.Get("token")

        // Remove from top-level properties (they'll appear conditionally)
        def.Properties.Delete("username")
        def.Properties.Delete("password")
        def.Properties.Delete("token")

        def.Extras["dependencies"] = map[string]*jsonschema.Schema{
            "auth_type": {
                OneOf: []*jsonschema.Schema{
                    {
                        // When auth_type = "basic", show username + password
                        Properties: orderedmap.New[string, *jsonschema.Schema](
                            orderedmap.WithInitialData(
                                orderedmap.Pair[string, *jsonschema.Schema]{
                                    Key: "auth_type", Value: &jsonschema.Schema{Enum: []any{"basic"}},
                                },
                                orderedmap.Pair[string, *jsonschema.Schema]{Key: "username", Value: usernameDef},
                                orderedmap.Pair[string, *jsonschema.Schema]{Key: "password", Value: passwordDef},
                            ),
                        ),
                        Required: []string{"username", "password"},
                    },
                    {
                        // When auth_type = "bearer", show token
                        Properties: orderedmap.New[string, *jsonschema.Schema](
                            orderedmap.WithInitialData(
                                orderedmap.Pair[string, *jsonschema.Schema]{
                                    Key: "auth_type", Value: &jsonschema.Schema{Enum: []any{"bearer"}},
                                },
                                orderedmap.Pair[string, *jsonschema.Schema]{Key: "token", Value: tokenDef},
                            ),
                        ),
                        Required: []string{"token"},
                    },
                },
            },
        }
    }

    // --- UI Schema for grid layout ---
    uiSchema := map[string]any{
        "ui:width": 1024,                   // Modal width hint
        "ui:field": "LayoutGridField",       // Enable grid layout
        "args": map[string]any{
            "ui:field": "objectEditor",      // JSON editor for the args field
        },
        "ui:layoutGrid": map[string]any{
            "ui:row": map[string]any{
                "gutter":    []int{12, 0},
                "children": []map[string]map[string]any{
                    {"ui:col": {"xs": 24, "children": []string{"endpoint"}}},
                    {"ui:col": {"xs": 12, "children": []string{"protocol"}}},
                    {"ui:col": {"xs": 12, "children": []string{"auth_type"}}},
                    {"ui:col": {"xs": 24, "children": []string{"token"}}},
                    {"ui:col": {"xs": 12, "children": []string{"username"}}},
                    {"ui:col": {"xs": 12, "children": []string{"password"}}},
                    {"ui:col": {"xs": 24, "children": []string{"args"}}},
                },
            },
        },
    }
    return schema, uiSchema, nil
}
```

**Step 3: Register via RegisterToolSetV2**

```go
func init() {
    toolset.RegisterToolSetV2(ToolSetTypeMCP, &MCPToolSetFactory{})
}
```

Like AI factories, `RegisterToolSetV2` stores the factory in the same registry. The service layer type-asserts to `ToolSetFactoryV2` at runtime:

```go
// In ToolSetService.GetToolSetTypeDefinitions:
if v2, ok := factory.(toolset.ToolSetFactoryV2); ok {
    schema, uiSchema, err := v2.GetConfigSchema()
    // ...
} else {
    schema = util.ConfigFieldsToJSONSchema(factory.GetConfigFields())
}
```

The returned `ToolSetTypeDefinition` (with `config_schema` and `ui_schema`) is served via `GET /api/system/toolsets/types` and consumed by the frontend toolset settings page.

#### Simple V2 Example (Without Conditional Fields)

For toolsets that don't need conditional logic or custom layout, the implementation is minimal:

```go
type WebhookConfig struct {
    URL     string `json:"url"     jsonschema:"required,description=Webhook endpoint URL"`
    Method  string `json:"method"  jsonschema:"required,description=HTTP method,enum=GET,enum=POST,default=POST"`
    Timeout int    `json:"timeout" jsonschema:"description=Request timeout in seconds,minimum=1,maximum=300,default=30"`
}

type WebhookToolSetFactory struct{}

func (f *WebhookToolSetFactory) GetConfigSchema() (*jsonschema.Schema, map[string]any, error) {
    return jsonschema.Reflect(&WebhookConfig{}), nil, nil
}

var _ toolset.ToolSetFactoryV2 = (*WebhookToolSetFactory)(nil)
```

### RBAC Tool Permissions

Tool access is controlled per-role via `RoleAIToolPermission` rows (`t_role_ai_tool_permissions`). Each record specifies:

- `RoleID`: The role being granted access
- `ToolSetID`: Toolset **resource UUID**, or `"*"` for all toolsets
- `ToolName`: Logical tool name, or `"*"` for all tools in that toolset
- `OrganizationID`: Organization scope

Unique on `(role_id, toolset_id, tool_name)`. Role create/update accepts:

```json
"ai_tool_permissions": [
  { "toolset_id": "<uuid-or-*>", "tools": ["*", "now"] }
]
```

**Resolution notes:**

- Global admin / org admin short-circuit to all tools (`*/*`).
- In multi-org contexts, global (non-admin) AI permissions are ignored for org-scoped chat.
- `ToolSetService.GetAuthorizedToolSets` instantiates enabled toolsets, applies role filters via `filteredToolSet`, applies `disabled_tools`, and uses map keys `{type}{id}`.
- Empty permissions (non-admin) → empty tool map (no organization tools in chat).

Chat production path uses `GetAuthorizedToolSets` plus optional `SkillDrivenToolset` wrapping. `GetAuthorizedToolSetsForChat` / `SkillChatBindingMode` remain available for binding-mode evaluation (see [16-skills.md](./16-skills.md)).

### Console as MCP Server

In addition to the **MCP toolset type** (console as MCP **client**), the console exposes authorized tools as an MCP **server** at **`ANY /api/mcp`** (Streamable HTTP, stateless). Tools are the caller’s RBAC-authorized toolsets for one organization. Implementation: `pkg/api/mcp/mcp_controller.go`.

The server is dual-era. It accepts protocol versions `2026-07-28`, `2025-11-25`, `2025-06-18`, `2025-03-26`, and `2024-11-05`. Legacy clients (`2025-11-25` and earlier) use the `initialize` handshake. `2026-07-28` clients send the protocol version on each request and may call `server/discover` first.

This lets external MCP clients call the same tools the chat agent can use (subject to the caller’s credentials and org scope).

#### Authentication

`/api/mcp` accepts any of these credentials:

- **MCP OAuth bearer token** issued by this console’s MCP authorization server
- **Console login JWT** (`Authorization: Bearer <jwt>`)
- **Service-account Basic Auth**

MCP OAuth access tokens are valid only on `/api/mcp`. They cannot call other `/api` routes. Existing console login OAuth (`/api/oauth/*`) is unchanged.

#### Discovery

MCP clients discover the resource server and authorization server from these public URLs:

- `GET /.well-known/oauth-protected-resource`
- `GET /.well-known/oauth-protected-resource/api/mcp`
- `GET /.well-known/oauth-authorization-server`
- `GET /.well-known/openid-configuration`

The issuer is `server.root_url` when that value is set. Otherwise it is derived from the request scheme and host.

OAuth endpoints:

- Authorize: `GET /api/mcp/oauth/authorize`
- Token: `POST /api/mcp/oauth/token`
- Dynamic client registration: `POST /api/mcp/oauth/register`
- Revoke: `POST /api/mcp/oauth/revoke`
- Consent UI: `/console/mcp/oauth/authorize`

#### Client registration

Phase 1 supports **CIMD** (Client ID Metadata Documents) and **DCR** (Dynamic Client Registration) only. Clients do not need a pre-registered Client ID or Client Secret. The token endpoint authentication method is `none`.

Connect an MCP client such as MCP Inspector to `http://localhost:<port>/api/mcp` with an empty Client ID and Client Secret. The client registers or presents a CIMD URL, then opens the browser for login and consent at `/console/mcp/oauth/authorize`.

Each approval creates a separate MCP grant session. The consent page lists the tools the signed-in user's current roles allow in the selected organization, and every returned tool is selected by default. Approve requires at least one selected tool. After consent, `/api/mcp` exposes only tools that are both on the grant allowlist and still allowed by the user's current roles. Changing the allowlist requires terminating the grant and authorizing again. Tokens issued before this allowlist existed keep the previous role-only behavior.

Profile session management lists console login sessions and MCP grant sessions together. Terminating an MCP session revokes that grant. "Sign out other sessions" asks whether to include MCP sessions; the checkbox starts unchecked.

#### Organization resolution

Each `/api/mcp` request is bound to exactly one organization:

1. If `X-Scope-OrgID` is present, use it.
2. Else if the caller used an MCP OAuth access token, use the organization bound to that token.
3. Else if multi-org is disabled, use `system_default_organization_id`.
4. Else if the caller is an organization service account, use that account’s `organization_id`.
5. Else reject with HTTP 401 and message `Organization not authenticated`.

When `X-Scope-OrgID` is present together with an MCP OAuth token, the header value must equal the token’s organization.

#### Tool-call audit

Inbound `/api/mcp` executions write `mcp:tool:call` audit rows when the audit decision accepts the call. For an MCP toolset, a non-empty `audit_tools` list audits only those names. An empty list falls back to `approval_tools`. Other authorized toolsets are audited when they implement `ShouldAudit`, or else when the current approval decision is yes. Role and OAuth allowlist denials do not write a row. Query the rows on System → Audit Log.

AI chat writes `ai:tool:call` rows for the same decision after a server tool actually runs, including tools that run after HITL approval. HITL reject, auto-reject, `get_skill_content`, `ui_*` client tools, and console toolset test calls do not write these rows.

`StreamChat` attaches the authenticated actor, organization, chat session, IP, and User-Agent before the turn runs. Direct `CreateChatCompletion` and `CreateChatCompletionStream` calls do the same when `ctx` already carries `user` (`model.User`) or `service_account_id`. The organization comes from the method argument, and the chat session comes from `WithChatSession`. A login `session_id` is not used as the chat session. Existing request metadata is preserved. `CreateChatCompletionWithoutToolSets` does not attach this metadata. A context that only has `user_id` is not enough, because the audit row also needs a username.

## Skills System

Skills are markdown-based instruction packs stored on disk that can be injected into the AI context to provide domain-specific knowledge and behavior.

### Skill Structure

Each skill is stored as a directory under the configured `skills_path` (local disk, database, or S3-compatible object storage — see [Distributed Deployment](./19-distributed-deployment.md)), keyed by skill **resource ID**:

```
skills/
├── <skill-resource-id>/
│   ├── SKILL.md         # Primary skill content (or SKILLS.md); YAML frontmatter
│   ├── REFERENCE.md     # Additional .md / .txt files
│   └── resources/
│       └── ...
```

The main file contains YAML frontmatter:

```markdown
---
name: "Database Query Assistant"
description: "Helps users write and optimize SQL queries"
---

# Database Query Assistant

You are a database expert. When the user asks about SQL...
```

Skills are persisted in the database (`model.Skill`) for metadata (name, description, category, domain, **status**, **preset** flags) and on the filesystem for content. See [AI Agent Skills](./16-skills.md) for upload/API details.

**Preset skills** (built-ins synced from `pkg/preset`) are covered under [Default (preset) toolsets and skills](#default-preset-toolsets-and-skills) in this guide and in [AI Agent Skills](./16-skills.md#default-preset-skills).

### Skill Domains

Skills are organized into **domains**. The built-in domain is `"core"`. Additional domains can be registered:

```go
import "github.com/sven-victor/ez-console/pkg/service"

func init() {
    service.RegisterSkillsDomain("analytics")
    service.RegisterSkillsDomain("devops")
}
```

Production chat always appends **`core`** and **`chat`** to request domains (so companion toolset skills in domain `chat` are available). The frontend may still let users select additional domains or specific skills.

### Progressive Skill Loading

When the chat API receives `domains` or `skill_ids`, the backend calls **`SkillService.CreateSkillLoader(ctx, organizationID, domains, skillIDs, activatedSkillIDs)`** which returns an **`*ai.SkillLoader`**. If the loader has skills, the backend uses **progressive loading** instead of dumping all skill content into the context:

1. A concise **metadata table** (ID, name, description, domain) is prepended as a **system** message (generated internally by `SkillLoader.GetMetadata()`).
2. A `get_skill_content` tool is registered under key **`skill_loader`**, exposed to the model as **`skill_loader_get_skill_content`**.
3. The model loads file bodies **on demand**, keeping the initial prompt small.

**Organization tools vs skills:** For both streaming and non-streaming completions, **`CreateChatCompletionStream`** / **`CreateChatCompletion`** accept a `skillLoader *ai.SkillLoader` parameter. When `skillLoader` is non-nil and has skills, and **`system_enable_skill_tool_binding`** is on, `PrepareChatCompletionSkillLoader` wraps the provider in **`SkillDrivenToolset`**: organization tools stay **empty** until **`get_skill_content`** succeeds at least once; bindings are then applied only for **activated** skill IDs stored on **`AIChatSession.activated_skill_ids`**. If `skillLoader` is nil or has no skills, binding being on does **not** hide organization tools (full authorized set). ez-agent’s `toolSetsRegistry` reloads Specs each turn when **`RefreshToolSetsEachIteration`** is set so newly activated skills take effect on the next model call.

**Summarization:** Auto-summary clears **`activated_skill_ids`** and redacts **`get_skill_content`** tool results in the summarizer prompt so large skill bodies are not folded into the summary verbatim.

Authoritative tables and file references: **`usages/16-skills.md`** → *AI Integration* and *Skills and organization tools loading*.

## Client Tools

Client tools allow the AI model to invoke functions that execute **in the user's browser** rather than on the server. This is useful for reading page-specific data, triggering UI actions, or accessing information only available on the client side.

### How Client Tools Work

The client tool flow involves a multi-step handoff between frontend, backend, and AI model:

```
Frontend                    Backend                      AI Model
   │                           │                            │
   │ POST /sessions/:id        │                            │
   │  { content, client_tools }│                            │
   │ ─────────────────────────>│                            │
   │                           │  messages + tools ─────────>│
   │                           │                            │
   │                           │  <── tool_call: ui_xxx ────│
   │                           │                            │
   │  SSE: client_tool_pending │                            │
   │ <─────────────────────────│                            │
   │                           │                            │
   │  (execute tool in browser)│                            │
   │                           │                            │
   │ POST /sessions/:id        │                            │
   │  { client_tool_results }  │                            │
   │ ─────────────────────────>│                            │
   │                           │  messages + results ──────>│
   │                           │                            │
   │  SSE: content stream      │  <── final response ──────│
   │ <─────────────────────────│                            │
```

**Key rules:**

- Client tool names **must** start with the `ui_` prefix.
- Maximum of 20 client tools per request.
- Tool descriptions are limited to 1000 characters.
- Handoff is driven by the ez-agent **HITL interrupter** (see below), not only by the proxy returning an error.
- `ui_choose` and approval-gated server tools wait for a card. Other `ui_*` tools still use the browser handoff below. See [HITL approval and choice cards](#hitl-approval-and-choice-cards).

### Registering Client Tools in the Frontend

Use the `registerPageAI` function from `AIContext` to register page-specific client tools:

```tsx
import { useAI, RegisteredClientTool } from '@/contexts/AIContext';
import { useEffect } from 'react';

function MyPage() {
  const { registerPageAI } = useAI();
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    const unregister = registerPageAI({
      // Ephemeral system prompts visible only to the AI (not persisted)
      ephemeralSystemPrompts: [
        'The user is viewing a data analytics dashboard. Help them interpret the data.',
      ],

      // Automatically creates a ui_get_page_data client tool
      pageData: () => tableData,
      pageDataDescription: 'Returns the current table data displayed on the analytics page.',

      // Additional custom client tools
      tools: [
        {
          name: 'ui_highlight_row',
          description: 'Highlight a specific row in the data table by row index.',
          parameters: {
            type: 'object',
            properties: {
              row_index: { type: 'integer', description: 'Zero-based row index' },
            },
            required: ['row_index'],
          },
          handler: (argsJson: string) => {
            const { row_index } = JSON.parse(argsJson);
            // Perform UI action
            highlightTableRow(row_index);
            return JSON.stringify({ success: true, highlighted_row: row_index });
          },
        },
      ],
    });

    return unregister; // Cleanup on unmount
  }, [registerPageAI, tableData]);

  return <div>...</div>;
}
```

### Server-Side Client Tool Handling

On the backend, `AIChatController.StreamChat`:

1. Validates client tool names match `^ui_[a-zA-Z0-9_]+$` (max 20 tools; description length capped).
2. Converts definitions to `openai.Tool` and injects via `WithChatClientTools`.
3. Tools are registered under map key **`ui`** via `clientToolsProxy` / `toolSetsRegistry`.
4. Sets HITL mode to `interactive`. `CreateChatCompletion` leaves the default `auto_reject`. See [HITL approval and choice cards](#hitl-approval-and-choice-cards).
5. The ez-agent interrupter (`newUIToolInterrupter`) classifies the batch:
   - **interactive**, and every call is a free server tool (not approval-gated, not `ui_*`): the loop runs those tools.
   - **interactive**, with any approval, `ui_choose`, or other `ui_*` call: free server tools run first. If one returns `tool.ErrEndOfChat`, the run ends as described in [Ending the chat from a tool](#ending-the-chat-from-a-tool): the remaining calls are dropped and nothing is handed to the browser. Otherwise those free-tool results are stored and the run interrupts.
   - **auto_reject** (the default): the interrupter lets the loop continue. Gated tools stay uncalled. Each one is answered with a synthetic reject result in the same turn.
6. An interactive interrupt ends the SSE stream with one event. `hitl_pending` when any remaining call is an approval or `ui_choose` card (`hitl_cards`, plus auto `ui_*` calls in `client_tool_calls`). `client_tool_pending` when the remainder is only auto `ui_*` calls. Both end with `ErrClientToolHandoff`. Calls whose names were not declared on this request are still forwarded; the browser answers unknown names with an error result.
7. The browser runs auto `ui_*` tools. `ui_choose` stays on its card. Empty handler results are normalized to `{"ok":true}` because the server rejects empty `content`.
8. The resume POST sends `client_tool_results` and, when cards are pending, `hitl_decisions` for every pending card. `PrepareTurn` writes the tool results. An approved server tool runs there, using the name and arguments stored on the assistant `tool_calls` row.
9. A later turn that has `content` and neither `hitl_decisions` nor `client_tool_results` repairs every unpaired tool call in `PrepareTurn` and marks pending cards `abandoned`. A resume that already carries decisions or client results is left as sent. `SessionStore.Load` still returns mid-HITL history as-is.

### HITL approval and choice cards

One card protocol covers **tool approval** and **A/B/C choice**. Cards render inside the assistant bubble. The web chat is the interactive adapter. Any caller that does not set a mode stays on `auto_reject`.

**Layering:**

| Layer | Owns | Does |
| --- | --- | --- |
| ez-agent interrupter (`buildAgent`) | Stop the loop | In `interactive` mode, runs free server tools, then interrupts on approval, `ui_choose`, and other `ui_*` calls. It never calls a gated tool. |
| Service `PrepareTurn` | Session state | Applies `hitl_decisions`, executes an approved server tool, writes the user reject or choice result, updates `hitl_cards` status, and repairs orphans. The pending snapshot is saved when the stream emits `hitl_pending`. |
| Adapter | Presentation | Web: SSE `hitl_pending`, bubble cards, and a resume POST. The adapter chooses `interactive` or `auto_reject`. |

`PrepareTurn` is the only place that executes `approve`. The chat service builds the HITL catalog (`BuildHITLCatalog` / `WithChatHITLCatalog`) from `approval_tools` / `ApprovalToolNames` on authorized toolsets that do not implement `ShouldApproval`, before the agent runs. Call-time `ShouldApproval` still applies when each tool call is classified.

| Caller | Mode |
| --- | --- |
| `POST /api/ai/chat/sessions/:id` (`StreamChat`) | `interactive` (`WithChatHITLMode`) |
| `CreateChatCompletion` (non-stream) | `auto_reject` (the option is omitted) |
| Any other `Exchange` / `ExchangeStream` that leaves `HITLMode` empty | `auto_reject` |

`ResolveHITLMode` treats only `interactive` as interactive. Every other value, including empty, is `auto_reject`.

#### `interactive`

1. Free server tools in the batch run (no approval gate, and the name does not start with `ui_`).
2. If anything else remains, the run stops. Approval and `ui_choose` calls become `hitl_cards`. Other `ui_*` calls go in `client_tool_calls`. The assistant row keeps its `tool_calls`. The pending card snapshot is saved on that row when `hitl_pending` is emitted.
3. The stream emits `hitl_pending` and ends. Resume with `hitl_decisions` and, when auto `ui_*` tools also ran, `client_tool_results`.

A batch of only auto `ui_*` tools still emits `client_tool_pending` and ends the same way. The browser runs those tools and POSTs `client_tool_results` immediately.

#### `auto_reject`

The HTTP call continues. Gated tools are not executed. For every approval call, `ui_choose` call, and other `ui_*` call in the batch, the loop appends a synthetic `role=tool` result and keeps going. Free server tools still run. The model can recover in the same turn with those tools.

Reject payload (stable for the model):

```json
{"error":"tool call was rejected: this channel cannot prompt the user for confirmation"}
```

`ui_choose` uses that same error object. The payload has no `selected` id.

#### Tool metadata (`x-hitl`)

Approval is tool-level metadata. Keep it off the JSON Schema `parameters` that `ListTools` sends to the model. The provider sees an `openai.Tool` (name, description, parameters). The catalog is built beside that schema.

An in-process toolset opts tools in by implementing `ApprovalToolLister` and returning **logical** names (before the `{key}_` prefix):

```go
func (t *MyToolSet) ApprovalToolNames() []string {
    return []string{"delete_user"}
}
```

An in-process toolset can decide per call by implementing `ApprovalChecker`:

```go
func (t *MyToolSet) ShouldApproval(ctx context.Context, name string, args string) (bool, error) {
    return name == "refund" && refundAmount(args) >= 100, nil
}
```

`name` is logical. `args` is the JSON argument string. If the toolset implements `ShouldApproval`, that result is the only approval decision for the toolset. `ApprovalToolNames` on the same toolset is ignored. `BuildHITLCatalog` does not record those names. Wrappers must remain unwrap-able so chat RBAC and `disabled_tools` still reach the checker.

If `ShouldApproval` returns an error, the tool is not executed and no card is shown. The model receives:

```json
{"error":"tool call was rejected: approval check failed"}
```

MCP toolsets do not implement `ShouldApproval`. Gate MCP tools with `approval_tools` only.

`BuildHITLCatalog` records the exposed name, for example `mcp3_delete_user`, as an approval card. Wrappers must remain unwrap-able so chat RBAC, `disabled_tools`, and allowed-name filters still reach `ApprovalToolNames` on the concrete toolset.

MCP servers are not trusted to declare `x-hitl` on their schemas. Gate those tools with `toolset.config.approval_tools`, the same list shape as `disabled_tools`:

```json
{ "approval_tools": ["delete_user"] }
```

Names are logical. Empty strings are ignored. An MCP tool omitted from the list runs without an approval card.

MCP toolsets can also list `audit_tools`. A non-empty `audit_tools` list audits only those names, independently of `approval_tools`. An empty or missing `audit_tools` list audits a tool only when it is in `approval_tools`. Successful and failed executions that pass this decision write `mcp:tool:call` rows on System → Audit Log. HITL reject and other calls that never execute do not write these rows.

When the catalog entry has no options, the card uses `approve` / "Execute" (`primary: true`) and `reject` / "Don't execute". Entries built from `approval_tools` use those defaults, and the card title is empty. The tool name is still shown on the card. `BuildHITLCatalog` copies the tool's `ListTools` description onto the card when listing succeeds.

#### `ui_choose`

`ui_choose` is a global client tool, registered in `useGlobalAITools` next to `ui_navigate` and `ui_get_current_route`. It is not subject to role toolset RBAC. The catalog always marks it as a choice card.

```json
{
  "name": "ui_choose",
  "description": "Ask the user to pick one option when several valid next actions exist. Do not use this to confirm a tool you can call yourself; call that tool and let approval cards handle confirmation.",
  "parameters": {
    "type": "object",
    "properties": {
      "title": { "type": "string" },
      "description": { "type": "string" },
      "options": {
        "type": "array",
        "minItems": 2,
        "maxItems": 6,
        "items": {
          "type": "object",
          "properties": {
            "id": { "type": "string" },
            "label": { "type": "string" },
            "description": { "type": "string" }
          },
          "required": ["id", "label"]
        }
      }
    },
    "required": ["title", "options"]
  }
}
```

The card reads `title`, `description`, and `options` from the tool arguments and appends `reject` / "Don't execute" when the model left it out. `description` is shown on the card; the raw arguments JSON is not. The tool has no browser side effect. The card protocol handles it. The registered handler, if something calls it directly, returns `{"error":"ui_choose is presented as a chat card and must not be auto-executed"}`.

#### Card snapshot

Cards are stored on the assistant row that owns the `tool_calls`, under `metadata.hitl_cards`. They are not sent to the model. `arguments` is the raw JSON string from the tool call.

```json
{
  "hitl_cards": [
    {
      "tool_call_id": "call_1",
      "kind": "choice",
      "title": "How should I proceed?",
      "description": "The user asked for a next action.",
      "tool_name": "ui_choose",
      "arguments": "{\"title\":\"How should I proceed?\",\"description\":\"The user asked for a next action.\",\"options\":[]}",
      "options": [
        { "id": "A", "label": "Disable the user" },
        { "id": "reject", "label": "Don't execute" }
      ],
      "status": "pending"
    }
  ]
}
```

`kind` is `approval` or `choice`. `status` is `pending`, `decided`, or `abandoned`. A decided card sets `selected_option_id` and keeps the snapshot, so a reload shows "You chose …".

`GET /api/ai/chat/sessions/:sessionId` returns assistant rows that carry `hitl_cards`, including a row whose text is empty, so the same card comes back until the user decides or sends a new message. Loading the session leaves `pending` cards pending.

#### Resume

`POST /api/ai/chat/sessions/:id` accepts decisions on the same body as a normal turn:

```json
{
  "content": "",
  "hitl_decisions": [
    { "tool_call_id": "call_1", "option_id": "B" },
    { "tool_call_id": "call_2", "option_id": "approve" }
  ],
  "client_tool_results": [
    { "tool_call_id": "call_auto", "content": "{\"ok\":true}" }
  ]
}
```

The body must include `content`, `client_tool_results`, or `hitl_decisions` (any non-empty combination). Validation failures from `PrepareTurn` are `E4001`:

- Every `tool_call_id` is a card that is still `pending` on the session. A duplicate id is rejected.
- Every `option_id` is one of that card's `options`.
- The request includes every pending card from the interrupted turn. One POST resumes the whole set.
- `client_tool_results` alone, while cards are still `pending`, is rejected (`pending HITL cards require hitl_decisions`).
- A `client_tool_results` entry whose `tool_call_id` belongs to an approval card is rejected (`client_tool_results cannot satisfy an approval-gated tool`). Approval results come from `hitl_decisions`.
- `approve` runs the persisted tool name and arguments. Arguments in the request body are ignored.

| Decision | Tool result |
| --- | --- |
| `approval` + `approve` | `The user confirmed this tool call.` followed by a newline and the server tool's real output (`PrepareTurn` calls it once). The prefix is present when the approved call fails too. |
| `approval` + `reject` | `{"error":"user rejected the tool call"}` |
| `choice` + an option id | `{"selected":"B","label":"Delete the user"}` |
| `choice` + `reject` | `{"error":"user rejected the choice"}` |

The card is then `decided` with `selected_option_id` set, and a new completion stream starts. The interrupter can pause again if the model asks for another gated tool.

HITL is an extra confirmation. The user must already be allowed to call the tool; `approve` goes through `GetAuthorizedToolSets`. `ui_choose` does not call other tools.

#### Orphan repair

`PrepareTurn` repairs history when the turn has neither `hitl_decisions` nor `client_tool_results`:

- Pending cards on that session become `abandoned`.
- Each unpaired tool call gets a synthetic `role=tool` result **before** the new user message.
- A call that belonged to a pending card uses `{"error":"user continued the conversation without answering the confirmation"}`.
- Any other unpaired call (for example an auto `ui_*` tool that never returned) uses `{"error":"client tool was not executed: the user left the page or the handoff was interrupted"}`.

A resume that includes `hitl_decisions` or `client_tool_results` skips this repair.

#### Web adapter

`hitl_pending` ends the SSE stream. `client_tool_calls` may be empty. `hitl_cards` lists the pending cards:

```json
{
  "event_type": "hitl_pending",
  "message_id": "...",
  "client_tool_calls": [
    { "id": "call_auto", "name": "ui_search_users", "arguments": "{}" }
  ],
  "hitl_cards": [
    {
      "tool_call_id": "call_1",
      "kind": "approval",
      "title": "",
      "tool_name": "mcp3_delete_user",
      "arguments": "{\"id\":\"…\"}",
      "options": [
        { "id": "approve", "label": "Execute", "primary": true },
        { "id": "reject", "label": "Don't execute" }
      ],
      "status": "pending"
    }
  ]
}
```

The chat UI:

- No `hitl_cards`: run `client_tool_calls` and POST `client_tool_results` immediately (`client_tool_pending` behaves this way).
- `hitl_cards` present: run auto `ui_*` calls locally, stash the results, and render the cards in the assistant bubble footer (`HITLCard`). Wait until every pending card has a selection, then send one body with the stashed `client_tool_results` (when any) and `hitl_decisions` for every pending card.
- `ui_choose` is only a card. The handoff skips it.
- A bubble with cards and empty assistant text stays in the list. The blank content shell is hidden; the card is the visible message.
- Pending cards show option buttons (the `primary` option uses the primary button). While the resume is in flight the clicked button loads and the others are disabled. `decided` shows "You chose …". `abandoned` shows "You continued without choosing."

### Ending the chat from a tool

A server tool ends the current agent run by returning [`tool.ErrEndOfChat`](https://github.com/sven-victor/ez-agent) from `Call`. The tool's side effects have already run. Its return text is delivered on `ToolFinished` (status completed) and is not stored as a tool-result message or sent back to the model. The run stops with stop reason `end_of_chat`. The SSE stream ends normally; the client does not receive that sentinel as an assistant error.

If that same model turn also requested approval-gated tools or `ui_*` tools, those calls are not handed onward. Tool calls from that turn that have no stored result are removed from the session.

## Chat Sessions & Streaming

### Session Management

Chat sessions (`model.AIChatSession`) persist the conversation history:


| API Endpoint                             | Method | Description                   |
| ---------------------------------------- | ------ | ----------------------------- |
| `/api/ai/chat/sessions`                  | GET    | List sessions with pagination |
| `/api/ai/chat/sessions`                  | POST   | Create a new session          |
| `/api/ai/chat/sessions/:sessionId`       | GET    | Get session with messages     |
| `/api/ai/chat/sessions/:sessionId`       | POST   | Send message (SSE stream)     |
| `/api/ai/chat/sessions/:sessionId`       | DELETE | Delete session and messages   |
| `/api/ai/chat/sessions/:sessionId/title` | PUT    | Generate/update session title |


**Auto-generated titles:** When the first assistant response is produced for a new session, the backend automatically generates a title using that session’s model in a background goroutine.

**Model selection:** `POST /api/ai/chat/sessions` with an empty `model_id` stores the model from `ResolveAIModel(..., model.AIPurposeChat)` (the `chat` binding, or the organization default). The page chat UI always sends an empty `model_id`. An explicit `model_id` is stored as given. Later messages and the auto title use `session.model_id`; changing the `chat` binding does not retarget sessions that already exist.

**DB-backed session window:** Production chat passes `WithChatSession(sessionID, sessionStore)` so ez-agent persists the effective conversation window via `AISessionService` (`memory.SessionStore`). Summarization updates the window through `ReplaceAll`.

**Session cleanup:** A scheduled job (`ai-chat-session-cleanup`) runs daily and deletes sessions older than the configured retention period (default: 90 days, `task_ai_chat_retention_days` / `model.SettingTaskAIChatRetentionDays`).

**Anonymous sessions:** Sessions created with `anonymous: true` are not listed in the user's session list but still persist messages. Used for programmatic `callAI` invocations from the frontend.

**Write timeout:** The chat controller clears the HTTP write deadline for SSE so long streams are not killed by the default server write timeout.

### SSE Streaming Protocol

The `StreamChat` endpoint uses Server-Sent Events (SSE). Each event is sent as:

```
event: message
data: {"event_type":"content","message_id":"...","content":"Hello","role":"assistant"}
```

**Event types:**


| `event_type`          | Description                                 | Key Fields                               |
| --------------------- | ------------------------------------------- | ---------------------------------------- |
| `content`             | Text content delta                          | `message_id`, `content`, `role`          |
| `tool_call`           | Server-side tool execution status (internal)| `message_id`, `tool_calls` (with status) |
| `client_tool_pending` | Handoff of auto `ui_*` tools when the turn has no cards | `message_id`, `client_tool_calls` |
| `hitl_pending`        | Approval and choice cards, plus any auto `ui_*` calls from the same turn. Ends the stream | `message_id`, `client_tool_calls`, `hitl_cards` |
| `error`               | Error message                               | `content` (error text)                   |

The HTTP controller **skips forwarding** raw `tool_call` events to the browser; clients typically observe tool activity via persisted messages / UI state. `hitl_pending` and `client_tool_pending` both end the stream (`ErrClientToolHandoff`). Card fields are described in [HITL approval and choice cards](#hitl-approval-and-choice-cards).

Domains: the controller always appends **`core`** and **`chat`** to `req.Domains` before creating the skill loader.

`**SendMessageRequest` body:**

```json
{
  "content": "User message text",
  "domains": ["analytics"],
  "skill_ids": ["skill-uuid-1"],
  "ephemeral_system_prompts": ["Extra context for this page"],
  "client_tools": [
    {
      "name": "ui_get_page_data",
      "description": "Returns current page data",
      "parameters": {"type": "object", "properties": {}}
    }
  ],
  "client_tool_results": [
    {
      "tool_call_id": "call_abc123",
      "content": "{\"data\": [...]}"
    }
  ],
  "hitl_decisions": [
    { "tool_call_id": "call_1", "option_id": "approve" }
  ]
}
```

`content`, `client_tool_results`, or `hitl_decisions` must be provided (any non-empty combination). See [HITL approval and choice cards](#hitl-approval-and-choice-cards) for card resume rules.

### Chat Completion Options

The `WithChatOptions` functional options control `Exchange` / `ExchangeStream` (ez-agent agent options):


| Option | Description | Default |
|--------|-------------|---------|
| `WithChatToolSetsProvider(factory)` | Primary toolsets provider (cached by default helpers) | none |
| `WithChatToolSetsProviderChan(fn)` | Wrap/extend the current provider | none |
| `WithChatAppendToolSetsProvider(fn)` | Merge extra toolsets into the current map | none |
| `WithoutChatCompletionToolSets()` | Clear toolsets for this run | — |
| `WithChatRefreshToolSetsEachIteration(bool)` | Reload tool defs before each LLM turn (skill binding) | false |
| `WithChatSkillLoader(loader)` | Attach skill loader for metadata / SkillDriven filtering | none |
| `WithChatMaxIterations(n)` | Max agent turns / tool-loop iterations | **10** |
| `WithChatMaxTokens(n)` | Context / summarization token budget | 0 |
| `WithChatAutoSummarization(bool)` | Enable ez-agent Summarize (+ Segmented) policy | false (chat API sets **true**) |
| `WithChatSummarizerProvider(provider)` | Run that policy on another `aimodel.Provider`. The conversation provider is unchanged. The chat stream sets this from the `summary` purpose when the resolved model differs from the conversation model | conversation provider |
| `WithChatToolResultMaxSize(bytes)` | Offload message bodies larger than this limit via `memory.Offload` | 32KB |
| `WithChatResponseJsonSchema(schema)` | Structured output schema for the agent | none |
| `WithChatClientTools(tools)` | Browser `ui_*` tool definitions | none |
| `WithChatHITLMode(mode)` | `interactive` pauses for approval and choice cards. Any other value is `auto_reject` | `auto_reject`. Web `StreamChat` sets `interactive`. `CreateChatCompletion` leaves the default |
| `WithChatHITLCatalog(catalog)` | Exposed-name catalog from `BuildHITLCatalog` (`{key}_{logical}` approvals plus `ui_choose`) | Chat service builds this from `approval_tools` / `ApprovalToolNames` on toolsets that do not implement `ShouldApproval`. Call-time `ShouldApproval` still applies after the catalog is built |
| `WithChatSession(id, store)` | DB-backed ez-agent session window | none |
| `WithChatModelSystemPrompt(prompt)` | Model-level system prompt | none |
| `WithChatAutoCacheBreakpoint(bool)` | Insert a prompt-cache breakpoint after the model system prompt. Providers that do not support it ignore the marker. The model field `auto_cache_breakpoint` sets this (default true) | true |
| `WithChatEphemeralSystemPrompts([]string)` | Page-only system text (not persisted) | none |
| `WithChatTrace(writer, counter)` | ez-agent hook-based debug tracing | none |
| `WithChatOnSummary(callback)` | After successful LLM summarization (`AfterSummary`) | none |
| `WithChatOnToolCallResultChanged(callback)` | When a tool result is available | none |
| `WithChatOnTokenUsage(callback)` | Token usage stats for the run | none |

> Prefer `WithChatToolSetsProvider(toolset.NewStaticToolSetsProvider(ts))` instead of the removed `WithChatToolSets`.


## Auto-Summarization

When a conversation exceeds the context budget, ez-agent memory policies condense the window. Production chat enables this via `WithChatAutoSummarization(true)` plus model `max_chat_tokens` when set.

`CreateChatCompletionStream` then calls `ResolveSummaryAIModel`. If that returns a model, the stream adds `WithChatSummarizerProvider` for that provider only. The conversation model’s `system_prompt` and token/iteration limits still govern the agent; the summarizer keeps ez-agent’s own summary prompt. With no summary binding, both summarizers keep using the conversation provider, which is the previous behavior. See [Model Purposes](#model-purposes).

### How it works (ez-agent)

With auto-summarization on, `buildAgent` installs a `memory.Summarize` policy:

- **Robust summarizer** — primary one-shot condensation. Uses `SummarizerProvider` when set, otherwise the conversation provider
- **Segmented summarizer** — fallback when one-shot cannot fit the history (same provider choice)
- **KeepRecent / Ratio / ProactiveMaxMessages** — control how aggressively history is trimmed (defaults: keep 10 recent, ratio 0.3, proactive at 80 messages)
- **ProactiveMaxTokens** — when `MaxTokens` (`max_chat_tokens`) is set, proactive threshold is **50%** of that budget
- **Fallback** — hard window of last 10 messages if summarizers fail
- **Offload** — when `ToolResultMaxSize` is set, large message bodies are offloaded to an in-memory blob store before the inner summarize policy

Without auto-summarization, `MaxTokens` may still set `MaxTotalTokens` on run limits, and oversized payloads can still be offloaded.

Legacy `summaryToolSet` (`get_messages` / `save_summary`) remains in the codebase for segmented helpers; the live chat path uses ez-agent’s `SegmentedSummarizer` rather than injecting that toolset into the user-facing agent loop.

**Callbacks:**

- `OnSummary` runs only after **successful** LLM summarization (`AfterSummary` with nil error), not on plain condense/offload `ReplaceAll`.
- Production clears `activated_skill_ids` and skill-loader state on `OnSummary`.
- Skill file bodies are redacted from summarizer input (`RedactGetSkillContentToolResultsForSummary`).

**Oversized tool results:** When `ToolResultMaxSize` is set, message bodies larger than that limit (including tool results) are offloaded by `memory.Offload` before the model sees them.

## Debug Tracing

Global AI debug tracing persists ez-agent hook events when enabled (`ai_debug_enabled`).

| Method | Path | Permission |
|--------|------|------------|
| GET | `/api/ai/trace/status` | `ai:trace:manage` |
| POST | `/api/ai/trace/toggle` | `ai:trace:manage` — body `{ "enabled": true\|false }`; disabling deletes all events |
| GET | `/api/ai/trace/events?trace_id=` | `ai:trace:manage` |
| GET | `/api/ai/trace/events/download?trace_id=` | `ai:trace:manage` |

Event types include: `llm_request`, `llm_response`, `token_usage`, `tool_call`, `tool_result`, `error`, `summary`. Wired via `WithChatTrace` when tracing is on (`AIChatService.appendTraceChatOptionsIfEnabled`).

## JSON Schema Configuration Forms

### Overview {#json-schema-form-overview}

The frontend uses a JSON Schema–driven approach to render configuration forms for AI models and toolsets. Instead of hand-coding form fields for each provider/toolset type, a single `JsonSchemaConfigForm` component (`web/src/components/JsonSchemaConfigForm/index.tsx`) interprets the JSON Schema returned by the backend and dynamically generates the form.

This is built on top of [React JSON Schema Form (RJSF)](https://rjsf-team.github.io/react-jsonschema-form/) with the Ant Design theme (`@rjsf/antd`) and the AJV8 validator (`@rjsf/validator-ajv8`).

### How It Works End-to-End

```
Backend Factory                    API Response                   Frontend Form
┌──────────────────┐     ┌────────────────────────────┐     ┌──────────────────────┐
│ GetConfigSchema() │────>│ GET /api/ai/models/types    │────>│ JsonSchemaConfigForm │
│   or              │     │ GET /api/system/toolsets/   │     │   schema={...}       │
│ GetConfigFields() │     │          types              │     │   uiSchema={...}     │
│ → ConfigFieldsTo  │     │                            │     │   value={config}     │
│   JSONSchema()    │     │ Returns:                   │     │   onChange={fn}      │
│                  │     │   config_schema: {...}      │     │                      │
│                  │     │   ui_schema: {...}          │     │                      │
└──────────────────┘     └────────────────────────────┘     └──────────────────────┘
```

1. **Backend**: Each factory provides a JSON Schema via `GetConfigSchema()` (V2) or `GetConfigFields()` (V1, auto-converted via `util.ConfigFieldsToJSONSchema`).
2. **API**: The service layer returns `config_schema` and `ui_schema` as part of `AITypeDefinition` or `ToolSetTypeDefinition`.
3. **Frontend**: The settings page fetches type definitions, selects the active type, and passes `config_schema` + `ui_schema` to `JsonSchemaConfigForm`.

### Schema Extensions (x-ui-* Tags)

The backend can embed UI hints directly in the JSON Schema via `x-ui-*` properties (set through `jsonschema_extras` struct tags). The frontend `buildUiSchema()` function automatically converts these to RJSF `ui:*` entries:

```
Backend struct tag                          → JSON Schema property    → RJSF uiSchema
jsonschema_extras:"x-ui-widget=textarea"    → "x-ui-widget": "textarea" → "ui:widget": "textarea"
jsonschema_extras:"x-ui-placeholder=..."    → "x-ui-placeholder": "..." → "ui:placeholder": "..."
jsonschema_extras:"x-ui-field=objectEditor" → "x-ui-field": "objectEditor" → "ui:field": "objectEditor"
```

The `buildUiSchema()` function (`web/src/components/JsonSchemaConfigForm/index.tsx`) walks the entire schema tree (including `$ref` definitions, `dependencies`, `oneOf`, `anyOf`, `allOf`) and extracts all `x-ui-*` keys:

```typescript
function walk(node: any): any {
  const ui: any = {};
  Object.keys(node).forEach(key => {
    if (key.startsWith("x-ui-")) {
      ui[`ui:${key.slice(5)}`] = node[key];
    }
  });
  // Also handles x-hidden → ui:widget="hidden"
  // and x-disabled → ui:disabled=true
  // Recurses into properties, dependencies, oneOf, etc.
  return ui;
}
```

**Supported `x-ui-*` extensions:**

| Extension | Mapped to | Effect |
|-----------|-----------|--------|
| `x-ui-widget` | `ui:widget` | Override the default widget (e.g. `textarea`, `hidden`, `treeSelect`) |
| `x-ui-field` | `ui:field` | Override the default field renderer (e.g. `objectEditor` for JSON editor) |
| `x-ui-placeholder` | `ui:placeholder` | Input placeholder text |
| `x-ui-col-xs` | `ui:col-xs` | Column span in grid layout (Ant Design grid system, out of 24) |
| `x-ui-load-on-open` | `ui:load-on-open` | RemoteSelect only. `true` fetches options when the dropdown opens. Default loads as soon as the field is ready. `ui:options.loadOnOpen` overrides this |
| `x-hidden` | `ui:widget=hidden` | Hide the field entirely |
| `x-disabled` | `ui:disabled=true` | Disable the field |

Additionally, `configFieldToPropertySchema()` (`pkg/util/config_schema.go`) maps legacy `ConfigField` types to `x-ui-*` properties when converting V1 fields:

| FieldType | Schema mapping |
|-----------|---------------|
| `password` | `type: "string"`, `format: "password"` |
| `select` with `DataSource` | `type: "string"`, `x-ui-widget: "remoteSelect"` or `"toolsetsSelect"`, plus `x-data-source` |
| `object` | `type: "object"`, `x-ui-widget: "objectEditor"` |

### UI Schema and Layout

The `uiSchema` is a separate object (independent from the JSON Schema) that controls form layout and field-level rendering. It is returned as the second value from `GetConfigSchema()`.

#### Merging Strategy

The frontend merges the auto-generated UI schema (from `x-ui-*` extensions) with the explicitly provided `uiSchema`:

```typescript
const mergedUiSchema = useMemo(() => {
  const autoUi = buildUiSchema(schema);  // Extract x-ui-* from schema
  return {
    ...autoUi,    // Auto-generated from schema extensions
    ...uiSchema,  // Explicit overrides from backend
  };
}, [schema, uiSchema]);
```

Explicit `uiSchema` values take precedence over auto-generated ones.

#### Grid Layout

For complex forms, use the `LayoutGridField` to arrange fields in a responsive grid (based on Ant Design's 24-column grid):

```go
uiSchema := map[string]any{
    "ui:width": 1024,               // Hint: modal width in pixels
    "ui:field": "LayoutGridField",   // Enable grid layout for the root object
    "ui:layoutGrid": map[string]any{
        "ui:row": map[string]any{
            "gutter": []int{12, 0},  // Horizontal and vertical gutter
            "children": []map[string]map[string]any{
                // Full-width field
                {"ui:col": {"xs": 24, "children": []string{"endpoint"}}},
                // Two half-width fields side by side
                {"ui:col": {"xs": 12, "children": []string{"protocol"}}},
                {"ui:col": {"xs": 12, "children": []string{"auth_type"}}},
                // Conditional fields (still in the grid)
                {"ui:col": {"xs": 24, "children": []string{"token"}}},
                {"ui:col": {"xs": 12, "children": []string{"username"}}},
                {"ui:col": {"xs": 12, "children": []string{"password"}}},
                // JSON editor, full width
                {"ui:col": {"xs": 24, "children": []string{"args"}}},
            },
        },
    },
}
```

The `xs` value is the column span (out of 24). Common patterns:

| `xs` value | Effective width | Use case |
|-----------|-----------------|----------|
| `24` | Full width | Long inputs, textareas, JSON editors |
| `12` | Half width | Side-by-side fields |
| `8` | One-third width | Triple-column layouts |
| `6` | One-quarter width | Dense forms |

The `ui:width` property is consumed by the frontend modal to set the dialog width (e.g. `width={currentTypeDefinition?.ui_schema?.['ui:width'] || 600}`), keeping the form layout consistent.

#### Conditional Fields via Dependencies

JSON Schema `dependencies` with `oneOf` enables showing/hiding fields based on another field's value. When `auth_type` is `"basic"`, the `username` and `password` fields appear; when `"bearer"`, the `token` field appears:

```json
{
  "dependencies": {
    "auth_type": {
      "oneOf": [
        {
          "properties": {
            "auth_type": { "enum": ["basic"] },
            "username": { "type": "string", "description": "..." },
            "password": { "type": "string", "format": "password" }
          },
          "required": ["username", "password"]
        },
        {
          "properties": {
            "auth_type": { "enum": ["bearer"] },
            "token": { "type": "string", "format": "password" }
          },
          "required": ["token"]
        }
      ]
    }
  }
}
```

RJSF handles the conditional rendering automatically — dependent fields appear/disappear as the user changes `auth_type`.

### Custom Widgets

`JsonSchemaConfigForm` registers several custom widgets and fields:

#### ObjectEditor (`ui:field = "objectEditor"`)

Renders a CodeMirror-based JSON editor for `object`-typed fields. Useful for arbitrary key-value configurations:

```go
// Backend: mark a map field as objectEditor
Args map[string]interface{} `json:"args,omitempty" jsonschema_extras:"x-ui-field=objectEditor"`
```

The editor supports:
- Syntax-highlighted JSON editing
- Live JSON validation with error display
- Schema `examples` dropdown (top-right corner) for pre-filling templates
- Auto-sync with parent form state

#### RemoteSelect (`ui:widget = "remoteSelect"`)

A searchable `Select` that loads options from `x-data-source`. A string field is a single select. A `[]string` field with `uniqueItems=true` and the same widget is a multi-select: RJSF renders an array that carries `ui:widget` as one dropdown, stores a `string[]`, and collapses overflow tags with `maxTagCount="responsive"`.

Legacy `FieldTypeSelect` plus `DataSource` still produces a single string. Multi-select is declared on the JSON Schema (V2) field:

```go
OwnerUser string `json:"owner_user,omitempty" jsonschema:"title=Owner user" jsonschema_extras:"x-ui-widget=remoteSelect"`

LinkedToolset []string `json:"linked_toolset,omitempty" jsonschema:"uniqueItems=true,title=Linked toolsets" jsonschema_extras:"x-ui-widget=toolsetsSelect"`
```

`annotateDataSource` (or `ConfigField.DataSource` for a single select) attaches `x-data-source`. The widget merges query parameters in this order: defaults `current=1` and `page_size=20`, then `params`, then `filter`, then the search box. Later keys replace earlier ones.

| `x-data-source` field | Role |
|-----------|------|
| `type` | `"api"` calls `url`. `"toolsets"` calls `GET /api/system/toolsets`. |
| `url`, `method` | Used when `type` is `"api"`. A path starting with `/` goes through the app client; any other URL uses axios. The body may be an array or `{ "data": [] }`. |
| `label_key`, `value_key` | Option label and stored value. Toolset lists fall back to `name` and `id`. |
| `params` | Extra query parameters, such as `current` and `page_size`. |
| `filter` | Fixed query parameters. Toolset type uses the list parameter `type`, for example `{"type": "utils"}` → `GET /api/system/toolsets?type=utils`. User status uses `{"status": "normal"}`. |
| `search_key` | Query parameter that receives the search text. Defaults to `search`. The user list uses `keywords`. |
| `cache_ttl` | Cache and freshness time in seconds. The cache key includes `type`, method, URL, and the full query, so a different filter or keyword does not reuse another result. |
| `load_on_open` | When `true`, options are requested the first time the dropdown opens. Default `false` loads as soon as the field is ready. `ui:options.loadOnOpen` and `x-ui-load-on-open` override this value. |

The dropdown does not filter the current page locally. With `load_on_open` (or `ui:options.loadOnOpen` / `x-ui-load-on-open`), options are requested when the dropdown opens. Otherwise they load as soon as the field is ready. A successful response stays fresh for `cache_ttl` seconds (`0` means the rest of the form session) and is not requested again; a failed response is not cached, so the next open tries again. Opening the dropdown while that request is still running does not start another one. Typing waits 300ms, then refetches. Closing the dropdown clears the keyword. A selected value that is absent from the current page keeps the last label seen in this session; until a response includes it, the control shows the raw id.

```go
// Single user select with remote search.
annotateDataSource(def, "owner_user", map[string]any{
    "type":       "api",
    "url":        "/api/authorization/users",
    "method":     "GET",
    "label_key":  "username",
    "value_key":  "id",
    "search_key": "keywords",
    "cache":      true,
    "cache_ttl":  60,
    "params":     map[string]any{"current": 1, "page_size": 20},
})

// Multi-select limited to utils toolsets.
annotateDataSource(def, "linked_toolset", map[string]any{
    "type":       "toolsets",
    "label_key":  "name",
    "value_key":  "id",
    "search_key": "search",
    "cache":      true,
    "cache_ttl":  60,
    "filter":     map[string]any{"type": "utils"},
    "params":     map[string]any{"current": 1, "page_size": 20},
})
```

The same `DataSource` fields work on a legacy single select:

```go
{
    Name: "webhook_id",
    Type: util.FieldTypeSelect,
    DataSource: &util.DataSource{
        Type:      util.DataSourceTypeAPI,
        URL:       "/api/webhooks",
        Method:    "GET",
        LabelKey:  "name",
        ValueKey:  "resource_id",
        SearchKey: "search",
        Filter:    map[string]interface{}{"status": "active"},
        Cache:     true,
        CacheTTL:  60,
    },
}
```

#### ToolsetsSelect (`ui:widget = "toolsetsSelect"`)

`ToolsetsSelect` is `RemoteSelect` with `x-data-source.type` forced to `"toolsets"`. Filtering, search, paging, and multi-select behave as above. `GET /api/system/toolsets` accepts `type` (toolset type) and `search` (keyword). Set `filter` to `{"type": "utils"}` to list only the utils toolset, and set `search_key` to `"search"`.

#### TreeSelect (`ui:widget = "treeSelect"`)

A tree dropdown whose options are embedded in the field schema. The widget does not fetch options. `x-tree-options` supplies the tree, and `enum` lists every selectable value so JSON Schema validation still applies. A disabled node stays in the tree and is omitted from `enum`.

A string field stores one leaf value. A `[]string` field with `uniqueItems=true` stores leaf values. A parent stands for its leaves: checking Platform stores `["api", "worker"]`, and `platform` itself is not written. `enum` lists only those leaves, so a parent value does not pass validation. Labels and paths are not stored.

```json
{
  "type": "string",
  "title": "Service node",
  "enum": ["api", "worker", "postgres", "cache"],
  "x-ui-widget": "treeSelect",
  "x-tree-options": [
    {
      "value": "platform",
      "label": "Platform",
      "children": [
        { "value": "api", "label": "API" },
        { "value": "worker", "label": "Worker" }
      ]
    },
    {
      "value": "data",
      "label": "Data",
      "disabled": true,
      "children": [
        { "value": "postgres", "label": "Postgres" },
        { "value": "cache", "label": "Cache" }
      ]
    }
  ]
}
```

Selecting API stores `"api"`. Checking Platform stores `["api", "worker"]`. Data cannot be selected. A multi-select with Platform and Postgres checked stores `["api", "worker", "postgres"]`. A single select can only choose a leaf, so Platform is disabled there. Clearing a single select removes the value. Clearing a multi-select stores `[]`.

Struct tags cannot express a nested tree. Declare `x-ui-widget=treeSelect` on the field, then attach `x-tree-options` and the matching `enum` while building the schema. For an array field, put `enum` on `items` and put `x-tree-options` on the array property:

```go
ServiceNode string `json:"service_node,omitempty" jsonschema:"title=Service node" jsonschema_extras:"x-ui-widget=treeSelect"`

ServiceNodes []string `json:"service_nodes,omitempty" jsonschema:"uniqueItems=true,title=Service nodes" jsonschema_extras:"x-ui-widget=treeSelect"`
```

```go
prop.Extras["x-ui-widget"] = "treeSelect"
prop.Extras["x-tree-options"] = []map[string]any{
    {
        "value": "platform",
        "label": "Platform",
        "children": []map[string]any{
            {"value": "api", "label": "API"},
            {"value": "worker", "label": "Worker"},
        },
    },
    {
        "value":    "data",
        "label":    "Data",
        "disabled": true,
        "children": []map[string]any{
            {"value": "postgres", "label": "Postgres"},
            {"value": "cache", "label": "Cache"},
        },
    },
}
// String field. Parents are omitted because they are not stored values.
prop.Enum = []any{"api", "worker", "postgres", "cache"}
// []string field: set Items.Enum to the same list instead of prop.Enum.
```

The dropdown filters locally on the node label. The local complex toolset fixture demonstrates both fields as `service_node` and `service_nodes`.

### Using JsonSchemaConfigForm in Pages

#### Basic Usage (AI Model Settings)

```tsx
import { JsonSchemaConfigForm } from '@/components/JsonSchemaConfigForm';

// In your settings page:
const currentProviderDefinition = typeDefinitions?.find(
  (td) => td.provider === selectedProvider
);

// Inside Ant Design Form:
<Form.Item name={['config']}>
  <JsonSchemaConfigForm
    schema={currentProviderDefinition.config_schema}
  />
</Form.Item>
```

The `value` and `onChange` props are automatically wired by Ant Design's `Form.Item` via `name={['config']}`.

#### With UI Schema and Validation (Toolset Settings)

```tsx
import { JsonSchemaConfigFormItem } from '@/components/JsonSchemaConfigForm';

const currentTypeDefinition = typeDefinitions?.find(
  (td) => td.tool_set_type === selectedType
);

// Modal with dynamic width from ui_schema
<Modal width={currentTypeDefinition?.ui_schema?.['ui:width'] || 600}>
  <Form form={form} layout="vertical" onFinish={handleSubmit}>
    {/* Other fields: name, description, type... */}

    <JsonSchemaConfigFormItem
      name="config"
      schema={currentTypeDefinition?.config_schema}
      uiSchema={currentTypeDefinition?.ui_schema}
    />
  </Form>
</Modal>
```

`JsonSchemaConfigFormItem` wraps `JsonSchemaConfigForm` in an `AntForm.Item` with built-in validation — on form submit, it validates the config data against the JSON Schema and shows errors inline.

#### Component Props Reference

| Prop | Type | Description |
|------|------|-------------|
| `schema` | `RJSFSchema` | JSON Schema for the config object |
| `value` | `Record<string, unknown>` | Current config values (provided by Form.Item) |
| `onChange` | `(config) => void` | Change handler (provided by Form.Item) |
| `uiSchema` | `Record<string, unknown>` | Optional RJSF UI schema for layout/widget overrides |
| `disabled` | `boolean` | Disable all fields (default: `false`) |
| `formRef` | `React.Ref` | Ref for imperative validation via `formRef.validate()` |

## Frontend Integration

### AIContext

The `AIContext` (`web/src/contexts/AIContext.tsx`) provides global AI state management:

```tsx
interface AIContextType {
  // Layout
  layout: 'classic' | 'sidebar' | 'float-sidebar';
  setLayout: (layout: 'classic' | 'sidebar' | 'float-sidebar') => void;
  visible: boolean;
  setVisible: (visible: boolean) => void;

  // Conversations
  conversations: API.AIChatSession[] | undefined;
  activeConversationKey: string | undefined;
  setActiveConversationKey: (key: string) => void;
  fetchConversations: () => Promise<API.AIChatSession[]>;

  // Programmatic AI invocation
  callAI: (message: string, options?: API.SimpleChatMessage[] | CallAIOptions) => void;
  onCallAI: (callback: ...) => void;

  // Page-level AI context
  ephemeralSystemPrompts: string[];
  clientTools: RegisteredClientTool[];            // global + page tools, merged
  registerPageAI: (opts: PageAIOptions) => () => void;
  resetPageAIContext: () => void;                 // clears only registrations from other routes

  // Global tools and synchronous accessors (used by the chat and ui_navigate)
  registerGlobalAI: (opts: GlobalAIOptions | ((ori: GlobalAIOptions) => GlobalAIOptions)) => () => void;
  getClientTools: () => RegisteredClientTool[];
  getEphemeralSystemPrompts: () => string[];
  waitForPageAI: (timeoutMs?: number) => Promise<boolean>;
}
```

```tsx
interface CallAIOptions {
  messages?: API.SimpleChatMessage[]; // persisted only when a session is created
  domains?: string[];                 // sent with this turn and selected in the UI
  newSession?: boolean;               // default true; false reuses the active session
}
```

`messages` is stored only when `callAI` creates a session. With `newSession: false` and an active session, the message is appended to that session and `messages` is ignored. If no session is active, one is still created.

**Usage in components:**

```tsx
import { useAI } from '@/contexts/AIContext';

function MyComponent() {
  const { callAI, setVisible, registerPageAI } = useAI();

  // Open AI chat with a prefilled message and persisted context
  const askAI = () => {
    callAI('Analyze this data', [
      { role: 'prompt', content: 'Here is my dataset...' },
    ]);
  };

  // Reuse the active session and select a skill domain for this turn
  const askInDomain = () => {
    callAI('Analyze this alert', {
      domains: ['analytics'],
      newSession: false,
    });
  };

  return <Button onClick={askAI}>Ask AI</Button>;
}
```

### AIChat Component

The `AIChat` component (`web/src/components/AIChat.tsx`) provides the full chat interface using the `@ant-design/x` component library:

**Key features:**

- **Layout modes**: Classic (sidebar + chat), Sidebar (compact), Float-sidebar (overlay)
- **Conversation management**: Create, delete, rename, switch between conversations
- **Streaming**: Real-time message rendering via `@ant-design/x-sdk`'s `useXChat` hook
- **Rich content**: Markdown rendering with code highlighting and Mermaid diagram support
- **Skill selection**: Users can pick skill domains or specific skills via a select dropdown. `defaultSkillDomains` pre-selects domains; when it is omitted the client sends `domains: []`
- **Client tool handling**: Dispatches auto `ui_*` calls to registered handlers. Approval and `ui_choose` cards render in the assistant bubble; see [HITL approval and choice cards](#hitl-approval-and-choice-cards)

**SSE stream handling** is managed by a custom `AIProvider` class (extending `AbstractChatProvider` from `@ant-design/x-sdk`) that:

1. Parses SSE events from the `ChatStreamEvent` JSON format.
2. Accumulates content deltas per `message_id`.
3. Detects `client_tool_pending` and `hitl_pending`. Auto calls land on `pendingClientToolCalls`. Cards land on `hitlCards`.
4. A `useEffect` hook watches for completed requests. With no pending cards it dispatches auto tools through `handleClientToolHandoff`. With pending cards it stashes those auto-tool results and waits until every card is selected, then sends one resume body.

**Customization via props:**

```tsx
interface AIChatProps {
  bubble?: {
    contentRender?: (content: string) => React.ReactNode;
    footerRender?: (message: MessageInfo<ChatStreamMessage>) => React.ReactNode;
    components?: XMarkdownProps['components'];
  };
  /** Custom AI float button icon. */
  floatButtonIcon?: React.ReactNode;
  /**
   * Host-level system prompts sent on every request as ephemeral_system_prompts
   * (not persisted). Merged with page-level prompts from registerPageAI.
   */
  ephemeralSystemPrompts?: string[];
  /**
   * Host-level client tools available on every page (names must start with
   * "ui_"). A page tool with the same name overrides a host tool.
   */
  clientTools?: RegisteredClientTool[];
  /**
   * Skill domains selected when the chat opens. Omit this (or pass []) to send
   * domains as an empty list. The backend still appends core and chat.
   */
  defaultSkillDomains?: string[];
}
```

Pass these through `EZApp`'s `aiChatProps`:

```tsx
<EZApp
  aiChatProps={{
    ephemeralSystemPrompts: [
      'You are assisting operators of this console.',
    ],
    clientTools: [{
      name: 'ui_open_help_center',
      description: 'Open the help center in a new browser tab.',
      parameters: { type: 'object', properties: {}, required: [] },
      handler: () => { window.open('https://help.example.com', '_blank'); return JSON.stringify({ ok: true }); },
    }],
    defaultSkillDomains: ['analytics'],
  }}
/>
```

`ephemeralSystemPrompts` and `clientTools` from `aiChatProps` are registered app-wide through `registerGlobalAI` (see below), so they behave exactly like tools registered by the layout. Keep `clientTools` referentially stable (define it outside the component or memoize it) to avoid re-registering on every render.

When `defaultSkillDomains` is omitted, chat requests include `"domains": []`. Users can still toggle domains and individual skills in the sender. Prompt order on each request: the layout's route prompt, host prompts, then prompts registered by the current page.

### Page-Level AI Integration

The `registerPageAI` function from `AIContext` supports three types of page-level integration:

**1. Ephemeral System Prompts:**
Temporary system instructions that are included in every chat request while the page is active. Not persisted to the database.

```tsx
registerPageAI({
  ephemeralSystemPrompts: [
    'The user is on the user management page. They may ask about user roles and permissions.',
  ],
});
```

**2. Page Data (automatic `ui_get_page_data` tool):**
When `pageData` is provided (as a value, string, or getter function), a built-in `ui_get_page_data` client tool is automatically registered. The AI can call it to retrieve the current page state.

```tsx
registerPageAI({
  pageData: () => ({ users: filteredUsers, filters: currentFilters }),
  pageDataDescription: 'Returns the filtered user list and active filters from the user management table.',
});
```

**3. Custom Client Tools:**
Register arbitrary browser-side tools with JSON Schema parameters:

```tsx
registerPageAI({
  tools: [{
    name: 'ui_apply_filter',
    description: 'Apply a filter to the user table',
    parameters: {
      type: 'object',
      properties: {
        column: { type: 'string', enum: ['name', 'email', 'role'] },
        value: { type: 'string' },
      },
      required: ['column', 'value'],
    },
    handler: async (argsJson) => {
      const { column, value } = JSON.parse(argsJson);
      applyFilter(column, value);
      return JSON.stringify({ success: true, applied: { column, value } });
    },
  }],
});
```

### Letting the Chat Control Pages

Client tools are the mechanism for "the AI operates the UI". Two layers are combined on every request:

| Layer | Registered by | Lifetime | Examples |
| ----- | ------------- | -------- | -------- |
| Global | `Layout` via `useGlobalAITools`, and the host via `aiChatProps` — both call `registerGlobalAI` | Whole app session | route prompt, `ui_get_current_route`, `ui_navigate`, host tools |
| Page | The current page via `registerPageAI` | While the page is mounted | `ui_get_page_data`, `ui_search_users`, `ui_open_user` |

`AIContext.clientTools` is the merge of both (a page tool overrides a global tool of the same name); `ephemeralSystemPrompts` is global prompts in registration order followed by page prompts. The chat reads both through `getClientTools()` / `getEphemeralSystemPrompts()` at send time, not from a render snapshot, so context published by a page that was just opened reaches the model on the very next request.

**How the model knows which pages exist:** `useGlobalAITools` builds a system prompt from the route table at runtime and registers it globally, so it is in context from the first message with no extra tool round-trip. It lists every private route that has a `name` and that the current user is permitted to open (route `permissions` are checked; `hideInMenu` is ignored because hidden pages such as `/profile` are still valid targets), labelled with the same i18n text as breadcrumbs/menu, and marks parameterised routes (`/authorization/users/:id`) so the model knows the shape. It is rebuilt when the route table, the user's roles, the organization, or the UI language changes, and it includes routes added by the host via `extraPrivateRoutes`.

```
You are embedded in a web console and can move between its pages with the ui_navigate tool. Pages available to this user:
- / — Dashboard
- /tasks — Tasks
- /authorization/users — Users
- /authorization/users/:id — User Detail (replace the :param with a real value)
...
Only these paths exist; do not invent others. ...
```

**Built-in global tools:**

- `ui_get_current_route` — returns `path`, `route_name`, `params` and `available_tools` (current merged tool names).
- `ui_navigate({ path })` — validates the path against the route table and route `permissions`, calls `navigate(path)`, then waits (up to 3 s) for the target page to call `registerPageAI`. The result includes `page_registered_ai_tools` and the new `available_tools`, so the model knows what it can do next. On an invalid path the error result includes `navigable_paths`.

**Registering your own global context** (from any component under `AIProvider`):

```tsx
const { registerGlobalAI } = useAI();

// Append prompts and tools to whatever was already registered.
useEffect(() => registerGlobalAI({
  ephemeralSystemPrompts: ['Tenant: ACME. Currency: EUR.'],
  tools: [/* ui_* tools */],
}), [registerGlobalAI]);

// Or rewrite the accumulated options. `ori` is the merge of earlier
// registerGlobalAI calls (layout route prompt, host aiChatProps, …).
useEffect(() => registerGlobalAI((ori) => ({
  ...ori,
  ephemeralSystemPrompts: [
    ...(ori.ephemeralSystemPrompts ?? []),
    'Prefer the tenant help-desk skill.',
  ],
})), [registerGlobalAI]);
```

**Cross-page flow** ("go to users, search for alice, open her"):

```
turn 1  model → ui_navigate("/authorization/users")
        browser: navigate, wait for UserList.registerPageAI, reply with available_tools
        follow-up request carries UserList's client_tools + ephemeral prompt
turn 2  model → ui_search_users({ keywords: "alice" })
        browser: setQueryParams, await list load, reply with the page of users
turn 3  model → ui_open_user({ username: "alice" })
```

**Writing page action tools** (see `web/src/pages/authorization/user/UserList.tsx`):

- Call the same state setters the UI uses (`setQueryParams`, form `setFieldsValue`, `navigate`) instead of touching the DOM.
- Read state through refs inside handlers; a handler may run after several re-renders.
- When an action triggers an async load, await it (a small "next load" promise resolved in `onSuccess`) and return the fresh data so the model gets the outcome in one step.
- Return a compact JSON summary (ids, names, status), not full records.
- Keep destructive actions behind the existing confirm dialogs or do not expose them.
- Return the cleanup from `registerPageAI`. Registrations are stamped with the route they were made on; the layout's route-change reset only removes stale registrations from other routes, so a page registering in an effect is not wiped by the parent layout's effect.

**Server behavior for undeclared tools:** the controller forwards every pending `ui_*` call, even one not declared in the current request (e.g. a tool from a page the user has left). The browser answers unknown names with `{ error, available_tools }` so the tool call is always paired and the model can recover.

## Integration Examples

### Example 1: AI Chat with Skills and Tool Calling

This example is **simplified**: it passes `nil` for `skillLoader.OnContentLoaded` and does not wire `AppendSessionActivatedSkill`, so **skill–tool binding** and session **`activated_skill_ids`** behave like production **`StreamChat`** only after you mirror **`pkg/api/ai/ai_chat_controller.go`**. See **`usages/16-skills.md`**.

```go
func HandleChat(svc *service.Service) gin.HandlerFunc {
    return func(ctx *gin.Context) {
        var req struct {
            Message  string   `json:"message" binding:"required"`
            Domains  []string `json:"domains"`
            SkillIDs []string `json:"skill_ids"`
        }
        if err := ctx.ShouldBindJSON(&req); err != nil {
            ctx.JSON(400, gin.H{"error": err.Error()})
            return
        }

        organizationID := ctx.GetString("organization_id")
        userID, _ := ctx.Get("user_id")

        // Empty model_id on the HTTP create API resolves the chat purpose.
        // CreateChatSession itself stores the id you pass.
        chatModel, err := svc.ResolveAIModel(ctx, organizationID, model.AIPurposeChat)
        if err != nil {
            ctx.JSON(500, gin.H{"error": err.Error()})
            return
        }
        session, err := svc.CreateChatSession(ctx, organizationID, userID.(string),
            "Chat", chatModel.ResourceID, nil, false)
        if err != nil {
            ctx.JSON(500, gin.H{"error": err.Error()})
            return
        }

        messages := []ai.ChatMessage{
            {Role: model.AIChatMessageRoleUser, Content: req.Message},
        }

        // Create skill loader (returns nil if no skills match the domains/IDs)
        skillLoader, _ := svc.CreateSkillLoader(ctx, organizationID,
            req.Domains, req.SkillIDs, session.ActivatedSkillIDs)

        // In production, wire OnContentLoaded to persist activated skills:
        // skillLoader.OnContentLoaded = func(ctx context.Context, skillID string) {
        //     svc.AppendSessionActivatedSkill(ctx, organizationID, userID.(string), session.ResourceID, skillID)
        // }

        options := []ai.WithChatOptions{
            ai.WithChatMaxIterations(10),
            ai.WithChatSession(session.ResourceID, svc.GetSessionStore(ctx, organizationID, userID.(string))),
            ai.WithChatAutoSummarization(true),
            ai.WithChatOnTokenUsage(func(ctx context.Context, stats ai.TokenUsageStats) {
                _ = svc.UpdateSessionTokenUsage(ctx, organizationID, userID.(string),
                    session.ResourceID, stats.PromptTokens, stats.CompletionTokens, stats.ActiveTokens)
            }),
        }

        // Stream on the session model. Auto-summarization inside this call
        // switches to the summary-purpose provider when one is bound.
        stream, err := svc.CreateChatCompletionStream(ctx, organizationID, session.ModelID, messages, skillLoader, options...)
        if err != nil {
            ctx.JSON(500, gin.H{"error": err.Error()})
            return
        }
        defer stream.Close()

        ctx.Writer.Header().Set("Content-Type", "text/event-stream")
        ctx.Writer.Header().Set("Cache-Control", "no-cache")
        ctx.Writer.Header().Set("Connection", "keep-alive")

        ctx.Stream(func(w io.Writer) bool {
            event, err := stream.Recv(ctx)
            if err != nil {
                return false
            }
            if event.EventType == ai.EventTypeToolCall {
                return true
            }
            ctx.SSEvent("message", event)
            return true
        })
    }
}
```

### Example 2: Non-Streaming AI Task with Callbacks

```go
func ProcessAITask(ctx context.Context, svc *service.Service, orgID string) error {
    messages := []ai.ChatMessage{
        {Role: model.AIChatMessageRoleUser, Content: "Analyze this data and provide insights"},
    }

    options := []ai.WithChatOptions{
        ai.WithChatMaxIterations(20),
        ai.WithChatMaxTokens(128000),
        ai.WithChatAutoSummarization(true),
        ai.WithChatToolResultMaxSize(64 * 1024),
        ai.WithChatOnTokenUsage(func(ctx context.Context, stats ai.TokenUsageStats) {
            fmt.Printf("Tokens: prompt=%d completion=%d active=%d\n",
                stats.PromptTokens, stats.CompletionTokens, stats.ActiveTokens)
        }),
        ai.WithChatOnSummary(func(ctx context.Context, msgs []ai.ChatMessage) {
            fmt.Printf("Conversation summarized to %d messages\n", len(msgs))
        }),
    }

    // Non-streaming completion does not apply the summary-purpose provider.
    // An empty modelID is the organization default, not the chat purpose.
    responses, err := svc.CreateChatCompletion(ctx, orgID, "", messages, nil, options...)
    if err != nil {
        return err
    }

    for _, resp := range responses {
        if resp.Role == model.AIChatMessageRoleAssistant && resp.Content != "" {
            fmt.Printf("Result: %s\n", resp.Content)
        }
    }
    return nil
}
```

### Example 3: Frontend Page with AI Integration

```tsx
import { useAI } from '@/contexts/AIContext';
import { useEffect, useState } from 'react';
import { Button } from 'antd';

function UserManagementPage() {
  const { registerPageAI, callAI } = useAI();
  const [users, setUsers] = useState([]);

  // Register page-level AI context
  useEffect(() => {
    return registerPageAI({
      ephemeralSystemPrompts: [
        'The user is on the User Management page. They can view, create, edit, and delete users.',
        'Available user fields: username, email, full_name, phone, roles, status.',
      ],
      pageData: () => users,
      pageDataDescription: 'Returns the list of users currently displayed in the table.',
      tools: [{
        name: 'ui_select_user',
        description: 'Select and highlight a user in the table by username.',
        parameters: {
          type: 'object',
          properties: {
            username: { type: 'string', description: 'The username to select' },
          },
          required: ['username'],
        },
        handler: (argsJson) => {
          const { username } = JSON.parse(argsJson);
          const user = users.find(u => u.username === username);
          if (user) {
            setSelectedUser(user);
            return JSON.stringify({ success: true, user });
          }
          return JSON.stringify({ error: 'User not found' });
        },
      }],
    });
  }, [registerPageAI, users]);

  return (
    <div>
      <Button onClick={() => callAI('Show me users with expired passwords')}>
        Ask AI
      </Button>
      {/* ... table and other UI ... */}
    </div>
  );
}
```

## Best Practices

### AI Models

1. **Secure API Keys**: API keys are automatically encrypted when stored using `safe.EncryptedString`. Always use `util.FieldTypePassword` / `format=password` for sensitive config fields.
2. **Keep a default model**: Each organization needs an enabled `is_default` model. It is the fallback for unbound purposes and for service calls that pass an empty `modelID`, and it is what turns `ai_enabled` on. Use **System Settings → AI Models → Assign purposes** when page chat (`chat`) or summarization (`summary`) should use a different model. See [Model Purposes](#model-purposes).
3. **Test Before Enabling**: Use the test endpoint to verify connectivity:
  ```http
   POST /api/ai/models/:id/test
  ```
4. **Configure `max_chat_tokens` / `max_chat_iterations`**: Set these on the model (not only in provider config) so summarization thresholds and tool-loop caps are accurate.

### Toolsets

1. **Validate Configuration**: Always implement `Validate()` to catch misconfigurations early.
2. **Implement Test**: The `Test(ctx)` method should make a minimal API call to verify connectivity.
3. **Handle Timeouts**: Tool calls should have reasonable timeouts:
  ```go
   ctx, cancel := context.WithTimeout(ctx, 30*time.Second)
   defer cancel()
  ```
4. **Write Clear Descriptions**: Tool descriptions are critical for the AI to use tools correctly.
5. **Keep Results Concise**: Large tool results (>32KB by default) are automatically summarized or offloaded. Design tools to return focused data.
6. **Use `disabled_tools`**: Prefer config-level disables for preset toolsets instead of deleting rows.
7. **Remember prefixing**: Models see `{type}{id}_{name}`; RBAC/bindings use logical names.

### Streaming

1. **Use Streaming for Interactive Chat**: Better UX with real-time output.
2. **Limit Iterations**: Prevent runaway tool-call loops (`WithChatMaxIterations` or model `max_chat_iterations`; default 10).
3. **Enable Auto-Summarization for Long Conversations**: Chat API already enables it; set `max_chat_tokens` on the model:
  ```go
   ai.WithChatMaxTokens(128000)
   ai.WithChatAutoSummarization(true)
  ```
4. **Pass SessionStore for multi-turn chat**: Use `WithChatSession` so summarization and HITL persist correctly.

### Client Tools

1. **Prefix with `ui_`**: All client tool names must match `^ui_[a-zA-Z0-9_]+$`.
2. **Return JSON**: Tool handlers should return JSON strings for structured data.
3. **Handle Errors Gracefully**: Return error information in the result rather than throwing.
4. **Cleanup on Unmount**: Always return the cleanup function from `registerPageAI`.
5. **Page actions over DOM automation**: Expose business actions (`ui_search_users`) that reuse the page's own state setters; see [Letting the Chat Control Pages](#letting-the-chat-control-pages).

### Security

1. **Permission Checks**: AI chat requires `ai:chat:create` (default role: `operator`). Trace APIs require `ai:trace:manage`.
2. **Tool Authorization**: Organization tools are filtered by `GetAuthorizedToolSets`; empty perms mean no tools.
3. **Client Tool Validation**: The server validates client tool names and descriptions.
4. **Skill–tool binding**: Treat `system_enable_skill_tool_binding` as a progressive-disclosure control, not a substitute for RBAC.
5. **MCP server (`/api/mcp`)**: Exposes only the caller’s authorized tools — protect tokens accordingly.

### Observability

1. **Prometheus Metrics**: Each `Complete` and `Stream` records `ai_model_requests_total{provider,status}`, `ai_model_request_duration_seconds{provider}`, `ai_tokens_total{provider,type=prompt|completion}`, and `ai_cache_tokens_total{provider,type=read|write}`. Prompt totals already include cache tokens. Summary model calls use the same counters. A custom `ClassicChatClient` is counted only when its model calls go through `Complete` or `Stream`.
2. **Debug Trace**: Toggle `ai_debug_enabled` and inspect `/api/ai/trace/events`.
3. **Structured Logging**: AI operations use `go-kit/log` with contextual fields.

## Next Steps

- Check out the [API Best Practices](./09-api-best-practices.md) guide
- Learn about [Middleware](./08-middleware.md) for protecting AI endpoints
- Review [Advanced Topics](./13-advanced-topics.md) for complex integrations

---

For more information, refer to the code examples in `/demo` directory or contact the development team.