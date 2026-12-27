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
import { buildNavHits, navTitleKeys, type NavRoute } from './navIndex.ts';

const routes: NavRoute[] = [
  {
    path: '/',
    is_private: true,
    children: [
      { path: '/', name: 'dashboard', index: true },
      { path: '/profile', name: 'profile', hideInMenu: true, index: false },
      {
        path: '/authorization/users',
        name: 'users',
        permissions: ['authorization:user:list'],
        children: [
          { path: '/authorization/users', name: 'users', index: true, permissions: ['authorization:user:list'] },
          { path: '/authorization/users/:id', name: 'userDetail', index: false, permissions: ['authorization:user:view'] },
        ],
      },
      { path: '*', name: 'notFound', index: true },
    ],
  },
];

test('nav index includes hideInMenu pages and skips params and wildcards', () => {
  const hits = buildNavHits(routes, () => true, (name) => `title:${name}`);
  const urls = hits.map((hit) => hit.url);
  assert.equal(urls.includes('/profile'), true);
  assert.equal(urls.includes('/authorization/users/:id'), false);
  assert.equal(urls.includes('*'), false);
  const profile = hits.find((hit) => hit.url === '/profile');
  assert.equal(profile?.title, 'title:profile');
  assert.equal(profile?.group, 'navigation');
  assert.equal(profile?.provider, 'nav');
});

test('nav titles prefer breadcrumb translations used by hidden pages', () => {
  assert.deepEqual(navTitleKeys('userCreate', ['authorization', 'users', 'userCreate']), [
    'breadcrumbs.authorization_users_userCreate',
    'menu.authorization.users.userCreate',
    'menu.userCreate',
  ]);
  assert.deepEqual(navTitleKeys('dashboard', ['dashboard']), [
    'breadcrumbs.dashboard',
    'menu.dashboard',
  ]);
});

test('nav index excludes routes without permission', () => {
  const hits = buildNavHits(
    routes,
    (permissions) => !permissions.includes('authorization:user:list') && !permissions.includes('authorization:user:view'),
    (name) => name,
  );
  assert.equal(hits.some((hit) => hit.url.startsWith('/authorization/users')), false);
  assert.equal(hits.some((hit) => hit.url === '/profile'), true);
});
