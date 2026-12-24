import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveMenuThemes } from './menuTheme.ts';

test('classic defaults to dark menus and the other presets to light', () => {
  assert.deepEqual(resolveMenuThemes({ preset: 'classic', isDarkMode: false }), {
    sider: 'dark', siderMenu: 'dark', header: 'dark',
  });
  for (const preset of ['workspace', 'topnav', 'mix'] as const) {
    assert.deepEqual(resolveMenuThemes({ preset, isDarkMode: false }), {
      sider: 'light', siderMenu: 'light', header: 'light',
    });
  }
});

test('menuStyle applies to every preset', () => {
  for (const preset of ['classic', 'workspace', 'topnav', 'mix'] as const) {
    assert.deepEqual(resolveMenuThemes({ preset, menuStyle: 'dark', isDarkMode: false }), {
      sider: 'dark', siderMenu: 'dark', header: 'dark',
    });
  }
  assert.equal(resolveMenuThemes({ preset: 'classic', menuStyle: 'light', isDarkMode: false }).sider, 'light');
});

test('global dark mode uses the light theme, which the dark algorithm paints dark', () => {
  assert.deepEqual(resolveMenuThemes({ preset: 'classic', menuStyle: 'dark', isDarkMode: true }), {
    sider: 'light', siderMenu: 'light', header: 'light',
  });
});

test('the sider menu follows siderProps.theme when menuProps.theme is unset', () => {
  const themes = resolveMenuThemes({ preset: 'mix', isDarkMode: false, siderTheme: 'dark' });
  assert.deepEqual(themes, { sider: 'dark', siderMenu: 'dark', header: 'light' });
});

test('explicit antd themes win over menuStyle and global dark mode', () => {
  const themes = resolveMenuThemes({
    preset: 'classic', menuStyle: 'light', isDarkMode: true, siderTheme: 'light', menuTheme: 'dark',
  });
  assert.deepEqual(themes, { sider: 'light', siderMenu: 'dark', header: 'dark' });
});
