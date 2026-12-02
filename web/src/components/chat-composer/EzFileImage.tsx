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

import { type ComponentProps } from '@ant-design/x-markdown';
import { Spin } from 'antd';
import React, { useEffect, useState } from 'react';
import { EZ_FILE_PREFIX, fetchPrivateFileBlob } from './chatFile';

const AuthenticatedFileImage: React.FC<{ fileId: string; alt?: string; className?: string }> = ({
  fileId,
  alt,
  className,
}) => {
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let objectUrl: string | null = null;
    let cancelled = false;
    setFailed(false);
    setSrc(null);
    void (async () => {
      try {
        const blob = await fetchPrivateFileBlob(fileId);
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setSrc(objectUrl);
      } catch {
        if (!cancelled) {
          setFailed(true);
        }
      }
    })();
    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [fileId]);

  if (failed) {
    return <span role="img" aria-label={alt || 'Image unavailable'}>Image unavailable</span>;
  }
  if (!src) {
    return <Spin size="small" />;
  }
  return <img src={src} alt={alt} className={className} style={{ maxWidth: '100%', borderRadius: 8 }} />;
};

/** XMarkdown img override: resolves private chat files referenced as `ez-file:{id}`. */
export const EzFileImage: React.FC<ComponentProps> = (props) => {
  const { src, alt, className } = props;
  if (typeof src === 'string' && src.startsWith(EZ_FILE_PREFIX)) {
    const fileId = src.slice(EZ_FILE_PREFIX.length);
    if (fileId) {
      return <AuthenticatedFileImage fileId={fileId} alt={typeof alt === 'string' ? alt : undefined} className={className} />;
    }
  }
  if (typeof src === 'string') {
    return <img src={src} alt={typeof alt === 'string' ? alt : undefined} className={className} style={{ maxWidth: '100%' }} />;
  }
  return null;
};

export { AuthenticatedFileImage };