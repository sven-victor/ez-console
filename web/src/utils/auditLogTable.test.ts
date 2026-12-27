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
  AUDIT_TABLE_COLUMNS,
  auditTableScrollX,
  formatAuditDetailsJson,
} from './auditLogTable.ts';

test('lets the operation column grow instead of using a fixed width', () => {
  assert.equal('width' in AUDIT_TABLE_COLUMNS.operation, false);
  assert.ok(AUDIT_TABLE_COLUMNS.operation.minWidth > 0);
});

test('caps the user agent column and marks it for ellipsis', () => {
  assert.equal(AUDIT_TABLE_COLUMNS.userAgent.ellipsis, true);
  assert.ok(AUDIT_TABLE_COLUMNS.userAgent.width > 0);
  assert.ok(AUDIT_TABLE_COLUMNS.userAgent.width <= 240);
});

test('keeps compact widths for timestamp, ip, status, and details', () => {
  assert.ok(AUDIT_TABLE_COLUMNS.timestamp.width > 0);
  assert.ok(AUDIT_TABLE_COLUMNS.ip.width > 0);
  assert.ok(AUDIT_TABLE_COLUMNS.status.width > 0);
  assert.ok(AUDIT_TABLE_COLUMNS.details.width > 0);
  assert.equal(AUDIT_TABLE_COLUMNS.username.ellipsis, true);
});

test('uses a larger minimum table width when the username column is shown', () => {
  const withUsername = auditTableScrollX(true);
  const withoutUsername = auditTableScrollX(false);
  assert.equal(withUsername - withoutUsername, AUDIT_TABLE_COLUMNS.username.width);
  assert.ok(withoutUsername >= AUDIT_TABLE_COLUMNS.operation.minWidth + AUDIT_TABLE_COLUMNS.userAgent.width);
});

test('pretty prints audit details as indented JSON', () => {
  const text = formatAuditDetailsJson({
    request: { tool_name: 'echo', display_title: 'Echo audit-echo-ui' },
  });
  assert.equal(text, '{\n  "request": {\n    "tool_name": "echo",\n    "display_title": "Echo audit-echo-ui"\n  }\n}');
});

test('falls back to an empty object when audit details are missing', () => {
  assert.equal(formatAuditDetailsJson(undefined), '{}');
  assert.equal(formatAuditDetailsJson(null), '{}');
});
