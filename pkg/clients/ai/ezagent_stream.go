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
	"fmt"
	"io"
	"strings"
	"sync"

	"github.com/gofrs/uuid"
	"github.com/sven-victor/ez-agent/agent"
	"github.com/sven-victor/ez-agent/event"
	"github.com/sven-victor/ez-agent/memory"
	"github.com/sven-victor/ez-agent/message"
	aimodel "github.com/sven-victor/ez-agent/model"
	"github.com/sven-victor/ez-agent/run"
	"github.com/sven-victor/ez-agent/tool"
	"github.com/sven-victor/ez-console/pkg/model"
	"github.com/sven-victor/ez-console/pkg/toolset"
)

// ezAgentChatStream adapts agent.RunStream events to the console ChatStream SSE contract.
type ezAgentChatStream struct {
	parentCtx     context.Context // request-scoped values; not canceled for persistence callbacks
	ctx           context.Context
	cancel        context.CancelFunc
	events        <-chan event.Event
	messageID     string
	pending       chan *ChatStreamEvent
	errCh         chan error
	closed        sync.Once
	closeCh       chan struct{}
	handoff       bool
	trace         *agentTraceSink // shared with hooks; records terminal RunError
	catalog       HITLCatalog
	toolSets      toolset.ToolSetsProvider
	titles        DisplayTitleCatalog
	titlesLoaded  bool
	titlesRetried bool
	// breakBeforeNextText is set after a tool boundary. The next model turn
	// is a new paragraph so block markdown (headings, fences) stays at the
	// start of a line. Deltas inside one turn are not separated.
	breakBeforeNextText bool
	textTail            string // last two bytes of assistant text already emitted
}

func (s *ezAgentChatStream) Recv(ctx context.Context) (*ChatStreamEvent, error) {
	if s.handoff {
		return nil, ErrClientToolHandoff
	}
	select {
	case ev, ok := <-s.pending:
		return s.takePending(ev, ok)
	case <-s.closeCh:
		return s.recvPreferPending(io.EOF)
	case <-ctx.Done():
		return s.recvPreferPending(ctx.Err())
	}
}

// recvPreferPending returns a queued event even when the caller is canceling
// or closing, so already-produced tokens are not dropped. stopErr is used
// only when pending has nothing ready.
func (s *ezAgentChatStream) recvPreferPending(stopErr error) (*ChatStreamEvent, error) {
	select {
	case ev, ok := <-s.pending:
		return s.takePending(ev, ok)
	default:
		return nil, stopErr
	}
}

func (s *ezAgentChatStream) takePending(ev *ChatStreamEvent, ok bool) (*ChatStreamEvent, error) {
	if !ok {
		return nil, s.streamEndErr()
	}
	if ev.EventType == EventTypeClientToolPending || ev.EventType == EventTypeHITLPending {
		s.handoff = true
	}
	return ev, nil
}

// streamEndErr is called after pending is closed. errCh is closed first in
// pump, so a real error (if any) is already available; a closed empty errCh
// is a clean EOF.
func (s *ezAgentChatStream) streamEndErr() error {
	select {
	case err := <-s.errCh:
		if err != nil {
			return err
		}
	default:
	}
	return io.EOF
}

func (s *ezAgentChatStream) Close() error {
	s.closed.Do(func() {
		close(s.closeCh)
		if s.cancel != nil {
			s.cancel()
		}
	})
	return nil
}

func (s *ezAgentChatStream) currentToolSets(ctx context.Context) (toolset.ToolSets, bool) {
	return loadHITLToolSets(ctx, s.toolSets)
}

// shouldDisplayToolCall reports whether a tool belongs in the transcript tool list.
// Client tools and HITL cards keep their own events and are not duplicated here.
func (s *ezAgentChatStream) shouldDisplayToolCall(ctx context.Context, name, arguments string) bool {
	sets, loadFailed := s.currentToolSets(ctx)
	return ClassifyHITLCall(ctx, name, arguments, s.catalog, sets, loadFailed) == HITLClassNone
}

