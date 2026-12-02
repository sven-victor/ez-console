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

import type { ChatPart } from './edit';

function normalizePart(raw: unknown): ChatPart | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const part = raw as {
    type?: string;
    text?: string;
    file_id?: string;
    mime?: string;
    name?: string;
    skill_type?: string;
    id?: string;
  };
  switch (part.type) {
    case 'text':
      return typeof part.text === 'string' ? { type: 'text', text: part.text } : null;
    case 'image':
      return typeof part.file_id === 'string' && part.file_id
        ? {
            type: 'image',
            file_id: part.file_id,
            mime: part.mime ?? '',
            name: part.name ?? 'image',
          }
        : null;
    case 'audio':
      return typeof part.file_id === 'string' && part.file_id
        ? {
            type: 'audio',
            file_id: part.file_id,
            mime: part.mime ?? '',
            name: part.name ?? 'audio',
          }
        : null;
    case 'file':
      return typeof part.file_id === 'string' && part.file_id
        ? {
            type: 'file',
            file_id: part.file_id,
            mime: part.mime ?? '',
            name: part.name ?? 'file',
          }
        : null;
    case 'skill':
      return typeof part.id === 'string' && part.id && typeof part.name === 'string'
        ? {
            type: 'skill',
            skill_type: part.skill_type === 'domain' ? 'domain' : 'skill',
            id: part.id,
            name: part.name,
          }
        : null;
    default:
      return null;
  }
}

/** Read ordered parts from session message metadata (swag types metadata as an open object). */
export function partsFromMetadata(metadata: unknown): ChatPart[] | undefined {
  if (metadata == null || typeof metadata !== 'object') {
    return undefined;
  }
  const raw = (metadata as { parts?: unknown }).parts;
  if (!Array.isArray(raw) || raw.length === 0) {
    return undefined;
  }
  const parts: ChatPart[] = [];
  for (const item of raw) {
    const normalized = normalizePart(item);
    if (normalized) {
      parts.push(normalized);
    }
  }
  return parts.length > 0 ? parts : undefined;
}

export function userBubbleHasParts(parts: ChatPart[] | undefined): boolean {
  return (parts?.length ?? 0) > 0;
}