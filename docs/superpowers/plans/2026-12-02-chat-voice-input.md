# Chat Hold-to-Talk Voice Input Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a hold-to-talk mic beside Send that can transcribe via Web Speech API and/or immediately send a recorded audio attachment, per `docs/superpowers/specs/2026-12-02-chat-voice-input-design.md`.

**Architecture:** Pure helpers decide visibility and panel actions. A `useVoiceCapture` hook owns `getUserMedia` / `MediaRecorder` / `SpeechRecognition`. `ChatComposer` wires the mic, recording affordance, post-release panel, text insert, and reuse of `insertFiles` + `send()` for voice send.

**Tech Stack:** React, antd Button/Popover, Web Speech API, MediaRecorder, existing composer `edit.ts` attachment rules, i18next `ai` locale packs, node:test for pure helpers.

## Global Constraints

- No server-side STT; browser Web Speech only for Transcribe.
- Audio send reuses chat attachment rules: MIME allow-list, ≤512KB, at most one audio, requires `audio_in`.
- Mic hidden when any text node is non-empty; skills/attachments alone do not hide it.
- Show mic if `audio_in` OR speech supported in a secure context; hide if neither.
- Release always opens a panel when at least one action is available (never auto-fire).
- Auto-stop at ~60s. English comments; user-facing strings via i18n.
- Spec: `docs/superpowers/specs/2026-12-02-chat-voice-input-design.md`.

## File structure

| File | Responsibility |
|------|----------------|
| `web/src/components/chat-composer/voiceCapture.ts` | Pure helpers: speech support detection, panel action selection, composer-has-text |
| `web/src/components/chat-composer/voiceCapture.test.ts` | Unit tests for those helpers |
| `web/src/components/chat-composer/useVoiceCapture.ts` | Hook: start/stop MediaRecorder + SpeechRecognition, 60s timer, results |
| `web/src/components/chat-composer/ChatComposer.tsx` | Mic UI, panel, wire insert text / insert+send audio |
| `web/src/i18n/*/ai.ts` | Mic / panel / error strings |

---

### Task 1: Pure voice helpers + tests

**Files:**
- Create: `web/src/components/chat-composer/voiceCapture.ts`
- Create: `web/src/components/chat-composer/voiceCapture.test.ts`

**Interfaces:**
- Produces:
  - `speechRecognitionSupported(win?: Window & typeof globalThis): boolean`
  - `composerHasText(nodes: readonly ComposerNode[]): boolean`
  - `type VoicePanelAction = 'transcribe' | 'send-voice'`
  - `voicePanelActions(input: { speechSupported: boolean; audioIn: boolean; transcript: string; audioFile: File | null; canAcceptAudio: boolean }): VoicePanelAction[]`

- [ ] **Step 1: Write the failing tests**

```ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { composerHasText, speechRecognitionSupported, voicePanelActions } from './voiceCapture.ts';

test('composerHasText ignores skills and empty text', () => {
  assert.equal(composerHasText([{ type: 'text', id: 'a', text: '' }, { type: 'skill', id: 'skill:x' }]), false);
  assert.equal(composerHasText([{ type: 'text', id: 'a', text: 'hi' }]), true);
});

test('speechRecognitionSupported needs secure context and constructor', () => {
  assert.equal(speechRecognitionSupported({ isSecureContext: false, SpeechRecognition: function () {} } as never), false);
  assert.equal(speechRecognitionSupported({ isSecureContext: true, webkitSpeechRecognition: function () {} } as never), true);
});

test('voicePanelActions lists only usable actions', () => {
  const file = new File([new Uint8Array([1])], 'voice.webm', { type: 'audio/webm' });
  assert.deepEqual(
    voicePanelActions({ speechSupported: true, audioIn: true, transcript: 'hello', audioFile: file, canAcceptAudio: true }),
    ['transcribe', 'send-voice'],
  );
  assert.deepEqual(
    voicePanelActions({ speechSupported: true, audioIn: false, transcript: 'hello', audioFile: null, canAcceptAudio: false }),
    ['transcribe'],
  );
  assert.deepEqual(
    voicePanelActions({ speechSupported: false, audioIn: true, transcript: '', audioFile: file, canAcceptAudio: false }),
    [],
  );
});
```

