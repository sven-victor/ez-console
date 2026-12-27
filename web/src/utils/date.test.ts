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
import { formatDate, isPresentTimestamp } from './index.ts';

const pad = (value: number) => String(value).padStart(2, '0');

const localDateTime = (value: string) => {
  const date = new Date(value);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

test('Go zero time is not a present timestamp', () => {
  assert.equal(isPresentTimestamp('0001-01-01T00:00:00Z'), false);
  assert.equal(isPresentTimestamp(''), false);
  assert.equal(isPresentTimestamp(undefined), false);
});

test('a real login time is a present timestamp', () => {
  assert.equal(isPresentTimestamp('2026-12-03T15:00:00Z'), true);
});

test('formatDate renders UTC timestamps in local time without a UTC suffix', () => {
  const iso = '2026-12-27T15:41:23Z';
  assert.equal(formatDate(iso), localDateTime(iso));
  assert.equal(formatDate(iso).includes('T'), false);
  assert.equal(formatDate(iso).endsWith('Z'), false);
});

test('formatDate still accepts an explicit date-only format', () => {
  const iso = '2026-12-27T15:41:23Z';
  const date = new Date(iso);
  assert.equal(
    formatDate(iso, 'YYYY-MM-DD'),
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
  );
});
