import assert from 'node:assert/strict';
import { test } from 'node:test';
import { headerActionKeys } from './headerItems.ts';

test('classic, topnav, and mix keep the current header actions', () => {
  const expected = ['navigation', 'organization', 'inbox', 'tasks', 'user', 'language', 'theme'];
  assert.deepEqual(headerActionKeys('classic'), expected);
  assert.deepEqual(headerActionKeys('topnav'), expected);
  assert.deepEqual(headerActionKeys('mix'), expected);
});

test('workspace header keeps inbox and tasks only', () => {
  assert.deepEqual(headerActionKeys('workspace'), ['inbox', 'tasks']);
});