- [ ] **Step 2: Run tests — expect FAIL**

Run: `cd web && node --import tsx --test src/components/chat-composer/voiceCapture.test.ts`  
Expected: FAIL (module missing)

- [ ] **Step 3: Implement helpers**

```ts
import type { ComposerNode } from './document';

export type VoicePanelAction = 'transcribe' | 'send-voice';

export function composerHasText(nodes: readonly ComposerNode[]): boolean {
  return nodes.some((node) => node.type === 'text' && node.text.trim().length > 0);
}

export function speechRecognitionSupported(win: Window & typeof globalThis = window): boolean {
  if (!win.isSecureContext) return false;
  const w = win as Window & {
    SpeechRecognition?: new () => unknown;
    webkitSpeechRecognition?: new () => unknown;
  };
  return typeof w.SpeechRecognition === 'function' || typeof w.webkitSpeechRecognition === 'function';
}

export function voicePanelActions(input: {
  speechSupported: boolean;
  audioIn: boolean;
  transcript: string;
  audioFile: File | null;
  canAcceptAudio: boolean;
}): VoicePanelAction[] {
  const actions: VoicePanelAction[] = [];
  if (input.speechSupported && input.transcript.trim()) actions.push('transcribe');
  if (input.audioIn && input.audioFile && input.canAcceptAudio) actions.push('send-voice');
  return actions;
}
```

- [ ] **Step 4: Run tests — expect PASS**

Run: `cd web && node --import tsx --test src/components/chat-composer/voiceCapture.test.ts`

- [ ] **Step 5: Commit**

```bash
git add -f docs/superpowers/plans/2026-12-02-chat-voice-input.md \
  web/src/components/chat-composer/voiceCapture.ts \
  web/src/components/chat-composer/voiceCapture.test.ts
git commit -m "feat: add voice capture panel helpers"
```

---

### Task 2: `useVoiceCapture` hook

**Files:**
- Create: `web/src/components/chat-composer/useVoiceCapture.ts`

**Interfaces:**
- Consumes: `speechRecognitionSupported`, `audioMimeTypes` / `maxAudioBytes` from `edit.ts`
- Produces:
  - `useVoiceCapture(options: { audioIn: boolean; lang: string }): { supportedSpeech: boolean; recording: boolean; start: () => Promise<void>; stop: () => Promise<VoiceTake>; cancel: () => void }`
  - `type VoiceTake = { transcript: string; audioFile: File | null; error?: 'permission' | 'record' | 'empty' }`

- [ ] **Step 1: Implement the hook**

Behavior:
- `start`: if already recording, return. `getUserMedia({ audio: true })` when `audioIn` or speech needs mic (speech often uses its own mic; still request when recording audio). Start `MediaRecorder` with first supported type from `audio/webm`, `audio/mp4`, `audio/wav`, `audio/mpeg` when `audioIn`. Start `SpeechRecognition` when supported: `continuous = true`, `interimResults = true`, `lang = options.lang`, accumulate final `result[0].transcript`. Set 60s timeout to call internal stop signal.
- `stop`: clear timer; stop recognition; `recorder.stop()`; stop media tracks; wait for `dataavailable` / blob; if blob size 0 or > `maxAudioBytes` or disallowed MIME, `audioFile = null`; build `File` named `voice.<ext>`; return `{ transcript, audioFile, error }` (`permission` on getUserMedia failure, `empty` when both empty).
- `cancel`: abort without returning a take to the UI (stop tracks, ignore blob).

Keep the hook free of React UI; only `useState`/`useRef`/`useCallback` for recording flag.

- [ ] **Step 2: Smoke-check TypeScript**

