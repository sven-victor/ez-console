/**
 * Copyright 2025 Sven Victor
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

import React from 'react';
import { Spin } from 'antd';
import { type AppLayoutConfig, type LayoutLogoContext } from '../Layout';
import { type LayoutPreset } from './types';

/** Neutral site title colors, matching the menu text on each background brightness. */
export const siteTitleColor = { onDark: 'rgba(255, 255, 255, 0.92)', onLight: 'rgba(0, 0, 0, 0.88)' };

/**
 * Terminal-style typography for the site title beside the logo. Monospace fonts
 * come first, so Chinese glyphs fall through to an explicit CJK font. The
 * negative word spacing tightens the wide monospace space in mixed names.
 *
 * Fonts split the line box unevenly, which makes flex-centered text look high.
 * `text-box` trims the box to cap height and baseline so the glyphs are what get
 * centered; the block padding keeps descenders clear of `overflow: hidden`.
 */
export function siteTitleTypography(fontSize: number): string {
  return `
    font-family: "JetBrains Mono", SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono",
      "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC",
      "WenQuanYi Micro Hei", monospace;
    font-size: ${fontSize}px;
    font-weight: 500;
    word-spacing: -0.25em;
    line-height: 1.5;
    text-box: trim-both cap alphabetic;
    padding-block: 0.4em;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  `;
}

export function defaultSiteLogo(siteIconUrl: string | null, className: string): React.ReactNode {
  if (siteIconUrl) {
    return <img src={siteIconUrl} alt="logo" className={className} />;
  }
  return <Spin />;
}

export function resolveLogoContent(opts: {
  logoConfig: AppLayoutConfig['logo'];
  collapsed: boolean;
  siteIconUrl: string | null;
  siteName: string;
  theme: 'dark' | 'light';
  layout: LayoutPreset;
  logoClassName: string;
  brandClassName?: string;
  nameClassName?: string;
  showNameWhenExpanded?: boolean;
}): React.ReactNode {
  const logo = defaultSiteLogo(opts.siteIconUrl, opts.logoClassName);
  if (typeof opts.logoConfig === 'function') {
    const ctx: LayoutLogoContext = {
      collapsed: opts.collapsed,
      siteIconUrl: opts.siteIconUrl,
      siteName: opts.siteName,
      theme: opts.theme,
      layout: opts.layout,
      logo,
    };
    return opts.logoConfig(ctx);
  }
  if (opts.logoConfig !== undefined) {
    return opts.logoConfig;
  }
  if (opts.showNameWhenExpanded && !opts.collapsed) {
    return (
      <div className={opts.brandClassName}>
        {logo}
        <span className={opts.nameClassName}>{opts.siteName}</span>
      </div>
    );
  }
  return logo;
}
