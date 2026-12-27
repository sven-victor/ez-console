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
import { Menu } from 'antd';
import type { ItemType as MenuItemType } from 'antd/es/menu/interface';
import { Link } from 'react-router-dom';
import { useThemeMode, createStyles } from 'antd-style';
import classNames from 'classnames';
import { type AIChatProps } from '../AIChat';
import {
  type AppLayoutConfig,
  type LayoutContext,
} from '../Layout';
import { LayoutPageColumn, LayoutShell, useDarkHeaderStyle } from './LayoutShell';
import { resolveLogoContent } from './logo';
import { resolveMenuThemes, type MenuTheme } from './menuTheme';

const useStyle = createStyles(({ token, css }) => {
  return {
    headerBar: css`
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      height: 100%;
    `,
    headerItems: css`
      margin-right: 20px;
      flex-shrink: 0;
    `,
    searchWrap: css`
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 12px;
      flex-shrink: 0;
    `,
    layoutLogo: css`
      padding: 0 16px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    `,
    layoutLogoContainer: css`
      display: flex;
      align-items: center;
      justify-content: center;
    `,
    layoutLogoImage: css`
      height: 32px;
      width: 32px;
    `,
    menuWrapper: css`
      flex: 1 1 auto;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      display: flex;
      align-items: center;
    `,
    menu: css`
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 100%;
      border-bottom: none !important;
      background: transparent;
      line-height: 64px;
      color: ${token.colorText};
    `,
  }
})

function linkifyMenuItems(items: MenuItemType[]): MenuItemType[] {
  return items.map((item) => {
    if (!item) return item;
    if ('children' in item && item.children) {
      return {
        ...item,
        children: linkifyMenuItems(item.children as MenuItemType[]),
      };
    }
    if ('key' in item && typeof item.key === 'string' && item.key.startsWith('/') && 'label' in item) {
      return {
        ...item,
        label: <Link to={item.key}>{item.label as React.ReactNode}</Link>,
      };
    }
    return item;
  });
}

export interface TopnavLayoutProps {
  ctx: LayoutContext;
  layoutConfig?: AppLayoutConfig;
  menuStyle?: MenuTheme;
  siteName: string;
  selectedMenuKeys: string;
  pageClassName?: string;
  canUseAIChat: boolean;
  aiChatProps?: AIChatProps;
}

/** Top navigation shell: no sider and a horizontal menu. */
const TopnavLayout: React.FC<TopnavLayoutProps> = ({
  ctx,
  layoutConfig,
  menuStyle,
  siteName,
  selectedMenuKeys,
  pageClassName,
  canUseAIChat,
  aiChatProps,
}) => {
  const { isDarkMode } = useThemeMode();
  const { styles } = useStyle();
  const { styles: darkHeader } = useDarkHeaderStyle();
  const {
    className: menuClassName,
    theme: menuTheme,
    ...restMenuProps
  } = layoutConfig?.menuProps ?? {};
  const themes = resolveMenuThemes({ preset: 'topnav', menuStyle, isDarkMode, menuTheme });

  const logoConfig = layoutConfig?.logo
  const footerConfig = layoutConfig?.footer
  const contentWrapper = layoutConfig?.contentWrapper

  let logoNode: React.ReactNode = null
  if (logoConfig !== false) {
    const logoContent = resolveLogoContent({
      logoConfig,
      collapsed: false,
      siteIconUrl: ctx.siteIconUrl,
      siteName,
      theme: isDarkMode ? 'dark' : 'light',
      layout: ctx.preset,
      logoClassName: styles.layoutLogoImage,
    })
    logoNode = (
      <div className={classNames("logo", styles.layoutLogo)}>
        <div className={classNames("layout-logo-container", styles.layoutLogoContainer)}>
          {logoContent}
        </div>
      </div>
    )
  }

  const header = (
    <div className={styles.headerBar}>
      {logoNode}
      <div className={styles.menuWrapper}>
        <Menu
          defaultSelectedKeys={['1']}
          mode="horizontal"
          {...restMenuProps}
          className={classNames("layout-menu", styles.menu, menuClassName)}
          theme={themes.header}
          selectedKeys={[selectedMenuKeys]}
          items={linkifyMenuItems(ctx.menuItems)}
        />
      </div>
      <div className={styles.searchWrap}>{ctx.search}</div>
      <div className={classNames("header-items", styles.headerItems)} >
        {ctx.headerItems}
      </div>
    </div>
  )

  const footer = footerConfig !== false
    ? (footerConfig === undefined ? <> ©{new Date().getFullYear()} {siteName}</> : footerConfig)
    : undefined

  return (
    <LayoutShell pageClassName={pageClassName} canUseAIChat={canUseAIChat} aiChatProps={aiChatProps}>
      <LayoutPageColumn
        header={header}
        headerClassName={classNames({ [darkHeader.headerDark]: themes.header === 'dark' })}
        content={ctx.content}
        footer={footer}
        contentWrapper={contentWrapper}
      />
    </LayoutShell>
  )
}

export default TopnavLayout;
