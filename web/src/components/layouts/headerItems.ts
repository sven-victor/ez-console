import type { LayoutPreset } from './types.ts';

export type HeaderActionKey =
  | 'navigation'
  | 'organization'
  | 'inbox'
  | 'tasks'
  | 'user'
  | 'language'
  | 'theme';

const FULL_HEADER: HeaderActionKey[] = [
  'navigation',
  'organization',
  'inbox',
  'tasks',
  'user',
  'language',
  'theme',
];

export function headerActionKeys(preset: LayoutPreset): HeaderActionKey[] {
  if (preset === 'workspace') {
    return ['inbox', 'tasks'];
  }
  return FULL_HEADER;
}
