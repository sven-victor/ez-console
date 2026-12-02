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

export const EZ_FILE_PREFIX = 'ez-file:';

/** Escapes characters that would end or break a markdown image alt text. */
export function escapeMarkdownAlt(name: string): string {
  return name.replace(/[\\[\]]/g, (ch) => `\\${ch}`).replace(/\s+/g, ' ');
}

export function ezFileMarkdown(name: string, fileId: string): string {
  return `![${escapeMarkdownAlt(name)}](${EZ_FILE_PREFIX}${fileId})`;
}

export function privateFileHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
  };
  const orgID = localStorage.getItem('orgID');
  if (orgID) {
    headers['X-Scope-OrgID'] = orgID;
  }
  return headers;
}

export async function fetchPrivateFileBlob(fileId: string): Promise<Blob> {
  const resp = await fetch(`/api/files/${encodeURIComponent(fileId)}`, {
    headers: privateFileHeaders(),
  });
  if (!resp.ok) {
    throw new Error('Failed to load file');
  }
  return resp.blob();
}