func (s *ezAgentChatStream) loadDisplayTitles() DisplayTitleCatalog {
	if s.toolSets == nil {
		return nil
	}
	sets, err := s.toolSets(s.persistCtx())
	if err != nil || len(sets) == 0 {
		return nil
	}
	return BuildDisplayTitleCatalog(s.persistCtx(), sets)
}

func (s *ezAgentChatStream) displayTitle(name, arguments string) string {
	if !s.titlesLoaded {
		s.titles = s.loadDisplayTitles()
		s.titlesLoaded = true
	}
	if !s.titles.Has(name) && !s.titlesRetried {
		s.titlesRetried = true
		s.titles = s.loadDisplayTitles()
	}
	return s.titles.Render(name, arguments)
}

func (s *ezAgentChatStream) persistCtx() context.Context {
	base := s.parentCtx
	if base == nil {
		base = s.ctx
	}
	if base == nil {
		return context.Background()
	}
	return context.WithoutCancel(base)
}

func (s *ezAgentChatStream) pump() {
	defer close(s.pending)
	defer close(s.errCh)
	for {
		select {
		case <-s.closeCh:
			return
		case <-s.ctx.Done():
			return
		case ev, ok := <-s.events:
			if !ok {
				return
			}
			if err := s.handleEvent(ev); err != nil {
				select {
				case s.errCh <- err:
				case <-s.closeCh:
				}
				return
			}
		}
	}
}

func (s *ezAgentChatStream) handleEvent(ev event.Event) error {
	switch e := ev.(type) {
	case event.ModelDelta:
		if e.TextDelta == "" {
			return nil
		}
		delta := e.TextDelta
		if s.breakBeforeNextText {
			delta = markdownTurnGap(s.textTail) + delta
			s.breakBeforeNextText = false
		}
		s.noteText(delta)
		return s.emit(&ChatStreamEvent{
			MessageID: s.messageID,
			Content:   delta,
			Role:      model.AIChatMessageRoleAssistant,
			EventType: EventTypeContent,
		})
	case event.ModelFinished:
		return nil
	case event.ToolStarted:
		s.markToolBoundary()
		args := string(e.Call.Input)
		if !s.shouldDisplayToolCall(s.persistCtx(), e.Call.Name, args) {
			return nil
		}
		tc := ToolCall{
			ID:   e.Call.ID,
			Type: "function",
			Function: FunctionCall{
				Name:      e.Call.Name,
				Arguments: args,
			},
			Status: ToolCallStatusRunning,
			Title:  s.displayTitle(e.Call.Name, args),
		}
		return s.emit(&ChatStreamEvent{
			MessageID: s.messageID,
			EventType: EventTypeToolCall,
			ToolCalls: []ToolCall{tc},
		})
	case event.ToolFinished:
		resultText := toolResultText(message.ToolResult{
			ToolUseID: e.Result.ToolUseID,
			OK:        e.Result.OK,
			Parts:     e.Result.Content,
		})
		if e.Result.Err != nil && resultText == "" {
			resultText = e.Result.Err.Error()
		}
		status := ToolCallStatusCompleted
		if !e.Result.OK {
			status = ToolCallStatusFailed
		}
		s.markToolBoundary()
		args := string(e.Call.Input)
		if !s.shouldDisplayToolCall(s.persistCtx(), e.Call.Name, args) {
			return nil
		}
		tc := ToolCall{
			ID:   e.Call.ID,
			Type: "function",
			Function: FunctionCall{
				Name:      e.Call.Name,
				Arguments: args,
			},
			Status: status,
			Result: resultText,
			Title:  s.displayTitle(e.Call.Name, args),
		}
		return s.emit(&ChatStreamEvent{
			MessageID: s.messageID,
			EventType: EventTypeToolCall,
			ToolCalls: []ToolCall{tc},
		})
	case event.Interrupted:
		sets, loadFailed := s.currentToolSets(s.persistCtx())
		auto, cards := SplitPendingCalls(s.persistCtx(), e.Pending, s.catalog, sets, loadFailed)
		if len(auto) == 0 && len(cards) == 0 {
			return nil
		}
		evType := EventTypeClientToolPending
		if len(cards) > 0 {
			evType = EventTypeHITLPending
		}
		return s.emit(&ChatStreamEvent{
			MessageID:       s.messageID,
			EventType:       evType,
			ClientToolCalls: auto,
			HITLCards:       cards,
		})
	case event.RunError:
		// The loop reports a terminal tool as RunError when an interrupter
		// returns it. The chat itself ended successfully.
		if errors.Is(e.Err, tool.ErrEndOfChat) {
			return nil
		}
		errMsg := "run failed"
		if e.Err != nil {
			errMsg = e.Err.Error()
		}
		if s.trace != nil {
			// Per-attempt model failures are already traced in AfterModel; this
			// covers terminal non-model errors and syncs duration when needed.
			s.trace.recordError(s.persistCtx(), errMsg)
		}
		if e.Err != nil {
			return e.Err
		}
		return fmt.Errorf("%s", errMsg)
	case event.Cancelled:
		return context.Canceled
	case event.RunFinished, event.RunStarted:
		return nil
	default:
		return nil
	}
}

