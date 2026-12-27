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
import { Layout, Menu, Breadcrumb, Button, Space, type BreadcrumbProps } from 'antd';
import type { CollapseType } from 'antd/es/layout/Sider';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useThemeMode, createStyles } from 'antd-style';
import classNames from 'classnames';
import { type AIChatProps } from '../AIChat';
import {
  type AppLayoutConfig,
  type LayoutContext,
} from '../Layout';
import { LayoutPageColumn, LayoutShell } from './LayoutShell';
import { resolveLogoContent, siteTitleColor, siteTitleTypography } from './logo';
import { resolveMenuThemes } from './menuTheme';

const { Sider } = Layout;

const useStyle = createStyles(({ token, css }) => {
  return {
    breadcrumb: css`
      margin-left: 8px;
    `,
    headerItems: css`
      margin-right: 20px;
    `,
    searchWrap: css`
      flex: 1;
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 16px;
    `,
    menuSider: css`
      height: 100%;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
    `,
    menuToggleButton: css`
      &&{
        font-size: 16px;
        width: 64px;
        height: 64px;
        border-radius: 0px;
      }
    `,
    layoutLogo: css`
      padding: 8px;
      border-inline-end: 1px solid rgba(5, 5, 5, 0.06);
      display: flex;
    `,
    layoutLogoContainer: css`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    `,
    layoutLogoBrand: css`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-width: 0;
      padding-inline: 16px;
      box-sizing: border-box;
    `,
    layoutLogoName: css`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      ${siteTitleTypography(token.fontSizeLG + 2)}
      color: ${siteTitleColor.onLight};
    `,
    layoutLogoNameDark: css`
      && {
        color: ${siteTitleColor.onDark};
      }
    `,
    layoutLogoImage: css`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,
    menu: css`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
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

export interface ClassicLayoutProps {
  ctx: LayoutContext;
  layoutConfig?: AppLayoutConfig;
  siderWidth?: number;
  menuStyle?: 'dark' | 'light';
  siteName: string;
  selectedMenuKeys: string;
  defaultOpenKeys: string[];
  pageClassName?: string;
  canUseAIChat: boolean;
  aiChatProps?: AIChatProps;
  onSiderCollapse: (collapsed: boolean, type: CollapseType) => void;
}

/** Current default shell: dark sider, nested menu, breadcrumb, and header actions. */
const ClassicLayout: React.FC<ClassicLayoutProps> = ({
  ctx,
  layoutConfig,
  siderWidth = 250,
  menuStyle,
  siteName,
  selectedMenuKeys,
  defaultOpenKeys,
  pageClassName,
  canUseAIChat,
  aiChatProps,
  onSiderCollapse,
}) => {
  const { isDarkMode } = useThemeMode();
  const { styles } = useStyle();
  const siderProps = layoutConfig?.siderProps ?? {};
  const {
    className: siderClassName,
    width: siderWidthProp,
    theme: siderTheme,
    collapsible: siderCollapsible,
    breakpoint: siderBreakpoint = 'xxl',
  } = siderProps;
  const restSiderProps = { ...siderProps };
  delete restSiderProps.className;
  delete restSiderProps.width;
  delete restSiderProps.theme;
  delete restSiderProps.collapsed;
  delete restSiderProps.defaultCollapsed;
  delete restSiderProps.onCollapse;
  delete restSiderProps.collapsible;
  delete restSiderProps.breakpoint;
  const {
    className: menuClassName,
    theme: menuTheme,
    ...restMenuProps
  } = layoutConfig?.menuProps ?? {};
  const collapsible = siderCollapsible ?? true;
  const siderCollapsed = ctx.collapsed;
  const themes = resolveMenuThemes({ preset: 'classic', menuStyle, isDarkMode, siderTheme, menuTheme });

  const logoConfig = layoutConfig?.logo
  const breadcrumbConfig = layoutConfig?.breadcrumb
  const footerConfig = layoutConfig?.footer
  const contentWrapper = layoutConfig?.contentWrapper

  let logoNode: React.ReactNode = null
  if (logoConfig !== false) {
    const logoContent = resolveLogoContent({
      logoConfig,
      collapsed: siderCollapsed,
      siteIconUrl: ctx.siteIconUrl,
      siteName,
      theme: isDarkMode ? 'dark' : 'light',
      layout: ctx.preset,
      logoClassName: styles.layoutLogoImage,
      brandClassName: styles.layoutLogoBrand,
      nameClassName: classNames(styles.layoutLogoName, (isDarkMode || themes.sider === 'dark') && styles.layoutLogoNameDark),
      showNameWhenExpanded: true,
    })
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
    <>
      <Space>
        {collapsible && (
          <Button
            type="text"
            icon={siderCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => onSiderCollapse(!siderCollapsed, 'clickTrigger')}
            className={classNames("layout-menu-toggle", styles.menuToggleButton)}
          />
        )}
        {breadcrumbNode}
      </Space>
      <div className={styles.searchWrap}>{ctx.search}</div>
      <div className={classNames("header-items", styles.headerItems)} >
        {ctx.headerItems}
      </div>
    </>
  )

  const footer = footerConfig !== false
    ? (footerConfig === undefined ? <> ©{new Date().getFullYear()} {siteName}</> : footerConfig)
    : undefined

  return (
    <LayoutShell pageClassName={pageClassName} canUseAIChat={canUseAIChat} aiChatProps={aiChatProps}>
      <Sider
        {...restSiderProps}
        width={siderWidthProp ?? siderWidth}
        breakpoint={siderBreakpoint}
        collapsible={collapsible}
        collapsed={siderCollapsed}
        onCollapse={onSiderCollapse}
        className={classNames(styles.menuSider, 'layout-menu-sider', siderClassName)}
        theme={themes.sider}
      >
        {logoNode}
        <Menu
          defaultOpenKeys={defaultOpenKeys}
          defaultSelectedKeys={['1']}
          mode="inline"
          {...restMenuProps}
          className={classNames("layout-menu", styles.menu, menuClassName)}
          theme={themes.siderMenu}
          selectedKeys={[selectedMenuKeys]}
          items={ctx.menuItems}
        />
      </Sider>
      <LayoutPageColumn
        header={header}
        content={ctx.content}
        footer={footer}
        contentWrapper={contentWrapper}
      />
    </LayoutShell>
  )
}

export default ClassicLayout;
