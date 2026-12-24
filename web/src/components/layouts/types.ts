export const LAYOUT_PRESETS = ['classic', 'workspace', 'topnav', 'mix'] as const;
export type LayoutPreset = typeof LAYOUT_PRESETS[number];
