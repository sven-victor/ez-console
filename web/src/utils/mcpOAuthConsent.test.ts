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
import {
  classifyMCPOAuthLookupFailure,
  mcpOAuthSelectedToolsClientKey,
  readMCPOAuthSelectedTools,
  resolveMCPOAuthSelectedTools,
  saveMCPOAuthSelectedTools,
  userNeedsOrganizationRefresh,
  userNeedsPasswordChange,
} from './mcpOAuthConsent.ts';

function installLocalStorage() {
  const store = new Map<string, string>();
  const previous = globalThis.localStorage;
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem(key: string) {
        return store.has(key) ? store.get(key)! : null;
      },
      setItem(key: string, value: string) {
        store.set(key, String(value));
      },
      removeItem(key: string) {
        store.delete(key);
      },
    },
  });
  return () => {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: previous,
    });
  };
}

test('refreshes the current user when login payload omitted organizations', () => {
  assert.equal(userNeedsOrganizationRefresh({ id: 'u1' }), true);
  assert.equal(userNeedsOrganizationRefresh({ id: 'u1', organizations: [] }), false);
  assert.equal(userNeedsOrganizationRefresh({
    id: 'u1',
    organizations: [{ id: 'org-1', name: 'Default' }],
  }), false);
  assert.equal(userNeedsOrganizationRefresh(null), false);
});

test('detects password-expired users that must stay on the consent page', () => {
  assert.equal(userNeedsPasswordChange({ status: 'password_expired' }), true);
  assert.equal(userNeedsPasswordChange({ status: 'active' }), false);
  assert.equal(userNeedsPasswordChange(null), false);
});

test('sends missing or expired request_id to the error page', () => {
  assert.equal(classifyMCPOAuthLookupFailure({
    code: 'E4041',
    message: 'Authorization request is invalid or expired',
  }), 'invalid_request');
  assert.equal(classifyMCPOAuthLookupFailure({
    isAxiosError: true,
    message: 'Request failed with status code 404',
    response: {
      status: 404,
      data: { code: 'E4041', err: 'Authorization request is invalid or expired' },
    },
  }), 'invalid_request');
});

test('keeps password and MFA policy failures on the consent page', () => {
  assert.equal(classifyMCPOAuthLookupFailure({
    isAxiosError: true,
    message: 'Request failed with status code 401',
    response: {
      status: 401,
      data: { code: 'E4012', err: 'Password expired' },
    },
  }), 'password_expired');
  assert.equal(classifyMCPOAuthLookupFailure({
    code: 'E4012',
    message: 'MFA is required',
  }), 'mfa_required');
});

test('treats a missing login JWT as unauthenticated rather than an invalid request', () => {
  assert.equal(classifyMCPOAuthLookupFailure({
    isAxiosError: true,
    message: 'Request failed with status code 401',
    response: {
      status: 401,
      data: { code: 'E4011', err: 'Unauthorized' },
    },
  }), 'unauthenticated');
});

test('keeps a network lookup failure on the consent page', () => {
  assert.equal(classifyMCPOAuthLookupFailure({
    isAxiosError: true,
    message: 'Network Error',
  }), 'other');
});

test('keeps a 400 lookup or consent failure on the consent page', () => {
  assert.equal(classifyMCPOAuthLookupFailure({
    isAxiosError: true,
    message: 'Request failed with status code 400',
    response: {
      status: 400,
      data: { code: 'E4001', err: 'Invalid consent request' },
    },
  }), 'other');
  assert.equal(classifyMCPOAuthLookupFailure({
    code: 'E4001',
    message: 'organization_id is required',
  }), 'other');
});

test('restores the last approved tool list for the same user, client, and organization', () => {
  const restore = installLocalStorage();
  try {
    const clientKey = mcpOAuthSelectedToolsClientKey('Cursor', 'cursor://anysphere.cursor-mcp/oauth/callback');
    saveMCPOAuthSelectedTools('user-1', clientKey, 'org-1', ['set-a:tool-1', 'set-a:tool-2']);
    assert.deepEqual(readMCPOAuthSelectedTools('user-1', clientKey, 'org-1'), ['set-a:tool-1', 'set-a:tool-2']);
    assert.equal(readMCPOAuthSelectedTools('user-1', mcpOAuthSelectedToolsClientKey('Inspector', 'http://127.0.0.1:6274/oauth/callback'), 'org-1'), null);
    assert.deepEqual(
      resolveMCPOAuthSelectedTools(
        ['set-a:tool-1', 'set-a:tool-2', 'set-b:tool-3'],
        readMCPOAuthSelectedTools('user-1', clientKey, 'org-1'),
      ),
      ['set-a:tool-1', 'set-a:tool-2'],
    );
  } finally {
    restore();
  }
});

test('reuses the saved tool list when DCR issues a new client_id for the same app', () => {
  const first = mcpOAuthSelectedToolsClientKey('Cursor', 'cursor://anysphere.cursor-mcp/oauth/callback');
  const second = mcpOAuthSelectedToolsClientKey('Cursor', 'cursor://anysphere.cursor-mcp/oauth/callback');
  assert.equal(first, second);
  assert.notEqual(first, mcpOAuthSelectedToolsClientKey('Inspector', 'http://127.0.0.1:6274/oauth/callback'));
});

test('falls back to every available tool when the saved list is empty or stale', () => {
  assert.deepEqual(
    resolveMCPOAuthSelectedTools(['set-a:tool-1', 'set-a:tool-2'], null),
    ['set-a:tool-1', 'set-a:tool-2'],
  );
  assert.deepEqual(
    resolveMCPOAuthSelectedTools(['set-a:tool-1', 'set-a:tool-2'], ['set-z:gone']),
    ['set-a:tool-1', 'set-a:tool-2'],
  );
  assert.deepEqual(
    resolveMCPOAuthSelectedTools(['set-a:tool-1', 'set-a:tool-2'], ['set-a:tool-2', 'set-z:gone']),
    ['set-a:tool-2'],
  );
});

test('keeps a 403 lookup or consent failure on the consent page', () => {
  assert.equal(classifyMCPOAuthLookupFailure({
    isAxiosError: true,
    message: 'Request failed with status code 403',
    response: {
      status: 403,
      data: { code: 'E4031', err: 'Organization is not available for this user' },
    },
  }), 'other');
  assert.equal(classifyMCPOAuthLookupFailure({
    code: 'E4031',
    message: 'Organization is not available for this user',
  }), 'other');
});
