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

import React, { useMemo } from 'react';
import { Layout, Menu, Button, Space, Dropdown } from 'antd';
import type { CollapseType } from 'antd/es/layout/Sider';
import type { ItemType as MenuItemType } from 'antd/es/menu/interface';
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  UserOutlined,
  SunOutlined,
  MoonOutlined,
  RightOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useThemeMode, createStyles } from 'antd-style';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { type AIChatProps } from '../AIChat';
import {
  type AppLayoutConfig,
  type LayoutContext,
} from '../Layout';
import Avatar from '../Avatar';
import { AllLangUIConfig, type LanguageConfig } from '../LanguageSwitch';
import { type OrganizationSwitcherProps } from '../OrganizationSwitcher';
import { LayoutPageColumn, LayoutShell } from './LayoutShell';
import { resolveLogoContent, siteTitleColor, siteTitleTypography } from './logo';
import { withFallbackIcon, workspaceSectionKeys } from './menu';
import { darkChrome, resolveMenuThemes, type MenuTheme } from './menuTheme';

const { Sider } = Layout;

/** Icon button size of the collapsed menu. */
const COLLAPSED_ITEM_SIZE = 40;
/** Space between the collapsed sider and its popups, as in the classic shell. */
const POPUP_GAP = 4;

const useStyle = createStyles(({ token, css }, { collapsedWidth }: { collapsedWidth: number }) => {
  return {
    collapsedPopup: css`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(collapsedWidth - COLLAPSED_ITEM_SIZE) / 2 + POPUP_GAP}px;
      }
    `,
    headerItems: css`
      margin-right: 20px;
      display: flex;
      align-items: center;
      height: 46.08px;
      line-height: 46.08px;
    `,
    searchWrap: css`
      flex: 1;
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 16px;
    `,
    compactHeader: css`
      height: 46.08px !important;
      line-height: 46.08px !important;
      background: color-mix(in srgb, ${token.colorBgContainer} 72%, transparent) !important;
      backdrop-filter: blur(16px) saturate(1.4);
      -webkit-backdrop-filter: blur(16px) saturate(1.4);
      border-block-end: 1px solid ${token.colorBorderSecondary};
      .header-item {
        height: 46.08px;
        display: inline-flex;
        align-items: center;
      }
      .header-item > span {
        padding: 6px 8px;
      }
    `,
    workspaceShell: css`
      background: ${token.colorBgLayout};
      .ai-sidebar-docked {
        height: calc(100% - 16px) !important;
        margin: 8px 8px 8px 0;
        overflow: hidden;
        background: ${token.colorBgContainer};
        border: 1px solid ${token.colorBorderSecondary};
        border-radius: 12px;
      }
    `,
    workspaceContent: css`
      position: relative;
      height: calc(100% - 16px);
      margin: 8px 8px 8px 0;
      overflow: hidden;
      background: ${token.colorBgContainer};
      border: 1px solid ${token.colorBorderSecondary};
      border-radius: 12px;
      .site-header {
        position: absolute;
        inset-inline: 0;
        top: 0;
        z-index: 3;
      }
      .site-content {
        padding-top: 46.08px;
      }
    `,
    menuSider: css`
      height: calc(100% - 16px) !important;
      margin: 8px;
      overflow: hidden;
      border: 1px solid transparent;
      border-radius: 12px;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        overflow: hidden;
        border-radius: 12px;
      }
    `,
    siderLight: css`
      background: ${token.colorBgContainer} !important;
      border-color: ${token.colorBorderSecondary};
      color: ${token.colorText};
    `,
    siderDark: css`
      color: ${darkChrome.text};
    `,
    menuToggleButton: css`
      &&{
        font-size: 16px;
        width: 46.08px;
        height: 46.08px;
        border-radius: 0px;
      }
    `,
    menuPane: css`
      position: relative;
      flex: 1 1 0%;
      min-height: 0;
      display: flex;
      flex-direction: column;
    `,
    layoutLogo: css`
      padding: 8px;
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
      padding-inline: 8px;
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
    orgSwitcher: css`
      padding: 4px 12px 8px;
      .org-switcher {
        display: flex;
        align-items: center;
        max-width: 100%;
      }
      .org-switcher > span:not(.anticon) {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
    orgSwitcherCollapsed: css`
      padding-inline: 0;
      text-align: center;
      /* Hide the organization name; keep the team icon. */
      .org-switcher > span:not(.anticon) {
        display: none;
      }
    `,
    menu: css`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      padding: 4px 0 8px;
      border-inline-end: none !important;
      .ant-menu-item,
      .ant-menu-submenu-title {
        margin-inline: 8px !important;
        width: calc(100% - 16px) !important;
        border-radius: ${token.borderRadius}px;
      }
      .ant-menu-submenu-title {
        position: relative;
        font-size: 12px;
        height: 32px;
        line-height: 32px;
        padding-inline-end: 28px !important;
      }
      .ant-menu-sub.ant-menu-inline {
        position: relative;
        background: transparent !important;
      }
      /* A thin bar marks section children apart from first-level items. */
      .ant-menu-sub.ant-menu-inline::before {
        content: '';
        display: block;
        position: absolute;
        z-index: 1;
        inset-block: 4px;
        inset-inline-start: 8px;
        width: 2px;
        border-radius: 1px;
        background: color-mix(in srgb, currentColor 16%, transparent);
      }
      .ant-menu-sub.ant-menu-inline .ant-menu-item {
        padding-inline-start: 24px !important;
      }
    `,
    menuLight: css`
      background: transparent;
      .ant-menu-submenu-title {
        color: ${token.colorTextSecondary};
      }
    `,
    menuCollapsed: css`
      && .ant-menu-submenu-title,
      && .ant-menu-item {
        display: flex !important;
        align-items: center;
        justify-content: center;
        width: ${COLLAPSED_ITEM_SIZE}px !important;
        height: ${COLLAPSED_ITEM_SIZE}px !important;
        margin-inline: auto !important;
        padding-inline: 0 !important;
      }
      && .ant-menu-submenu-title .ant-menu-item-icon,
      && .ant-menu-submenu-title .anticon,
      && .ant-menu-item .ant-menu-item-icon,
      && .ant-menu-item .anticon {
        margin-inline: 0 !important;
      }
      && .ant-menu-title-content,
      && .ant-menu-submenu-arrow,
      && .section-chevron {
        display: none !important;
      }
    `,
    userBar: css`
      margin-top: auto;
      padding: 12px;
      border-block-start: 1px solid color-mix(in srgb, currentColor 7%, transparent);
    `,
    userBarCollapsed: css`
      padding-inline: 8px;
    `,
    userMenu: css`
      min-width: 168px;
    `,
    userTrigger: css`
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      cursor: pointer;
      color: inherit;
      background: transparent;
      border: none;
      padding: 0;
      text-align: start;
    `,
    userTriggerCollapsed: css`
      justify-content: center;
    `,
    userName: css`
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `,
    userArrow: css`
      flex-shrink: 0;
      font-size: 12px;
      opacity: 0.75;
    `,
    sectionChevron: css`
      position: absolute;
      inset-inline-end: 16px;
      top: 50%;
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-top: -4px;
      border-inline-end: 1.5px solid currentColor;
      border-block-end: 1.5px solid currentColor;
      transform: rotate(-45deg);
      transition: transform 0.2s;
    `,
    sectionChevronOpen: css`
      margin-top: -5px;
      transform: rotate(45deg);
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

export interface WorkspaceUser {
  avatar?: string;
  full_name?: string;
  username?: string;
  disable_change_password?: boolean;
}

export interface WorkspaceLayoutProps {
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
  user?: WorkspaceUser | null;
  onLogout: () => void;
  transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
}

/** Workspace shell: light grouped sider, org switcher, and a compact header. */
const WorkspaceLayout: React.FC<WorkspaceLayoutProps> = ({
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
  user,
  onLogout,
  transformLangConfig = (langs) => langs,
}) => {
  const collapsedWidth = Number(layoutConfig?.siderProps?.collapsedWidth ?? 80);
  const { styles, theme: token } = useStyle({ collapsedWidth });
  // A leaf tooltip already sits an arrow and a small gap away from its item.
  const tooltipShift = (collapsedWidth - COLLAPSED_ITEM_SIZE) / 2 + POPUP_GAP - token.sizePopupArrow / 2 - token.marginXXS;
  const { themeMode, setThemeMode, isDarkMode } = useThemeMode();
  const { t: tCommon, i18n } = useTranslation('common');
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
  const themes = resolveMenuThemes({ preset: 'workspace', menuStyle, isDarkMode, siderTheme, menuTheme });
  const siderCollapsed = ctx.collapsed;
  const sectionKeys = useMemo(() => workspaceSectionKeys(ctx.menuItems), [ctx.menuItems]);
  const iconItems = withFallbackIcon(ctx.menuItems, <AppstoreOutlined />);
  const visibleMenuItems = siderCollapsed
    ? iconItems.map((item) => (item && 'children' in item ? { ...item, popupClassName: styles.collapsedPopup } : item))
    : iconItems;
  const organizationSwitcher = siderCollapsed && React.isValidElement<OrganizationSwitcherProps>(ctx.organizationSwitcher)
    ? React.cloneElement(ctx.organizationSwitcher, {
      align: {
        points: ['tl', 'tr'],
        offset: [5, 0],
        overflow: { adjustX: true, adjustY: true },
      },
      getPopupContainer: () => document.body,
    })
    : ctx.organizationSwitcher;

  const logoConfig = layoutConfig?.logo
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

  const displayName = user?.full_name || user?.username
  const userMenuItems: MenuItemType[] = [
    {
      key: 'profile',
      label: <Link to="/profile">{tCommon('profile')}</Link>,
    },
    ...(!user?.disable_change_password ? [{
      key: 'change-password',
      label: <Link to="/profile#password">{tCommon('changePassword')}</Link>,
    }] : []),
    {
      key: 'theme',
      label: tCommon('theme', { defaultValue: 'Theme' }),
      children: [
        { key: 'theme-light', icon: <SunOutlined />, label: tCommon('light', { defaultValue: 'Light Mode' }) },
        { key: 'theme-dark', icon: <MoonOutlined />, label: tCommon('dark', { defaultValue: 'Dark Mode' }) },
      ],
    },
    {
      key: 'language',
      label: tCommon('languageLabel', { defaultValue: 'Language' }),
      children: transformLangConfig(AllLangUIConfig).map((localeObj) => ({
        key: `lang-${localeObj.lang}`,
        label: (
          <>
            <span role="img" aria-label={localeObj?.label || 'en-US'} style={{ marginRight: 8 }}>
              {localeObj?.icon || '🌐'}
            </span>
            {localeObj?.label || 'en-US'}
          </>
        ),
      })),
    },
    {
      key: 'logout',
      label: tCommon('logout'),
    },
  ]

  const onUserMenuClick = ({ key }: { key: string }) => {
    if (key === 'theme-light' || key === 'theme-dark') {
      setThemeMode(key === 'theme-light' ? 'light' : 'dark')
      return
    }
    if (key.startsWith('lang-')) {
      i18n.changeLanguage(key.slice('lang-'.length))
      return
    }
    if (key === 'logout') {
      onLogout()
    }
  }

  return (
    <LayoutShell pageClassName={pageClassName} className={styles.workspaceShell} canUseAIChat={canUseAIChat} aiChatProps={aiChatProps}>
      <Sider
        {...restSiderProps}
        width={siderWidthProp ?? siderWidth}
        breakpoint={siderBreakpoint}
        collapsible={collapsible}
        collapsed={siderCollapsed}
        onCollapse={onSiderCollapse}
        trigger={null}
        className={classNames(styles.menuSider, themes.sider === 'dark' ? styles.siderDark : styles.siderLight, 'layout-menu-sider', siderClassName)}
        theme={themes.sider}
      >
        {/* Tooltips render in the body, so the rule is global and mounted only while collapsed.
            Padding is used because the tooltip alignment cancels out a margin. */}
        {siderCollapsed && (
          <style>{`
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${tooltipShift}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${tooltipShift}px; }
          `}</style>
        )}
        {logoNode}
        {ctx.organizationSwitcher != null && (
          <div className={classNames(styles.orgSwitcher, { [styles.orgSwitcherCollapsed]: siderCollapsed })}>
            {organizationSwitcher}
          </div>
        )}
        <div className={styles.menuPane}>
          <Menu
            key={siderCollapsed ? 'collapsed' : 'expanded'}
            defaultSelectedKeys={['1']}
            defaultOpenKeys={siderCollapsed ? [] : sectionKeys}
            mode="inline"
            inlineCollapsed={siderCollapsed}
            expandIcon={({ isOpen }) => (
              <span className={classNames('section-chevron', styles.sectionChevron, { [styles.sectionChevronOpen]: isOpen })} />
            )}
            {...restMenuProps}
            className={classNames("layout-menu", styles.menu, { [styles.menuLight]: themes.siderMenu === 'light', [styles.menuCollapsed]: siderCollapsed }, menuClassName)}
            theme={themes.siderMenu}
            selectedKeys={[selectedMenuKeys]}
            items={linkifyMenuItems(visibleMenuItems)}
          />
        </div>
        <div className={classNames(styles.userBar, { [styles.userBarCollapsed]: siderCollapsed })}>
          <Dropdown
            trigger={['click']}
            align={{
              points: ['bl', 'br'],
              offset: [siderCollapsed ? 13 : 20, 0],
              overflow: { adjustX: true, adjustY: true },
            }}
            getPopupContainer={() => document.body}
            menu={{
              items: userMenuItems,
              className: styles.userMenu,
              inlineCollapsed: false,
              selectedKeys: [
                themeMode === 'dark' ? 'theme-dark' : 'theme-light',
                `lang-${i18n.language}`,
              ],
              onClick: onUserMenuClick,
            }}
          >
            <button
              type="button"
              className={classNames(styles.userTrigger, { [styles.userTriggerCollapsed]: siderCollapsed })}
            >
              {user?.avatar ? <Avatar src={user.avatar} size={'small'} /> : <Avatar icon={<UserOutlined />} size={'small'} />}
              {!siderCollapsed && <span className={styles.userName}>{displayName}</span>}
              {!siderCollapsed && <RightOutlined className={styles.userArrow} />}
            </button>
          </Dropdown>
        </div>
      </Sider>
      <LayoutPageColumn
        className={styles.workspaceContent}
        header={header}
        headerClassName={styles.compactHeader}
        content={ctx.content}
        footer={footer}
        contentWrapper={contentWrapper}
      />
    </LayoutShell>
  )
}

export default WorkspaceLayout;
