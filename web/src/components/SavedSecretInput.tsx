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

import { Button, Input, Space, Typography } from 'antd';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export type SavedSecretValue = string | undefined;

interface SavedSecretInputProps {
  value?: SavedSecretValue;
  onChange?: (value: SavedSecretValue) => void;
  disabled?: boolean;
  /** When true, start in masked Change mode (existing secret may be stored). */
  hasSavedSecret?: boolean;
  placeholder?: string;
}

/**
 * Password field for hand-written settings forms.
 * Until Change is clicked, the value stays undefined (omit = keep).
 * After Change, empty string means clear and non-empty means replace.
 */
export default function SavedSecretInput({
  value,
  onChange,
  disabled,
  hasSavedSecret = false,
  placeholder,
}: SavedSecretInputProps) {
  const { t } = useTranslation('common');
  const [changing, setChanging] = useState(!hasSavedSecret || value !== undefined);

  if (hasSavedSecret && !changing) {
    return (
      <Space.Compact style={{ width: '100%' }}>
        <Input.Password disabled value="********" style={{ flex: 1 }} />
        <Button
          disabled={disabled}
          onClick={() => {
            setChanging(true);
            onChange?.('');
          }}
        >
          {t('changeSecret', { defaultValue: 'Change' })}
        </Button>
      </Space.Compact>
    );
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }} size={4}>
      <Input.Password
        disabled={disabled}
        value={value ?? ''}
        placeholder={placeholder}
        autoComplete="new-password"
        onChange={(e) => onChange?.(e.target.value)}
      />
      {hasSavedSecret && (
        <Typography.Link
          onClick={() => {
            setChanging(false);
            onChange?.(undefined);
          }}
        >
          {t('keepSavedSecret', { defaultValue: 'Keep saved secret' })}
        </Typography.Link>
      )}
    </Space>
  );
}
