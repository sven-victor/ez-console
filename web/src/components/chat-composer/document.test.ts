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
import {
  canInsert,
  deriveContent,
  insertAt,
  removeAttachment,
  removeSkill,
  type ComposerNode,
} from './document.ts';

test('removeAttachment merges text and drops the chip', () => {
  const nodes = [
    { type: 'text', id: 'a', text: '看这张' },
    { type: 'attachment', id: 'img' },
    { type: 'text', id: 'b', text: '，按 billing 处理' },
  ] as const;
  const next = removeAttachment([...nodes], 'img');
  assert.deepEqual(next, [{ type: 'text', id: 'a', text: '看这张，按 billing 处理' }]);
});

test('removeSkill merges text and keeps the left text id', () => {
  const nodes = [
    { type: 'text', id: 'a', text: '按 ' },
    { type: 'skill', id: 'domain:billing' },
    { type: 'text', id: 'b', text: ' 处理' },
  ] as const;
  const next = removeSkill([...nodes], 'domain:billing');
  assert.deepEqual(next, [{ type: 'text', id: 'a', text: '按  处理' }]);
});

test('removeSkill keeps the document when the skill is absent', () => {
  const nodes: ComposerNode[] = [{ type: 'text', id: 'a', text: 'hi' }];
  assert.equal(removeSkill(nodes, 'missing'), nodes);
});

test('deriveContent includes the skill name and adds nothing for an attachment', () => {
  const nodes: ComposerNode[] = [
    { type: 'text', id: 'a', text: '看这张' },
    { type: 'attachment', id: 'img' },
    { type: 'text', id: 'b', text: '，按 ' },
    { type: 'skill', id: 'skill-billing' },
    { type: 'text', id: 'c', text: ' 处理' },
    { type: 'attachment', id: 'clip' },
  ];
  const content = deriveContent(
    nodes,
    () => {
      throw new Error('attachment name must not be added');
    },
    (id) => (id === 'skill-billing' ? 'billing' : id),
  );
  assert.equal(content, '看这张，按 billing 处理');
});

test('canInsert rejects a fifth image', () => {
  const nodes: ComposerNode[] = [
    { type: 'attachment', id: 'i1' },
    { type: 'attachment', id: 'i2' },
    { type: 'attachment', id: 'i3' },
    { type: 'attachment', id: 'i4' },
  ];
  const kinds = new Map<string, 'image' | 'audio'>([
    ['i1', 'image'],
    ['i2', 'image'],
    ['i3', 'image'],
    ['i4', 'image'],
  ]);
  assert.equal(canInsert(nodes, 'image', kinds), false);
});

test('canInsert allows the fourth image', () => {
  const nodes: ComposerNode[] = [
    { type: 'attachment', id: 'i1' },
    { type: 'attachment', id: 'i2' },
    { type: 'attachment', id: 'i3' },
  ];
  const kinds = new Map<string, 'image' | 'audio'>([
    ['i1', 'image'],
    ['i2', 'image'],
    ['i3', 'image'],
  ]);
  assert.equal(canInsert(nodes, 'image', kinds), true);
});

test('canInsert rejects a second audio attachment', () => {
  const nodes: ComposerNode[] = [{ type: 'attachment', id: 'a1' }];
  const kinds = new Map<string, 'image' | 'audio'>([['a1', 'audio']]);
  assert.equal(canInsert(nodes, 'audio', kinds), false);
});

test('insertAt inserts at a middle node index', () => {
  const nodes: ComposerNode[] = [
    { type: 'text', id: 'a', text: 'before' },
    { type: 'text', id: 'b', text: 'after' },
  ];
  const inserted: ComposerNode[] = [{ type: 'attachment', id: 'img' }];
  assert.deepEqual(insertAt(nodes, 1, inserted), {
    nodes: [
      { type: 'text', id: 'a', text: 'before' },
      { type: 'attachment', id: 'img' },
      { type: 'text', id: 'b', text: 'after' },
    ],
    caret: 2,
  });
});

test('insertAt appends when the caret is past the end', () => {
  const nodes: ComposerNode[] = [{ type: 'text', id: 'a', text: 'hi' }];
  const inserted: ComposerNode[] = [{ type: 'skill', id: 's1' }];
  assert.deepEqual(insertAt(nodes, 5, inserted), {
    nodes: [
      { type: 'text', id: 'a', text: 'hi' },
      { type: 'skill', id: 's1' },
    ],
    caret: 2,
  });
});