Run: `cd web && npx tsc --noEmit -p tsconfig.json 2>&1 | head -40`  
(or project’s usual typecheck). Fix type errors in the new file.

- [ ] **Step 3: Commit**

```bash
git add web/src/components/chat-composer/useVoiceCapture.ts
git commit -m "feat: add useVoiceCapture for hold-to-talk"
```

---

### Task 3: Wire mic + panel into ChatComposer + i18n

**Files:**
- Modify: `web/src/components/chat-composer/ChatComposer.tsx`
- Modify: `web/src/i18n/en-US/ai.ts`, `zh-CN/ai.ts`, `de-DE/ai.ts`, `fr-FR/ai.ts`, `es-ES/ai.ts`, `sv-SE/ai.ts`, `ar-AE/ai.ts`

**Interfaces:**
- Consumes: `useVoiceCapture`, `composerHasText`, `voicePanelActions`, `speechRecognitionSupported`, existing `insertFiles`, `insertText`/`publish`, `send`

- [ ] **Step 1: Add i18n keys** (all 7 locales)

```ts
holdToTalk: 'Hold to talk', // zh: 按住说话
voiceTranscribe: 'Transcribe', // zh: 转文字
voiceSend: 'Send voice', // zh: 发送语音
voiceCancel: 'Cancel', // zh: 取消
voicePermissionDenied: 'Microphone permission denied.',
voiceRecordFailed: 'Could not record audio.',
voiceEmpty: 'No speech detected.',
voiceAudioBlocked: 'Cannot add another audio clip to this message.',
```

- [ ] **Step 2: Wire UI in ChatComposer**

- Import `AudioOutlined` (or similar) from `@ant-design/icons`.
- `const speechOk = speechRecognitionSupported();`
- `const showMic = !composerHasText(value.nodes) && (capabilities.audio_in || speechOk) && !loading;`
- `const voice = useVoiceCapture({ audioIn: capabilities.audio_in, lang: i18n.language });`
- State: `voicePanel: null | { actions: VoicePanelAction[]; transcript: string; audioFile: File | null }`
- Mic button: `onPointerDown` → `preventDefault`, `setPointerCapture`, `voice.start()`; `onPointerUp`/`onPointerCancel` → `voice.stop()` then compute `voicePanelActions({... canAcceptAudio: rejectionFor(file,...) == null })`; if actions empty → `setNotice` from take.error; else set panel.
- Panel: Popover/`div` with buttons Transcribe / Send voice / Cancel.
  - Transcribe: `insertText` at caret via existing publish path; clear panel.
  - Send voice: `insertFiles([audioFile], null)` then `void send()`; clear panel. If insert rejected, show notice and do not send.
  - Cancel: clear panel / `voice.cancel` if needed.
- Mic disabled while `sending` or `voice.recording` handled by pointer lifecycle; show recording style when `voice.recording`.
- Place mic immediately before the Send/Stop control in the footer Flex.

- [ ] **Step 3: Manual sanity**

- Empty composer + speech + audio_in: hold, release, see both actions.
- Type text: mic hides.
- Transcribe inserts text and hides mic.
- Send voice uploads and clears composer like a normal send.

- [ ] **Step 4: Commit**

```bash
git add web/src/components/chat-composer/ChatComposer.tsx web/src/i18n/*/ai.ts
git commit -m "feat: add hold-to-talk mic with transcribe and send-voice panel"
```

---

## Spec coverage check

| Spec requirement | Task |
|------------------|------|
| Mic beside Send; hide on text | 3 |
| Visibility: audio_in OR speech | 1 + 3 |
| Hold/release + panel | 2 + 3 |
| Transcribe insert, no auto-send | 3 |
| Send voice immediate send | 3 |
| Hide Transcribe if no speech / empty | 1 + 3 |
| Hide Send voice if no audio_in / limits | 1 + 3 |
| 60s auto-stop | 2 |
| Web Speech + MediaRecorder, no server STT | 2 |
| i18n | 3 |
| Helper unit tests | 1 |
