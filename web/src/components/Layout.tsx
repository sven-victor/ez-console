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

import React, { useEffect, useMemo, useState } from 'react';
import { type BreadcrumbProps, type MenuProps, type SiderProps } from 'antd';
import type { CollapseType } from 'antd/es/layout/Sider';
import {
  UserOutlined,
  SwapOutlined,
} from '@ant-design/icons';
import { Link, Outlet, useLocation, useNavigate, matchRoutes } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { type IRoute } from '../routes';
import LanguageSwitch, { type LanguageConfig } from './LanguageSwitch';
import HeaderDropdown from './HeaderDropdown';
import Avatar from './Avatar';
import OrganizationSwitcher from './OrganizationSwitcher';
import TaskListDropdown from './TaskListDropdown';
import InboxDropdown from './InboxDropdown';
import { useInboxStream } from '@/hooks/useInboxStream';
import { useTranslation } from 'react-i18next';
import { type ItemType } from 'antd/es/breadcrumb/Breadcrumb';
import { type ItemType as MenuItemType } from 'antd/es/menu/interface';
import usePermission from '@/hooks/usePermission';
import { flatMapDeep, snakeCase } from 'lodash-es';
import { getURL, toSmartTitle } from '@/utils';
import { useSite } from '@/contexts/SiteContext';
import { useAI } from '@/contexts/AIContext';
import { useGlobalAITools } from '@/hooks/useGlobalAITools';
import { createStyles } from 'antd-style';
import classNames from 'classnames';
import { type AIChatProps } from './AIChat';
import ThemeSwitch from './ThemeSwitch';
import ClassicLayout from './layouts/ClassicLayout';
import WorkspaceLayout from './layouts/WorkspaceLayout';
import TopnavLayout from './layouts/TopnavLayout';
import MixLayout from './layouts/MixLayout';
import { resolveLayoutPreset } from './layouts/preset';
import { headerActionKeys, type HeaderActionKey } from './layouts/headerItems';
import { buildClassicMenuItems, buildTopnavMenuItems, buildWorkspaceMenuItems, filterVisibleMenuRoutes, type VisibleMenuRoute } from './layouts/menu';
import { type LayoutPreset } from './layouts/types';
import { SearchProvider } from '@/search/SearchContext';
import { SearchTrigger } from '@/components/search/SearchTrigger';
import SearchPalette from '@/components/search/SearchPalette';

export type { LayoutPreset };

const useStyle = createStyles(({ css }) => {
  return {
    userName: css`
      height: 1em;
      line-height: 1em;
      margin-left: 5px;
    `,
  }
})

export interface LayoutContext {
  siteIconUrl: string | null;
  menuItems: MenuItemType[];
  headerItems: React.ReactNode[];
  breadcrumbs: ItemType[];
  content: React.ReactNode;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  siteName: string;
  preset: LayoutPreset;
  organizationSwitcher: React.ReactNode | null;
  userMenu: React.ReactNode;
  languageSwitch: React.ReactNode;
  themeSwitch: React.ReactNode;
  inbox: React.ReactNode;
  tasks: React.ReactNode;
  siteNavigation: React.ReactNode | null;
  menuRoutes: VisibleMenuRoute[];
  search: React.ReactNode;
}

export type LayoutRender = (ctx: LayoutContext) => React.ReactNode;

export interface LayoutLogoContext {
  collapsed: boolean;
  siteIconUrl: string | null;
  siteName: string;
  theme: 'dark' | 'light';
  layout: LayoutPreset;
  logo: React.ReactNode;
}

export interface AppLayoutConfig {
  siderProps?: SiderProps;
  menuProps?: Omit<MenuProps, 'items' | 'selectedKeys'>;
  logo?: React.ReactNode | ((ctx: LayoutLogoContext) => React.ReactNode) | false;
  breadcrumb?: false | Pick<BreadcrumbProps, 'itemRender' | 'className' | 'style'>;
  footer?: React.ReactNode | false;
  contentWrapper?: false | {
    className?: string;
    style?: React.CSSProperties;
  };
}

