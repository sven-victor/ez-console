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

import { ArrowUpOutlined, AudioOutlined, PauseOutlined } from '@ant-design/icons';
import { Alert, Button, Dropdown, Flex, Modal, Popover, Tag } from 'antd';
import { createStyles } from 'antd-style';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { LuBookOpenText } from 'react-icons/lu';
import { useTranslation } from 'react-i18next';
import api from '@/service/api';
import type { Attachment, ComposerNode } from './document';
import {
  attachmentKindForMime,
  audioMimeTypes,
  buildSendPayload,
  canSendDocument,
  documentText,
  filterMentionLabels,
  hasSkill,
  imageMimeTypes,
  insertPieces,
  insertText,
  kindsOf,
  mentionFrom,
  newId,
  parseSkillNodeId,
  rejectionFor,
  removeChip,
  replaceRange,
  resolveAttachmentMime,
  skillNodeId,
  takeFiles,
  textFileAccept,
  type ChatPart,
  type ComposerCapabilities,
  type ComposerSendPayload,
  type Mention,
  type RejectReason,
  type TextCaret,
} from './edit';
import { captureFrame, cropCanvas } from './useScreenshot';
import { useVoiceCapture, type VoiceTake } from './useVoiceCapture';
import {
  composerHasText,
  speechRecognitionSupported,
  voicePanelActions,
  type VoicePanelAction,
} from './voiceCapture';

export type { ChatPart, ComposerSendPayload };

export type ComposerSkillOption = { id: string; name: string };

export type ComposerValue = {
  nodes: ComposerNode[];
  attachments: Attachment[];
};

export type ChatComposerProps = {
  capabilities: ComposerCapabilities;
  skills: readonly ComposerSkillOption[];
  domains: readonly string[];
  value: ComposerValue;
  onChange: (value: ComposerValue) => void;
  onSend: (payload: ComposerSendPayload) => void;
  loading: boolean;
  onCancel: () => void;
  className?: string;
};

type MenuEntry = {
  key: string;
  /** Plain text used for @-query filtering. */
  label: string;
  display: React.ReactNode;
  run: 'image' | 'audio' | 'file' | 'screenshot' | 'skill';
  skillType?: 'skill' | 'domain';
  skillValue?: string;
};

type OpenMenu = { mention: Mention; active: number };

type CropState = {
  canvas: HTMLCanvasElement;
  rect: { x: number; y: number; w: number; h: number };
};

const zws = '\u200b';

