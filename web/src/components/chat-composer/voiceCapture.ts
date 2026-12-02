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

import type { ComposerNode } from './document';

export type VoicePanelAction = 'transcribe' | 'send-voice';

export type SpeechWindow = {
  isSecureContext?: boolean;
  SpeechRecognition?: new () => unknown;
  webkitSpeechRecognition?: new () => unknown;
};

export function composerHasText(nodes: readonly ComposerNode[]): boolean {
  return nodes.some((node) => node.type === 'text' && node.text.trim().length > 0);
}

export function speechRecognitionSupported(win: SpeechWindow = typeof window !== 'undefined' ? window : {}): boolean {
  if (!win.isSecureContext) return false;
  return typeof win.SpeechRecognition === 'function' || typeof win.webkitSpeechRecognition === 'function';
}

/** Strip codec parameters so `audio/webm;codecs=opus` matches the allow list. */
export function normalizeAudioMime(mime: string): string {
  return mime.split(';', 1)[0]?.trim().toLowerCase() ?? '';
}

export function voicePanelActions(input: {
  speechSupported: boolean;
  audioIn: boolean;
  transcript: string;
  audioFile: File | null;
  canAcceptAudio: boolean;
}): VoicePanelAction[] {
  const actions: VoicePanelAction[] = [];
  if (input.speechSupported && input.transcript.trim()) {
    actions.push('transcribe');
  }
  if (input.audioIn && input.audioFile && input.canAcceptAudio) {
    actions.push('send-voice');
  }
  return actions;
}
