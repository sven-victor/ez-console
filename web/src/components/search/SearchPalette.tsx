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

import React, { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Empty, Input, Tag, type InputRef } from 'antd';
import {
  SearchOutlined,
  FileOutlined,
  UserOutlined,
  TeamOutlined,
  RobotOutlined,
  ScheduleOutlined,
} from '@ant-design/icons';
import { createStyles } from 'antd-style';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { getIconByName } from '@/components/DynamicIcon';
import { useSearch } from '@/search/SearchContext';
import { type SearchHit } from '@/search/types';

const useStyle = createStyles(({ token, css }) => ({
  mask: css`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1100;
    display: flex;
    justify-content: center;
    padding-top: 12vh;
  `,
  panel: css`
    width: min(640px, calc(100vw - 32px));
    max-height: 70vh;
    background: ${token.colorBgElevated};
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadowSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  `,
  inputWrap: css`
    padding: 12px 12px 8px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,
  notice: css`
    padding: 8px 16px;
    color: ${token.colorWarning};
    font-size: 12px;
  `,
  list: css`
    overflow: auto;
    padding: 8px 0;
    flex: 1;
  `,
  group: css`
    padding: 8px 16px 4px;
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,
  row: css`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    cursor: pointer;
  `,
  rowActive: css`
    background: ${token.controlItemBgActive};
  `,
  icon: css`
    color: ${token.colorTextSecondary};
    font-size: 16px;
  `,
  body: css`
    flex: 1;
    min-width: 0;
  `,
  title: css`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  subtitle: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  tags: css`
    display: flex;
    gap: 4px;
    flex-shrink: 0;
  `,
  footer: css`
    display: flex;
    gap: 16px;
    padding: 8px 16px;
    border-top: 1px solid ${token.colorBorderSecondary};
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,
}));

function HitIcon({ hit }: { hit: SearchHit }) {
  const named = hit.icon ? getIconByName(hit.icon) : undefined;
  if (named) {
    const Icon = named;
    return <Icon />;
  }
  switch (hit.icon || hit.type) {
    case 'user':
      return <UserOutlined />;
    case 'role':
      return <TeamOutlined />;
    case 'service_account':
      return <RobotOutlined />;
    case 'task':
      return <ScheduleOutlined />;
    case 'page':
      return <FileOutlined />;
    default:
      return <SearchOutlined />;
  }
}

export const SearchPalette: React.FC = () => {
  const { styles } = useStyle();
  const { t } = useTranslation('search');
  const {
    open,
    query,
    hits,
    activeIndex,
    loading,
    remoteFailed,
    partialFailed,
    closePalette,
    setQuery,
    setActiveIndex,
    moveActive,
    activateHit,
  } = useSearch();
  const inputRef = useRef<InputRef>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        moveActive(1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        moveActive(-1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        activateHit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, closePalette, moveActive, activateHit]);

  const groups = useMemo(() => {
    const order: string[] = [];
    const map = new Map<string, SearchHit[]>();
    for (const hit of hits) {
      if (!map.has(hit.group)) {
        map.set(hit.group, []);
        order.push(hit.group);
      }
      map.get(hit.group)!.push(hit);
    }
    return order.map((group) => ({ group, hits: map.get(group)! }));
  }, [hits]);

  if (!open) return null;

  let index = -1;
  return createPortal(
    <div className={styles.mask} onClick={closePalette} role="presentation">
      <div className={styles.panel} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <div className={styles.inputWrap}>
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            prefix={<SearchOutlined />}
            placeholder={t('placeholder')}
            allowClear
          />
        </div>
        {remoteFailed && <div className={styles.notice}>{t('remoteFailed')}</div>}
        {partialFailed && <div className={styles.notice}>{t('partialFailed')}</div>}
        {loading && <div className={styles.notice}>{t('loading')}</div>}
        <div className={styles.list}>
          {hits.length === 0 && !loading ? (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('empty')} />
          ) : groups.map(({ group, hits: groupHits }) => (
            <div key={group}>
              <div className={styles.group}>{t(`group.${group}`, { defaultValue: group })}</div>
              {groupHits.map((hit) => {
                index += 1;
                const current = index;
                return (
                  <div
                    key={`${hit.provider}:${hit.id}`}
                    className={classNames(styles.row, current === activeIndex && styles.rowActive)}
                    onMouseEnter={() => setActiveIndex(current)}
                    onClick={() => activateHit(hit)}
                  >
                    <span className={styles.icon}><HitIcon hit={hit} /></span>
                    <div className={styles.body}>
                      <div className={styles.title}>{hit.title}</div>
                      {hit.subtitle ? <div className={styles.subtitle}>{hit.subtitle}</div> : null}
                    </div>
                    <div className={styles.tags}>
                      {(hit.tags ?? []).map((tag) => (
                        <Tag key={tag}>{t(`tag.${tag}`, { defaultValue: tag })}</Tag>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className={styles.footer}>
          <span>↑↓ {t('hintMove')}</span>
          <span>Enter {t('hintOpen')}</span>
          <span>Esc {t('hintClose')}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default SearchPalette;
