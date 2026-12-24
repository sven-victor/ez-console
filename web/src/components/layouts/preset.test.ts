import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveLayoutPreset } from './preset.ts';

test('missing preset defaults to classic', () => {
  assert.equal(resolveLayoutPreset(undefined), 'classic');
});

test('known presets pass through', () => {
  assert.equal(resolveLayoutPreset('classic'), 'classic');
  assert.equal(resolveLayoutPreset('workspace'), 'workspace');
  assert.equal(resolveLayoutPreset('topnav'), 'topnav');
  assert.equal(resolveLayoutPreset('mix'), 'mix');
});

test('unknown preset falls back to classic', () => {
  assert.equal(resolveLayoutPreset('sidebar'), 'classic');
  assert.equal(resolveLayoutPreset(''), 'classic');
});
