import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildClassicMenuItems,
  buildMixHeaderItems,
  buildMixSiderItems,
  buildTopnavMenuItems,
  buildWorkspaceMenuItems,
  filterVisibleMenuRoutes,
  withFallbackIcon,
  workspaceSectionKeys,
  findMixModule,
  mixLandingPath,
} from './menu.ts';

const allow = () => true;
const t = (key: string, opts?: { defaultValue?: string }) => opts?.defaultValue ?? key;

const routes = [
  { path: '/', name: 'dashboard', index: true, element: null },
  { path: '/profile', name: 'profile', hideInMenu: true, index: false, element: null },
  {
    name: 'tasks',
    children: [
      { path: '/tasks', name: 'tasks', index: true, element: null },
      { path: '/tasks/schedules', name: 'taskSchedules', index: false, element: null, permissions: ['task:schedule:list'] },
    ],
  },
  {
    name: 'authorization',
    permissions: ['authorization:user:list'],
    children: [
      { path: '/authorization/users', name: 'users', index: true, element: null, permissions: ['authorization:user:list'] },
      { path: '/authorization/roles', name: 'roles', index: true, element: null, permissions: ['authorization:role:view'] },
    ],
  },
];

test('hidden routes and missing permissions drop out', () => {
  const visible = filterVisibleMenuRoutes(routes as never, (code) => code === 'authorization:user:list');
  assert.deepEqual(visible.map((item) => item.name), ['dashboard', 'tasks', 'authorization']);
  assert.deepEqual(visible[1].children?.map((item) => item.name), ['tasks']);
  assert.deepEqual(visible[2].children?.map((item) => item.name), ['users']);
});

test('workspace keeps first-level leaves at the top level in route order', () => {
  const withLateLeaf = [...routes, { path: '/help', name: 'help', index: false, element: null }];
  const visible = filterVisibleMenuRoutes(withLateLeaf as never, allow);
  const items = buildWorkspaceMenuItems(visible, t);
  assert.deepEqual(items.map((item) => item?.key), ['/', 'tasks', 'authorization', '/help']);
  assert.ok(items[0] && !('children' in items[0]));
  const tasks = items.find((item) => item && 'label' in item && item.label === 'Tasks');
  assert.ok(tasks && 'children' in tasks);
  assert.deepEqual(workspaceSectionKeys(items), ['tasks', 'authorization']);
});

test('fallback icon fills only first-level items without an icon', () => {
  const items = withFallbackIcon([
    { key: '/', label: 'Dashboard', icon: 'own' },
    { key: '/help', label: 'Help' },
    { key: 'system', label: 'System', children: [{ key: '/system/settings', label: 'Settings' }] },
  ], 'fallback');
  assert.deepEqual(items.map((item) => item && 'icon' in item ? item.icon : undefined), ['own', 'fallback', 'fallback']);
  const system = items[2];
  assert.ok(system && 'children' in system);
  assert.equal(system.children?.[0] && 'icon' in system.children[0] ? system.children[0].icon : undefined, undefined);
});

test('topnav keeps groups as nested submenus', () => {
  const visible = filterVisibleMenuRoutes(routes as never, allow);
  const items = buildTopnavMenuItems(visible, t);
  const authorization = items.find((item) => item?.key === 'authorization');
  assert.ok(authorization && 'children' in authorization);
  assert.equal(authorization.children?.length, 2);
});

test('mix header lists first-level modules and sider lists the active group children', () => {
  const visible = filterVisibleMenuRoutes(routes as never, allow);
  const header = buildMixHeaderItems(visible, t);
  assert.deepEqual(header.map((item) => item?.key), ['/', 'tasks', 'authorization']);
  const sider = buildMixSiderItems(visible, '/authorization/users', t);
  assert.deepEqual(sider.map((item) => item?.key), ['/authorization/users', '/authorization/roles']);
  assert.deepEqual(buildMixSiderItems(visible, '/', t), []);
});

