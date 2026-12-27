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

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import usePermission from '@/hooks/usePermission';
import { useSite } from '@/contexts/SiteContext';
import { type IRoute } from '@/routes';
import { toSmartTitle } from '@/utils';
import { globalSearch } from '@/service/api/search';
import { buildNavHits } from './navIndex';
import { filterLocalHits, mergeSearchHits } from './merge';
import { filterRecentHits, readRecentHits, writeRecentHit } from './recent';
import { listSearchItems, searchItemToHit, subscribeSearchItems } from './registry';
import { type SearchError, type SearchHit } from './types';

interface SearchContextValue {
  open: boolean;
  query: string;
  hits: SearchHit[];
  activeIndex: number;
  loading: boolean;
  remoteFailed: boolean;
  partialFailed: boolean;
  openPalette: () => void;
  closePalette: () => void;
  setQuery: (query: string) => void;
  setActiveIndex: (index: number) => void;
  moveActive: (delta: number) => void;
  activateHit: (hit?: SearchHit) => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

function isMacPlatform(): boolean {
  return typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
}

export function shortcutLabel(): string {
  return isMacPlatform() ? '⌘ K' : 'Ctrl K';
}

export const SearchProvider: React.FC<{ routes: IRoute[]; children: React.ReactNode }> = ({ routes, children }) => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { hasAnyPermission } = usePermission();
  const { currentOrgId } = useSite();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQueryState] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [remoteHits, setRemoteHits] = useState<SearchHit[]>([]);
  const [remoteErrors, setRemoteErrors] = useState<SearchError[]>([]);
  const [loading, setLoading] = useState(false);
  const [remoteFailed, setRemoteFailed] = useState(false);
  const [registryTick, setRegistryTick] = useState(0);
  const abortRef = useRef<AbortController | null>(null);
  const requestSeq = useRef(0);

  useEffect(() => subscribeSearchItems(() => setRegistryTick((value) => value + 1)), []);

  const navHits = useMemo(() => {
    const built = buildNavHits(
      routes,
      hasAnyPermission,
      (name, names) => {
        const nested = `menu.${names.join('.')}`;
        const keys = names.length > 1 ? [nested, `menu.${name}`] : [nested];
        for (const key of keys) {
          const text = t(key, { defaultValue: '' });
          if (typeof text === 'string' && text && text !== key) {
            return text;
          }
        }
        return toSmartTitle(name) || name;
      },
    );
    const registered = listSearchItems()
      .filter((item) => !item.permissions || item.permissions.length === 0 || hasAnyPermission(item.permissions))
      .map((item) => {
        const title = item.titleKey
          ? t(item.titleKey, { defaultValue: item.title || item.id })
          : (item.title || item.id);
        return searchItemToHit(item, title);
      });
    return [...built, ...registered];
  }, [routes, hasAnyPermission, t, i18n.language, currentOrgId, user?.roles, registryTick]);

  const allowedUrls = useMemo(() => new Set(navHits.map((hit) => hit.url)), [navHits]);

  const recents = useMemo(() => {
    if (!user?.id) return [];
    return filterRecentHits(readRecentHits(user.id), allowedUrls).map((hit) => {
      const current = navHits.find((item) => item.url === hit.url);
      return current ? { ...current, group: 'recent' } : { ...hit, group: 'recent' };
    });
  }, [user?.id, allowedUrls, navHits, location.pathname, open]);

  const hits = useMemo(() => {
    const local = query.trim() ? filterLocalHits(navHits, query) : navHits;
    return mergeSearchHits({
      query,
      recents,
      local,
      remote: query.trim() ? remoteHits : [],
    });
  }, [query, recents, navHits, remoteHits]);

  const openPalette = useCallback(() => {
    setOpen(true);
    setActiveIndex(0);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQueryState('');
    setRemoteHits([]);
    setRemoteErrors([]);
    setRemoteFailed(false);
    setLoading(false);
    abortRef.current?.abort();
  }, []);

  const setQuery = useCallback((next: string) => {
    setQueryState(next);
    setActiveIndex(0);
  }, []);

  const activateHit = useCallback((hit?: SearchHit) => {
    const target = hit ?? hits[activeIndex];
    if (!target) return;
    if (user?.id) {
      writeRecentHit(user.id, target);
    }
    closePalette();
    navigate(target.url);
  }, [hits, activeIndex, user?.id, closePalette, navigate]);

  const moveActive = useCallback((delta: number) => {
    if (hits.length === 0) return;
    setActiveIndex((current) => (current + delta + hits.length) % hits.length);
  }, [hits.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => {
          if (value) {
            setQueryState('');
            setRemoteHits([]);
            return false;
          }
          return true;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!user?.id) return;
    const match = navHits.find((hit) => hit.url === location.pathname);
    if (match) {
      writeRecentHit(user.id, match);
    }
  }, [location.pathname, navHits, user?.id]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    abortRef.current?.abort();
    if (!trimmed) {
      setRemoteHits([]);
      setRemoteErrors([]);
      setRemoteFailed(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    const seq = ++requestSeq.current;
    const timer = window.setTimeout(() => {
      const controller = new AbortController();
      abortRef.current = controller;
      globalSearch({ q: trimmed, lang: i18n.language, limit: 32 }, { signal: controller.signal })
        .then((result) => {
          if (seq !== requestSeq.current) return;
          const payload = result as unknown as { hits?: SearchHit[]; errors?: SearchError[] };
          setRemoteHits((payload.hits ?? []).map((hit) => ({ ...hit, source: 'remote' as const })));
          setRemoteErrors(payload.errors ?? []);
          setRemoteFailed(false);
        })
        .catch((error: { name?: string; code?: string }) => {
          if (controller.signal.aborted || seq !== requestSeq.current) return;
          if (error?.name === 'CanceledError' || error?.code === 'ERR_CANCELED') return;
          setRemoteHits([]);
          setRemoteFailed(true);
        })
        .finally(() => {
          if (seq === requestSeq.current) {
            setLoading(false);
          }
        });
    }, 250);
    return () => {
      window.clearTimeout(timer);
    };
  }, [open, query, i18n.language]);

  useEffect(() => {
    if (activeIndex >= hits.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, hits.length]);

  const value = useMemo<SearchContextValue>(() => ({
    open,
    query,
    hits,
    activeIndex,
    loading,
    remoteFailed,
    partialFailed: remoteErrors.length > 0 && hits.some((hit) => hit.source === 'remote'),
    openPalette,
    closePalette,
    setQuery,
    setActiveIndex,
    moveActive,
    activateHit,
  }), [open, query, hits, activeIndex, loading, remoteFailed, remoteErrors.length, openPalette, closePalette, setQuery, moveActive, activateHit]);

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};

export function useSearch(): SearchContextValue {
  const value = useContext(SearchContext);
  if (!value) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return value;
}
