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
  formatAuditOperation,
  resolveAuditActionFilter,
  type AuditActionOption,
} from './auditLogDisplay.ts';

const labels: Record<string, string> = {
  'action.authorization.user.update': '更新用户',
  'action.authorization.role.update': '更新角色',
  'action.system.organization.update': '更新组织',
  'action.ai.tool.call': '调用 AI 工具',
  'action.mcp.tool.call': '调用 MCP 工具',
  'auditLog.toolCall': '{{action}}：{{title}}',
};

const t = (key: string, options?: { defaultValue?: string; action?: string; title?: string }) => {
  const template = labels[key] ?? options?.defaultValue ?? key;
  return template
    .replace('{{action}}', options?.action ?? '')
    .replace('{{title}}', options?.title ?? '');
};

test('formats a user update with the target username', () => {
  const text = formatAuditOperation({
    action: 'authorization:user:update',
    action_name: 'Update users',
    details: {
      new_data: { username: 'demo222', full_name: 'Sven' },
    },
  }, t, 'zh-CN');
  assert.equal(text, '更新 demo222 用户');
});

test('falls back to the original action label when the target name is missing', () => {
  const text = formatAuditOperation({
    action: 'authorization:user:update',
    action_name: 'Update users',
    details: {},
  }, t, 'zh-CN');
  assert.equal(text, '更新用户');
});

test('formats AI tool calls with the stored display title', () => {
  const text = formatAuditOperation({
    action: 'ai:tool:call',
    action_name: 'Call AI tool',
    details: {
      request: {
        tool_name: 'echo',
        display_title: 'Echo audit-echo-ui',
      },
    },
  }, t, 'zh-CN');
  assert.equal(text, '调用 AI 工具：Echo audit-echo-ui');
});

test('falls back to the tool name when a historical tool call has no display title', () => {
  const text = formatAuditOperation({
    action: 'mcp:tool:call',
    action_name: 'Call MCP tool',
    details: {
      request: { tool_name: 'record' },
    },
  }, t, 'zh-CN');
  assert.equal(text, '调用 MCP 工具：record');
});

test('resolves AutoComplete input by action code or localized label', () => {
  const options: AuditActionOption[] = [
    { value: 'authorization:user:update', label: '更新用户' },
    { value: 'ai:tool:call', label: '调用 AI 工具' },
  ];
  assert.equal(resolveAuditActionFilter('authorization:user:update', options), 'authorization:user:update');
  assert.equal(resolveAuditActionFilter('更新用户', options), 'authorization:user:update');
  assert.equal(resolveAuditActionFilter('调用 AI', options), 'ai:tool:call');
  assert.equal(resolveAuditActionFilter('', options), undefined);
});
