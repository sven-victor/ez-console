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
import { listSearchItems, registerSearchItem, resetSearchItemsForTest, unregisterSearchItem } from './registry.ts';

test('registerSearchItem replaces the same id', () => {
  resetSearchItemsForTest();
  registerSearchItem({ id: 'logs', group: 'logs', type: 'page', url: '/logs', title: 'Logs' });
  registerSearchItem({ id: 'logs', group: 'logs', type: 'page', url: '/logs', title: 'Audit logs' });
  const items = listSearchItems();
  assert.equal(items.length, 1);
  assert.equal(items[0].title, 'Audit logs');
});

test('registerSearchItem ignores URLs without a leading slash', () => {
  resetSearchItemsForTest();
  registerSearchItem({ id: 'bad', group: 'logs', type: 'page', url: 'https://example.com', title: 'Bad' });
  assert.equal(listSearchItems().length, 0);
});

test('unregisterSearchItem removes an item', () => {
  resetSearchItemsForTest();
  registerSearchItem({ id: 'logs', group: 'logs', type: 'page', url: '/logs', title: 'Logs' });
  unregisterSearchItem('logs');
  assert.equal(listSearchItems().length, 0);
});
