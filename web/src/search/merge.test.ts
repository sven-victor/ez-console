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
import { filterLocalHits, mergeSearchHits } from './merge.ts';
import { type SearchHit } from './types.ts';

function hit(partial: Partial<SearchHit> & Pick<SearchHit, 'id' | 'title' | 'url' | 'group'>): SearchHit {
  return {
    provider: partial.provider ?? 'nav',
    type: partial.type ?? 'page',
    source: partial.source ?? 'local',
    ...partial,
  };
}

test('empty query returns recents then unused navigation and skips remote hits', () => {
  const recents = [hit({ id: 'r1', title: 'Profile', url: '/profile', group: 'recent' })];
  const local = [
    hit({ id: 'n1', title: 'Profile', url: '/profile', group: 'navigation' }),
    hit({ id: 'n2', title: 'Users', url: '/authorization/users', group: 'navigation' }),
    hit({ id: 'n3', title: 'Roles', url: '/authorization/roles', group: 'navigation' }),
  ];
  const remote = [hit({ id: 'u1', title: 'Admin', url: '/authorization/users/1', group: 'users', source: 'remote', provider: 'authorization.users' })];
  const merged = mergeSearchHits({ query: '', recents, local, remote });
  assert.deepEqual(merged.map((item) => item.url), ['/profile', '/authorization/users', '/authorization/roles']);
  assert.equal(merged[0].group, 'recent');
});

test('non-empty query filters local titles immediately and keeps remote groups below navigation', () => {
  const local = [
    hit({ id: 'n1', title: 'Users', url: '/authorization/users', group: 'navigation', keywords: ['accounts'] }),
    hit({ id: 'n2', title: 'Roles', url: '/authorization/roles', group: 'navigation' }),
  ];
  const remote = [hit({ id: 'u1', title: 'Admin', url: '/authorization/users/1', group: 'users', source: 'remote', provider: 'authorization.users' })];
  const filtered = filterLocalHits(local, 'user');
  assert.deepEqual(filtered.map((item) => item.title), ['Users']);
  const merged = mergeSearchHits({ query: 'user', recents: [], local: filtered, remote });
  assert.deepEqual(merged.map((item) => item.group), ['navigation', 'users']);
});
