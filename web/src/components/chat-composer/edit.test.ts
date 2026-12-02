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
import type { Attachment, ComposerNode } from './document.ts';
import {
  buildSendPayload,
  canSendDocument,
  clearSentDraft,
  domainValues,
  filterMentionLabels,
  hasSkill,
  insertPieces,
  insertText,
  maxAudioBytes,
  maxImageUploadBytes,
  maxTextFileBytes,
  mentionFrom,
  parseSkillNodeId,
  rejectionFor,
  removeChip,
  replaceRange,
  resolveAttachmentMime,
  setDomainChips,
  skillNodeId,
  takeFiles,
} from './edit.ts';

const both = { image_in: true, audio_in: true };
const neither = { image_in: false, audio_in: false };

function file(name: string, type: string, size = 8): File {
  return new File([new Uint8Array(size)], name, { type });
}

function textNode(id: string, text: string): ComposerNode {
  return { type: 'text', id, text };
}

test('mention opens at the start and after whitespace, not after a chip', () => {
  const leading = [textNode('a', '@bill')];
  assert.deepEqual(mentionFrom(leading, { id: 'a', offset: 5 }), {
    id: 'a', start: 0, end: 5, query: 'bill',
  });

  const spaced = [textNode('a', 'hello @aud')];
  assert.deepEqual(mentionFrom(spaced, { id: 'a', offset: 10 }), {
    id: 'a', start: 6, end: 10, query: 'aud',
  });

  assert.equal(mentionFrom([textNode('a', 'user@host')], { id: 'a', offset: 9 }), null);

  const afterChip = [
    { type: 'skill', id: skillNodeId('skill', 's1') },
    textNode('b', '@next'),
  ] as ComposerNode[];
  assert.equal(mentionFrom(afterChip, { id: 'b', offset: 5 }), null);
});

test('insertPieces splits a text node and keeps the left id', () => {
  const nodes = [textNode('a', 'hello'), textNode('tail', '')];
  const result = insertPieces(nodes, { id: 'a', offset: 2 }, [{ type: 'attachment', id: 'img' }]);
  assert.equal(result.nodes[0]?.type, 'text');
  assert.deepEqual(result.nodes[0], { type: 'text', id: 'a', text: 'he' });
  assert.deepEqual(result.nodes[1], { type: 'attachment', id: 'img' });
  assert.equal(result.nodes[2]?.type, 'text');
  if (result.nodes[2]?.type === 'text') {
    assert.equal(result.nodes[2].text, 'llo');
  }
  assert.equal(result.caret.offset, 0);
  assert.equal(result.caret.id, result.nodes[2]?.type === 'text' ? result.nodes[2].id : '');
});

test('insertPieces appends when the caret is outside and stays before the trailing spacer', () => {
  const nodes = [textNode('a', 'hi'), textNode('tail', '')];
  const result = insertPieces(nodes, null, [{ type: 'skill', id: skillNodeId('domain', 'ops') }]);
  assert.deepEqual(result.nodes.map((node) => node.type), ['text', 'skill', 'text']);
  assert.equal(result.nodes[1]?.id, skillNodeId('domain', 'ops'));
  assert.equal(result.nodes[2]?.type === 'text' ? result.nodes[2].text : 'x', '');
});

test('replaceRange removes the @ query and inserts the chip', () => {
  const nodes = [textNode('a', 'Say @bi')];
  const mention = mentionFrom(nodes, { id: 'a', offset: 7 });
  assert.ok(mention);
  const result = replaceRange(nodes, mention, [{ type: 'skill', id: skillNodeId('skill', 'billing') }]);
  assert.equal(result.nodes[0]?.type, 'text');
  if (result.nodes[0]?.type === 'text') {
    assert.equal(result.nodes[0].id, 'a');
    assert.equal(result.nodes[0].text, 'Say ');
  }
  assert.equal(result.nodes[1]?.id, skillNodeId('skill', 'billing'));
});

test('insertText keeps the text node id', () => {
  const nodes = [textNode('a', 'hello')];
  const result = insertText(nodes, { id: 'a', offset: 5 }, '!');
  assert.deepEqual(result.nodes[0], { type: 'text', id: 'a', text: 'hello!' });
  assert.deepEqual(result.caret, { id: 'a', offset: 6 });
});

