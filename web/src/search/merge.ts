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

const EMPTY_NAV_LIMIT = 8;

function matchesQuery(hit: SearchHit, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const fields = [hit.title, hit.url, hit.name, hit.subtitle, ...(hit.keywords ?? [])];
  return fields.some((field) => (field ?? '').toLowerCase().includes(needle));
}

export function filterLocalHits(hits: SearchHit[], query: string): SearchHit[] {
  return hits.filter((hit) => matchesQuery(hit, query));
}

export function mergeSearchHits(input: {
  query: string;
  recents: SearchHit[];
  local: SearchHit[];
  remote: SearchHit[];
}): SearchHit[] {
  const query = input.query.trim();
  if (!query) {
    const recents = input.recents.slice(0, EMPTY_NAV_LIMIT).map((hit) => ({ ...hit, group: 'recent', source: 'local' as const }));
    const recentUrls = new Set(recents.map((hit) => hit.url));
    const nav = input.local.filter((hit) => !recentUrls.has(hit.url)).slice(0, EMPTY_NAV_LIMIT);
    return [...recents, ...nav];
  }
  const local = filterLocalHits(input.local, query).sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  return [...local, ...input.remote];
}
