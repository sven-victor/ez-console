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

export interface SearchHit {
  id: string;
  provider: string;
  type: string;
  group: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  icon?: string;
  url: string;
  score?: number;
  source: 'local' | 'remote';
  keywords?: string[];
  name?: string;
  titleKey?: string;
}

export interface SearchItem {
  id: string;
  group: string;
  type: string;
  url: string;
  title?: string;
  titleKey?: string;
  icon?: string;
  keywords?: string[];
  permissions?: string[];
  priority?: number;
}

export interface SearchError {
  provider: string;
  code: string;
  message: string;
}
