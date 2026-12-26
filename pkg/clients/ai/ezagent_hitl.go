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
	"encoding/json"
	"errors"
	"strings"

	"github.com/go-kit/log/level"
	"github.com/sven-victor/ez-agent/loop"
	"github.com/sven-victor/ez-agent/memory"
	"github.com/sven-victor/ez-agent/message"
	"github.com/sven-victor/ez-agent/run"
	"github.com/sven-victor/ez-agent/tool"
	"github.com/sven-victor/ez-console/pkg/toolset"
	"github.com/sven-victor/ez-utils/log"
)

// AutoRejectToolResultContent is the synthetic tool result written when a channel
// cannot prompt the user. The model sees a rejection and the gated tool is not called.
const AutoRejectToolResultContent = `{"error":"tool call was rejected: this channel cannot prompt the user for confirmation"}`

// hitlInterrupterConfig configures the agent-loop gate for approval, choice, and other ui_* tools.
type hitlInterrupterConfig struct {
	Registry  tool.Registry
	SessionID string
	Store     memory.SessionStore
	Mode      HITLMode
	Catalog   HITLCatalog
	ToolSets  toolset.ToolSetsProvider
}

// loopHITLRegistry wraps the agent-loop tool registry for interactive and auto_reject
// modes. Checker failures and (in auto_reject) gated tools do not call the inner handler.
// Interactive mode still delegates ui_* client tools for handoff; auto_reject rejects them.
type loopHITLRegistry struct {
	inner    tool.Registry
	catalog  HITLCatalog
	toolSets toolset.ToolSetsProvider
	getCtx   func() context.Context
	mode     HITLMode
}

func newLoopHITLRegistry(inner tool.Registry, mode HITLMode, catalog HITLCatalog, toolSets toolset.ToolSetsProvider, getCtx func() context.Context) *loopHITLRegistry {
	return &loopHITLRegistry{inner: inner, catalog: catalog, toolSets: toolSets, getCtx: getCtx, mode: ResolveHITLMode(mode)}
}

func newAutoRejectRegistry(inner tool.Registry, catalog HITLCatalog, toolSets toolset.ToolSetsProvider, getCtx func() context.Context) *loopHITLRegistry {
	return newLoopHITLRegistry(inner, HITLModeAutoReject, catalog, toolSets, getCtx)
}

// loopToolRegistry is the registry the agent loop uses. Interactive and auto_reject
// modes classify each call before invoking the inner handler.
func loopToolRegistry(reg tool.Registry, mode HITLMode, catalog HITLCatalog, toolSets toolset.ToolSetsProvider, getCtx func() context.Context) tool.Registry {
	switch ResolveHITLMode(mode) {
	case HITLModeAutoReject, HITLModeInteractive:
		return newLoopHITLRegistry(reg, mode, catalog, toolSets, getCtx)
	default:
		return reg
	}
}

func (r *loopHITLRegistry) Specs() []tool.Spec {
	return r.inner.Specs()
}

func (r *loopHITLRegistry) Lookup(name string) (tool.Handler, bool) {
	innerHandler, ok := r.inner.Lookup(name)
	if !ok {
		return nil, false
	}
	return func(ctx context.Context, call tool.Call) (tool.Result, error) {
		sets, loadFailed := loadHITLToolSets(ctx, r.toolSets)
		switch ClassifyHITLCall(ctx, call.Name, string(call.Input), r.catalog, sets, loadFailed) {
		case HITLClassNone:
			return innerHandler(ctx, call)
		case HITLClassReject:
			return rejectToolResult(call.ID, ApprovalCheckFailedToolResultContent), nil
		case HITLClassChoice, HITLClassClientAuto:
			if r.mode == HITLModeAutoReject {
				return rejectToolResult(call.ID, AutoRejectToolResultContent), nil
			}
			return innerHandler(ctx, call)
		case HITLClassApproval:
			if r.mode == HITLModeAutoReject {
				return rejectToolResult(call.ID, AutoRejectToolResultContent), nil
			}
			// Interactive batches with approval should interrupt before runTools; do not execute.
			return rejectToolResult(call.ID, AutoRejectToolResultContent), nil
		default:
			return rejectToolResult(call.ID, AutoRejectToolResultContent), nil
		}
	}, true
}

func rejectToolResult(id, content string) tool.Result {
	return tool.Result{
		ToolUseID: id,
		OK:        false,
		Content:   []message.Part{message.Text{Text: content}},
	}
}