test('removeChip uses the shared merge and reports the caret', () => {
  const nodes: ComposerNode[] = [
    textNode('a', '看这张'),
    { type: 'attachment', id: 'img' },
    textNode('b', '，按'),
  ];
  const result = removeChip(nodes, 'img');
  assert.deepEqual(result.nodes[0], { type: 'text', id: 'a', text: '看这张，按' });
  assert.deepEqual(result.caret, { id: 'a', offset: '看这张'.length });
});

test('setDomainChips appends host domains and is idempotent', () => {
  const initial = setDomainChips([textNode('a', '')], ['billing', 'ops']);
  assert.deepEqual(domainValues(initial), ['billing', 'ops']);
  assert.equal(setDomainChips(initial, ['billing', 'ops']), initial);
  const typed = initial.map((node) => (node.id === 'a' && node.type === 'text' ? { ...node, text: 'hello' } : node));
  const replaced = setDomainChips(typed, ['ops']);
  assert.deepEqual(domainValues(replaced), ['ops']);
  assert.equal(replaced.some((node) => node.type === 'text' && node.text === 'hello'), true);
});

test('clearSentDraft drops text and keeps skill chips', () => {
  const nodes: ComposerNode[] = [
    textNode('a', 'hello'),
    { type: 'skill', id: skillNodeId('domain', 'billing') },
    { type: 'attachment', id: 'img' },
    { type: 'skill', id: skillNodeId('skill', 's1') },
  ];
  const next = clearSentDraft(nodes);
  assert.equal(next.some((node) => node.type === 'attachment'), false);
  assert.equal(next.some((node) => node.type === 'text' && node.text !== ''), false);
  assert.deepEqual(
    next.filter((node) => node.type === 'skill').map((node) => node.id),
    [skillNodeId('domain', 'billing'), skillNodeId('skill', 's1')],
  );
});

test('takeFiles enforces mime, the audio cap, counts, and capabilities', () => {
  const nodes: ComposerNode[] = [];
  const kinds = new Map<string, 'image' | 'audio'>();
  const png = file('a.png', 'image/png');
  const bmp = file('a.bmp', 'image/bmp');
  const wav = file('a.wav', 'audio/wav', 32);
  const big = file('big.wav', 'audio/wav', maxAudioBytes + 1);
  const exact = file('ok.wav', 'audio/wav', maxAudioBytes);
  const gif = file('a.gif', 'image/gif', maxAudioBytes + 1);

  assert.equal(rejectionFor(bmp, nodes, kinds, both), 'image-type');
  assert.equal(rejectionFor(big, nodes, kinds, both), 'audio-size');
  assert.equal(rejectionFor(exact, nodes, kinds, both), null);
  assert.equal(rejectionFor(gif, nodes, kinds, both), null);
  assert.equal(rejectionFor(file('huge.png', 'image/png', maxImageUploadBytes + 1), nodes, kinds, both), 'image-size');
  assert.equal(rejectionFor(file('edge.png', 'image/png', maxImageUploadBytes), nodes, kinds, both), null);
  assert.equal(rejectionFor(png, nodes, kinds, neither), 'image-disabled');
  assert.equal(rejectionFor(wav, nodes, kinds, { image_in: true, audio_in: false }), 'audio-disabled');
  assert.equal(resolveAttachmentMime(file('a.webm', 'video/webm')), 'audio/webm');
  assert.equal(resolveAttachmentMime(file('a.webm', '')), 'audio/webm');
  assert.equal(resolveAttachmentMime(file('a.webm', 'audio/webm;codecs=opus')), 'audio/webm');
  assert.equal(rejectionFor(file('a.webm', 'video/webm', 32), nodes, kinds, both), null);
  assert.equal(rejectionFor(file('a.webm', '', 32), nodes, kinds, both), null);
  assert.equal(rejectionFor(file('notes.md', 'text/markdown', 32), nodes, kinds, both), null);
  assert.equal(rejectionFor(file('notes.md', '', 32), nodes, kinds, both), null);
  assert.equal(rejectionFor(file('big.md', 'text/markdown', maxTextFileBytes + 1), nodes, kinds, both), 'file-size');

  const images = [0, 1, 2, 3, 4].map((index) => file(`${index}.png`, 'image/png'));
  const taken = takeFiles(images, nodes, kinds, both);
  assert.equal(taken.accepted.length, 4);
  assert.deepEqual(taken.reasons, ['image-count']);

  const withAudio = takeFiles([wav, file('b.mp3', 'audio/mpeg')], nodes, kinds, both);
  assert.equal(withAudio.accepted.length, 1);
  assert.deepEqual(withAudio.reasons, ['audio-count']);

  const pdf = takeFiles([file('a.pdf', 'application/pdf')], nodes, kinds, both);
  assert.deepEqual(pdf.reasons, ['unsupported']);
});

