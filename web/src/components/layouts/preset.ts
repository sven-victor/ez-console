import { LAYOUT_PRESETS, type LayoutPreset } from './types.ts';

export function resolveLayoutPreset(value: string | undefined): LayoutPreset {
  if (value && (LAYOUT_PRESETS as readonly string[]).includes(value)) {
    return value as LayoutPreset;
  }
  return 'classic';
}