func loadHITLToolSets(ctx context.Context, provider toolset.ToolSetsProvider) (toolset.ToolSets, bool) {
	if provider == nil {
		return nil, false
	}
	sets, err := provider(ctx)
	if err != nil {
		logger := log.GetContextLogger(ctx)
		level.Error(logger).Log("msg", "loading HITL toolsets failed", "err", err)
		return nil, true
	}
	return sets, false
}

var _ tool.Registry = (*loopHITLRegistry)(nil)

// newUIToolInterrupter runs free tools and then interrupts in interactive mode.
// Any other mode returns immediately so the loop executes the batch through
// autoRejectRegistry, which rejects gated tools without calling them.
// A batch with no gated calls returns immediately so the loop executes those tools once.
func newUIToolInterrupter(cfg hitlInterrupterConfig) loop.Interrupter {
	return loop.FuncInterrupter(func(ctx context.Context, st *run.State, calls []tool.Call) (bool, error) {
		if ResolveHITLMode(cfg.Mode) != HITLModeInteractive {
			return false, nil
		}
		sets, loadFailed := loadHITLToolSets(ctx, cfg.ToolSets)

		var free, rejected, gated []tool.Call
		for _, c := range calls {
			switch ClassifyHITLCall(ctx, c.Name, string(c.Input), cfg.Catalog, sets, loadFailed) {
			case HITLClassNone:
				free = append(free, c)
			case HITLClassReject:
				rejected = append(rejected, c)
			default:
				gated = append(gated, c)
			}
		}
		if len(gated) == 0 {
			// All free, or reject with optional free and no gated: run the full batch once via loopHITLRegistry.
			return false, nil
		}

		var parts []message.ToolResult
		if len(free) > 0 {
			results, err := executeServerTools(ctx, cfg.Registry, free)
			if err != nil {
				return false, err
			}
			if toolResultEndsChat(results) {
				dropAssistantToolUses(st)
				if cfg.Store != nil && cfg.SessionID != "" {
					if err := cfg.Store.ReplaceAll(ctx, cfg.SessionID, st.Messages); err != nil {
						return false, err
					}
				}
				return false, tool.ErrEndOfChat
			}
			parts = append(parts, toolResultsToParts(results)...)
		}
		for _, c := range rejected {
			parts = append(parts, message.ToolResult{
				ToolUseID: c.ID,
				OK:        false,
				Parts:     []message.Part{message.Text{Text: ApprovalCheckFailedToolResultContent}},
			})
		}
		if err := appendToolResultMessage(ctx, st, cfg.SessionID, cfg.Store, parts); err != nil {
			return false, err
		}
		return true, nil
	})
}

func appendToolResultMessage(ctx context.Context, st *run.State, sessionID string, store memory.SessionStore, parts []message.ToolResult) error {
	if len(parts) == 0 {
		return nil
	}
	msg := message.NewToolResultMessage(parts...)
	message.EnsureID(&msg)
	if st != nil {
		st.AppendMessage(msg)
	}
	if store != nil && sessionID != "" {
		return store.Append(ctx, sessionID, msg)
	}
	return nil
}

func toolResultEndsChat(results []tool.Result) bool {
	for _, r := range results {
		if errors.Is(r.Err, tool.ErrEndOfChat) {
			return true
		}
	}
	return false
}

// dropAssistantToolUses removes ToolUse parts from the last assistant message
// so a terminal tool does not leave an unpaired tool call in history.
func dropAssistantToolUses(st *run.State) {
	if st == nil || len(st.Messages) == 0 {
		return
	}
	last := st.Messages[len(st.Messages)-1]
	if last.Role != message.RoleAssistant {
		return
	}
	kept := make([]message.Part, 0, len(last.Parts))
	for _, p := range last.Parts {
		if _, ok := p.(message.ToolUse); ok {
			continue
		}
		kept = append(kept, p)
	}
	if len(kept) == 0 {
		st.PopLastMessage()
		return
	}
	last.Parts = kept
	st.ReplaceLastMessage(last)
}

func toolResultsToParts(results []tool.Result) []message.ToolResult {
	out := make([]message.ToolResult, len(results))
	for i, r := range results {
		out[i] = message.ToolResult{
			ToolUseID: r.ToolUseID,
			OK:        r.OK,
			Parts:     r.Content,
		}
		if len(out[i].Parts) == 0 && r.Err != nil {
			out[i].Parts = []message.Part{message.Text{Text: r.Err.Error()}}
		}
	}
	return out
}