const useStyle = createStyles(({ token, css }) => ({
  shell: css`
    width: 100%;
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    &:focus-within {
      border-color: ${token.colorPrimary};
    }
  `,
  drag: css`
    border-color: ${token.colorPrimary};
    background: ${token.colorPrimaryBg};
  `,
  editorWrap: css`
    position: relative;
  `,
  placeholder: css`
    position: absolute;
    top: 0;
    left: 0;
    color: ${token.colorTextPlaceholder};
    pointer-events: none;
    line-height: 1.6;
  `,
  editor: css`
    min-height: 48px;
    outline: none;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.6;
  `,
  text: css`
    white-space: pre-wrap;
    vertical-align: middle;
  `,
  chip: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 1px 6px;
    min-height: 22px;
    border-radius: 999px;
    background: ${token.colorFillSecondary};
    vertical-align: middle;
    line-height: 18px;
    box-sizing: border-box;
    user-select: none;
    &[data-kind='audio'],
    &[data-kind='image'] {
      cursor: pointer;
    }
    &[data-status='error'] {
      background: ${token.colorErrorBg};
      color: ${token.colorError};
    }
  `,
  previewMask: css`
    position: fixed;
    inset: 0;
    z-index: 1100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 0, 0, 0.72);
    cursor: zoom-out;
  `,
  previewImage: css`
    max-width: min(96vw, 1280px);
    max-height: 92vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: ${token.boxShadowSecondary};
    cursor: default;
  `,
  chipLabel: css`
    display: inline-block;
    line-height: 18px;
    font-size: 13px;
  `,
  inlineThumb: css`
    width: 16px;
    height: 16px;
    object-fit: cover;
    border-radius: 3px;
    display: block;
    flex: none;
  `,
  chipButton: css`
    border: 0;
    background: transparent;
    padding: 0 2px;
    cursor: pointer;
    color: inherit;
    line-height: 18px;
    font-size: 13px;
  `,
  menu: css`
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(100% + 4px);
    z-index: 20;
    max-height: 240px;
    overflow: auto;
    margin: 0;
    padding: 4px;
    list-style: none;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    background: ${token.colorBgElevated};
    box-shadow: ${token.boxShadowSecondary};
  `,
  menuItem: css`
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    text-align: start;
    border: 0;
    background: transparent;
    border-radius: ${token.borderRadiusSM}px;
    padding: 6px 8px;
    cursor: pointer;
    color: ${token.colorText};
    &[data-active='true'] {
      background: ${token.colorPrimaryBg};
    }
  `,
  empty: css`
    padding: 6px 8px;
    color: ${token.colorTextSecondary};
  `,
  micRecording: css`
    color: ${token.colorError} !important;
  `,
  voicePanel: css`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 140px;
  `,
  frame: css`
    position: relative;
    overflow: hidden;
    max-height: 60vh;
    cursor: crosshair;
    canvas {
      display: block;
      width: 100%;
      height: auto;
      max-height: 60vh;
    }
  `,
  hint: css`
    margin-bottom: 8px;
    color: ${token.colorTextSecondary};
  `,
}));

function filesFromClipboard(data: DataTransfer): File[] {
  const listed = Array.from(data.files);
  if (listed.length > 0) return listed;
  const files: File[] = [];
  for (const item of Array.from(data.items)) {
    if (item.kind !== 'file') continue;
    const file = item.getAsFile();
    if (file) files.push(file);
  }
  return files;
}

function imagesFirst(files: File[]): File[] {
  const images: File[] = [];
  const rest: File[] = [];
  for (const file of files) {
    if (file.type.startsWith('image/')) images.push(file);
    else rest.push(file);
  }
  return [...images, ...rest];
}

function stripMarks(text: string): string {
  return text.split(zws).join('');
}

function readNodeText(element: HTMLElement): string {
  return stripMarks(element.textContent ?? '');
}

function writeNodeText(element: HTMLElement, text: string) {
  element.textContent = text.length === 0 ? zws : text;
}

function readCaret(root: HTMLElement): TextCaret | null {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  if (!root.contains(range.startContainer)) return null;
  if (range.startContainer === root) {
    const next = root.childNodes[range.startOffset] as HTMLElement | undefined;
    const previous = root.childNodes[range.startOffset - 1] as HTMLElement | undefined;
    const target = next?.dataset?.nodeType === 'text' ? next : previous;
    if (!target || target.nodeType !== Node.ELEMENT_NODE || !target.dataset.nodeId) return null;
    if (target.dataset.nodeType !== 'text') return null;
    return {
      id: target.dataset.nodeId,
      offset: target === previous ? readNodeText(target).length : 0,
    };
  }
  const owner = range.startContainer.nodeType === Node.ELEMENT_NODE
    ? range.startContainer as HTMLElement
    : range.startContainer.parentElement;
  const span = owner?.closest('[data-node-id]');
  if (!span || !root.contains(span)) return null;
  const id = span.getAttribute('data-node-id');
  if (!id) return null;
  if (span.getAttribute('data-node-type') !== 'text') {
    const following = span.nextElementSibling;
    const followingId = following?.getAttribute('data-node-id');
    if (following?.getAttribute('data-node-type') === 'text' && followingId) {
      return { id: followingId, offset: 0 };
    }
    return null;
  }
  const before = range.cloneRange();
  before.selectNodeContents(span);
  before.setEnd(range.startContainer, range.startOffset);
  return { id, offset: stripMarks(before.toString()).length };
}

function restoreCaret(root: HTMLElement, caret: TextCaret) {
  const span = root.querySelector(`[data-node-id="${CSS.escape(caret.id)}"]`);
  if (!span) return;
  const selection = window.getSelection();
  if (!selection) return;
  const range = document.createRange();
  if (span.getAttribute('data-node-type') === 'text') {
    const textNode = span.firstChild;
    if (!textNode) return;
    const raw = textNode.textContent ?? '';
    let seen = 0;
    let index = 0;
    for (; index < raw.length && seen < caret.offset; index += 1) {
      if (raw[index] !== zws) seen += 1;
    }
    range.setStart(textNode, index);
    range.collapse(true);
  } else {
    range.setStartAfter(span);
    range.collapse(true);
  }
  selection.removeAllRanges();
  selection.addRange(range);
}

function domIsClean(root: HTMLElement, nodes: ComposerNode[]): boolean {
  if (root.childNodes.length !== nodes.length) return false;
  for (let index = 0; index < nodes.length; index += 1) {
    const child = root.childNodes[index];
    if (child?.nodeType !== Node.ELEMENT_NODE) return false;
    const element = child as HTMLElement;
    const node = nodes[index];
    if (!node || element.dataset.nodeId !== node.id || element.dataset.nodeType !== node.type) return false;
    if (node.type === 'text' && readNodeText(element) !== node.text) return false;
  }
  return true;
}

function readDocument(root: HTMLElement, previous: ComposerNode[]): ComposerNode[] {
  const next: ComposerNode[] = [];
  let loose = '';
  const flush = () => {
    if (!loose) return;
    next.push({ type: 'text', id: newId(), text: loose });
    loose = '';
  };
  for (const child of Array.from(root.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      loose += stripMarks(child.textContent ?? '');
      continue;
    }
    if (child.nodeType !== Node.ELEMENT_NODE) continue;
    const element = child as HTMLElement;
    const type = element.dataset.nodeType;
    const id = element.dataset.nodeId;
    if ((type === 'attachment' || type === 'skill') && id) {
      flush();
      const existing = previous.find((node) => node.id === id && node.type === type);
      if (existing) next.push(existing);
      continue;
    }
    if (type === 'text' && id) {
      flush();
      next.push({ type: 'text', id, text: readNodeText(element) });
      continue;
    }
    loose += stripMarks(element.innerText ?? '');
  }
  flush();
  if (next.length === 0) return [{ type: 'text', id: previous.find((node) => node.type === 'text')?.id ?? newId(), text: '' }];
  return next;
}

function structureKey(nodes: ComposerNode[]): string {
  return nodes.map((node) => `${node.type}:${node.id}`).join('|');
}

function composerKey(value: ComposerValue, names: string[], labelMark: string): string {
  return JSON.stringify({
    nodes: value.nodes,
    attachments: value.attachments.map((item) => ({
      id: item.id,
      name: item.name,
      status: item.status,
      error: item.error ?? '',
      kind: item.kind,
      preview: item.previewUrl ?? '',
    })),
    names,
    labelMark,
  });
}

function uploadErrorText(error: unknown, fallback: string): string {
  if (typeof error === 'string' && error) return error;
  if (error instanceof Error && error.message) return error.message;
  if (error && typeof error === 'object') {
    const record = error as { err?: unknown; message?: unknown };
    if (typeof record.err === 'string' && record.err) return record.err;
    if (typeof record.message === 'string' && record.message) return record.message;
  }
  return fallback;
}

function isCaptureCancel(error: unknown): boolean {
  return error instanceof DOMException
    && (error.name === 'NotAllowedError' || error.name === 'AbortError' || error.name === 'NotFoundError');
}

function reasonText(reason: RejectReason, translate: (key: string, options: { defaultValue: string }) => string): string {
  switch (reason) {
    case 'image-type':
      return translate('chat.imageTypeRejected', { defaultValue: 'Only PNG, JPEG, WebP, and GIF images can be added.' });
    case 'audio-type':
      return translate('chat.audioTypeRejected', { defaultValue: 'Only WAV, MP3, MP4, and WebM audio can be added.' });
    case 'audio-size':
      return translate('chat.audioSizeRejected', { defaultValue: 'Audio files must be 512KB or smaller.' });
    case 'image-size':
      return translate('chat.imageSizeRejected', { defaultValue: 'Images must be 8MB or smaller. Choose a smaller image.' });
    case 'image-count':
      return translate('chat.imageCountRejected', { defaultValue: 'A message can include at most 4 images.' });
    case 'audio-count':
      return translate('chat.audioCountRejected', { defaultValue: 'A message can include at most 1 audio file.' });
    case 'file-type':
      return translate('chat.textFileTypeRejected', {
        defaultValue: 'Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added.',
      });
    case 'file-size':
      return translate('chat.textFileSizeRejected', { defaultValue: 'Text files must be 256KB or smaller.' });
    case 'file-count':
      return translate('chat.textFileCountRejected', { defaultValue: 'A message can include at most 4 text files.' });
    case 'image-disabled':
      return translate('chat.imageDisabled', { defaultValue: 'This model does not accept images.' });
    case 'audio-disabled':
      return translate('chat.audioDisabled', { defaultValue: 'This model does not accept audio.' });
    default:
      return translate('chat.fileTypeRejected', {
        defaultValue: 'This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file.',
      });
  }
}

export const ChatComposer: React.FC<ChatComposerProps> = ({
  capabilities,
  skills,
  domains,
  value,
  onChange,
  onSend,
  loading,
  onCancel,
  className,
}) => {
  const { t, i18n } = useTranslation('ai');
  const { styles } = useStyle();
  const editorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const micRef = useRef<HTMLButtonElement>(null);
  const valueRef = useRef(value);
  const paintedKey = useRef('');
  const pendingCaret = useRef<TextCaret | null>(null);
  const pendingMention = useRef<Mention | null>(null);
  const dragDepth = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingIdRef = useRef<string | null>(null);
  const audioClickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sendingRef = useRef(false);
  const aliveRef = useRef(true);
  const voicePanelOpenedRef = useRef(false);
  valueRef.current = value;

  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<{ src: string; name: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [crop, setCrop] = useState<CropState | null>(null);
  const [voicePanel, setVoicePanel] = useState<{
    actions: VoicePanelAction[];
    transcript: string;
    audioFile: File | null;
  } | null>(null);

  const skillName = (id: string) => {
    const parsed = parseSkillNodeId(id);
    if (!parsed) return id;
    if (parsed.type === 'domain') return parsed.value;
    return skills.find((skill) => skill.id === parsed.value)?.name ?? parsed.value;
  };
  const skillNameRef = useRef(skillName);
  skillNameRef.current = skillName;

  const labels = useMemo(() => ({
    remove: t('chat.removeAttachment', { defaultValue: 'Remove' }),
    play: t('chat.playAudio', { defaultValue: 'Play' }),
    pause: t('chat.pauseAudio', { defaultValue: 'Pause' }),
    retry: t('chat.retryAttachment', { defaultValue: 'Retry' }),
    uploadFailed: t('chat.attachmentUploadFailed', { defaultValue: 'Failed to upload the attachment.' }),
    missingFile: t('chat.attachmentMissing', { defaultValue: 'The attachment file is missing.' }),
    screenshotFailed: t('chat.screenshotFailed', { defaultValue: 'Could not capture the screen.' }),
    cropFailed: t('chat.screenshotCropFailed', { defaultValue: 'Could not crop the screenshot.' }),
    holdToTalk: t('chat.holdToTalk', { defaultValue: 'Hold to talk' }),
    voiceTranscribe: t('chat.voiceTranscribe', { defaultValue: 'Transcribe' }),
    voiceSend: t('chat.voiceSend', { defaultValue: 'Send voice' }),
    voiceCancel: t('chat.voiceCancel', { defaultValue: 'Cancel' }),
    voicePermissionDenied: t('chat.voicePermissionDenied', { defaultValue: 'Microphone permission denied.' }),
    voiceRecordFailed: t('chat.voiceRecordFailed', { defaultValue: 'Could not record audio.' }),
    voiceEmpty: t('chat.voiceEmpty', { defaultValue: 'No speech detected.' }),
    voiceAudioBlocked: t('chat.voiceAudioBlocked', { defaultValue: 'Cannot add another audio clip to this message.' }),
  }), [t]);

  const placeholder = t('chat.inputPlaceholder');
  const showPlaceholder = !value.nodes.some((node) => node.type !== 'text') && !documentText(value.nodes).trim();
  const sendEnabled = canSendDocument(value.nodes, value.attachments) && !sending;
  const speechOk = speechRecognitionSupported();
  const showMic = !composerHasText(value.nodes) && (capabilities.audio_in || speechOk) && !loading && !sending;

  const labelMark = `${labels.remove}|${labels.play}|${labels.pause}|${labels.retry}`;
  const paintKey = composerKey(
    value,
    value.nodes.filter((node) => node.type === 'skill').map((node) => skillName(node.id)),
    labelMark,
  );

  const menuItems = useMemo(() => {
    const entries: MenuEntry[] = [];
    if (capabilities.image_in) {
      const label = t('chat.uploadImage', { defaultValue: 'Upload image' });
      entries.push({ key: 'upload-image', label, display: label, run: 'image' });
    }
    if (capabilities.audio_in) {
      const label = t('chat.uploadAudio', { defaultValue: 'Upload audio' });
      entries.push({ key: 'upload-audio', label, display: label, run: 'audio' });
    }
    if (capabilities.image_in) {
      const label = t('chat.screenshot', { defaultValue: 'Screenshot' });
      entries.push({ key: 'screenshot', label, display: label, run: 'screenshot' });
    }
    {
      const label = t('chat.uploadTextFile', { defaultValue: 'Insert text file' });
      entries.push({ key: 'upload-file', label, display: label, run: 'file' });
    }
    const skillTag = t('chat.skill', { defaultValue: 'Skill' });
    const domainTag = t('chat.skillDomain', { defaultValue: 'Skill domain' });
    for (const skill of skills) {
      entries.push({
        key: skillNodeId('skill', skill.id),
        label: skill.name,
        display: <><Tag>{skillTag}</Tag>{skill.name}</>,
        run: 'skill',
        skillType: 'skill',
        skillValue: skill.id,
      });
    }
    for (const domain of domains) {
      entries.push({
        key: skillNodeId('domain', domain),
        label: domain,
        display: <><Tag>{domainTag}</Tag>{domain}</>,
        run: 'skill',
        skillType: 'domain',
        skillValue: domain,
      });
    }
    return entries;
  }, [capabilities.audio_in, capabilities.image_in, domains, skills, t]);

  const filteredItems = menu ? filterMentionLabels(menuItems, menu.mention.query) : [];
  const menuActive = menu && filteredItems.length > 0
    ? Math.min(menu.active, filteredItems.length - 1)
    : 0;

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      audioRef.current?.pause();
    };
  }, []);

  useEffect(() => {
    playingIdRef.current = playingId;
  }, [playingId]);

  useEffect(() => {
    if (!imagePreview) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setImagePreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imagePreview]);

  useLayoutEffect(() => {
    const root = editorRef.current;
    if (!root) return;
    if (paintedKey.current === paintKey && root.childNodes.length > 0) {
      if (pendingCaret.current) {
        restoreCaret(root, pendingCaret.current);
        pendingCaret.current = null;
      }
      return;
    }
    const focused = root === document.activeElement || root.contains(document.activeElement);
    const caret = pendingCaret.current ?? (focused ? readCaret(root) : null);
    pendingCaret.current = null;
    paintEditor(root, valueRef.current, skillNameRef.current, styles, labels);
    paintedKey.current = paintKey;
    if (caret) restoreCaret(root, caret);
  }, [labels, paintKey, styles]);

  useEffect(() => {
    const root = editorRef.current;
    if (root) root.contentEditable = sending ? 'false' : 'true';
  }, [sending]);

  useEffect(() => {
    if (!menu) return undefined;
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      setMenu(null);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [menu]);

  const publish = (next: ComposerValue, caret: TextCaret | null) => {
    pendingCaret.current = caret;
    paintedKey.current = '';
    onChange(next);
  };

  const syncMention = (nodes: ComposerNode[]) => {
    const root = editorRef.current;
    const mention = mentionFrom(nodes, root ? readCaret(root) : null);
    setMenu((current) => {
      if (!mention) return null;
      if (
        current
        && current.mention.id === mention.id
        && current.mention.start === mention.start
        && current.mention.end === mention.end
        && current.mention.query === mention.query
      ) {
        return current;
      }
      return { mention, active: 0 };
    });
  };

  const stopAudio = (id?: string) => {
    if (id && playingIdRef.current !== id) return;
    audioRef.current?.pause();
    playingIdRef.current = null;
    setPlayingId(null);
  };

  const stopAndResetAudio = (id: string) => {
    const attachment = valueRef.current.attachments.find((item) => item.id === id);
    if (!attachment || attachment.kind !== 'audio') return;
    if (audioClickTimer.current) {
      clearTimeout(audioClickTimer.current);
      audioClickTimer.current = null;
    }
    if (audioRef.current && playingIdRef.current === id) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    playingIdRef.current = null;
    setPlayingId(null);
  };

  const openImagePreview = (id: string) => {
    const attachment = valueRef.current.attachments.find((item) => item.id === id);
    if (!attachment || attachment.kind !== 'image' || !attachment.previewUrl) return;
    setImagePreview({ src: attachment.previewUrl, name: attachment.name });
  };

  const revoke = (attachment: Attachment | undefined) => {
    if (!attachment?.previewUrl) return;
    URL.revokeObjectURL(attachment.previewUrl);
    stopAudio(attachment.id);
  };

  const removeById = (id: string) => {
    if (sendingRef.current) return;
    const current = valueRef.current;
    const attachment = current.attachments.find((item) => item.id === id);
    revoke(attachment);
    const removed = removeChip(current.nodes, id);
    if (removed.nodes === current.nodes) return;
    publish({
      nodes: removed.nodes,
      attachments: current.attachments.filter((item) => item.id !== id),
    }, removed.caret);
    setMenu(null);
  };

  const togglePlay = (id: string) => {
    const attachment = valueRef.current.attachments.find((item) => item.id === id);
    if (!attachment?.previewUrl || attachment.kind !== 'audio') return;
    if (playingIdRef.current === id && audioRef.current) {
      audioRef.current.pause();
      playingIdRef.current = null;
      setPlayingId(null);
      return;
    }
    audioRef.current?.pause();
    const audio = new Audio(attachment.previewUrl);
    audioRef.current = audio;
    playingIdRef.current = id;
    setPlayingId(id);
    audio.onended = () => {
      if (playingIdRef.current !== id) return;
      playingIdRef.current = null;
      setPlayingId(null);
    };
    void audio.play().catch(() => {
      if (playingIdRef.current !== id) return;
      playingIdRef.current = null;
      setPlayingId(null);
    });
  };

  const retry = (id: string) => {
    const current = valueRef.current;
    onChange({
      ...current,
      attachments: current.attachments.map((item) => (
        item.id === id ? { ...item, status: 'ready', error: undefined } : item
      )),
    });
  };

  const explain = (reasons: RejectReason[]) => {
    setNotice(reasons.length === 0 ? null : reasons.map((reason) => reasonText(reason, t)).join(' '));
  };

  const insertFiles = (files: File[], mention: Mention | null, leadingText = '') => {
    const current = valueRef.current;
    const caret = mention ? null : (editorRef.current ? readCaret(editorRef.current) : null);
    const decision = takeFiles(files, current.nodes, kindsOf(current.attachments), capabilities);
    explain(decision.reasons);
    let nodes = current.nodes;
    let nextCaret = caret;
    if (leadingText) {
      const written = insertText(nodes, caret, leadingText);
      nodes = written.nodes;
      nextCaret = written.caret;
    }
    if (decision.accepted.length === 0) {
      if (!leadingText) return;
      publish({ ...current, nodes }, nextCaret);
      setMenu(null);
      return;
    }
    const created = decision.accepted.map((file) => {
      const mime = resolveAttachmentMime(file);
      const kind = attachmentKindForMime(mime) ?? 'file';
      const attachment: Attachment = {
        id: newId(),
        kind,
        name: file.name || (kind === 'image' ? 'image' : kind === 'audio' ? 'audio' : 'file'),
        mime,
        file: file.type === mime ? file : new File([file], file.name, { type: mime }),
        previewUrl: kind === 'file' ? undefined : URL.createObjectURL(file),
        status: 'ready',
      };
      return attachment;
    });
    const pieces: ComposerNode[] = created.map((item) => ({ type: 'attachment', id: item.id }));
    const inserted = mention && !leadingText
      ? replaceRange(nodes, mention, pieces)
      : insertPieces(nodes, nextCaret, pieces);
    publish({
      nodes: inserted.nodes,
      attachments: [...current.attachments, ...created],
    }, inserted.caret);
    setMenu(null);
  };

  const toggleCatalog = (type: 'skill' | 'domain', skillValue: string) => {
    const current = valueRef.current;
    const id = skillNodeId(type, skillValue);
    if (hasSkill(current.nodes, type, skillValue)) {
      removeById(id);
      return;
    }
    const inserted = insertPieces(current.nodes, null, [{ type: 'skill', id }]);
    publish({ ...current, nodes: inserted.nodes }, inserted.caret);
  };

  const chooseSkill = (mention: Mention, type: 'skill' | 'domain', skillValue: string) => {
    if (hasSkill(valueRef.current.nodes, type, skillValue)) {
      setMenu(null);
      return;
    }
    const inserted = replaceRange(valueRef.current.nodes, mention, [{
      type: 'skill',
      id: skillNodeId(type, skillValue),
    }]);
    publish({ ...valueRef.current, nodes: inserted.nodes }, inserted.caret);
    setMenu(null);
  };

  const openPicker = (kind: 'image' | 'audio' | 'file', mention: Mention | null) => {
    pendingMention.current = mention;
    const input = kind === 'image'
      ? imageInputRef.current
      : kind === 'audio'
        ? audioInputRef.current
        : fileInputRef.current;
    if (!input) return;
    input.value = '';
    input.click();
    setMenu(null);
  };

  const startScreenshot = async (mention: Mention | null) => {
    setMenu(null);
    try {
      const canvas = await captureFrame();
      if (!aliveRef.current) {
        return;
      }
      if (canvas.width < 1 || canvas.height < 1) return;
      pendingMention.current = mention;
      setCrop({ canvas, rect: { x: 0, y: 0, w: canvas.width, h: canvas.height } });
    } catch (error) {
      pendingMention.current = null;
      if (!isCaptureCancel(error) && aliveRef.current) setNotice(labels.screenshotFailed);
    }
  };

  const confirmCrop = async () => {
    const current = crop;
    if (!current || current.rect.w < 1 || current.rect.h < 1) return;
    const mention = pendingMention.current;
    pendingMention.current = null;
    try {
      const blob = await cropCanvas(current.canvas, current.rect);
      if (!aliveRef.current) return;
      setCrop(null);
      const shot = new File([blob], 'screenshot.png', { type: 'image/png' });
      insertFiles([shot], mention);
    } catch {
      if (!aliveRef.current) return;
      setCrop(null);
      setNotice(labels.cropFailed);
    }
  };

  const cancelCrop = () => {
    pendingMention.current = null;
    setCrop(null);
  };

  const openVoiceTake = useCallback((take: VoiceTake) => {
    if (!aliveRef.current || voicePanelOpenedRef.current) return;
    if (take.error === 'permission') {
      voicePanelOpenedRef.current = true;
      setNotice(labels.voicePermissionDenied);
      setVoicePanel(null);
      return;
    }
    if (take.error === 'record') {
      voicePanelOpenedRef.current = true;
      setNotice(labels.voiceRecordFailed);
      setVoicePanel(null);
      return;
    }
    const current = valueRef.current;
    const canAcceptAudio = !!take.audioFile
      && !rejectionFor(take.audioFile, current.nodes, kindsOf(current.attachments), capabilities);
    const actions = voicePanelActions({
      speechSupported: speechOk,
      audioIn: capabilities.audio_in,
      transcript: take.transcript,
      audioFile: take.audioFile,
      canAcceptAudio,
    });
    if (actions.length === 0) {
      voicePanelOpenedRef.current = true;
      if (take.audioFile && capabilities.audio_in && !canAcceptAudio) {
        setNotice(labels.voiceAudioBlocked);
      } else {
        setNotice(labels.voiceEmpty);
      }
      setVoicePanel(null);
      return;
    }
    voicePanelOpenedRef.current = true;
    setNotice(null);
    setVoicePanel({ actions, transcript: take.transcript, audioFile: take.audioFile });
  }, [
    capabilities,
    labels.voiceAudioBlocked,
    labels.voiceEmpty,
    labels.voicePermissionDenied,
    labels.voiceRecordFailed,
    speechOk,
  ]);

  const voice = useVoiceCapture({
    audioIn: capabilities.audio_in,
    lang: i18n.language || 'en-US',
    onAutoStop: openVoiceTake,
  });

  const send = async (override?: ComposerValue) => {
    if (loading || sendingRef.current) return;
    const current = override ?? valueRef.current;
    if (!canSendDocument(current.nodes, current.attachments)) return;
    setMenu(null);
    setVoicePanel(null);
    const pending = current.attachments.filter((item) => !item.fileId);
    let draft = current;
    const apply = (id: string, patch: Partial<Attachment>) => {
      draft = {
        ...draft,
        attachments: draft.attachments.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      };
      if (aliveRef.current) onChange(draft);
    };
    for (const item of pending) {
      if (item.file) continue;
      apply(item.id, { status: 'error', error: labels.missingFile });
      return;
    }
    if (pending.length > 0) {
      sendingRef.current = true;
      setSending(true);
      for (const item of pending) apply(item.id, { status: 'uploading', error: undefined });
      for (const item of pending) {
        try {
          const uploaded = await api.ai.uploadChatAttachment({}, item.file);
          // The HTTP client unwraps { code, data }, so this is the envelope's data.id.
          if (!uploaded?.id) throw new Error(labels.uploadFailed);
          apply(item.id, { fileId: uploaded.id, status: 'ready', error: undefined });
        } catch (error) {
          apply(item.id, { status: 'error', error: uploadErrorText(error, labels.uploadFailed) });
          sendingRef.current = false;
          if (aliveRef.current) setSending(false);
          return;
        }
      }
      sendingRef.current = false;
      if (aliveRef.current) setSending(false);
    }
    if (!aliveRef.current) return;
    valueRef.current = draft;
    onSend(buildSendPayload(draft.nodes, draft.attachments, skillNameRef.current));
  };

  const closeVoicePanel = () => {
    voicePanelOpenedRef.current = false;
    setVoicePanel(null);
    voice.cancel();
  };

  const applyVoiceTranscribe = () => {
    if (!voicePanel?.transcript.trim()) {
      closeVoicePanel();
      return;
    }
    const root = editorRef.current;
    const written = insertText(valueRef.current.nodes, root ? readCaret(root) : null, voicePanel.transcript.trim());
    publish({ ...valueRef.current, nodes: written.nodes }, written.caret);
    closeVoicePanel();
  };

  const applyVoiceSend = async () => {
    const file = voicePanel?.audioFile;
    if (!file) {
      closeVoicePanel();
      return;
    }
    const current = valueRef.current;
    const decision = takeFiles([file], current.nodes, kindsOf(current.attachments), capabilities);
    if (decision.accepted.length === 0) {
      explain(decision.reasons);
      closeVoicePanel();
      return;
    }
    const accepted = decision.accepted[0]!;
    const attachment: Attachment = {
      id: newId(),
      kind: 'audio',
      name: accepted.name || 'voice',
      mime: accepted.type,
      file: accepted,
      previewUrl: URL.createObjectURL(accepted),
      status: 'ready',
    };
    const inserted = insertPieces(current.nodes, null, [{ type: 'attachment', id: attachment.id }]);
    const next: ComposerValue = {
      nodes: inserted.nodes,
      attachments: [...current.attachments, attachment],
    };
    valueRef.current = next;
    pendingCaret.current = inserted.caret;
    onChange(next);
    voicePanelOpenedRef.current = false;
    setVoicePanel(null);
    await send(next);
  };

  const onMicPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || loading || sending || voice.recording) return;
    event.preventDefault();
    voicePanelOpenedRef.current = false;
    setVoicePanel(null);
    event.currentTarget.setPointerCapture(event.pointerId);
    void voice.start();
  };

  const onMicPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (voicePanelOpenedRef.current) return;
    void (async () => {
      const take = await voice.stop();
      if (voicePanelOpenedRef.current) return;
      openVoiceTake(take);
    })();
  };

  const onEditorInput = () => {
    const root = editorRef.current;
    if (!root || sendingRef.current) return;
    const previous = valueRef.current;
    const read = readDocument(root, previous.nodes);
    const namesFor = (nodes: ComposerNode[]) => nodes.filter((node) => node.type === 'skill').map((node) => skillNameRef.current(node.id));
    if (structureKey(previous.nodes) === structureKey(read) && domIsClean(root, read)) {
      const next = { nodes: read, attachments: previous.attachments };
      paintedKey.current = composerKey(next, namesFor(read), labelMark);
      onChange(next);
      syncMention(read);
      return;
    }
    const normalized = insertPieces(read, null, []).nodes;
    const removed = previous.attachments.filter((item) => !normalized.some((node) => node.type === 'attachment' && node.id === item.id));
    removed.forEach(revoke);
    const next: ComposerValue = {
      nodes: normalized,
      attachments: previous.attachments.filter((item) => normalized.some((node) => node.type === 'attachment' && node.id === item.id)),
    };
    paintedKey.current = '';
    pendingCaret.current = readCaret(root);
    onChange(next);
    syncMention(next.nodes);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const inEditor = editorRef.current?.contains(event.target as Node) === true;
    if (!inEditor) return;
    if (event.key === 'Escape' && voicePanel) {
      event.preventDefault();
      closeVoicePanel();
      return;
    }
    if (event.key === 'Escape' && menu) {
      event.preventDefault();
      setMenu(null);
      return;
    }
    if (menu && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const count = filteredItems.length;
      if (count === 0) return;
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      setMenu((current) => current ? { ...current, active: (current.active + delta + count) % count } : current);
      return;
    }
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (menu) {
        const picked = filteredItems[menuActive];
        if (picked) runMenu(picked);
        return;
      }
      void send();
      return;
    }
    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      const root = editorRef.current;
      const result = insertText(valueRef.current.nodes, root ? readCaret(root) : null, '\n');
      publish({ ...valueRef.current, nodes: result.nodes }, result.caret);
      return;
    }
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) return;
    const root = editorRef.current;
    if (!root) return;
    const caret = readCaret(root);
    if (!caret) return;
    const nodes = valueRef.current.nodes;
    const index = nodes.findIndex((node) => node.id === caret.id);
    const node = nodes[index];
    if (event.key === 'Backspace' && node?.type === 'text' && caret.offset === 0) {
      const previous = nodes[index - 1];
      if (previous && previous.type !== 'text') {
        event.preventDefault();
        removeById(previous.id);
      }
    }
    if (event.key === 'Delete' && node?.type === 'text' && caret.offset === node.text.length) {
      const following = nodes[index + 1];
      if (following && following.type !== 'text') {
        event.preventDefault();
        removeById(following.id);
      }
    }
  };

  const runMenu = (entry: MenuEntry) => {
    const mention = menu?.mention ?? null;
    if (entry.run === 'image' || entry.run === 'audio' || entry.run === 'file') {
      openPicker(entry.run, mention);
      return;
    }
    if (entry.run === 'screenshot') {
      void startScreenshot(mention);
      return;
    }
    if (entry.skillType && entry.skillValue && mention) {
      chooseSkill(mention, entry.skillType, entry.skillValue);
    }
  };

  const onPaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    const text = event.clipboardData.getData('text/plain').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const files = imagesFirst(filesFromClipboard(event.clipboardData));
    if (!text && files.length === 0) return;
    event.preventDefault();
    insertFiles(files, null, text);
  };

  const onChipClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const action = (event.target as HTMLElement).closest?.('[data-action]') as HTMLElement | null;
    if (action) {
      const id = action.closest('[data-node-id]')?.getAttribute('data-node-id');
      if (!id) return;
      const name = action.dataset.action;
      if (name === 'remove') removeById(id);
      else if (name === 'retry') retry(id);
      return;
    }
    const chip = (event.target as HTMLElement).closest?.('[data-node-type="attachment"]') as HTMLElement | null;
    if (!chip) return;
    const id = chip.getAttribute('data-node-id');
    const kind = chip.getAttribute('data-kind');
    if (!id || kind !== 'audio') return;
    if (audioClickTimer.current) clearTimeout(audioClickTimer.current);
    audioClickTimer.current = setTimeout(() => {
      audioClickTimer.current = null;
      togglePlay(id);
    }, 220);
  };

  const onChipDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const chip = (event.target as HTMLElement).closest?.('[data-node-type="attachment"]') as HTMLElement | null;
    if (!chip) return;
    if ((event.target as HTMLElement).closest?.('[data-action]')) return;
    const id = chip.getAttribute('data-node-id');
    const kind = chip.getAttribute('data-kind');
    if (!id || !kind) return;
    event.preventDefault();
    if (kind === 'audio') {
      stopAndResetAudio(id);
      return;
    }
    if (kind === 'image') {
      openImagePreview(id);
    }
  };

  const skillCount = value.nodes.filter((node) => node.type === 'skill').length;
  const skillItems = [
    ...skills.map((skill) => ({
      key: skillNodeId('skill', skill.id),
      label: <><Tag>{t('chat.skill', { defaultValue: 'Skill' })}</Tag>{skill.name}</>,
    })),
    ...domains.map((domain) => ({
      key: skillNodeId('domain', domain),
      label: <><Tag>{t('chat.skillDomain', { defaultValue: 'Skill domain' })}</Tag>{domain}</>,
    })),
  ];

  return (
    <div
      className={[styles.shell, dragOver ? styles.drag : '', className ?? ''].filter(Boolean).join(' ')}
      data-testid="chat-composer"
      onDragEnter={(event) => {
        if (!Array.from(event.dataTransfer.types).includes('Files')) return;
        event.preventDefault();
        dragDepth.current += 1;
        setDragOver(true);
      }}
      onDragOver={(event) => {
        if (!Array.from(event.dataTransfer.types).includes('Files')) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
      }}
      onDragLeave={() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (dragDepth.current === 0) setDragOver(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        dragDepth.current = 0;
        setDragOver(false);
        const files = Array.from(event.dataTransfer.files);
        if (files.length === 0) return;
        insertFiles(files, null);
      }}
      onPaste={onPaste}
      onKeyDown={onKeyDown}
    >
      {notice ? (
        <Alert
          type="warning"
          showIcon
          closable
          message={notice}
          onClose={() => setNotice(null)}
        />
      ) : null}
      <div className={styles.editorWrap}>
        {showPlaceholder ? <div className={styles.placeholder}>{placeholder}</div> : null}
        <div
          ref={editorRef}
          className={styles.editor}
          role="textbox"
          aria-multiline="true"
          aria-label={placeholder}
          contentEditable={!sending}
          suppressContentEditableWarning
          onInput={onEditorInput}
          onMouseDown={(event) => {
            if ((event.target as HTMLElement).closest?.('[data-action]')) event.preventDefault();
          }}
          onClick={onChipClick}
          onDoubleClick={onChipDoubleClick}
        />
        {menu ? (
          <div ref={menuRef} className={styles.menu} role="listbox">
            {filteredItems.length === 0 ? (
              <div className={styles.empty}>{t('chat.mentionEmpty', { defaultValue: 'No matches' })}</div>
            ) : filteredItems.map((entry, index) => (
              <button
                key={entry.key}
                type="button"
                role="option"
                data-active={index === menuActive}
                className={styles.menuItem}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setMenu((current) => current ? { ...current, active: index } : current)}
                onClick={() => runMenu(entry)}
              >
                {entry.display}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <Flex justify="space-between" align="center" gap="small">
        <Dropdown
          open={skillsOpen}
          onOpenChange={(nextOpen, info) => {
            if (info.source === 'trigger' || nextOpen) setSkillsOpen(nextOpen);
          }}
          menu={{
            selectedKeys: value.nodes.filter((node) => node.type === 'skill').map((node) => node.id),
            onClick: (info) => {
              const parsed = parseSkillNodeId(String(info.key));
              if (!parsed) return;
              toggleCatalog(parsed.type, parsed.value);
            },
            items: skillItems,
          }}
        >
          <Button type="text" icon={<LuBookOpenText />}>
            {t('chat.skill', { defaultValue: 'Skills' })}{' '}
            ({skillCount > 0
              ? t('chat.skillsSelected', { defaultValue: '{{count}} selected', count: skillCount })
              : t('chat.skillsOptional', { defaultValue: 'optional' })})
          </Button>
        </Dropdown>
        <Flex align="center" gap="small">
          {showMic ? (
            <Popover
              open={!!voicePanel}
              onOpenChange={(open) => {
                if (!open) closeVoicePanel();
              }}
              trigger={[]}
              placement="topRight"
              content={
                voicePanel ? (
                  <div className={styles.voicePanel}>
                    {voicePanel.actions.includes('transcribe') ? (
                      <Button type="text" block onClick={applyVoiceTranscribe}>
                        {labels.voiceTranscribe}
                      </Button>
                    ) : null}
                    {voicePanel.actions.includes('send-voice') ? (
                      <Button type="text" block onClick={() => { void applyVoiceSend(); }}>
                        {labels.voiceSend}
                      </Button>
                    ) : null}
                    <Button type="text" block onClick={closeVoicePanel}>
                      {labels.voiceCancel}
                    </Button>
                  </div>
                ) : null
              }
            >
              <Button
                ref={micRef}
                type="text"
                shape="circle"
                aria-label={labels.holdToTalk}
                icon={<AudioOutlined />}
                className={voice.recording ? styles.micRecording : undefined}
                disabled={sending}
                onPointerDown={onMicPointerDown}
                onPointerUp={onMicPointerUp}
                onPointerCancel={onMicPointerUp}
                onContextMenu={(event) => event.preventDefault()}
              />
            </Popover>
          ) : null}
          {loading ? (
            <Button
              type="primary"
              shape="circle"
              aria-label={t('chat.stopGenerating', { defaultValue: 'Stop' })}
              icon={<PauseOutlined />}
              onClick={onCancel}
            />
          ) : (
            <Button
              type="primary"
              shape="circle"
              aria-label={t('chat.sendMessage', { defaultValue: 'Send' })}
              icon={<ArrowUpOutlined />}
              disabled={!sendEnabled}
              loading={sending}
              onClick={() => { void send(); }}
            />
          )}
        </Flex>
      </Flex>
      <input
        ref={imageInputRef}
        type="file"
        accept={imageMimeTypes.join(',')}
        multiple
        hidden
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = '';
          const mention = pendingMention.current;
          pendingMention.current = null;
          if (files.length === 0) return;
          insertFiles(files, mention);
        }}
      />
      <input
        ref={audioInputRef}
        type="file"
        accept={[...audioMimeTypes, 'video/webm', '.webm', '.wav', '.mp3', '.mp4', '.m4a'].join(',')}
        hidden
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = '';
          const mention = pendingMention.current;
          pendingMention.current = null;
          if (files.length === 0) return;
          insertFiles(files, mention);
        }}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept={textFileAccept}
        multiple
        hidden
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = '';
          const mention = pendingMention.current;
          pendingMention.current = null;
          if (files.length === 0) return;
          insertFiles(files, mention);
        }}
      />
      {imagePreview ? (
        <div
          className={styles.previewMask}
          role="dialog"
          aria-modal="true"
          aria-label={imagePreview.name}
          onClick={() => setImagePreview(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setImagePreview(null);
          }}
        >
          <img
            className={styles.previewImage}
            src={imagePreview.src}
            alt={imagePreview.name}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
      <Modal
        open={crop !== null}
        title={t('chat.screenshotCrop', { defaultValue: 'Crop screenshot' })}
        okText={t('chat.screenshotInsert', { defaultValue: 'Insert screenshot' })}
        cancelText={t('chat.screenshotCancel', { defaultValue: 'Cancel' })}
        onOk={() => { void confirmCrop(); }}
        onCancel={cancelCrop}
        destroyOnHidden
        width={720}
      >
        {crop ? (
          <>
            <div className={styles.hint}>
              {t('chat.screenshotCropHint', { defaultValue: 'Drag to choose an area. Insert uses the whole image unless you drag.' })}
            </div>
            <CropFrame
              canvas={crop.canvas}
              rect={crop.rect}
              className={styles.frame}
              onChange={(rect) => setCrop((current) => current ? { ...current, rect } : current)}
            />
          </>
        ) : null}
      </Modal>
    </div>
  );
};

function paintEditor(
  root: HTMLElement,
  value: ComposerValue,
  skillName: (id: string) => string,
  styles: ReturnType<typeof useStyle>['styles'],
  labels: { remove: string; play: string; pause: string; retry: string },
) {
  root.replaceChildren();
  for (const node of value.nodes) {
    if (node.type === 'text') {
      const span = document.createElement('span');
      span.className = styles.text;
      span.dataset.nodeId = node.id;
      span.dataset.nodeType = 'text';
      writeNodeText(span, node.text);
      root.appendChild(span);
      continue;
    }
    const chip = document.createElement('span');
    chip.className = styles.chip;
    chip.contentEditable = 'false';
    chip.dataset.nodeId = node.id;
    chip.dataset.nodeType = node.type;
    if (node.type === 'skill') {
      chip.append(chipLabel(skillName(node.id), styles.chipLabel));
      chip.append(chipButton('remove', '×', labels.remove, styles.chipButton));
    } else {
      const attachment = value.attachments.find((item) => item.id === node.id);
      chip.dataset.status = attachment?.status ?? 'ready';
      chip.dataset.kind = attachment?.kind ?? '';
      if (attachment?.error) chip.title = attachment.error;
      if (attachment?.kind === 'image' && attachment.previewUrl) {
        const image = document.createElement('img');
        image.className = styles.inlineThumb;
        image.src = attachment.previewUrl;
        image.alt = attachment.name;
        image.draggable = false;
        chip.append(image);
      }
      chip.append(chipLabel(attachment?.name ?? '', styles.chipLabel));
      if (attachment?.status === 'error') {
        chip.append(chipButton('retry', labels.retry, labels.retry, styles.chipButton));
      }
      chip.append(chipButton('remove', '×', labels.remove, styles.chipButton));
    }
    root.appendChild(chip);
  }
}

function chipLabel(text: string, className: string): HTMLSpanElement {
  const label = document.createElement('span');
  label.className = className;
  label.textContent = text;
  return label;
}

function chipButton(action: string, text: string, aria: string, className: string): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.action = action;
  button.className = className;
  button.textContent = text;
  button.setAttribute('aria-label', aria);
  return button;
}

const CropFrame: React.FC<{
  canvas: HTMLCanvasElement;
  rect: { x: number; y: number; w: number; h: number };
  className: string;
  onChange: (rect: { x: number; y: number; w: number; h: number }) => void;
}> = ({ canvas, rect, className, onChange }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    canvas.style.display = 'block';
    frame.insertBefore(canvas, frame.firstChild);
    return () => {
      canvas.remove();
    };
  }, [canvas]);

  const locate = (event: React.MouseEvent) => {
    const frame = frameRef.current;
    if (!frame || canvas.width < 1 || canvas.height < 1) return null;
    const box = frame.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) return null;
    const x = Math.round(((event.clientX - box.left) / box.width) * canvas.width);
    const y = Math.round(((event.clientY - box.top) / box.height) * canvas.height);
    return {
      x: Math.max(0, Math.min(canvas.width, x)),
      y: Math.max(0, Math.min(canvas.height, y)),
    };
  };

  return (
    <div
      ref={frameRef}
      className={className}
      onMouseDown={(event) => {
        const point = locate(event);
        if (!point) return;
        drag.current = point;
      }}
      onMouseMove={(event) => {
        const start = drag.current;
        if (!start) return;
        const point = locate(event);
        if (!point) return;
        const width = Math.abs(point.x - start.x);
        const height = Math.abs(point.y - start.y);
        if (width < 4 && height < 4) return;
        onChange({
          x: Math.min(start.x, point.x),
          y: Math.min(start.y, point.y),
          w: width,
          h: height,
        });
      }}
      onMouseUp={() => {
        drag.current = null;
      }}
      onMouseLeave={() => {
        drag.current = null;
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: `${(rect.x / canvas.width) * 100}%`,
          top: `${(rect.y / canvas.height) * 100}%`,
          width: `${(rect.w / canvas.width) * 100}%`,
          height: `${(rect.h / canvas.height) * 100}%`,
          outline: '2px solid #1677ff',
          boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.45)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    </div>
  );
};

export default ChatComposer;
