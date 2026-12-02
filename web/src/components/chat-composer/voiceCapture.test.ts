/**
 * Copyright 2026 Sven Victor
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { composerHasText, normalizeAudioMime, speechRecognitionSupported, voicePanelActions } from './voiceCapture.ts';

test('composerHasText ignores skills and empty text', () => {
  assert.equal(composerHasText([{ type: 'text', id: 'a', text: '' }, { type: 'skill', id: 'skill:x' }]), false);
  assert.equal(composerHasText([{ type: 'text', id: 'a', text: 'hi' }]), true);
});

test('speechRecognitionSupported needs secure context and constructor', () => {
  class FakeSpeech {}
  assert.equal(speechRecognitionSupported({ isSecureContext: false, SpeechRecognition: FakeSpeech }), false);
  assert.equal(speechRecognitionSupported({ isSecureContext: true, webkitSpeechRecognition: FakeSpeech }), true);
  assert.equal(speechRecognitionSupported({ isSecureContext: true }), false);
});

test('normalizeAudioMime strips codec parameters', () => {
  assert.equal(normalizeAudioMime('audio/webm;codecs=opus'), 'audio/webm');
  assert.equal(normalizeAudioMime('audio/mp4'), 'audio/mp4');
});

test('voicePanelActions lists only usable actions', () => {
  const file = new File([new Uint8Array([1])], 'voice.webm', { type: 'audio/webm' });
  assert.deepEqual(
    voicePanelActions({
      speechSupported: true,
      audioIn: true,
      transcript: 'hello',
      audioFile: file,
      canAcceptAudio: true,
    }),
    ['transcribe', 'send-voice'],
  );
  assert.deepEqual(
    voicePanelActions({
      speechSupported: true,
      audioIn: false,
      transcript: 'hello',
      audioFile: null,
      canAcceptAudio: false,
    }),
    ['transcribe'],
  );
  assert.deepEqual(
    voicePanelActions({
      speechSupported: false,
      audioIn: true,
      transcript: '',
      audioFile: file,
      canAcceptAudio: false,
    }),
    [],
  );
});