// markdownTurnGap is the newline prefix that puts the next model turn on
// its own paragraph. Block markdown is only recognized at the start of a line;
// gluing it to the previous turn ("……：###标题" or "……：```") leaves the
// heading and fence unparsed.
func markdownTurnGap(prevTail string) string {
	switch {
	case prevTail == "":
		return ""
	case strings.HasSuffix(prevTail, "\n\n"):
		return ""
	case strings.HasSuffix(prevTail, "\n"):
		return "\n"
	default:
		return "\n\n"
	}
}

func (s *ezAgentChatStream) noteText(delta string) {
	if delta == "" {
		return
	}
	s.textTail += delta
	if len(s.textTail) > 2 {
		s.textTail = s.textTail[len(s.textTail)-2:]
	}
}

func (s *ezAgentChatStream) markToolBoundary() {
	if s.textTail != "" {
		s.breakBeforeNextText = true
	}
}

func (s *ezAgentChatStream) emit(ev *ChatStreamEvent) error {
	select {
	case <-s.closeCh:
		return io.EOF
	case <-s.ctx.Done():
		return s.ctx.Err()
	case s.pending <- ev:
		return nil
	}
}

func buildAgent(ctx context.Context, provider aimodel.Provider, opts *ChatCompletionOptions, preferComplete bool) (*agent.Agent, *agentTraceSink, error) {
	var agentOpts []agent.Option
	agentOpts = append(agentOpts, agent.WithProvider(provider))
	if sys := collectSystem(opts); sys.Text != "" || len(sys.Parts) > 0 {
		agentOpts = append(agentOpts, agent.WithSystemConfig(sys))
	}

	maxTurns := opts.MaxIterations
	if maxTurns <= 0 {
		maxTurns = 10
	}
	limits := run.Limits{MaxTurns: maxTurns}
	agentOpts = append(agentOpts, agent.WithLimits(limits))

	getCtx := func() context.Context { return ctx }
	reg := newToolSetsRegistry(getCtx, opts.ToolSetsProvider, opts.ClientTools)
	mode := ResolveHITLMode(opts.HITLMode)
	agentOpts = append(agentOpts, agent.WithToolRegistry(loopToolRegistry(reg, mode, opts.HITLCatalog, opts.ToolSetsProvider, getCtx)))
	agentOpts = append(agentOpts, agent.WithInterrupter(newUIToolInterrupter(hitlInterrupterConfig{
		Registry:  reg,
		SessionID: opts.SessionID,
		Store:     opts.SessionStore,
		Mode:      mode,
		Catalog:   opts.HITLCatalog,
		ToolSets:  opts.ToolSetsProvider,
	})))

	if opts.SessionID != "" && opts.SessionStore != nil {
		agentOpts = append(agentOpts, agent.WithSession(opts.SessionID, opts.SessionStore))
	}

	hooks, sink := buildAgentHooks(opts)
	agentOpts = append(agentOpts, agent.WithHooks(hooks))

	if opts.EnableAutoSummarization {
		summarizerProvider := provider
		if opts.SummarizerProvider != nil {
			summarizerProvider = opts.SummarizerProvider
		}
		policy := &memory.Summarize{
			Summarizer:           &memory.RobustSummarizer{Provider: summarizerProvider},
			Segmented:            &memory.SegmentedSummarizer{Provider: summarizerProvider},
			KeepRecent:           10,
			Ratio:                0.3,
			ProactiveMaxMessages: 80,
			Fallback:             &memory.Window{MaxMessages: 10},
		}
		if opts.MaxTokens > 0 {
			policy.ProactiveMaxTokens = int(float64(opts.MaxTokens) * 0.5)
		}
		if opts.ToolResultMaxSize > 0 {
			policy.MaxMessageBytes = opts.ToolResultMaxSize
			agentOpts = append(agentOpts, agent.WithContextPolicy(&memory.Offload{
				Store: memory.NewMemBlobStore(),
				// Keep chat image/audio inline. Offload replaces Bytes with mem://
				// refs the OpenAI/Anthropic adapters cannot resolve for media.
				MaxBytes: offloadBlobMaxBytes(opts.ToolResultMaxSize),
				Inner:    policy,
			}))
		} else {
			agentOpts = append(agentOpts, agent.WithContextPolicy(policy))
		}
	} else {
		if opts.MaxTokens > 0 {
			limits.MaxTotalTokens = opts.MaxTokens
		}
		if opts.ToolResultMaxSize > 0 {
			agentOpts = append(agentOpts, agent.WithContextPolicy(&memory.Offload{
				Store:    memory.NewMemBlobStore(),
				MaxBytes: offloadBlobMaxBytes(opts.ToolResultMaxSize),
				Inner:    memory.Noop{},
			}))
		}
	}

	if opts.ResponseJsonSchema != "" {
		var schemaName string
		var raw json.RawMessage
		if err := json.Unmarshal([]byte(opts.ResponseJsonSchema), &raw); err == nil {
			schemaName = "response"
			agentOpts = append(agentOpts, agent.WithOutputSchema([]byte(opts.ResponseJsonSchema), schemaName))
		}
	}

	if preferComplete {
		agentOpts = append(agentOpts, agent.WithPreferComplete(true))
	}

	a, err := agent.New(agentOpts...)
	return a, sink, err
}

