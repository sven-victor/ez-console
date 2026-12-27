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

import { type SearchHit, type SearchItem } from './types.ts';

export type { SearchHit, SearchItem };

const items = new Map<string, SearchItem>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export function registerSearchItem(item: SearchItem): void {
  if (!item?.id || !item.url?.startsWith('/')) {
    return;
  }
  items.set(item.id, item);
  notify();
}

export function unregisterSearchItem(id: string): void {
  if (!items.delete(id)) {
    return;
  }
  notify();
}

export function listSearchItems(): SearchItem[] {
  return [...items.values()];
}

export function subscribeSearchItems(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function resetSearchItemsForTest(): void {
  items.clear();
  notify();
}

export function searchItemToHit(
  item: SearchItem,
  title: string,
): SearchHit {
  return {
    id: item.id,
    provider: 'nav',
    type: item.type,
    group: item.group || 'navigation',
    title,
    icon: item.icon,
    url: item.url,
    source: 'local',
    keywords: item.keywords,
    titleKey: item.titleKey,
    score: item.priority,
    tags: item.type === 'page' ? ['page'] : undefined,
  };
}
