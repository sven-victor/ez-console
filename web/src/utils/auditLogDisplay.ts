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

export interface AuditActionOption {
  value: string;
  label: string;
}

export interface AuditLogLike {
  action?: string;
  action_name?: string;
  details?: {
    new_data?: unknown;
    old_data?: unknown;
    request?: unknown;
  };
}

type Translate = (key: string, options?: Record<string, unknown>) => string;

const TOOL_CALL_ACTIONS = new Set(['ai:tool:call', 'mcp:tool:call']);
const ZH_TARGET_NOUNS = ['服务账户', '工具集', '用户', '角色', '组织', '技能'];
const TARGET_KEYS = ['username', 'name', 'full_name', 'title'];

export const EXTRA_AUDIT_ACTIONS = [
  'authorization:user:login',
  'authorization:user:login_mfa',
  'authorization:user:logout',
  'authorization:user:change_password',
  'authorization:user:reset_password',
  'ai:tool:call',
  'mcp:tool:call',
];

export function auditActionLabel(action: string | undefined, actionName: string | undefined, t: Translate): string {
  if (!action) {
    return actionName ?? '';
  }
  const dotted = action.replace(/:/g, '.');
  return t(`action.${dotted}`, {
    defaultValue: t(`permission.title.${dotted}`, { defaultValue: actionName ?? action }),
  });
}

export function formatAuditOperation(record: AuditLogLike, t: Translate, language = 'en-US'): string {
  const label = auditActionLabel(record.action, record.action_name, t);
  if (record.action && TOOL_CALL_ACTIONS.has(record.action)) {
    const title = toolCallTitle(record);
    if (!title) {
      return label;
    }
    return t('auditLog.toolCall', { action: label, title, defaultValue: `${label}: ${title}` });
  }
  return withTargetName(label, auditTargetName(record.details), language);
}

export function resolveAuditActionFilter(input: string | undefined, options: AuditActionOption[]): string | undefined {
  const query = input?.trim();
  if (!query) {
    return undefined;
  }
  const exact = options.find((option) => option.value === query || option.label === query);
  if (exact) {
    return exact.value;
  }
  const lowered = query.toLowerCase();
  const matches = options.filter((option) =>
    option.value.toLowerCase().includes(lowered) || option.label.toLowerCase().includes(lowered),
  );
  if (matches.length === 1) {
    return matches[0].value;
  }
  return query;
}

export function buildAuditActionOptions(
  groups: Array<{ permissions?: Array<{ code?: string; name?: string }> }> | undefined,
  t: Translate,
): AuditActionOption[] {
  const seen = new Set<string>();
  const options: AuditActionOption[] = [];
  const add = (code?: string, fallback?: string) => {
    if (!code || seen.has(code)) {
      return;
    }
    seen.add(code);
    options.push({
      value: code,
      label: auditActionLabel(code, fallback, t),
    });
  };
  for (const code of EXTRA_AUDIT_ACTIONS) {
    add(code);
  }
  for (const group of groups ?? []) {
    for (const permission of group.permissions ?? []) {
      add(permission.code, permission.name);
    }
  }
  return options;
}

function toolCallTitle(record: AuditLogLike): string {
  const request = asRecord(record.details?.request);
  const displayTitle = stringField(request, 'display_title');
  if (displayTitle) {
    return displayTitle;
  }
  return stringField(request, 'tool_name');
}

function auditTargetName(details: AuditLogLike['details']): string {
  for (const source of [details?.new_data, details?.old_data, details?.request]) {
    const record = asRecord(source);
    for (const key of TARGET_KEYS) {
      const value = stringField(record, key);
      if (value) {
        return value;
      }
    }
  }
  return '';
}

function withTargetName(label: string, target: string, language: string): string {
  if (!target) {
    return label;
  }
  if (language.toLowerCase().startsWith('zh')) {
    for (const noun of ZH_TARGET_NOUNS) {
      if (label.endsWith(noun) && label.length > noun.length) {
        return `${label.slice(0, -noun.length)} ${target} ${noun}`;
      }
    }
    return `${label}：${target}`;
  }
  return `${label}: ${target}`;
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function stringField(record: Record<string, unknown> | undefined, key: string): string {
  const value = record?.[key];
  return typeof value === 'string' ? value.trim() : '';
}
