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

import type { XMarkdownProps } from '@ant-design/x-markdown';
import { EZ_FILE_PREFIX } from './chatFile';

/**
 * DOMPurify's default URI allow-list rejects the custom `ez-file:` protocol used for
 * private chat attachments. Extend it so XMarkdown can keep those img src values for
 * the EzFileImage override.
 */
export const ezFileDomPurifyConfig: NonNullable<XMarkdownProps['dompurifyConfig']> = {
  ALLOWED_URI_REGEXP: new RegExp(
    `^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${EZ_FILE_PREFIX.slice(0, -1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,
    'i',
  ),
};