test('mix landing path is the first visible child, or the leaf path', () => {
  const visible = filterVisibleMenuRoutes(routes as never, allow);
  const tasks = findMixModule(visible, '/tasks/schedules');
  assert.equal(tasks?.name, 'tasks');
  assert.equal(mixLandingPath(tasks!), '/tasks');
  const dashboard = findMixModule(visible, '/');
  assert.equal(mixLandingPath(dashboard!), '/');
});

const realRoutes = [
  { path: '/login', index: true, element: null },
  {
    path: '/',
    children: [
      { path: '/', name: 'dashboard', index: true, element: null },
      { path: '/profile', name: 'profile', hideInMenu: true, index: false, element: null },
      {
        path: '/tasks',
        children: [
          { name: 'tasks', index: true, element: null },
          { path: '/tasks/schedules', name: 'taskSchedules', index: false, element: null, permissions: ['task:schedule:list'] },
          { path: '/tasks/:id', index: false, element: null },
        ],
      },
      {
        name: 'authorization',
        permissions: ['authorization:user:list', 'authorization:role:view'],
        children: [
          {
            path: '/authorization/users',
            name: 'users',
            permissions: ['authorization:user:list'],
            children: [
              { name: 'users', index: true, element: null, permissions: ['authorization:user:list'] },
              { path: '/authorization/users/create', name: 'userCreate', hideInMenu: true, index: false, element: null },
            ],
          },
          {
            path: '/authorization/roles',
            name: 'roles',
            permissions: ['authorization:role:view'],
            children: [
              { name: 'roles', index: true, element: null, permissions: ['authorization:role:view'] },
              { path: '/authorization/roles/create', name: 'roleCreate', hideInMenu: true, index: false, element: null },
            ],
          },
        ],
      },
      {
        name: 'system',
        permissions: ['system:settings:view'],
        children: [
          {
            path: '/system/settings',
            name: 'settings',
            permissions: ['system:settings:view'],
            children: [
              { path: '/system/settings', name: 'settings', hideInMenu: true, index: true, element: null },
            ],
          },
        ],
      },
    ],
  },
];

test('classic real-tree keys are dashboard, authorization, and system', () => {
  const visible = filterVisibleMenuRoutes(realRoutes as never, allow);
  assert.deepEqual(visible.map((item) => item.name), ['dashboard', 'authorization', 'system']);
  const items = buildClassicMenuItems(visible, t);
  assert.deepEqual(items.map((item) => item?.key), ['/', 'authorization', 'system']);
});

test('named parents with only pathless or hidden children become leaves', () => {
  const visible = filterVisibleMenuRoutes(realRoutes as never, allow);
  const authorization = visible.find((item) => item.name === 'authorization');
  assert.deepEqual(authorization?.children?.map((item) => item.name), ['users', 'roles']);
  assert.equal(authorization?.children?.[0]?.path, '/authorization/users');
  assert.equal(authorization?.children?.[0]?.children, undefined);
  assert.equal(authorization?.children?.[1]?.path, '/authorization/roles');
  assert.equal(authorization?.children?.[1]?.children, undefined);
});

test('classic group labels repeat the group name in the i18n key', () => {
  const visible = filterVisibleMenuRoutes(realRoutes as never, allow);
  const tKey = (key: string) => key;
  const items = buildClassicMenuItems(visible, tKey);
  const authorization = items.find((item) => item?.key === 'authorization');
  assert.ok(authorization && 'label' in authorization);
  assert.equal(authorization.label, 'menu.authorization.authorization');
  assert.ok(authorization && 'children' in authorization);
  const users = authorization.children?.find((item) => item && 'key' in item && item.key === '/authorization/users');
  assert.ok(users && 'label' in users);
  assert.equal(users.label, 'menu.authorization.users');
  const dashboard = items.find((item) => item?.key === '/');
  assert.ok(dashboard && 'label' in dashboard);
  assert.equal(dashboard.label, 'menu.dashboard');
});

