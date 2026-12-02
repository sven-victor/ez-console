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
  mediaRow: css`
    display: flex;
    align-items: center;
    gap: 6px;
    max-width: 220px;
    padding: 4px;
    border-radius: 8px;
    background: ${token.colorFillQuaternary};
  `,
  cardName: css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 120px;
    font-size: 12px;
  `,
  chipButton: css`
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 0 4px;
    color: ${token.colorPrimary};
    font-size: 12px;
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

const BubbleAudioPart: React.FC<{ part: Extract<ChatPart, { type: 'audio' }>; playLabel: string; pauseLabel: string }> = ({
  part,
  playLabel,
  pauseLabel,
}) => {
  const { styles } = useStyle();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => () => {
    audioRef.current?.pause();
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const toggle = useCallback(async () => {
    if (playing && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }
    audioRef.current?.pause();
    setLoading(true);
    try {
      if (!objectUrlRef.current) {
        const blob = await fetchPrivateFileBlob(part.file_id);
        objectUrlRef.current = URL.createObjectURL(blob);
      }
      const audio = new Audio(objectUrlRef.current);
      audioRef.current = audio;
      audio.onended = () => setPlaying(false);
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    } finally {
      setLoading(false);
    }
  }, [part.file_id, playing]);

  return (
    <div className={styles.mediaRow}>
      <span className={styles.cardName}>{part.name}</span>
      <button
        type="button"
        className={styles.chipButton}
        aria-label={playing ? pauseLabel : playLabel}
        disabled={loading}
        onClick={() => void toggle()}
      >
        {loading ? '…' : playing ? pauseLabel : playLabel}
      </button>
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