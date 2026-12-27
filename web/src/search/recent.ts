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

import { type SearchHit } from './types.ts';

const RECENT_LIMIT = 8;

export function recentStorageKey(userId: string): string {
  return `ez-console.search.recent.${userId}`;
}

function storage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

export function readRecentHits(userId: string): SearchHit[] {
  if (!userId) return [];
  const raw = storage()?.getItem(recentStorageKey(userId));
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as SearchHit[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((hit) => hit && typeof hit.url === 'string' && hit.url.startsWith('/'))
      .slice(0, RECENT_LIMIT)
      .map((hit) => ({ ...hit, source: 'local' as const, group: hit.group || 'recent' }));
  } catch {
    return [];
  }
}

export function writeRecentHit(userId: string, hit: SearchHit): void {
  if (!userId || !hit?.url?.startsWith('/')) return;
  const next = [{ ...hit, source: 'local' as const, group: 'recent' }, ...readRecentHits(userId).filter((item) => item.url !== hit.url)]
    .slice(0, RECENT_LIMIT);
  storage()?.setItem(recentStorageKey(userId), JSON.stringify(next));
}

export function filterRecentHits(hits: SearchHit[], allowedUrls: Set<string>): SearchHit[] {
  return hits.filter((hit) => allowedUrls.has(hit.url));
}
