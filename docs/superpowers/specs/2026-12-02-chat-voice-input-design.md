# Chat composer hold-to-talk voice input

Extend the multimodal chat composer with a hold-to-talk control next to Send. After release, the user chooses **transcribe to text** and/or **send as audio**, depending on browser and model capabilities. This builds on the multimodal composer (`parts`, chat attachment upload, `audio_in`); it does not add server-side speech-to-text.

## Goals

- Empty (no non-empty text): show a mic button beside Send.
- Non-empty text in the composer: hide the mic.
- Hold to capture; release opens a small action panel.
- Panel actions: convert the utterance to text (insert, do not auto-send) and/or send the recording as an audio attachment immediately.
- No new backend STT. Use the browser Web Speech API for transcription and the existing chat audio upload path for send-voice.

## Non-goals (this version)

- Server-side or third-party transcription.
- WeChat-style slide-to-cancel / slide-to-transcribe zones.
- A mode toggle before recording.
- Auto-send after transcription.
- Changing provider `audio_in` rules or raising the 512KB / one-audio-per-message limits.

## Visibility

Show the mic when **either**:

- the active model reports `capabilities.audio_in`, or
- the page is in a secure context and `window.SpeechRecognition` or `window.webkitSpeechRecognition` exists.

Hide the mic when neither path is available, when the composer document has any non-empty text node, or while the composer is blocked the same way Send is (stream in flight, attachment upload/send in progress). Skill chips and attachment chips alone do **not** hide the mic.

## Interaction

1. `pointerdown` on the mic (primary button / touch): request microphone access if needed; start capture for every path that is available (`MediaRecorder` when `audio_in`, `SpeechRecognition` when supported). Show a simple recording affordance (pulse and/or elapsed time).
2. `pointerup` / `pointercancel`: stop capture and open the action panel anchored near the mic.
3. Panel actions (only those that produced a usable result for this take):
   - **Transcribe**: shown only when Speech Recognition is supported and this take produced non-empty transcript text. Inserts the text into the composer at the caret (same insert path as typed text). Does **not** send.
   - **Send voice**: shown only when `audio_in` is true and this take produced a valid audio blob. Inserts one audio attachment (reusing the composer attachment model), then runs the normal send path immediately so the turn uploads and streams without an extra Send click. Existing skill chips and other ready attachments in the document go with that send.
   - **Cancel** / click outside / Escape: discard the take (blob and transcript).
4. If only one action is available, still show the panel (with Cancel) so a release cannot fire send or insert by accident.
5. If the take is unusable (permission denied, record failure, empty transcript and no audio, clip too short): show a short error notice and do not open an empty action panel.
6. Auto-stop around **60 seconds**; then open the panel with whatever was captured.

## Capture details

- Prefer a dedicated hook/module (for example `useVoiceCapture`) so `ChatComposer` only handles UI and wiring.
- **Audio send path**: `getUserMedia` + `MediaRecorder`. Prefer a MIME type already accepted by chat audio (`audio/webm`, `audio/mp4`, `audio/wav`, `audio/mpeg` as the browser allows). Name the file something like `voice.webm` / `voice.mp4`. Enforce the existing composer rules before offering Send voice: allow-list MIME, ≤512KB after encode, at most one audio attachment in the document. If the document already has an audio attachment, omit Send voice and explain why.
- **Transcribe path**: Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`), `interimResults` optional for future UI, final transcript used for the panel. `lang` follows the active i18n language (for example `zh-CN`, `en-US`). If the constructor is missing or the secure-context check fails, never show Transcribe.
- Both may run for the same hold when both capabilities exist. Stopping tears down tracks and recognition so the mic indicator clears.
- Desktop mouse and touch should both work (`pointer` events + `setPointerCapture` where useful). Keyboard: mic is focusable; Space/Enter may start a press only if pointer-equivalent press-and-hold is awkward—minimum bar is pointer/touch hold; optional keyboard hold can follow later if cheap.

## Composer wiring

- Mic sits in the footer row next to Send (loading → stop control stays as today).
- Transcribe uses the existing text insert helpers; after insert, the mic hides because text is non-empty.
- Send voice reuses attachment insert + the same upload-on-send / `buildSendPayload` / `onSend` path as `@` → Upload audio. No parallel upload protocol.
- i18n: add keys for mic label, recording state, panel actions (Transcribe, Send voice, Cancel), and failure strings across the existing `ai` locale packs.

## Errors and permissions

- Mic permission denied or device missing: localized error; no panel.
- Speech errors that still leave a valid audio blob: still offer Send voice when `audio_in` allows it; omit Transcribe if there is no text.
- Non-secure context (non-HTTPS, excluding localhost): treat Speech and getUserMedia as unavailable for visibility and capture.

## Testing (lightweight)

- Unit-test pure helpers where practical (capability detection wrappers with injected globals, “which panel actions given flags + results”).
- Manual: hold/release on a Speech-capable browser with `audio_in`; Anthropic-only (`audio_in` false) still offers Transcribe when Speech works; browser without Speech only offers Send voice when `audio_in`; text in the input hides the mic; Send voice respects the one-audio and 512KB gates.

## Relation to multimodal design

Audio MIME, size, count, and `POST /api/ai/chat/attachments` rules stay exactly as in `2026-11-26-chat-multimodal-input-design.md`. This spec only adds a capture UX that feeds text insert or that same audio attachment send path.
