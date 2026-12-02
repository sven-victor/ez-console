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
import { ezFileMarkdown } from './chatFile.ts';
import { partsFromMetadata, userBubbleHasParts } from './chatParts.ts';

test('partsFromMetadata returns normalized parts in order', () => {
  const parts = partsFromMetadata({
    parts: [
      { type: 'text', text: 'hello' },
      { type: 'image', file_id: 'f1', mime: 'image/png', name: 'shot.png' },
      { type: 'audio', file_id: 'a1', mime: 'audio/wav', name: 'note.wav' },
      { type: 'skill', skill_type: 'domain', id: 'd1', name: 'Ops' },
      { type: 'skill', skill_type: 'skill', id: 's1', name: 'Runbook' },
      { type: 'unknown' },
    ],
  });
  assert.equal(parts?.length, 5);
  assert.deepEqual(parts?.[0], { type: 'text', text: 'hello' });
  assert.equal(parts?.[1].type, 'image');
  assert.deepEqual(parts?.[4], { type: 'skill', skill_type: 'skill', id: 's1', name: 'Runbook' });
});

test('partsFromMetadata ignores invalid entries', () => {
  assert.equal(partsFromMetadata({ parts: [{ type: 'image' }] }), undefined);
  assert.equal(partsFromMetadata(null), undefined);
});

test('userBubbleHasParts', () => {
  assert.equal(userBubbleHasParts(undefined), false);
  assert.equal(userBubbleHasParts([{ type: 'text', text: 'x' }]), true);
});
test('ezFileMarkdown escapes brackets in image alt text', () => {
  assert.equal(ezFileMarkdown('a]b[c.png', 'f1'), '![a\\]b\\[c.png](ez-file:f1)');
  assert.equal(ezFileMarkdown('shot.png', 'f2'), '![shot.png](ez-file:f2)');
});