// collectSystem splits the stable model prompt from ephemeral prompts.
// A cache breakpoint is inserted after the stable prompt unless disabled or the stable prompt is empty.
// Providers that do not support breakpoints ignore the marker.
func collectSystem(opts *ChatCompletionOptions) aimodel.System {
	if opts == nil {
		return aimodel.System{}
	}
	stable := strings.TrimSpace(opts.ModelSystemPrompt)
	ephemeralParts := make([]string, 0, len(opts.EphemeralSystemPrompts))
	for _, p := range opts.EphemeralSystemPrompts {
		p = strings.TrimSpace(p)
		if p != "" {
			ephemeralParts = append(ephemeralParts, p)
		}
	}
	ephemeral := strings.Join(ephemeralParts, "\n\n")
	if opts.AutoCacheBreakpointDisabled || stable == "" {
		text := stable
		if ephemeral != "" {
			if text != "" {
				text += "\n\n"
			}
			text += ephemeral
		}
		return aimodel.System{Text: text}
	}
	sys := aimodel.System{
		Text:  stable,
		Parts: []message.Part{message.CacheBreakpoint{}},
	}
	if ephemeral != "" {
		sys.Parts = append(sys.Parts, message.Text{Text: ephemeral})
	}
	return sys
}

// offloadBlobMaxBytes is the largest inline media blob the context Offload may
// keep as Bytes. It must cover MaxChatMediaBytes; otherwise chat image/audio is
// rewritten to mem:// refs that provider adapters cannot load (openai:
// "blob has no Bytes or Path").
func offloadBlobMaxBytes(toolResultMaxSize int) int {
	if toolResultMaxSize > MaxChatMediaBytes {
		return toolResultMaxSize
	}
	return MaxChatMediaBytes
}