test('paste ordering helper keeps text ahead of images via insertText then chips', () => {
  const started = insertText([textNode('a', 'Hi')], { id: 'a', offset: 2 }, ' there');
  const withImage = insertPieces(started.nodes, started.caret, [{ type: 'attachment', id: 'img' }]);
  assert.equal(withImage.nodes[0]?.type, 'text');
  if (withImage.nodes[0]?.type === 'text') {
    assert.equal(withImage.nodes[0].text, 'Hi there');
    assert.equal(withImage.nodes[0].id, 'a');
  }
  assert.equal(withImage.nodes[1]?.type, 'attachment');
});

test('buildSendPayload skips attachments without a file id and collects skill sets', () => {
  const skillId = skillNodeId('skill', 's1');
  const domainId = skillNodeId('domain', 'billing');
  const nodes: ComposerNode[] = [
    textNode('a', '看这张'),
    { type: 'attachment', id: 'img' },
    { type: 'skill', id: skillId },
    { type: 'attachment', id: 'clip' },
    { type: 'skill', id: domainId },
  ];
  const attachments: Attachment[] = [
    { id: 'img', kind: 'image', name: 'shot.png', mime: 'image/png', fileId: 'file-1', status: 'ready' },
    { id: 'clip', kind: 'audio', name: 'clip.wav', mime: 'audio/wav', status: 'ready' },
  ];
  const payload = buildSendPayload(nodes, attachments, (id) => {
    assert.equal(parseSkillNodeId(id)?.value === 's1' || parseSkillNodeId(id)?.value === 'billing', true);
    return parseSkillNodeId(id)?.type === 'skill' ? 'billing-skill' : 'billing';
  });
  assert.deepEqual(payload.parts, [
    { type: 'text', text: '看这张' },
    { type: 'image', file_id: 'file-1', mime: 'image/png', name: 'shot.png' },
    { type: 'skill', skill_type: 'skill', id: 's1', name: 'billing-skill' },
    { type: 'skill', skill_type: 'domain', id: 'billing', name: 'billing' },
  ]);
  assert.deepEqual(payload.skillIds, ['s1']);
  assert.deepEqual(payload.domains, ['billing']);
});

test('skill chips alone do not enable send', () => {
  const nodes: ComposerNode[] = [
    textNode('a', '   '),
    { type: 'skill', id: skillNodeId('skill', 's1') },
  ];
  assert.equal(hasSkill(nodes, 'skill', 's1'), true);
  assert.equal(canSendDocument(nodes, []), false);
  assert.equal(canSendDocument([textNode('a', 'hello')], []), true);
  const attachments: Attachment[] = [
    { id: 'img', kind: 'image', name: 'a.png', mime: 'image/png', status: 'error', error: 'nope' },
  ];
  assert.equal(canSendDocument([textNode('a', 'hello'), { type: 'attachment', id: 'img' }], attachments), false);
});

test('filterMentionLabels matches the query', () => {
  const items = [
    { label: 'Upload image' },
    { label: 'billing' },
    { label: 'Audio notes' },
  ];
  assert.equal(filterMentionLabels(items, '').length, 3);
  assert.deepEqual(filterMentionLabels(items, 'bill').map((item) => item.label), ['billing']);
  assert.deepEqual(filterMentionLabels(items, 'UP').map((item) => item.label), ['Upload image']);
});
