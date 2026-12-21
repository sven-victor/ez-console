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

const STORAGE_KEY = 'mcp_oauth_login_return';
const RETURN_TTL_MS = 10 * 60 * 1000;

interface StoredReturnUrl {
  url: string;
  ts: number;
}

export interface MfaEnrollmentUser {
  mfa_enforced?: boolean;
  mfa_enabled?: boolean;
}

function currentOrigin(): string | null {
  if (typeof window === 'undefined' || !window.location?.origin) {
    return null;
  }
  return window.location.origin;
}

function readStoredReturnUrl(): StoredReturnUrl | null {
  if (typeof sessionStorage === 'undefined') {
    return null;
  }
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as StoredReturnUrl;
    if (!parsed || typeof parsed.url !== 'string' || typeof parsed.ts !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function isMCPOAuthConsentReturnUrl(raw: string, origin = currentOrigin()): boolean {
  if (!origin) {
    return false;
  }
  try {
    const parsed = new URL(raw, origin);
    if (parsed.origin !== origin) {
      return false;
    }
    if (!parsed.pathname.includes('/mcp/oauth/authorize')) {
      return false;
    }
    return Boolean(parsed.searchParams.get('request_id'));
  } catch {
    return false;
  }
}

export function saveMCPOAuthLoginReturnUrl(url: string, ts = Date.now()): void {
  if (typeof sessionStorage === 'undefined' || !isMCPOAuthConsentReturnUrl(url)) {
    return;
  }
  const stored: StoredReturnUrl = { url, ts };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

export function peekMCPOAuthLoginReturnUrl(now = Date.now()): string | null {
  const stored = readStoredReturnUrl();
  if (!stored) {
    return null;
  }
  if (now - stored.ts > RETURN_TTL_MS || !isMCPOAuthConsentReturnUrl(stored.url)) {
    clearMCPOAuthLoginReturnUrl();
    return null;
  }
  return stored.url;
}

export function takeMCPOAuthLoginReturnUrl(now = Date.now()): string | null {
  const url = peekMCPOAuthLoginReturnUrl(now);
  clearMCPOAuthLoginReturnUrl();
  return url;
}

export function clearMCPOAuthLoginReturnUrl(): void {
  if (typeof sessionStorage === 'undefined') {
    return;
  }
  sessionStorage.removeItem(STORAGE_KEY);
}

export function userNeedsMfaEnrollment(user?: MfaEnrollmentUser | null): boolean {
  return Boolean(user?.mfa_enforced && !user?.mfa_enabled);
}