func messagesToRunInput(msgs []ChatMessage, caps aimodel.Capabilities) run.Input {
	// Strip system (handled via WithSystem) and convert the rest.
	filtered := make([]ChatMessage, 0, len(msgs))
	for _, m := range msgs {
		if m.Role == model.AIChatMessageRoleSystem {
			continue
		}
		if m.Role == model.AIChatMessageRolePrompt {
			m.Role = model.AIChatMessageRoleUser
		}
		filtered = append(filtered, m)
	}
	return run.Input{Messages: ChatMessagesToAgentWithCaps(filtered, caps)}
}

func splitSystemFromMessages(msgs []ChatMessage) (system string, rest []ChatMessage) {
	var sysParts []string
	for _, m := range msgs {
		if m.Role == model.AIChatMessageRoleSystem {
			if strings.TrimSpace(m.Content) != "" {
				sysParts = append(sysParts, m.Content)
			}
			continue
		}
		rest = append(rest, m)
	}
	return strings.Join(sysParts, "\n\n"), rest
}

func newEZAgentStream(ctx context.Context, provider aimodel.Provider, messages []ChatMessage, opts ChatCompletionOptions, preferComplete bool) (ChatStream, error) {
	// Merge system messages from the input list into provider system prompt.
	sysFromMsgs, rest := splitSystemFromMessages(messages)
	if sysFromMsgs != "" {
		opts.EphemeralSystemPrompts = append(opts.EphemeralSystemPrompts, sysFromMsgs)
	}

	runCtx, cancel := context.WithCancel(ctx)
	a, sink, err := buildAgent(runCtx, provider, &opts, preferComplete)
	if err != nil {
		cancel()
		return nil, err
	}

	in := messagesToRunInput(rest, provider.Caps())
	events := a.RunStream(runCtx, in)

	stream := &ezAgentChatStream{
		parentCtx: ctx,
		ctx:       runCtx,
		cancel:    cancel,
		events:    events,
		messageID: uuid.Must(uuid.NewV4()).String(),
		pending:   make(chan *ChatStreamEvent, 16),
		errCh:     make(chan error, 1),
		closeCh:   make(chan struct{}),
		trace:     sink,
		catalog:   opts.HITLCatalog,
		toolSets:  opts.ToolSetsProvider,
	}
	go stream.pump()
	return stream, nil
}

func runEZAgent(ctx context.Context, provider aimodel.Provider, messages []ChatMessage, opts ChatCompletionOptions) ([]ChatMessage, error) {
	sysFromMsgs, rest := splitSystemFromMessages(messages)
	if sysFromMsgs != "" {
		opts.EphemeralSystemPrompts = append(opts.EphemeralSystemPrompts, sysFromMsgs)
	}

	a, sink, err := buildAgent(ctx, provider, &opts, true)
	if err != nil {
		return nil, err
	}
	in := messagesToRunInput(rest, provider.Caps())
	res, err := a.Run(ctx, in)
	if err != nil {
		// Non-stream Run uses a no-op emit, so RunError is never observed; record here.
		if sink != nil {
			sink.recordError(context.WithoutCancel(ctx), err.Error())
		}
		return nil, err
	}
	if res == nil {
		return nil, fmt.Errorf("agent returned nil result")
	}
	if res.StopReason == run.StopInterrupted {
		// Non-stream Exchange cannot hand off to the browser; surface as error content in tool sense.
		return AgentMessagesToChat(res.Messages), fmt.Errorf("%w", ErrClientToolHandoff)
	}
	return AgentMessagesToChat(res.Messages), nil
}
