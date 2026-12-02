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

export type ComposerNode =
  | { type: 'text'; id: string; text: string }
  | { type: 'attachment'; id: string }
  | { type: 'skill'; id: string };

export type AttachmentKind = 'image' | 'audio' | 'file';

export type Attachment = {
  id: string;
  kind: AttachmentKind;
  name: string;
  mime: string;
  file?: File;
  fileId?: string;
  previewUrl?: string;
  status: 'ready' | 'uploading' | 'error';
  error?: string;
};

const maxImages = 4;
const maxAudio = 1;
const maxFiles = 4;

export function removeAttachment(nodes: ComposerNode[], id: string): ComposerNode[] {
  return removeNode(nodes, id, 'attachment');
}

export function removeSkill(nodes: ComposerNode[], id: string): ComposerNode[] {
  return removeNode(nodes, id, 'skill');
}

function removeNode(nodes: ComposerNode[], id: string, type: 'attachment' | 'skill'): ComposerNode[] {
  let removed = false;
  const kept: ComposerNode[] = [];
  for (const node of nodes) {
    if (node.type === type && node.id === id) {
      removed = true;
      continue;
    }
    kept.push(node);
  }
  if (!removed) {
    return nodes;
  }
  return mergeAdjacentText(kept);
}

export function deriveContent(
  nodes: ComposerNode[],
  attachmentName: (id: string) => string,
  skillName: (id: string) => string,
): string {
  // Image, audio, and file add no text. The name callback is part of the signature
  // and is not applied, matching DeriveContent in pkg/clients/ai/chat_parts.go.
  void attachmentName;
  let content = '';
  for (const node of nodes) {
    if (node.type === 'text') {
      content += node.text;
    } else if (node.type === 'skill') {
      content += skillName(node.id);
    }
  }
  return content;
}

export function insertAt(
  nodes: ComposerNode[],
  caret: number,
  next: ComposerNode[],
): { nodes: ComposerNode[]; caret: number } {
  const index = caret < 0 || caret > nodes.length ? nodes.length : caret;
  return {
    nodes: nodes.slice(0, index).concat(next, nodes.slice(index)),
    caret: index + next.length,
  };
}

export function canInsert(
  nodes: ComposerNode[],
  kind: AttachmentKind,
  kinds: ReadonlyMap<string, AttachmentKind>,
): boolean {
  let count = 0;
  for (const node of nodes) {
    if (node.type === 'attachment' && kinds.get(node.id) === kind) {
      count += 1;
    }
  }
  const cap = kind === 'image' ? maxImages : kind === 'audio' ? maxAudio : maxFiles;
  return count < cap;
}

export function mergeAdjacentText(nodes: ComposerNode[]): ComposerNode[] {
  const merged: ComposerNode[] = [];
  for (const node of nodes) {
    const previous = merged[merged.length - 1];
    if (node.type === 'text' && previous?.type === 'text') {
      merged[merged.length - 1] = {
        type: 'text',
        id: previous.id,
        text: previous.text + node.text,
      };
      continue;
    }
    merged.push(node);
  }
  return merged;
}