// SplitPendingCalls separates browser-auto ui_* calls from HITL cards.
// Choice and approval calls become cards. Other ui_* calls stay auto.
// Calls the catalog does not gate are omitted unless a checker requires approval.
func SplitPendingCalls(ctx context.Context, pending *run.PendingTools, catalog HITLCatalog, sets toolset.ToolSets, toolSetsLoadFailed bool) (auto []ClientToolPendingCall, cards []HITLCard) {
	if pending == nil {
		return nil, nil
	}
	var cardCalls []run.PendingCall
	for _, c := range pending.Calls {
		switch ClassifyHITLCall(ctx, c.Name, string(c.Input), catalog, sets, toolSetsLoadFailed) {
		case HITLClassReject:
			continue
		case HITLClassClientAuto:
			auto = append(auto, ClientToolPendingCall{
				ID:        c.ID,
				Name:      c.Name,
				Arguments: string(c.Input),
			})
		case HITLClassChoice, HITLClassApproval:
			cardCalls = append(cardCalls, c)
		}
	}
	return auto, BuildHITLCards(ctx, cardCalls, catalog, sets, toolSetsLoadFailed)
}

// BuildHITLCards turns gated pending calls into pending cards.
// ui_choose reads title, description, and options from arguments and appends reject when absent.
// Approval uses the catalog title and options, or DefaultHITLOptions when the catalog has none.
func BuildHITLCards(ctx context.Context, calls []run.PendingCall, catalog HITLCatalog, sets toolset.ToolSets, toolSetsLoadFailed bool) []HITLCard {
	if len(calls) == 0 {
		return nil
	}
	cards := make([]HITLCard, 0, len(calls))
	for _, c := range calls {
		switch ClassifyHITLCall(ctx, c.Name, string(c.Input), catalog, sets, toolSetsLoadFailed) {
		case HITLClassChoice:
			cards = append(cards, choiceHITLCard(c))
		case HITLClassApproval:
			cards = append(cards, approvalHITLCard(c, approvalSpecForCall(ctx, c, catalog, sets)))
		}
	}
	return cards
}

func approvalSpecForCall(ctx context.Context, c run.PendingCall, catalog HITLCatalog, sets toolset.ToolSets) HITLSpec {
	if spec, ok := catalog[c.Name]; ok {
		return spec
	}
	spec := HITLSpec{Mode: HITLCardApproval}
	if sets == nil {
		return spec
	}
	set, logical, ok := sets.LookupExposed(c.Name)
	if !ok || set == nil {
		return spec
	}
	descs := toolDescriptionsByName(ctx, set)
	spec.Description = firstNonEmpty(descs[logical], descs[c.Name])
	return spec
}

func choiceHITLCard(c run.PendingCall) HITLCard {
	var args struct {
		Title       string       `json:"title"`
		Description string       `json:"description"`
		Options     []HITLOption `json:"options"`
	}
	_ = json.Unmarshal(c.Input, &args)
	opts := args.Options
	if !hitlOptionsContain(opts, HITLOptionReject) {
		opts = append(opts, DefaultHITLOptions(HITLCardChoice)...)
	}
	return HITLCard{
		ToolCallID:  c.ID,
		Kind:        HITLCardChoice,
		Title:       args.Title,
		Description: args.Description,
		ToolName:    c.Name,
		Arguments:   string(c.Input),
		Options:     opts,
		Status:      HITLStatusPending,
	}
}

func approvalHITLCard(c run.PendingCall, spec HITLSpec) HITLCard {
	opts := spec.Options
	if len(opts) == 0 {
		opts = DefaultHITLOptions(HITLCardApproval)
	}
	return HITLCard{
		ToolCallID:  c.ID,
		Kind:        HITLCardApproval,
		Title:       spec.Title,
		Description: spec.Description,
		ToolName:    c.Name,
		Arguments:   string(c.Input),
		Options:     opts,
		Status:      HITLStatusPending,
	}
}

func hitlOptionsContain(opts []HITLOption, id string) bool {
	for _, o := range opts {
		if o.ID == id {
			return true
		}
	}
	return false
}

// filterUIPending extracts ui_* pending calls for SSE client_tool_pending events.
func filterUIPending(pending *run.PendingTools) []ClientToolPendingCall {
	if pending == nil {
		return nil
	}
	var out []ClientToolPendingCall
	for _, c := range pending.Calls {
		if !strings.HasPrefix(c.Name, ClientToolPrefix) {
			continue
		}
		out = append(out, ClientToolPendingCall{
			ID:        c.ID,
			Name:      c.Name,
			Arguments: string(c.Input),
		})
	}
	return out
}
