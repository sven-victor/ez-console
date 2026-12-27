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
import { readRecentHits, recentStorageKey, writeRecentHit } from './recent.ts';
import { type SearchHit } from './types.ts';

function installMemoryStorage() {
  const store = new Map<string, string>();
  const memory = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: memory, configurable: true });
  return store;
}

function hit(id: string): SearchHit {
  return {
    id,
    provider: 'nav',
    type: 'page',
    group: 'navigation',
    title: id,
    url: `/${id}`,
    source: 'local',
  };
}

test('recent visits keep at most 8 items newest first', () => {
  installMemoryStorage();
  const userId = 'user-1';
  for (let i = 0; i < 10; i += 1) {
    writeRecentHit(userId, hit(`p${i}`));
  }
  const recents = readRecentHits(userId);
  assert.equal(recents.length, 8);
  assert.equal(recents[0].id, 'p9');
  assert.equal(recents[7].id, 'p2');
  assert.equal(recentStorageKey(userId), 'ez-console.search.recent.user-1');
});
