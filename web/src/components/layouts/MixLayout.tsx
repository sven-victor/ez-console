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

import React, { useEffect, useRef } from 'react';
import { Layout, Menu } from 'antd';
import type { CollapseType } from 'antd/es/layout/Sider';
import type { ItemType as MenuItemType } from 'antd/es/menu/interface';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useThemeMode, createStyles } from 'antd-style';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { type AIChatProps } from '../AIChat';
import {
  type AppLayoutConfig,
  type LayoutContext,
} from '../Layout';
import { LayoutPageColumn, LayoutShell, useDarkHeaderStyle } from './LayoutShell';
import { resolveLogoContent } from './logo';
import { resolveMenuThemes, type MenuTheme } from './menuTheme';
import {
  buildMixHeaderItems,
  buildMixSiderItems,
  findMixModule,
  mixLandingPath,
  type VisibleMenuRoute,
} from './menu';

const { Header, Sider } = Layout;

const useStyle = createStyles(({ token, css }) => {
  return {
    mixFrame: css`
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
      height: 100%;
    `,
    mixHeader: css`
      padding: 0;
      display: flex;
      align-items: center;
      flex-shrink: 0;
      overflow: hidden;
      background-color: ${token.colorBgContainer};
      border-block-end: 1px solid ${token.colorBorderSecondary};
    `,
    mixBody: css`
      display: flex;
      flex-direction: row;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    `,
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
    headerMenu: css`
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 100%;
      border-bottom: none !important;
      background: transparent;
      line-height: 64px;
      color: ${token.colorText};
    `,
    mixPageColumn: css`
      .site-content {
        margin-inline: 0;
      }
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
    siderLight: css`
      background: ${token.colorBgContainer} !important;
      border-inline-end: 1px solid ${token.colorBorderSecondary};
      .ant-layout-sider-trigger {
        border-inline-end: 1px solid ${token.colorBorderSecondary};
        box-sizing: border-box;
      }
    `,
    siderMenu: css`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      border-inline-end: none !important;
    `,
    siderMenuLight: css`
      background: transparent;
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

function submenuKeys(items: MenuItemType[]): string[] {
  return items.flatMap((item) => {
    if (!item || !('children' in item) || !item.children) return [];
    const key = 'key' in item && item.key != null ? [String(item.key)] : [];
    return [...key, ...submenuKeys(item.children as MenuItemType[])];
  });
}

export interface MixLayoutProps {
  ctx: LayoutContext;
  layoutConfig?: AppLayoutConfig;
  siderWidth?: number;
  menuStyle?: MenuTheme;
  siteName: string;
  selectedMenuKeys: string;
  pageClassName?: string;
  canUseAIChat: boolean;
  aiChatProps?: AIChatProps;
  onSiderCollapse: (collapsed: boolean, type: CollapseType) => void;
  menuRoutes: VisibleMenuRoute[];
}

/** Mix shell: first-level modules in the header, current module children in the sider. */
const MixLayout: React.FC<MixLayoutProps> = ({
  ctx,
  layoutConfig,
  siderWidth = 250,
  menuStyle,
  siteName,
  selectedMenuKeys,
  pageClassName,
  canUseAIChat,
  aiChatProps,
  onSiderCollapse,
  menuRoutes,
}) => {
  const { isDarkMode } = useThemeMode();
  const { styles } = useStyle();
  const { styles: darkHeader } = useDarkHeaderStyle();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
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
  const themes = resolveMenuThemes({ preset: 'mix', menuStyle, isDarkMode, siderTheme, menuTheme });
  const siderCollapsed = ctx.collapsed;

  const headerMenuItems = buildMixHeaderItems(menuRoutes, t);
  const siderMenuItems = buildMixSiderItems(menuRoutes, location.pathname, t);
  const showSider = siderMenuItems.length > 0;
  const activeModule = findMixModule(menuRoutes, location.pathname);
  const selectedModuleKey = activeModule ? (activeModule.path ?? activeModule.name) : undefined;
  // Remounting Sider re-runs Ant Design's breakpoint handler. On a wide screen
  // that would expand a user-collapsed sider after a leaf page omitted it.
  const ignoreSiderMountResponsive = useRef(false);
  const siderHiddenRef = useRef(!showSider);
  if (showSider && siderHiddenRef.current) {
    ignoreSiderMountResponsive.current = true;
  }
  siderHiddenRef.current = !showSider;
  useEffect(() => {
    ignoreSiderMountResponsive.current = false;
  }, [showSider]);
  const handleSiderCollapse = (next: boolean, type: CollapseType) => {
    if (ignoreSiderMountResponsive.current && type === 'responsive') {
      ignoreSiderMountResponsive.current = false;
      // Keep the shared collapsed flag. A narrow viewport may still collapse.
      if (next) {
        onSiderCollapse(next, type);
      }
      return;
    }
    onSiderCollapse(next, type);
  };

  const logoConfig = layoutConfig?.logo
  const footerConfig = layoutConfig?.footer
  const contentWrapper = layoutConfig?.contentWrapper

  let logoNode: React.ReactNode = null
  if (logoConfig !== false) {
    const logoContent = resolveLogoContent({
      logoConfig,
      collapsed: showSider ? siderCollapsed : false,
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

  const mixHeader = (
    <div className={styles.headerBar}>
      {logoNode}
      <div className={styles.menuWrapper}>
        <Menu
          defaultSelectedKeys={['1']}
          mode="horizontal"
          {...restMenuProps}
          className={classNames("layout-menu", styles.headerMenu, menuClassName)}
          theme={themes.header}
          selectedKeys={selectedModuleKey ? [selectedModuleKey] : []}
          items={headerMenuItems}
          onClick={({ key }) => {
            const module = menuRoutes.find((route) => (route.path ?? route.name) === String(key));
            if (!module) return;
            const path = mixLandingPath(module);
            if (path) navigate(path);
          }}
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
      <div className={styles.mixFrame}>
        <Header className={classNames("site-header", styles.mixHeader, { [darkHeader.headerDark]: themes.header === 'dark' })}>
          {mixHeader}
        </Header>
        <div className={styles.mixBody}>
          {showSider && (
            <Sider
              {...restSiderProps}
              width={siderWidthProp ?? siderWidth}
              breakpoint={siderBreakpoint}
              collapsible={collapsible}
              collapsed={siderCollapsed}
              onCollapse={handleSiderCollapse}
              className={classNames(styles.menuSider, { [styles.siderLight]: themes.sider === 'light' }, 'layout-menu-sider', siderClassName)}
              theme={themes.sider}
            >
              <Menu
                defaultOpenKeys={submenuKeys(siderMenuItems)}
                defaultSelectedKeys={['1']}
                mode="inline"
                inlineCollapsed={siderCollapsed}
                {...restMenuProps}
                className={classNames("layout-menu", styles.siderMenu, { [styles.siderMenuLight]: themes.siderMenu === 'light' }, menuClassName)}
                theme={themes.siderMenu}
                selectedKeys={[selectedMenuKeys]}
                items={linkifyMenuItems(siderMenuItems)}
              />
            </Sider>
          )}
          <LayoutPageColumn
            className={styles.mixPageColumn}
            content={ctx.content}
            footer={footer}
            contentWrapper={contentWrapper}
          />
        </div>
      </div>
    </LayoutShell>
  )
}

export default MixLayout;
