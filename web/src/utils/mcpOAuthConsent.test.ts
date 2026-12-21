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
  userNeedsOrganizationRefresh,
  userNeedsPasswordChange,
} from './mcpOAuthConsent.ts';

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
