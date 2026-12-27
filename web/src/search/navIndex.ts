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

export interface NavRoute {
  path?: string;
  name?: string;
  is_private?: boolean;
  index?: boolean;
  permissions?: string[];
  hideInMenu?: boolean;
  children?: NavRoute[];
}

/**
 * Translation keys for a route title. Breadcrumb keys cover hideInMenu pages
 * such as userCreate; menu keys cover sidebar items.
 */
export function navTitleKeys(name: string, names: string[]): string[] {
  const path = names.length > 0 ? names : [name];
  const keys = [`breadcrumbs.${path.join('_')}`, `menu.${path.join('.')}`];
  if (path.length > 1) {
    keys.push(`menu.${name}`);
  }
  return keys;
}

/**
 * Flatten private named routes into local navigation hits.
 * Hidden pages stay indexed; parameterized and wildcard paths are skipped.
 */
export function buildNavHits(
  routes: NavRoute[],
  hasAnyPermission: (permissions: string[]) => boolean,
  titleOf: (name: string, names: string[]) => string,
  parents: string[] = [],
  inheritedPrivate = false,
  parentPath?: string,
): SearchHit[] {
  const out: SearchHit[] = [];
  for (const route of routes) {
    const isPrivate = inheritedPrivate || !!route.is_private;
    if (route.permissions && route.permissions.length > 0 && !hasAnyPermission(route.permissions)) {
      continue;
    }
    const names = route.name ? [...parents, route.name] : parents;
    const path = route.path ?? (route.index ? parentPath : undefined);
    if (isPrivate && path && route.name && !path.includes('*') && !path.includes(':')) {
      out.push({
        id: `nav:${path}`,
        provider: 'nav',
        type: 'page',
        group: 'navigation',
        title: titleOf(route.name, names),
        url: path,
        source: 'local',
        name: route.name,
        tags: ['page'],
        icon: 'page',
      });
    }
    if (route.children) {
      out.push(...buildNavHits(route.children, hasAnyPermission, titleOf, names, isPrivate, path ?? parentPath));
    }
  }
  const seen = new Set<string>();
  return out.filter((hit) => {
    if (seen.has(hit.url)) return false;
    seen.add(hit.url);
    return true;
  });
}
