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

package toolset

import "context"

const (
	ToolAuditSourceMCP    = "mcp"
	ToolAuditSourceAIChat = "ai_chat"

	ToolAuditActorUser           = "user"
	ToolAuditActorServiceAccount = "service_account"
)

// ShouldAuditChecker is implemented by toolsets that decide per call whether an audit log is required.
// name is logical. arguments is the JSON argument string passed to Call.
type ShouldAuditChecker interface {
	ShouldAudit(ctx context.Context, name string, arguments string) bool
}

// ShouldAuditFrom returns the inner ShouldAuditChecker, if the concrete toolset implements it.
func ShouldAuditFrom(set ToolSet) (ShouldAuditChecker, bool) {
	inner := UnwrapToolSet(set)
	if inner == nil {
		return nil, false
	}
	checker, ok := inner.(ShouldAuditChecker)
	return checker, ok
}

// CallNeedsAudit reports whether a completed tool execution should write an audit row.
// ShouldAudit wins when implemented. Otherwise the HITL approval decision is used.
// A fallback ShouldApproval error still reports true so the caller can record the execution.
func CallNeedsAudit(ctx context.Context, set ToolSet, name, arguments string) (bool, error) {
	if checker, ok := ShouldAuditFrom(set); ok {
		return checker.ShouldAudit(ctx, name, arguments), nil
	}
	if checker, ok := ApprovalCheckerFrom(set); ok {
		need, err := checker.ShouldApproval(ctx, name, arguments)
		if err != nil {
			return true, err
		}
		return need, nil
	}
	for _, listed := range ApprovalToolNamesFrom(set) {
		if listed == name {
			return true, nil
		}
	}
	return false, nil
}

// ToolAuditMeta is the actor and request context used when writing a tool-call audit row.
type ToolAuditMeta struct {
	Source         string
	OrganizationID string
	ActorType      string
	UserID         string
	Username       string
	IP             string
	UserAgent      string
	SessionID      string
	MCPSessionID   string
}

type toolAuditMetaKey struct{}
type toolCallIDKey struct{}

// WithToolAuditMeta stores tool-call audit metadata on ctx.
func WithToolAuditMeta(ctx context.Context, meta ToolAuditMeta) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	return context.WithValue(ctx, toolAuditMetaKey{}, meta)
}

// ToolAuditMetaFrom returns tool-call audit metadata from ctx.
func ToolAuditMetaFrom(ctx context.Context) (ToolAuditMeta, bool) {
	if ctx == nil {
		return ToolAuditMeta{}, false
	}
	meta, ok := ctx.Value(toolAuditMetaKey{}).(ToolAuditMeta)
	return meta, ok
}

// WithToolCallID stores the model or HITL tool call id on ctx.
func WithToolCallID(ctx context.Context, id string) context.Context {
	if ctx == nil {
		ctx = context.Background()
	}
	return context.WithValue(ctx, toolCallIDKey{}, id)
}

// ToolCallIDFrom returns the tool call id stored on ctx.
func ToolCallIDFrom(ctx context.Context) string {
	if ctx == nil {
		return ""
	}
	id, _ := ctx.Value(toolCallIDKey{}).(string)
	return id
}
