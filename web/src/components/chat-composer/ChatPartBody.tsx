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

import { CaretRightOutlined, PauseOutlined } from '@ant-design/icons';
import { XMarkdown, type XMarkdownProps } from '@ant-design/x-markdown';
import { createStyles } from 'antd-style';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchPrivateFileBlob } from './chatFile';
import { AuthenticatedFileImage } from './EzFileImage';
import type { ChatPart } from './edit';
import { ezFileDomPurifyConfig } from './ezFileSanitize';

const useStyle = createStyles(({ token, css }) => ({
  root: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-end;
    width: 100%;
  `,
  text: css`
    width: 100%;
    text-align: inherit;
  `,
  image: css`
    max-width: min(100%, 320px);
    border-radius: 8px;
    overflow: hidden;
  `,
  audioPlayer: css`
    display: flex;
    align-items: center;
    gap: 8px;
    width: min(100%, 240px);
    min-width: 180px;
    padding: 4px 8px 4px 4px;
    border-radius: 8px;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
  `,
  playButton: css`
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    color: ${token.colorTextLightSolid};
    background: ${token.colorPrimary};
    font-size: 11px;
    transition: opacity 0.15s ease;
    &:hover {
      opacity: 0.88;
    }
    &:disabled {
      cursor: wait;
      opacity: 0.65;
    }
  `,
  audioBody: css`
    flex: 1;
    min-width: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 3px;
  `,
  progressTrack: css`
    position: relative;
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: ${token.colorFillSecondary};
    cursor: pointer;
  `,
  progressFill: css`
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: ${token.colorPrimary};
    pointer-events: none;
  `,
  timeRow: css`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    line-height: 1;
    color: ${token.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,
  timeCurrent: css`
    flex: none;
  `,
  timeDuration: css`
    flex: none;
    margin-left: auto;
  `,
  chip: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 0 8px;
    border-radius: 999px;
    background: ${token.colorFillSecondary};
    font-size: 13px;
    user-select: none;
  `,
}));

export interface ChatPartBodyProps {
  parts: ChatPart[];
  components: XMarkdownProps['components'];
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const BubbleAudioPart: React.FC<{ part: Extract<ChatPart, { type: 'audio' }>; playLabel: string; pauseLabel: string }> = ({
  part,
  playLabel,
  pauseLabel,
}) => {
  const { styles } = useStyle();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const durationRef = useRef(0);
  const probingRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const applyDuration = useCallback((value: number) => {
    if (!Number.isFinite(value) || value <= 0) return;
    if (Math.abs(durationRef.current - value) < 0.01) return;
    durationRef.current = value;
    setDuration(value);
  }, []);

  // MediaRecorder WebM blobs often report duration as Infinity until forced to seek.
  const resolveDuration = useCallback((audio: HTMLAudioElement) => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      applyDuration(audio.duration);
      return;
    }
    if (probingRef.current) return;
    probingRef.current = true;
    const onTimeUpdate = () => {
      if (!Number.isFinite(audio.duration) || audio.duration === Infinity) return;
      audio.removeEventListener('timeupdate', onTimeUpdate);
      applyDuration(audio.duration);
      audio.currentTime = 0;
      probingRef.current = false;
      setCurrent(0);
    };
    audio.addEventListener('timeupdate', onTimeUpdate);
    try {
      audio.currentTime = 1e101;
    } catch {
      probingRef.current = false;
      audio.removeEventListener('timeupdate', onTimeUpdate);
    }
  }, [applyDuration]);

  const ensureAudio = useCallback(async () => {
    if (audioRef.current && objectUrlRef.current) return audioRef.current;
    const blob = await fetchPrivateFileBlob(part.file_id);
    objectUrlRef.current = URL.createObjectURL(blob);
    const audio = new Audio(objectUrlRef.current);
    audio.preload = 'metadata';
    audio.ontimeupdate = () => {
      if (!probingRef.current) setCurrent(audio.currentTime);
      if (durationRef.current <= 0 && Number.isFinite(audio.duration) && audio.duration > 0) {
        applyDuration(audio.duration);
      }
    };
    audio.onloadedmetadata = () => resolveDuration(audio);
    audio.ondurationchange = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) applyDuration(audio.duration);
    };
    audio.onended = () => {
      applyDuration(Math.max(audio.duration || 0, audio.currentTime, durationRef.current));
      setPlaying(false);
      setCurrent(0);
    };
    audioRef.current = audio;
    return audio;
  }, [applyDuration, part.file_id, resolveDuration]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const audio = await ensureAudio();
        if (cancelled) return;
        // Force metadata load for blob URLs that skip loadedmetadata until accessed.
        audio.load();
      } catch {
        // Duration stays unknown until play.
      }
    })();
    return () => {
      cancelled = true;
      audioRef.current?.pause();
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      audioRef.current = null;
    };
  }, [ensureAudio]);

  const toggle = useCallback(async () => {
    if (playing && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }
    setLoading(true);
    try {
      const audio = await ensureAudio();
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    } finally {
      setLoading(false);
    }
  }, [ensureAudio, playing]);

  const seek = useCallback(async (event: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || duration <= 0) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const next = ratio * duration;
    try {
      const audio = await ensureAudio();
      audio.currentTime = next;
      setCurrent(next);
    } catch {
      // ignore seek failures before the blob is ready
    }
  }, [duration, ensureAudio]);

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <div className={styles.audioPlayer}>
      <button
        type="button"
        className={styles.playButton}
        aria-label={playing ? pauseLabel : playLabel}
        disabled={loading}
        onClick={() => void toggle()}
      >
        {playing ? <PauseOutlined /> : <CaretRightOutlined />}
      </button>
      <div className={styles.audioBody}>
        <div
          ref={trackRef}
          className={styles.progressTrack}
          role="slider"
          aria-label={part.name}
          aria-valuemin={0}
          aria-valuemax={Math.floor(duration) || 0}
          aria-valuenow={Math.floor(current)}
          tabIndex={0}
          onClick={(event) => { void seek(event); }}
        >
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>
        <div className={styles.timeRow}>
          <span className={styles.timeCurrent}>{formatAudioTime(current)}</span>
          <span className={styles.timeDuration}>{duration > 0 ? formatAudioTime(duration) : '--:--'}</span>
        </div>
      </div>
    </div>
  );
};

export const ChatPartBody: React.FC<ChatPartBodyProps> = ({ parts, components }) => {
  const { styles } = useStyle();
  const { t } = useTranslation('ai');
  const playLabel = t('chat.playAudio', { defaultValue: 'Play' });
  const pauseLabel = t('chat.pauseAudio', { defaultValue: 'Pause' });

  return (
    <div className={styles.root}>
      {parts.map((part, index) => {
        const key = `${part.type}-${index}`;
        switch (part.type) {
          case 'text':
            if (!part.text) return null;
            return (
              <div key={key} className={styles.text}>
                <XMarkdown
                  paragraphTag="div"
                  content={part.text}
                  components={components}
                  config={{ breaks: true }}
                  dompurifyConfig={ezFileDomPurifyConfig}
                />
              </div>
            );
          case 'image':
            // Render directly: XMarkdown's DOMPurify strips the custom ez-file: protocol from img src.
            return (
              <div key={key} className={styles.image}>
                <AuthenticatedFileImage fileId={part.file_id} alt={part.name} />
              </div>
            );
          case 'audio':
            return (
              <BubbleAudioPart
                key={key}
                part={part}
                playLabel={playLabel}
                pauseLabel={pauseLabel}
              />
            );
          case 'file':
            return (
              <span key={key} className={styles.chip} title={part.name}>
                {part.name}
              </span>
            );
          case 'skill':
            return (
              <span key={key} className={styles.chip}>
                {part.name}
              </span>
            );
          default:
            return null;
        }
      })}
    </div>
  );
};
