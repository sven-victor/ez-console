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

import React, { useEffect, useState } from 'react';
import { Segmented, Spin } from 'antd';
import { AlignLeftOutlined, CodeOutlined } from '@ant-design/icons';
import JsonView from '@uiw/react-json-view';
import { tryParseJSON } from '@/utils';

export interface JsonPayload {
  /** Text rendered by the default <pre> view. */
  text: string;
  /** Parsed object for the JsonView toggle; absent when text is not a JSON object/array. */
  value?: object;
}

export function toJsonPayload(text: string): JsonPayload {
  const { parsed, isJSON } = tryParseJSON<unknown>(text);
  if (isJSON && typeof parsed === 'object' && parsed !== null) {
    return { text, value: parsed };
  }
  return { text };
}

export function rawValueToPayload(value: unknown): JsonPayload {
  // Stream adapters store newline-joined SSE payloads as plain strings.
  if (typeof value === 'string') return { text: value };
  const text = JSON.stringify(value, null, 2);
  return typeof value === 'object' && value !== null
    ? { text, value }
    : { text };
}

/**
 * Defers rendering of heavy children until the browser has painted at least
 * one frame, so the loading fallback is visible before the expensive render.
 */
export const DeferredRender: React.FC<{
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({ children, fallback }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Double rAF guarantees the fallback has been painted before we start
    // the expensive render.
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setReady(true));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  if (!ready) {
    return (
      <>
        {fallback ?? (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <Spin size="small" />
          </div>
        )}
      </>
    );
  }
  return <>{children}</>;
};

export const JsonBlock: React.FC<{ payload: JsonPayload; maxHeight?: number | string }> = ({
  payload,
  maxHeight,
}) => {
  const [mode, setMode] = useState<'raw' | 'json'>('raw');

  const preBlock = (
    <pre
      style={{
        background: 'var(--ant-color-bg-container)',
        border: '1px solid var(--ant-color-border)',
        borderRadius: 6,
        padding: 12,
        maxHeight,
        overflow: 'auto',
        fontSize: 12,
        lineHeight: 1.5,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-all',
        margin: 0,
      }}
    >
      {payload.text}
    </pre>
  );

  if (!payload.value) return preBlock;

  return (
    <div style={{ position: 'relative' }}>
      <div className='json-block-mode-toggle' style={{ position: 'absolute', top: 6, right: 6, zIndex: 2 }}>
        <Segmented
          size="small"
          value={mode}
          onChange={(v) => setMode(v as 'raw' | 'json')}
          options={[
            { value: 'raw', icon: <AlignLeftOutlined />, title: 'Raw' },
            { value: 'json', icon: <CodeOutlined />, title: 'JSON' },
          ]}
        />
      </div>
      {mode === 'json' ? (
        <DeferredRender>
          <JsonView
            style={{
              background: 'var(--ant-color-bg-container)',
              border: '1px solid var(--ant-color-border)',
              borderRadius: 6,
              padding: 12,
              maxHeight,
              overflow: 'auto',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              margin: 0,
            }}
            value={payload.value}
          />
        </DeferredRender>
      ) : (
        preBlock
      )}
    </div>
  );
};

export default JsonBlock;