test('classic menu nests remaining groups and keeps first-level leaves', () => {
  const visible = filterVisibleMenuRoutes(routes as never, allow);
  const items = buildClassicMenuItems(visible, t);
  assert.deepEqual(items.map((item) => item?.key), ['/', 'tasks', 'authorization']);
  const tasks = items.find((item) => item?.key === 'tasks');
  assert.ok(tasks && 'children' in tasks);
  assert.deepEqual(tasks.children?.map((item) => item && 'key' in item ? item.key : undefined), ['/tasks', '/tasks/schedules']);
});

test('shared visible tree hides the unnamed /tasks module', () => {
  const visible = filterVisibleMenuRoutes(realRoutes as never, allow);
  assert.equal(visible.some((item) => item.name === 'tasks'), false);
  assert.equal(visible.some((item) => item.name === 'taskSchedules'), false);
  const keysOf = (items: { key?: unknown; children?: unknown }[]): string[] => items.flatMap((item) => [
    typeof item?.key === 'string' ? item.key : '',
    ...keysOf((item?.children as { key?: unknown; children?: unknown }[]) ?? []),
  ]);
  const classicKeys = keysOf(buildClassicMenuItems(visible, t) as { key?: unknown; children?: unknown }[]);
  const workspaceKeys = keysOf(buildWorkspaceMenuItems(visible, t) as { key?: unknown; children?: unknown }[]);
  const topnavKeys = keysOf(buildTopnavMenuItems(visible, t) as { key?: unknown; children?: unknown }[]);
  const mixKeys = keysOf(buildMixHeaderItems(visible, t) as { key?: unknown; children?: unknown }[]);
  for (const keys of [classicKeys, workspaceKeys, topnavKeys, mixKeys]) {
    assert.equal(keys.includes('/tasks'), false);
    assert.equal(keys.includes('/tasks/schedules'), false);
    assert.equal(keys.includes('tasks'), false);
    assert.equal(keys.includes('taskSchedules'), false);
  }
  assert.equal(findMixModule(visible, '/tasks'), undefined);
  assert.equal(findMixModule(visible, '/tasks/schedules'), undefined);
  assert.deepEqual(buildMixSiderItems(visible, '/tasks', t), []);
});

test('mix findMixModule prefers the most specific matching module', () => {
  const visible = filterVisibleMenuRoutes(realRoutes as never, allow);
  const users = findMixModule(visible, '/authorization/users');
  assert.equal(users?.name, 'authorization');
  const settings = findMixModule(visible, '/system/settings');
  assert.equal(settings?.name, 'system');
});

test('workspace and mix group labels use the duplicated group i18n key', () => {
  const visible = filterVisibleMenuRoutes(realRoutes as never, allow);
  const tKey = (key: string) => key;
  const workspace = buildWorkspaceMenuItems(visible, tKey);
  const authorizationGroup = workspace.find((item) => item && 'label' in item && item.label === 'menu.authorization.authorization');
  assert.equal(authorizationGroup?.key, 'authorization');
  assert.ok(authorizationGroup && 'children' in authorizationGroup);
  const systemGroup = workspace.find((item) => item && 'label' in item && item.label === 'menu.system.system');
  assert.equal(systemGroup?.key, 'system');
  assert.ok(systemGroup && 'children' in systemGroup);
  const header = buildMixHeaderItems(visible, tKey);
  const authorization = header.find((item) => item?.key === 'authorization');
  assert.ok(authorization && 'label' in authorization);
  assert.equal(authorization.label, 'menu.authorization.authorization');
  const system = header.find((item) => item?.key === 'system');
  assert.ok(system && 'label' in system);
  assert.equal(system.label, 'menu.system.system');
  const dashboard = header.find((item) => item?.key === '/');
  assert.ok(dashboard && 'label' in dashboard);
  assert.equal(dashboard.label, 'menu.dashboard');
});
