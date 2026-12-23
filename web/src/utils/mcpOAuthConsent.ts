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

export interface MCPOAuthConsentUser {
  id?: string;
  status?: string;
  organizations?: unknown;
}

export interface MCPOAuthApiFailure {
  code: string;
  message: string;
  status?: number;
}

export type MCPOAuthLookupFailureKind =
  | 'invalid_request'
  | 'password_expired'
  | 'mfa_required'
  | 'unauthenticated'
  | 'other';

interface AxiosLikeError {
  isAxiosError?: boolean;
  message?: string;
  response?: {
    status?: number;
    data?: {
      code?: string;
      err?: string;
      error?: string;
    };
  };
}

export function userNeedsOrganizationRefresh(user?: MCPOAuthConsentUser | null): boolean {
  return Boolean(user) && !Array.isArray(user?.organizations);
}

export function userNeedsPasswordChange(user?: MCPOAuthConsentUser | null): boolean {
  return user?.status === 'password_expired';
}

export function readMCPOAuthApiFailure(err: unknown): MCPOAuthApiFailure {
  if (err && typeof err === 'object') {
    const axiosErr = err as AxiosLikeError;
    if (axiosErr.isAxiosError || axiosErr.response) {
      const data = axiosErr.response?.data;
      return {
        code: data?.code || String(axiosErr.response?.status || ''),
        message: data?.err || data?.error || axiosErr.message || 'Unknown error',
        status: axiosErr.response?.status,
      };
    }
    const apiErr = err as { code?: string; message?: string };
    if (typeof apiErr.message === 'string') {
      return {
        code: typeof apiErr.code === 'string' ? apiErr.code : '',
        message: apiErr.message,
      };
    }
  }
  if (err instanceof Error) {
    return { code: '', message: err.message };
  }
  return { code: '', message: String(err) };
}

const MCP_OAUTH_SELECTED_TOOLS_KEY = 'mcpOAuth.selectedTools';

export function mcpOAuthSelectedToolsClientKey(clientName?: string, redirectURI?: string): string {
  return `${clientName || ''}@${redirectURI || ''}`;
}

function mcpOAuthSelectedToolsStorageKey(userId: string, clientKey: string, organizationId: string): string {
  return `${MCP_OAUTH_SELECTED_TOOLS_KEY}:${userId}:${clientKey}:${organizationId}`;
}

export function readMCPOAuthSelectedTools(userId: string, clientKey: string, organizationId: string): string[] | null {
  if (!userId || !clientKey || clientKey === '@' || !organizationId) {
    return null;
  }
  try {
    const raw = localStorage.getItem(mcpOAuthSelectedToolsStorageKey(userId, clientKey, organizationId));
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.some((item) => typeof item !== 'string')) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveMCPOAuthSelectedTools(userId: string, clientKey: string, organizationId: string, tools: string[]): void {
  if (!userId || !clientKey || clientKey === '@' || !organizationId) {
    return;
  }
  try {
    localStorage.setItem(
      mcpOAuthSelectedToolsStorageKey(userId, clientKey, organizationId),
      JSON.stringify(tools),
    );
  } catch {
    // Ignore quota or private-mode storage failures.
  }
}

export function resolveMCPOAuthSelectedTools(available: string[], saved: string[] | null): string[] {
  if (!saved || saved.length === 0) {
    return available;
  }
  const allowed = new Set(available);
  const restored = saved.filter((key) => allowed.has(key));
  return restored.length > 0 ? restored : available;
}

export function classifyMCPOAuthLookupFailure(err: unknown): MCPOAuthLookupFailureKind {
  const failure = readMCPOAuthApiFailure(err);
  const message = failure.message.toLowerCase();
  if (failure.code === 'E4041' || failure.status === 404 || failure.code === '404') {
    return 'invalid_request';
  }
  if (message.includes('password expired')) {
    return 'password_expired';
  }
  if (message.includes('mfa is required')) {
    return 'mfa_required';
  }
  if (failure.code === 'E4011' || (failure.status === 401 && failure.code !== 'E4012')) {
    return 'unauthenticated';
  }
  return 'other';
}
