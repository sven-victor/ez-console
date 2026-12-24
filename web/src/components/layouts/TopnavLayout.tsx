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
import { Menu, Breadcrumb, Spin, type BreadcrumbProps } from 'antd';
import type { ItemType as MenuItemType } from 'antd/es/menu/interface';
import { Link } from 'react-router-dom';
import { useThemeMode, createStyles } from 'antd-style';
import classNames from 'classnames';
import { type AIChatProps } from '../AIChat';
import {
  type AppLayoutConfig,
  type LayoutContext,
} from '../Layout';
import { LayoutPageColumn, LayoutShell } from './LayoutShell';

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
    breadcrumb: css`
      margin-bottom: 16px;
    `,
    contentStack: css`
      display: flex;
      flex-direction: column;
      min-height: 0;
    `,
  }
})

const defaultItemRender: BreadcrumbProps['itemRender'] = (route) => {
  const path = route.href || route.path
  if (path) {
    return <Link to={path}>{route.title}</Link>
  }
  return <span>{route.title}</span>
}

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
  siteName: string;
  selectedMenuKeys: string;
  pageClassName?: string;
  canUseAIChat: boolean;
  aiChatProps?: AIChatProps;
}

/** Top navigation shell: no sider, horizontal menu, and breadcrumb above content. */
const TopnavLayout: React.FC<TopnavLayoutProps> = ({
  ctx,
  layoutConfig,
  siteName,
  selectedMenuKeys,
  pageClassName,
  canUseAIChat,
  aiChatProps,
}) => {
  const { isDarkMode } = useThemeMode();
  const { styles } = useStyle();
  const {
    className: menuClassName,
    theme: menuTheme,
    ...restMenuProps
  } = layoutConfig?.menuProps ?? {};

  const logoConfig = layoutConfig?.logo
  const breadcrumbConfig = layoutConfig?.breadcrumb
  const footerConfig = layoutConfig?.footer
  const contentWrapper = layoutConfig?.contentWrapper

  let logoNode: React.ReactNode = null
  if (logoConfig !== false) {
    let logoContent: React.ReactNode
    if (typeof logoConfig === 'function') {
      logoContent = logoConfig({
        collapsed: false,
        siteIconUrl: ctx.siteIconUrl,
        siteName,
      })
    } else if (logoConfig !== undefined) {
      logoContent = logoConfig
    } else if (ctx.siteIconUrl) {
      logoContent = <img src={ctx.siteIconUrl} alt="logo" className={styles.layoutLogoImage} />
    } else {
      logoContent = <Spin />
    }
    logoNode = (
      <div className={classNames("logo", styles.layoutLogo)}>
        <div className={classNames("layout-logo-container", styles.layoutLogoContainer)}>
          {logoContent}
        </div>
      </div>
    )
  }

  const breadcrumbNode = breadcrumbConfig === false ? null : (
    <Breadcrumb
      className={classNames("site-breadcrumb", styles.breadcrumb, breadcrumbConfig?.className)}
      style={breadcrumbConfig?.style}
      itemRender={breadcrumbConfig?.itemRender ?? defaultItemRender}
      items={ctx.breadcrumbs}
    />
  )

  const header = (
    <div className={styles.headerBar}>
      {logoNode}
      <div className={styles.menuWrapper}>
        <Menu
          defaultSelectedKeys={['1']}
          mode="horizontal"
          {...restMenuProps}
          className={classNames("layout-menu", styles.menu, menuClassName)}
          theme={menuTheme ?? (isDarkMode ? 'dark' : 'light')}
          selectedKeys={[selectedMenuKeys]}
          items={linkifyMenuItems(ctx.menuItems)}
        />
      </div>
      <div className={classNames("header-items", styles.headerItems)} >
        {ctx.headerItems}
      </div>
    </div>
  )

  const footer = footerConfig !== false
    ? (footerConfig === undefined ? <> ©{new Date().getFullYear()} {siteName}</> : footerConfig)
    : undefined

  const content = breadcrumbNode == null ? ctx.content : (
    <div className={styles.contentStack}>
      {breadcrumbNode}
      {ctx.content}
    </div>
  )

  return (
    <LayoutShell pageClassName={pageClassName} canUseAIChat={canUseAIChat} aiChatProps={aiChatProps}>
      <LayoutPageColumn
        header={header}
        content={content}
        footer={footer}
        contentWrapper={contentWrapper}
      />
    </LayoutShell>
  )
}

export default TopnavLayout;
