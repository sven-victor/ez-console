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

import {
  canInsert,
  insertAt,
  mergeAdjacentText,
  removeAttachment,
  removeSkill,
  type Attachment,
  type AttachmentKind,
  type ComposerNode,
} from './document.ts';

export const imageMimeTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'] as const;
export const audioMimeTypes = ['audio/wav', 'audio/mpeg', 'audio/mp4', 'audio/webm'] as const;
export const textFileMimeTypes = [
  'text/plain',
  'text/markdown',
  'text/csv',
  'text/html',
  'text/css',
  'text/javascript',
  'text/x-python',
  'text/x-go',
  'text/x-java-source',
  'text/x-sh',
  'text/x-yaml',
  'text/yaml',
  'text/xml',
  'application/json',
  'application/javascript',
  'application/xml',
  'application/x-yaml',
  'application/toml',
] as const;
export const maxAudioBytes = 512 * 1024;
export const maxTextFileBytes = 256 * 1024;
// The upload route reads at most 8MB of body. Stay below it so multipart overhead fits.
// Design deviation: the browser does not downscale images; the server normalizes them after upload.
export const maxImageUploadBytes = 8 * 1024 * 1024 - 64 * 1024;

export type TextCaret = { id: string; offset: number };

export type Mention = { id: string; start: number; end: number; query: string };

export type RejectReason =
  | 'image-type'
  | 'audio-type'
  | 'audio-size'
  | 'image-size'
  | 'image-count'
  | 'audio-count'
  | 'file-type'
  | 'file-size'
  | 'file-count'
  | 'image-disabled'
  | 'audio-disabled'
  | 'unsupported';

export type ComposerCapabilities = { image_in: boolean; audio_in: boolean; document_in?: boolean };

export type ChatPart =
  | { type: 'text'; text: string }
  | { type: 'image'; file_id: string; mime: string; name: string }
  | { type: 'audio'; file_id: string; mime: string; name: string }
  | { type: 'file'; file_id: string; mime: string; name: string }
  | { type: 'skill'; skill_type: 'skill' | 'domain'; id: string; name: string };

export type ComposerSendPayload = {
  parts: ChatPart[];
  skillIds: string[];
  domains: string[];
};

const skillPrefix = 'skill:';
const domainPrefix = 'domain:';

