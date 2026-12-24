import type { LayoutPreset } from './types';

export type MenuTheme = 'dark' | 'light';

/** Colors for custom chrome on antd's dark menu background. */
export const darkChrome = { background: '#001529', text: 'rgba(255, 255, 255, 0.85)' };

export interface MenuThemes {
  /** Sider background. */
  sider: MenuTheme;
  /** Menu inside the sider. */
  siderMenu: MenuTheme;
  /** Header background and menu of the topnav and mix presets. */
  header: MenuTheme;
}

export interface MenuThemeOptions {
  preset: LayoutPreset;
  menuStyle?: MenuTheme;
  isDarkMode: boolean;
  /** `layout.siderProps.theme` */
  siderTheme?: MenuTheme;
  /** `layout.menuProps.theme` */
  menuTheme?: MenuTheme;
}

/**
 * Resolve the antd themes of the menu areas. Explicit antd themes win. Otherwise
 * `menuStyle` applies, defaulting to dark for classic and light for the other
 * presets. Global dark mode uses the light theme, which antd paints dark.
 */
export function resolveMenuThemes({ preset, menuStyle, isDarkMode, siderTheme, menuTheme }: MenuThemeOptions): MenuThemes {
  const base: MenuTheme = isDarkMode ? 'light' : (menuStyle ?? (preset === 'classic' ? 'dark' : 'light'));
  const sider = siderTheme ?? base;
  return {
    sider,
    siderMenu: menuTheme ?? sider,
    header: menuTheme ?? base,
  };
}
