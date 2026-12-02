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

import { useCallback, useEffect, useRef, useState } from 'react';
import { audioMimeTypes, maxAudioBytes } from './edit';
import { normalizeAudioMime, speechRecognitionSupported } from './voiceCapture';

const maxHoldMs = 60_000;
/** Speech-oriented Opus/AAC bitrate; ~24kbps keeps a 2s clip near 6–8KB instead of 40KB+. */
const voiceAudioBitsPerSecond = 24_000;

const recorderMimeCandidates = ['audio/webm', 'audio/mp4', 'audio/wav', 'audio/mpeg'] as const;

export type VoiceTakeError = 'permission' | 'record' | 'empty';

export type VoiceTake = {
  transcript: string;
  audioFile: File | null;
  error?: VoiceTakeError;
};

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
};

type VoiceCaptureOptions = {
  audioIn: boolean;
  lang: string;
  /** Invoked when the 60s auto-stop finishes a take (same payload as `stop`). */
  onAutoStop?: (take: VoiceTake) => void;
};

function pickRecorderMime(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  return recorderMimeCandidates.find((type) => MediaRecorder.isTypeSupported(type));
}

function extensionForMime(mime: string): string {
  if (mime.includes('mp4')) return 'mp4';
  if (mime.includes('mpeg') || mime.includes('mp3')) return 'mp3';
  if (mime.includes('wav')) return 'wav';
  return 'webm';
}

function createSpeechRecognition(): SpeechRecognitionLike | null {
  if (typeof window === 'undefined' || !speechRecognitionSupported(window)) return null;
  const w = window as Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) return null;
  return new Ctor();
}

function buildAudioFile(blob: Blob, mime: string): File | null {
  if (blob.size < 1 || blob.size > maxAudioBytes) return null;
  const type = normalizeAudioMime(blob.type || mime);
  if (!(audioMimeTypes as readonly string[]).includes(type)) return null;
  return new File([blob], `voice.${extensionForMime(type)}`, { type });
}

export function useVoiceCapture({ audioIn, lang, onAutoStop }: VoiceCaptureOptions) {
  const [recording, setRecording] = useState(false);
  const recordingRef = useRef(false);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const mimeRef = useRef('audio/webm');
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const transcriptRef = useRef('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopResolverRef = useRef<((take: VoiceTake) => void) | null>(null);
  const cancelledRef = useRef(false);
  const onAutoStopRef = useRef(onAutoStop);
  onAutoStopRef.current = onAutoStop;
  const audioInRef = useRef(audioIn);
  audioInRef.current = audioIn;
  const langRef = useRef(lang);
  langRef.current = lang;

  const supportedSpeech = typeof window !== 'undefined' && speechRecognitionSupported(window);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const tearDownMedia = () => {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    const recorder = recorderRef.current;
    recorderRef.current = null;
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.stop();
      } catch {
        // already stopped
      }
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  const finishTake = useCallback((partial: VoiceTake) => {
    clearTimer();
    recordingRef.current = false;
    setRecording(false);
    const resolve = stopResolverRef.current;
    stopResolverRef.current = null;
    resolve?.(partial);
    return partial;
  }, []);

  const collectTake = useCallback(async (): Promise<VoiceTake> => {
    const transcript = transcriptRef.current.trim();
    const recorder = recorderRef.current;
    let audioFile: File | null = null;

    if (recorder && recorder.state !== 'inactive') {
      audioFile = await new Promise<File | null>((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: mimeRef.current });
          chunksRef.current = [];
          resolve(buildAudioFile(blob, mimeRef.current));
        };
        try {
          recorder.stop();
        } catch {
          resolve(null);
        }
      });
    }

    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    recognitionRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    recorderRef.current = null;

    if (!transcript && !audioFile) {
      return { transcript: '', audioFile: null, error: 'empty' };
    }
    return { transcript, audioFile };
  }, []);

  const stoppingRef = useRef(false);

  const stop = useCallback(async (): Promise<VoiceTake> => {
    if (!recordingRef.current || stoppingRef.current) {
      return { transcript: '', audioFile: null, error: 'empty' };
    }
    stoppingRef.current = true;
    cancelledRef.current = false;
    try {
      const take = await collectTake();
      return finishTake(take);
    } finally {
      stoppingRef.current = false;
    }
  }, [collectTake, finishTake]);

  const cancel = useCallback(() => {
    cancelledRef.current = true;
    clearTimer();
    stopResolverRef.current = null;
    tearDownMedia();
    chunksRef.current = [];
    transcriptRef.current = '';
    recordingRef.current = false;
    setRecording(false);
  }, []);

  const start = useCallback(async () => {
    if (recordingRef.current) return;
    cancelledRef.current = false;
    transcriptRef.current = '';
    chunksRef.current = [];

    const wantAudio = audioInRef.current;
    const wantSpeech = speechRecognitionSupported(window);
    if (!wantAudio && !wantSpeech) {
      return;
    }

    let stream: MediaStream | null = null;
    if (wantAudio) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch {
        const take: VoiceTake = { transcript: '', audioFile: null, error: 'permission' };
        onAutoStopRef.current?.(take);
        return;
      }
      if (cancelledRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      const mime = pickRecorderMime() ?? 'audio/webm';
      mimeRef.current = mime;
      try {
        const options: MediaRecorderOptions = { audioBitsPerSecond: voiceAudioBitsPerSecond };
        if (MediaRecorder.isTypeSupported(mime)) {
          options.mimeType = mime;
        }
        const recorder = new MediaRecorder(stream, options);
        mimeRef.current = normalizeAudioMime(recorder.mimeType || mime);
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) chunksRef.current.push(event.data);
        };
        recorder.start(250);
        recorderRef.current = recorder;
      } catch {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        const take: VoiceTake = { transcript: '', audioFile: null, error: 'record' };
        onAutoStopRef.current?.(take);
        return;
      }
    }

    if (wantSpeech) {
      const recognition = createSpeechRecognition();
      if (recognition) {
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = langRef.current || 'en-US';
        recognition.onresult = (event) => {
          let text = '';
          for (let i = 0; i < event.results.length; i += 1) {
            text += event.results[i]?.[0]?.transcript ?? '';
          }
          transcriptRef.current = text.trim();
        };
        recognition.onerror = () => {
          // Keep any audio blob; empty transcript simply omits Transcribe.
        };
        try {
          recognition.start();
          recognitionRef.current = recognition;
        } catch {
          recognitionRef.current = null;
        }
      }
    }

    recordingRef.current = true;
    setRecording(true);
    clearTimer();
    timerRef.current = setTimeout(() => {
      void (async () => {
        if (!recordingRef.current || stoppingRef.current) return;
        stoppingRef.current = true;
        try {
          const take = await collectTake();
          const finished = finishTake(take);
          onAutoStopRef.current?.(finished);
        } finally {
          stoppingRef.current = false;
        }
      })();
    }, maxHoldMs);
  }, [collectTake, finishTake]);

  useEffect(() => () => {
    clearTimer();
    tearDownMedia();
  }, []);

  return {
    supportedSpeech,
    recording,
    start,
    stop,
    cancel,
  };
}
