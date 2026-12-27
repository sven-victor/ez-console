/**
 * Copyright 2026 Sven Victor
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
import { SearchOutlined } from '@ant-design/icons';
import { createStyles } from 'antd-style';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { shortcutLabel, useSearch } from '@/search/SearchContext';

const useStyle = createStyles(({ token, css }) => ({
  trigger: css`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 220px;
    max-width: 420px;
    width: 36%;
    height: 32px;
    padding: 0 10px;
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
    background: ${token.colorBgContainer};
    color: ${token.colorTextTertiary};
    cursor: pointer;
    user-select: none;
  `,
  compact: css`
    min-width: 160px;
    width: 220px;
    max-width: 240px;
  `,
  placeholder: css`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: start;
  `,
  shortcut: css`
    font-size: 12px;
    color: ${token.colorTextQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: 4px;
    padding: 0 6px;
    line-height: 20px;
  `,
}));

export const SearchTrigger: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const { styles } = useStyle();
  const { t } = useTranslation('search');
  const { openPalette } = useSearch();
  return (
    <button
      type="button"
      className={classNames('header-search-trigger', styles.trigger, compact && styles.compact)}
      onClick={openPalette}
    >
      <SearchOutlined />
      <span className={styles.placeholder}>{t('placeholder')}</span>
      <span className={styles.shortcut}>{shortcutLabel()}</span>
    </button>
  );
};

export default SearchTrigger;