export interface AppLayoutProps {
  siderWidth?: number;
  routes: IRoute[];
  element?: React.ReactNode | null;
  transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
  menuStyle?: 'dark' | 'light';
  transformHeaderItems?: (items: React.ReactNode[]) => React.ReactNode[];
  layout?: LayoutRender | AppLayoutConfig;
  layoutPreset?: LayoutPreset;
  aiChatProps?: AIChatProps;
}

const AppLayoutContent: React.FC<AppLayoutProps> = ({
  element,
  siderWidth = 250,
  routes,
  transformLangConfig,
  menuStyle,
  transformHeaderItems = (items) => items,
  layout = { footer: false },
  layoutPreset,
  aiChatProps,
}) => {
  const { styles } = useStyle();
  const { resetPageAIContext } = useAI()
  const { t, i18n } = useTranslation();
  const { t: tCommon } = useTranslation('common');
  const location = useLocation();
  const { hasPermission } = usePermission();

  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const { siteConfig, clearCurrentOrgId } = useSite();
  useInboxStream();
  const canUseAIChat = !!siteConfig?.attrs?.ai_enabled && hasPermission('ai:chat:create');

  const [navigation, setNavigation] = useState<API.Navigation[]>([]);
  const [siteIcon, setSiteIcon] = useState<string | null>(null);
  const [siteName, setSiteName] = useState<string>("Loading...");
  const layoutConfig = typeof layout === 'function' ? undefined : layout;
  const {
    collapsed: controlledCollapsed,
    defaultCollapsed = false,
    onCollapse: onSiderCollapse,
  } = layoutConfig?.siderProps ?? {};
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const siderCollapsed = controlledCollapsed ?? collapsed;
  const setSiderCollapsed = (next: boolean, type: CollapseType) => {
    if (controlledCollapsed === undefined) {
      setCollapsed(next);
    }
    onSiderCollapse?.(next, type);
  };

  // Safety net: drop a stale page-level AI registration left by a page that
  // did not return the cleanup from registerPageAI. Registrations made by the
  // page now being shown are kept (they are stamped with the current route).
  useEffect(() => {
    resetPageAIContext();
  }, [location.pathname, resetPageAIContext]);

  // Global client tools (ui_navigate, ui_get_current_route) for the AI chat.
  useGlobalAITools(routes, canUseAIChat);

  if (location.pathname !== '/profile') {
    if (user && user.mfa_enforced && !user.mfa_enabled) {
      navigate('/profile#mfa');
    } else if (user && user.status === "password_expired") {
      navigate('/profile#password');
    }
  }


  const handleLogout = () => {
    logout();
    clearCurrentOrgId();
    window.location.href = getURL('/login?redirect=' + encodeURIComponent(window.location.href));
  };

  const userMenu = [
    {
      key: 'profile',
      label: <Link to="/profile">{tCommon('profile')}</Link>,
    },
    {
      key: 'logout',
      label: tCommon('logout'),
      onClick: handleLogout,
    },
  ];

  useEffect(() => {
    if (siteConfig) {
      const navigation = siteConfig.navigation?.filter(item => item.path !== siteConfig.home_page) ?? []
      const newNavigation = [...(siteConfig.home_page ? [{
        name: 'home',
        path: siteConfig.home_page,
      }] : []), ...navigation]
      if (newNavigation.length > 1) {
        setNavigation(newNavigation)
      } else {
        setNavigation([])
      }
      setSiteIcon(siteConfig.logo)
      document.getElementById('site-icon')?.setAttribute('href', siteConfig.logo)
    }
  }, [siteConfig])

  useEffect(() => {
    if (i18n.language) {
      setSiteName(siteConfig?.name_i18n[i18n.language] || siteConfig?.name || "")
    }
  }, [siteConfig, i18n.language])


  // get breadcrumbs
  const getBreadcrumbs = (): ItemType[] => {
    const matches = matchRoutes(routes, location.pathname);
    const breadcrumbs: ItemType[] = []
    if (matches) {
      for (const [idx, match] of matches.entries()) {
        if (match.route.path === '/' && !match.route.name) {
          breadcrumbs.push({
            href: match.route.path,
            title: tCommon('home'),
            key: 'home'
          })
        } else if (match.route.name) {
          const names = matches.slice(0, idx + 1).map(match => match.route.name).filter(Boolean).join('.')
          const lastRoutePath = breadcrumbs.length > 0 ? breadcrumbs[breadcrumbs.length - 1].path : undefined
          if (lastRoutePath === (match.route.path || match.pathnameBase)) {
            continue
          }
          breadcrumbs.push({
            path: match.pathnameBase,
            title: match.route.name
              ? t(`breadcrumbs.${names.replace(/\./g, '_')}`, { defaultValue: toSmartTitle(match.route.name) })
              : undefined,
            key: match.pathname || match.route.name,
          })
        }
      }
    }

    return breadcrumbs
  };
  const defaultOpenKeys: string[] = flatMapDeep(routes, item => 'children' in item && item.children ? item.children : []).map(item => item?.name).filter(item => item !== undefined)

  const linkifyMenuItems = (items: MenuItemType[]): MenuItemType[] => {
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
  };
  useEffect(() => {
    const title = getBreadcrumbs().filter(item => item.path !== "/").map(item => item.title).join(' - ')
    if (title) {
      document.title = `${siteName} | ${title}`
    } else {
      document.title = siteName
    }
  }, [getBreadcrumbs, location.pathname])

  const selectedMenuKeys = useMemo(() => {
    const matches = matchRoutes(routes, location.pathname)
    if (matches) {
      for (const match of matches.reverse()) {
        if (match.route.path && match.route.name && !('hideInMenu' in match.route && match.route.hideInMenu)) {
          return match.route.path
        }
      }
    }
    return location.pathname
  }, [location.pathname])

  const navigationItem = (
    <HeaderDropdown
      className={"header-item navigation-dropdown"}
      key="navigation-dropdown"
      hidden={navigation.length <= 1} menu={{
        items: navigation.map(item => ({
          key: item.path,
          style: { paddingRight: '20px' },
          label: <a href={item.path}>{t(`menu.${item.name}`, { defaultValue: item.name })}</a>,
        })),
      }}>
      <SwapOutlined />
    </HeaderDropdown>
  )
  const organizationSwitcher = siteConfig?.enable_multi_org && (user?.organizations?.length ?? 0) > 0
    ? <OrganizationSwitcher key="org-switcher" className="header-item org-switcher" />
    : null
  const inboxItem = <InboxDropdown key="inbox-dropdown" className="header-item inbox-dropdown" />
  const tasksItem = <TaskListDropdown key="task-dropdown" className="header-item task-dropdown" />
  const userItem = (
    <HeaderDropdown
      key="user-dropdown"
      className="header-item user-dropdown"
      menu={{ items: userMenu }}
    >
      {user?.avatar ? <Avatar src={user.avatar} size={'small'} /> : <Avatar icon={<UserOutlined />} size={'small'} />}
      <span className={classNames("header-user-name", styles.userName)}>{user?.full_name || user?.username}</span>
    </HeaderDropdown>
  )
  const languageItem = <LanguageSwitch key="language-switch" className="header-item language-switch" transformLangConfig={transformLangConfig} />
  const themeItem = <ThemeSwitch key="theme-switch" className="header-item theme-switch" />

  const headerItems: React.ReactNode[] = [
    navigationItem,
    // Keep the classic header node when multi-org is enabled, even if the
    // switcher later renders null for a user with no organizations.
    ...(siteConfig?.enable_multi_org ? [<OrganizationSwitcher key="org-switcher" className="header-item org-switcher" />] : []),
    inboxItem,
    tasksItem,
    userItem,
    languageItem,
    themeItem,
  ]

  const headerNodesByKey: Record<HeaderActionKey, React.ReactNode> = {
    navigation: navigationItem,
    // Keep the header node when multi-org is enabled, even if the switcher
    // later renders null for a user with no organizations.
    organization: siteConfig?.enable_multi_org
      ? <OrganizationSwitcher key="org-switcher" className="header-item org-switcher" />
      : null,
    inbox: inboxItem,
    tasks: tasksItem,
    user: userItem,
    language: languageItem,
    theme: themeItem,
  }

  const sanitizeClassName = (className?: string) => {
    if (!className) return ''

    return snakeCase(className).replace(/[^a-zA-Z0-9-]/g, '-')
  }

  const menuRoutes = filterVisibleMenuRoutes(routes, hasPermission)
  const preset = resolveLayoutPreset(layoutPreset)
  const classicMenuItems = linkifyMenuItems(buildClassicMenuItems(menuRoutes, t))

  const layoutContext: LayoutContext = {
    siteIconUrl: siteIcon,
    menuItems: classicMenuItems,
    // Custom layout functions keep the full header action list.
    headerItems: transformHeaderItems(headerItems),
    breadcrumbs: getBreadcrumbs(),
    content: element ?? <Outlet />,
    collapsed: siderCollapsed,
    setCollapsed: (next) => setSiderCollapsed(next, 'clickTrigger'),
    siteName,
    preset,
    organizationSwitcher,
    userMenu: userItem,
    languageSwitch: languageItem,
    themeSwitch: themeItem,
    inbox: inboxItem,
    tasks: tasksItem,
    siteNavigation: navigation.length > 1 ? navigationItem : null,
    menuRoutes,
    search: <SearchTrigger compact={preset === 'mix'} />,
  }

  if (typeof layout === 'function') {
    return layout(layoutContext)
  }

  const pageClassName = sanitizeClassName(matchRoutes(routes, location.pathname)?.pop()?.route.name)
  const builtInHeaderItems = transformHeaderItems(
    headerActionKeys(preset)
      .map((key) => headerNodesByKey[key])
      .filter((item) => item != null),
  )

  if (preset === 'workspace') {
    const workspaceContext: LayoutContext = {
      ...layoutContext,
      menuItems: buildWorkspaceMenuItems(menuRoutes, t),
      headerItems: builtInHeaderItems,
    }
    return (
      <WorkspaceLayout
        ctx={workspaceContext}
        layoutConfig={layoutConfig}
        siderWidth={siderWidth}
        menuStyle={menuStyle}
        siteName={siteName}
        selectedMenuKeys={selectedMenuKeys}
        pageClassName={pageClassName}
        canUseAIChat={canUseAIChat}
        aiChatProps={aiChatProps}
        onSiderCollapse={setSiderCollapsed}
        user={user}
        onLogout={handleLogout}
        transformLangConfig={transformLangConfig}
      />
    )
  }

  if (preset === 'topnav') {
    const topnavContext: LayoutContext = {
      ...layoutContext,
      menuItems: buildTopnavMenuItems(menuRoutes, t),
      headerItems: builtInHeaderItems,
    }
    return (
      <TopnavLayout
        ctx={topnavContext}
        layoutConfig={layoutConfig}
        menuStyle={menuStyle}
        siteName={siteName}
        selectedMenuKeys={selectedMenuKeys}
        pageClassName={pageClassName}
        canUseAIChat={canUseAIChat}
        aiChatProps={aiChatProps}
      />
    )
  }

  if (preset === 'mix') {
    const mixContext: LayoutContext = {
      ...layoutContext,
      headerItems: builtInHeaderItems,
    }
    return (
      <MixLayout
        ctx={mixContext}
        layoutConfig={layoutConfig}
        siderWidth={siderWidth}
        menuStyle={menuStyle}
        siteName={siteName}
        selectedMenuKeys={selectedMenuKeys}
        pageClassName={pageClassName}
        canUseAIChat={canUseAIChat}
        aiChatProps={aiChatProps}
        onSiderCollapse={setSiderCollapsed}
        menuRoutes={menuRoutes}
      />
    )
  }

  // Unknown presets fall back to classic.
  return (
    <ClassicLayout
      ctx={{ ...layoutContext, headerItems: builtInHeaderItems }}
      layoutConfig={layoutConfig}
      siderWidth={siderWidth}
      menuStyle={menuStyle}
      siteName={siteName}
      selectedMenuKeys={selectedMenuKeys}
      defaultOpenKeys={defaultOpenKeys}
      pageClassName={pageClassName}
      canUseAIChat={canUseAIChat}
      aiChatProps={aiChatProps}
      onSiderCollapse={setSiderCollapsed}
    />
  )
};

const AppLayout: React.FC<AppLayoutProps> = (props) => (
  <SearchProvider routes={props.routes}>
    <AppLayoutContent {...props} />
    <SearchPalette />
  </SearchProvider>
);

export default AppLayout;
