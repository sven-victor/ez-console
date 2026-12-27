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

export const AUDIT_TABLE_COLUMNS = {
  username: { width: 148, ellipsis: true },
  timestamp: { width: 178 },
  operation: { minWidth: 200 },
  userAgent: { width: 200, ellipsis: true },
  ip: { width: 120, ellipsis: true },
  status: { width: 80 },
  details: { width: 64 },
} as const;

export function auditTableScrollX(includeUsername: boolean): number {
  const columns = AUDIT_TABLE_COLUMNS;
  return (
    (includeUsername ? columns.username.width : 0) +
    columns.timestamp.width +
    columns.operation.minWidth +
    columns.userAgent.width +
    columns.ip.width +
    columns.status.width +
    columns.details.width
  );
}

export function formatAuditDetailsJson(details: unknown): string {
  if (details == null) {
    return '{}';
  }
  try {
    return JSON.stringify(details, null, 2) ?? '{}';
  } catch {
    return '{}';
  }
}
