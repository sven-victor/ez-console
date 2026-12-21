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
  clearMCPOAuthLoginReturnUrl,
  peekMCPOAuthLoginReturnUrl,
  saveMCPOAuthLoginReturnUrl,
  takeMCPOAuthLoginReturnUrl,
  userNeedsMfaEnrollment,
} from './mcpOAuthLoginReturn.ts';

function installSessionStorage() {
  const store = new Map<string, string>();
  const previous = globalThis.sessionStorage;
  Object.defineProperty(globalThis, 'sessionStorage', {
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
    Object.defineProperty(globalThis, 'sessionStorage', {
      configurable: true,
      value: previous,
    });
  };
}

function installLocation(href: string) {
  const previous = globalThis.window;
  const url = new URL(href);
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      location: {
        href: url.href,
        origin: url.origin,
      },
    },
  });
  return () => {
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: previous,
    });
  };
}

test('saves and takes a same-origin consent URL with request_id', () => {
  const restoreStorage = installSessionStorage();
  const restoreLocation = installLocation('http://localhost:5175/console/mcp/oauth/authorize?request_id=abc');
  try {
    saveMCPOAuthLoginReturnUrl('http://localhost:5175/console/mcp/oauth/authorize?request_id=abc');
    assert.equal(
      peekMCPOAuthLoginReturnUrl(),
      'http://localhost:5175/console/mcp/oauth/authorize?request_id=abc',
    );
    assert.equal(
      takeMCPOAuthLoginReturnUrl(),
      'http://localhost:5175/console/mcp/oauth/authorize?request_id=abc',
    );
    assert.equal(peekMCPOAuthLoginReturnUrl(), null);
  } finally {
    restoreLocation();
    restoreStorage();
  }
});

test('rejects a return URL that drops request_id or leaves the consent path', () => {
  const restoreStorage = installSessionStorage();
  const restoreLocation = installLocation('http://localhost:5175/console/login');
  try {
    saveMCPOAuthLoginReturnUrl('http://localhost:5175/console/login');
    assert.equal(peekMCPOAuthLoginReturnUrl(), null);

    saveMCPOAuthLoginReturnUrl('http://localhost:5175/console/mcp/oauth/authorize');
    assert.equal(peekMCPOAuthLoginReturnUrl(), null);

    saveMCPOAuthLoginReturnUrl('https://evil.example/console/mcp/oauth/authorize?request_id=abc');
    assert.equal(peekMCPOAuthLoginReturnUrl(), null);
  } finally {
    restoreLocation();
    restoreStorage();
  }
});

test('expires a stored consent return URL', () => {
  const restoreStorage = installSessionStorage();
  const restoreLocation = installLocation('http://localhost:5175/console/login');
  try {
    saveMCPOAuthLoginReturnUrl(
      'http://localhost:5175/console/mcp/oauth/authorize?request_id=abc',
      Date.now() - 11 * 60 * 1000,
    );
    assert.equal(takeMCPOAuthLoginReturnUrl(), null);
  } finally {
    restoreLocation();
    restoreStorage();
  }
});

test('clear removes a stored consent return URL', () => {
  const restoreStorage = installSessionStorage();
  const restoreLocation = installLocation('http://localhost:5175/console/mcp/oauth/authorize?request_id=abc');
  try {
    saveMCPOAuthLoginReturnUrl('http://localhost:5175/console/mcp/oauth/authorize?request_id=abc');
    clearMCPOAuthLoginReturnUrl();
    assert.equal(peekMCPOAuthLoginReturnUrl(), null);
  } finally {
    restoreLocation();
    restoreStorage();
  }
});

test('detects MFA enrollment required after login', () => {
  assert.equal(userNeedsMfaEnrollment({ mfa_enforced: true, mfa_enabled: false }), true);
  assert.equal(userNeedsMfaEnrollment({ mfa_enforced: true, mfa_enabled: true }), false);
  assert.equal(userNeedsMfaEnrollment({ mfa_enforced: false, mfa_enabled: false }), false);
  assert.equal(userNeedsMfaEnrollment(null), false);
});