export function newId(): string {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
    return cryptoObj.randomUUID();
  }
  return `n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function skillNodeId(type: 'skill' | 'domain', value: string): string {
  const prefix = type === 'skill' ? skillPrefix : domainPrefix;
  return `${prefix}${encodeURIComponent(value)}`;
}

export function parseSkillNodeId(id: string): { type: 'skill' | 'domain'; value: string } | null {
  const prefix = id.startsWith(skillPrefix) ? skillPrefix : id.startsWith(domainPrefix) ? domainPrefix : '';
  if (!prefix) return null;
  try {
    return {
      type: prefix === skillPrefix ? 'skill' : 'domain',
      value: decodeURIComponent(id.slice(prefix.length)),
    };
  } catch {
    return null;
  }
}

export function documentText(nodes: ComposerNode[]): string {
  let text = '';
  for (const node of nodes) {
    if (node.type === 'text') text += node.text;
  }
  return text;
}

export function canSendDocument(nodes: ComposerNode[], attachments: Attachment[]): boolean {
  if (attachments.some((item) => item.status === 'uploading' || item.status === 'error')) return false;
  if (documentText(nodes).trim()) return true;
  return attachments.length > 0;
}

export function kindsOf(attachments: readonly Attachment[]): Map<string, AttachmentKind> {
  return new Map(attachments.map((item) => [item.id, item.kind]));
}

function ensureEdges(nodes: ComposerNode[]): ComposerNode[] {
  let next = nodes;
  if (next.length === 0 || next[0]?.type !== 'text') {
    next = [{ type: 'text', id: newId(), text: '' }, ...next];
  }
  const last = next[next.length - 1];
  if (!last || last.type !== 'text') {
    next = [...next, { type: 'text', id: newId(), text: '' }];
  }
  return next;
}

function endIndex(nodes: ComposerNode[]): number {
  if (nodes.length === 0) return 0;
  const last = nodes[nodes.length - 1];
  if (last?.type === 'text' && last.text === '' && nodes.length > 1) {
    return nodes.length - 1;
  }
  return nodes.length;
}

function caretAfter(nodes: ComposerNode[], pieces: ComposerNode[]): TextCaret {
  const lastPiece = pieces[pieces.length - 1];
  if (lastPiece) {
    const index = nodes.findIndex((node) => node.id === lastPiece.id);
    const following = index >= 0 ? nodes[index + 1] : undefined;
    if (following?.type === 'text') return { id: following.id, offset: 0 };
  }
  const tail = [...nodes].reverse().find((node) => node.type === 'text');
  if (tail?.type === 'text') return { id: tail.id, offset: tail.text.length };
  const first = nodes.find((node) => node.type === 'text');
  return { id: first?.type === 'text' ? first.id : newId(), offset: 0 };
}

export function insertPieces(
  nodes: ComposerNode[],
  caret: TextCaret | null,
  pieces: ComposerNode[],
): { nodes: ComposerNode[]; caret: TextCaret } {
  let working = mergeAdjacentText(nodes);
  if (pieces.length === 0) {
    const normalized = ensureEdges(working);
    return { nodes: normalized, caret: caretAfter(normalized, []) };
  }
  const index = caret ? working.findIndex((node) => node.id === caret.id && node.type === 'text') : -1;
  let at = endIndex(working);
  if (caret && index >= 0) {
    const node = working[index];
    if (node?.type === 'text') {
      const offset = Math.max(0, Math.min(caret.offset, node.text.length));
      if (offset > 0 && offset < node.text.length) {
        const rightId = newId();
        working = [
          ...working.slice(0, index),
          { type: 'text', id: node.id, text: node.text.slice(0, offset) },
          { type: 'text', id: rightId, text: node.text.slice(offset) },
          ...working.slice(index + 1),
        ];
        at = index + 1;
      } else if (offset === 0) {
        at = index;
      } else {
        at = index + 1;
      }
    }
  }
  const inserted = ensureEdges(mergeAdjacentText(insertAt(working, at, pieces).nodes));
  return { nodes: inserted, caret: caretAfter(inserted, pieces) };
}

export function insertText(
  nodes: ComposerNode[],
  caret: TextCaret | null,
  text: string,
): { nodes: ComposerNode[]; caret: TextCaret } {
  if (!text) {
    const normalized = ensureEdges(mergeAdjacentText(nodes));
    return { nodes: normalized, caret: caretAfter(normalized, []) };
  }
  const index = caret ? nodes.findIndex((node) => node.id === caret.id && node.type === 'text') : -1;
  if (!caret || index < 0) {
    const normalized = ensureEdges(mergeAdjacentText(nodes));
    const lastIndex = normalized.length - 1;
    const last = normalized[lastIndex];
    if (last?.type === 'text') {
      const next = normalized.slice();
      const updated = { type: 'text' as const, id: last.id, text: last.text + text };
      next[lastIndex] = updated;
      return { nodes: next, caret: { id: last.id, offset: updated.text.length } };
    }
    return insertPieces(normalized, null, [{ type: 'text', id: newId(), text }]);
  }
  const node = nodes[index];
  if (node?.type !== 'text') {
    return insertPieces(nodes, null, [{ type: 'text', id: newId(), text }]);
  }
  const offset = Math.max(0, Math.min(caret.offset, node.text.length));
  const next = nodes.slice();
  const updated = { type: 'text' as const, id: node.id, text: node.text.slice(0, offset) + text + node.text.slice(offset) };
  next[index] = updated;
  return { nodes: ensureEdges(next), caret: { id: node.id, offset: offset + text.length } };
}

export function replaceRange(
  nodes: ComposerNode[],
  mention: Mention,
  pieces: ComposerNode[],
): { nodes: ComposerNode[]; caret: TextCaret } {
  const index = nodes.findIndex((node) => node.id === mention.id && node.type === 'text');
  const node = index >= 0 ? nodes[index] : undefined;
  if (!node || node.type !== 'text') {
    return insertPieces(nodes, null, pieces);
  }
  const left = node.text.slice(0, mention.start);
  const right = node.text.slice(mention.end);
  const working = nodes.map((item, itemIndex) => (
    itemIndex === index ? { type: 'text' as const, id: node.id, text: left + right } : item
  ));
  return insertPieces(working, { id: node.id, offset: left.length }, pieces);
}

export function mentionFrom(nodes: ComposerNode[], caret: TextCaret | null): Mention | null {
  if (!caret) return null;
  const index = nodes.findIndex((node) => node.id === caret.id && node.type === 'text');
  const node = index >= 0 ? nodes[index] : undefined;
  if (!node || node.type !== 'text') return null;
  const offset = Math.max(0, Math.min(caret.offset, node.text.length));
  const before = node.text.slice(0, offset);
  const match = /(?:^|\s)@([^\s@]*)$/.exec(before);
  if (!match) return null;
  const query = match[1] ?? '';
  const start = before.length - query.length - 1;
  if (start === 0 && index > 0) return null;
  return { id: node.id, start, end: offset, query };
}

export function removeChip(nodes: ComposerNode[], id: string): { nodes: ComposerNode[]; caret: TextCaret | null } {
  const index = nodes.findIndex((node) => node.id === id && node.type !== 'text');
  const target = index >= 0 ? nodes[index] : undefined;
  if (!target || target.type === 'text') return { nodes, caret: null };
  const left = nodes[index - 1];
  const removed = target.type === 'attachment' ? removeAttachment(nodes, id) : removeSkill(nodes, id);
  const normalized = ensureEdges(removed);
  if (left?.type === 'text') {
    return { nodes: normalized, caret: { id: left.id, offset: left.text.length } };
  }
  const first = normalized.find((node) => node.type === 'text');
  return { nodes: normalized, caret: first?.type === 'text' ? { id: first.id, offset: 0 } : null };
}

export function domainValues(nodes: ComposerNode[]): string[] {
  const values: string[] = [];
  for (const node of nodes) {
    if (node.type !== 'skill') continue;
    const parsed = parseSkillNodeId(node.id);
    if (parsed?.type === 'domain') values.push(parsed.value);
  }
  return values;
}

export function setDomainChips(nodes: ComposerNode[], domains: string[]): ComposerNode[] {
  const current = domainValues(nodes);
  if (current.length === domains.length && current.every((value, index) => value === domains[index])) {
    return nodes;
  }
  const kept = nodes.filter((node) => {
    if (node.type !== 'skill') return true;
    return parseSkillNodeId(node.id)?.type !== 'domain';
  });
  const chips: ComposerNode[] = domains.map((value) => ({ type: 'skill', id: skillNodeId('domain', value) }));
  return insertPieces(kept, null, chips).nodes;
}

export function clearSentDraft(nodes: ComposerNode[]): ComposerNode[] {
  const skills = nodes.filter((node) => node.type === 'skill');
  const base: ComposerNode[] = [{ type: 'text', id: newId(), text: '' }];
  return insertPieces(base, null, skills).nodes;
}

export function hasSkill(nodes: ComposerNode[], type: 'skill' | 'domain', value: string): boolean {
  const id = skillNodeId(type, value);
  return nodes.some((node) => node.type === 'skill' && node.id === id);
}

function allowedImage(type: string): boolean {
  return (imageMimeTypes as readonly string[]).includes(type);
}

function allowedAudio(type: string): boolean {
  return (audioMimeTypes as readonly string[]).includes(type);
}

function allowedTextFile(type: string): boolean {
  return (textFileMimeTypes as readonly string[]).includes(type);
}

const audioExtMime: Record<string, (typeof audioMimeTypes)[number]> = {
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.mp4': 'audio/mp4',
  '.m4a': 'audio/mp4',
  '.webm': 'audio/webm',
};

const imageExtMime: Record<string, (typeof imageMimeTypes)[number]> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

const textExtMime: Record<string, string> = {
  '.txt': 'text/plain',
  '.log': 'text/plain',
  '.md': 'text/markdown',
  '.markdown': 'text/markdown',
  '.csv': 'text/csv',
  '.html': 'text/html',
  '.htm': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.cjs': 'text/javascript',
  '.ts': 'text/plain',
  '.tsx': 'text/plain',
  '.jsx': 'text/javascript',
  '.json': 'application/json',
  '.yaml': 'text/yaml',
  '.yml': 'text/yaml',
  '.ini': 'text/plain',
  '.toml': 'application/toml',
  '.xml': 'application/xml',
  '.py': 'text/x-python',
  '.go': 'text/x-go',
  '.java': 'text/x-java-source',
  '.sh': 'text/x-sh',
  '.bash': 'text/x-sh',
};

export const textFileAccept = Object.keys(textExtMime).join(',');

/** Normalize browser MIME quirks (empty type, video/webm, codecs params) for chat attachments. */
export function resolveAttachmentMime(file: { name?: string; type?: string }): string {
  let type = (file.type ?? '').split(';', 1)[0]?.trim().toLowerCase() ?? '';
  if (type === 'video/webm' || type === 'audio/webm') type = 'audio/webm';
  if (type === 'video/mp4' || type === 'audio/mp4') type = 'audio/mp4';
  if (type === 'audio/wave') type = 'audio/wav';
  if (allowedImage(type) || allowedAudio(type) || allowedTextFile(type)) return type;
  if (type.startsWith('image/') || type.startsWith('audio/')) return type;

  const name = (file.name ?? '').toLowerCase();
  const dot = name.lastIndexOf('.');
  if (dot < 0) return type;
  const ext = name.slice(dot);
  return audioExtMime[ext] ?? imageExtMime[ext] ?? textExtMime[ext] ?? type;
}

export function attachmentKindForMime(type: string): AttachmentKind | null {
  if (allowedImage(type) || type.startsWith('image/')) return 'image';
  if (allowedAudio(type) || type.startsWith('audio/')) return 'audio';
  if (allowedTextFile(type) || Object.values(textExtMime).includes(type)) return 'file';
  return null;
}

export function rejectionFor(
  file: File,
  nodes: ComposerNode[],
  kinds: ReadonlyMap<string, AttachmentKind>,
  capabilities: ComposerCapabilities,
): RejectReason | null {
  const type = resolveAttachmentMime(file);
  if (allowedImage(type) || type.startsWith('image/')) {
    if (!capabilities.image_in) return 'image-disabled';
    if (!allowedImage(type)) return 'image-type';
    if (file.size > maxImageUploadBytes) return 'image-size';
    if (!canInsert(nodes, 'image', kinds)) return 'image-count';
    return null;
  }
  if (allowedAudio(type) || type.startsWith('audio/')) {
    if (!capabilities.audio_in) return 'audio-disabled';
    if (!allowedAudio(type)) return 'audio-type';
    if (file.size > maxAudioBytes) return 'audio-size';
    if (!canInsert(nodes, 'audio', kinds)) return 'audio-count';
    return null;
  }
  if (allowedTextFile(type) || Object.values(textExtMime).includes(type)) {
    if (!allowedTextFile(type) && !Object.values(textExtMime).includes(type)) return 'file-type';
    if (file.size > maxTextFileBytes) return 'file-size';
    if (!canInsert(nodes, 'file', kinds)) return 'file-count';
    return null;
  }
  return 'unsupported';
}

export function takeFiles(
  files: readonly File[],
  nodes: ComposerNode[],
  kinds: ReadonlyMap<string, AttachmentKind>,
  capabilities: ComposerCapabilities,
): { accepted: File[]; reasons: RejectReason[] } {
  let working = nodes;
  const workingKinds = new Map(kinds);
  const accepted: File[] = [];
  const reasons: RejectReason[] = [];
  files.forEach((file, index) => {
    const reason = rejectionFor(file, working, workingKinds, capabilities);
    if (reason) {
      if (!reasons.includes(reason)) reasons.push(reason);
      return;
    }
    const mime = resolveAttachmentMime(file);
    const kind = attachmentKindForMime(mime) ?? 'file';
    const id = `pending-${index}`;
    working = [...working, { type: 'attachment', id }];
    workingKinds.set(id, kind);
    accepted.push(file);
  });
  return { accepted, reasons };
}

export function filterMentionLabels<T extends { label: string }>(items: readonly T[], query: string): T[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...items];
  return items.filter((item) => item.label.toLowerCase().includes(needle));
}

export function buildSendPayload(
  nodes: ComposerNode[],
  attachments: readonly Attachment[],
  skillName: (id: string) => string,
): ComposerSendPayload {
  const parts: ChatPart[] = [];
  const skillIds: string[] = [];
  const domains: string[] = [];
  for (const node of nodes) {
    if (node.type === 'text') {
      if (node.text) parts.push({ type: 'text', text: node.text });
      continue;
    }
    if (node.type === 'attachment') {
      const attachment = attachments.find((item) => item.id === node.id);
      if (!attachment?.fileId) continue;
      parts.push({
        type: attachment.kind,
        file_id: attachment.fileId,
        mime: attachment.mime,
        name: attachment.name,
      });
      continue;
    }
    const parsed = parseSkillNodeId(node.id);
    if (!parsed) continue;
    const name = skillName(node.id);
    parts.push({ type: 'skill', skill_type: parsed.type, id: parsed.value, name });
    if (parsed.type === 'skill') skillIds.push(parsed.value);
    else domains.push(parsed.value);
  }
  return { parts, skillIds, domains };
}
