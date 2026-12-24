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
import { Layout } from 'antd';
import { createStyles } from 'antd-style';
import classNames from 'classnames';
import { AIChatButton, AIChatLayout } from '../AIChatLayout';
import { type AIChatProps } from '../AIChat';
import { type AppLayoutConfig } from '../Layout';
import { darkChrome } from './menuTheme';

const { Header, Content, Footer } = Layout;

const useStyle = createStyles(({ token, css }) => {
  return {
    layout: css`
      height: 100vh;
      display: flex;
      flex-direction: row;
      overflow: hidden;
    `,
    header: css`
      padding: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: ${token.colorBgContainer};
      border-block-end: 1px solid ${token.colorBorderSecondary};
      overflow: hidden;
    `,
    footer: css`
      text-align: center;
      padding: 15px 50px;
    `,
    contentContainer: css`
      padding: 24px;
      background-color: ${token.colorBgContainer};
    `,
    content: css`
      margin: 0 16px;
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
    `,
    mainLayout: css`
      /* Containing block for in-page drawers. isolation keeps their z-index
         inside this column so they cannot paint over the AI sidebar. */
      position: relative;
      isolation: isolate;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      background-color: ${token.colorBgContainer};
      > .ant-modal-root > .ant-modal-wrap{
        position: absolute;
      }
      > .ant-drawer{
        position: absolute;
      }
    `,
  }
})

/** Header colors for the presets that put the menu in a dark header. */
export const useDarkHeaderStyle = createStyles(({ css }) => ({
  headerDark: css`
    && {
      background: ${darkChrome.background};
      color: ${darkChrome.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `,
}))

export interface LayoutPageColumnProps {
  header?: React.ReactNode;
  headerClassName?: string;
  className?: string;
  content: React.ReactNode;
  footer?: React.ReactNode;
  contentWrapper?: AppLayoutConfig['contentWrapper'];
}

/** Page column used by built-in shells. Keeps `.site-layout` as the overlay container. */
export const LayoutPageColumn: React.FC<LayoutPageColumnProps> = ({
  header,
  headerClassName,
  className,
  content,
  footer,
  contentWrapper,
}) => {
  const { styles } = useStyle();
  const wrappedContent = contentWrapper === false ? content : (
    <div
      className={classNames("site-content-container", styles.contentContainer, contentWrapper?.className)}
      style={contentWrapper?.style}
    >
      {content}
    </div>
  );

  return (
    <Layout className={classNames("site-layout", "main-layout", styles.mainLayout, className)}>
      {header != null && header !== false && (
        <Header className={classNames("site-header", styles.header, headerClassName)}>
          {header}
        </Header>
      )}
      <Content className={classNames("site-content", styles.content)}>
        {wrappedContent}
      </Content>
      {footer != null && footer !== false && (
        <Footer className={classNames("site-footer", styles.footer)}>
          {footer}
        </Footer>
      )}
    </Layout>
  );
};

export interface LayoutShellProps {
  pageClassName?: string;
  className?: string;
  canUseAIChat: boolean;
  aiChatProps?: AIChatProps;
  children: React.ReactNode;
}

/** Outer application frame: page chrome plus the AI float button and sidebar. */
export const LayoutShell: React.FC<LayoutShellProps> = ({
  pageClassName,
  className,
  canUseAIChat,
  aiChatProps,
  children,
}) => {
  const { styles } = useStyle();
  return (
    <Layout className={classNames("main-layout", styles.layout, className, { [`page-${pageClassName}`]: pageClassName })}>
      {children}
      {canUseAIChat && <AIChatButton icon={aiChatProps?.floatButtonIcon} />}
      {(canUseAIChat && <AIChatLayout {...aiChatProps} />)}
    </Layout>
  );
};
