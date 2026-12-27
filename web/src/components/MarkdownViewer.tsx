/**
 * Copyright 2025 Sven Victor
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 */

import React from 'react';
import { type ComponentProps, XMarkdown } from '@ant-design/x-markdown';
import { Mermaid, CodeHighlighter } from '@ant-design/x';
import '@ant-design/x-markdown/themes/light.css';
import '@ant-design/x-markdown/themes/dark.css';
import classNames from 'classnames';
import { createStyles, useThemeMode } from 'antd-style';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

const useStyles = createStyles(({ css }) => ({
  viewer: css`
    /* The light markdown theme excludes "-highlightCode-code", but CodeHighlighter
       uses ant-codeHighlighter-code, so fenced blocks pick up pre/code theme rules.
       Reset those so skill preview matches AI chat bubbles. */
    &.x-markdown-light .ant-codeHighlighter pre code,
    &.x-markdown-dark .ant-codeHighlighter pre code {
      background: transparent !important;
      color: unset !important;
      padding: 0;
      margin: 0;
    }
  `,
}));

export interface MarkdownViewerProps {
  content: string;
  className?: string;
  style?: React.CSSProperties;
  components?: React.ComponentProps<typeof XMarkdown>['components'];
  paragraphTag?: keyof JSX.IntrinsicElements;
  rootClassName?: string;
}

export const Code: React.FC<ComponentProps> = (props) => {
  const { className, children } = props;
  const lang = className?.match(/language-(\w+)/)?.[1] || '';
  const { isDarkMode } = useThemeMode();
  const highlightStyle = isDarkMode ? oneDark : oneLight;

  if (typeof children !== 'string') return null;
  if (lang === 'mermaid') {
    return <Mermaid>{children}</Mermaid>;
  }
  return (
    <CodeHighlighter
      highlightProps={{
        style: {
          ...highlightStyle,
          'pre[class*="language-"]': {
            ...highlightStyle['pre[class*="language-"]'],
            margin: 0,
            borderRadius: 0,
          },
        },
      }}
      lang={lang}
    >
      {children}
    </CodeHighlighter>
  );
};

const MarkdownViewer: React.FC<MarkdownViewerProps> = ({
  content,
  className,
  style,
  paragraphTag = 'div',
  rootClassName,
  components = { code: Code },
}) => {
  const { isDarkMode } = useThemeMode();
  const { styles } = useStyles();
  return (
    <XMarkdown
      content={content}
      className={classNames(className, styles.viewer, isDarkMode ? 'x-markdown-dark' : 'x-markdown-light')}
      style={style}
      components={components}
      paragraphTag={paragraphTag}
      rootClassName={rootClassName}
    />
  );
};

export default MarkdownViewer;
