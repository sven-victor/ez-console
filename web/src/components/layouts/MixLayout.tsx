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
import { Layout, Menu, Breadcrumb, Button, Spin, Space, type BreadcrumbProps } from 'antd';
import type { CollapseType } from 'antd/es/layout/Sider';
import type { ItemType as MenuItemType } from 'antd/es/menu/interface';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useThemeMode, createStyles } from 'antd-style';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { type AIChatProps } from '../AIChat';
import {
  type AppLayoutConfig,
  type LayoutContext,
} from '../Layout';
import { LayoutPageColumn, LayoutShell } from './LayoutShell';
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
    breadcrumb: css`
      margin-left: 8px;
    `,
    breadcrumbAboveContent: css`
      margin-bottom: 16px;
    `,
    contentStack: css`
      display: flex;
      flex-direction: column;
      min-height: 0;
    `,
    menuSider: css`
      height: 100%;
      background: ${token.colorBgContainer} !important;
      border-inline-end: 1px solid ${token.colorBorderSecondary};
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
    siderMenu: css`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      border-inline-end: none !important;
      background: transparent;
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
  const breadcrumbConfig = layoutConfig?.breadcrumb
  const footerConfig = layoutConfig?.footer
  const contentWrapper = layoutConfig?.contentWrapper

  let logoNode: React.ReactNode = null
  if (logoConfig !== false) {
    let logoContent: React.ReactNode
    if (typeof logoConfig === 'function') {
      logoContent = logoConfig({
        collapsed: showSider ? siderCollapsed : false,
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
      className={classNames(
        "site-breadcrumb",
        showSider ? styles.breadcrumb : styles.breadcrumbAboveContent,
        breadcrumbConfig?.className,
      )}
      style={breadcrumbConfig?.style}
      itemRender={breadcrumbConfig?.itemRender ?? defaultItemRender}
      items={ctx.breadcrumbs}
    />
  )

  const mixHeader = (
    <div className={styles.headerBar}>
      {logoNode}
      <div className={styles.menuWrapper}>
        <Menu
          defaultSelectedKeys={['1']}
          mode="horizontal"
          {...restMenuProps}
          className={classNames("layout-menu", styles.headerMenu, menuClassName)}
          theme={menuTheme ?? (isDarkMode ? 'dark' : 'light')}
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
      <div className={classNames("header-items", styles.headerItems)} >
        {ctx.headerItems}
      </div>
    </div>
  )

  const columnHeader = showSider ? (
    <Space>
      {collapsible && (
        <Button
          type="text"
          icon={siderCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => handleSiderCollapse(!siderCollapsed, 'clickTrigger')}
          className={classNames("layout-menu-toggle", styles.menuToggleButton)}
        />
      )}
      {breadcrumbNode}
    </Space>
  ) : undefined

  const footer = footerConfig !== false
    ? (footerConfig === undefined ? <> ©{new Date().getFullYear()} {siteName}</> : footerConfig)
    : undefined

  const content = showSider || breadcrumbNode == null ? ctx.content : (
    <div className={styles.contentStack}>
      {breadcrumbNode}
      {ctx.content}
    </div>
  )

  return (
    <LayoutShell pageClassName={pageClassName} canUseAIChat={canUseAIChat} aiChatProps={aiChatProps}>
      <div className={styles.mixFrame}>
        <Header className={classNames("site-header", styles.mixHeader)}>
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
              className={classNames(styles.menuSider, 'layout-menu-sider', siderClassName)}
              theme={siderTheme ?? 'light'}
            >
              <Menu
                defaultOpenKeys={submenuKeys(siderMenuItems)}
                defaultSelectedKeys={['1']}
                mode="inline"
                inlineCollapsed={siderCollapsed}
                {...restMenuProps}
                className={classNames("layout-menu", styles.siderMenu, menuClassName)}
                theme={menuTheme ?? 'light'}
                selectedKeys={[selectedMenuKeys]}
                items={linkifyMenuItems(siderMenuItems)}
              />
            </Sider>
          )}
          <LayoutPageColumn
            header={columnHeader}
            content={content}
            footer={footer}
            contentWrapper={contentWrapper}
          />
        </div>
      </div>
    </LayoutShell>
  )
}

export default MixLayout;
