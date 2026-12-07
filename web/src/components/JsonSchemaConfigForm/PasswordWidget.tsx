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

import type { ChangeEvent, FocusEvent } from 'react';
import { useState } from 'react';
import type { FormContextType, RJSFSchema, StrictRJSFSchema, WidgetProps, GenericObjectType } from '@rjsf/utils';
import { ariaDescribedByIds, getInputProps } from '@rjsf/utils';
import { Button, Input, Space, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useDraftValue } from './draftValue';

/** The `PasswordWidget` component uses the `BaseInputTemplate` changing the type to `password`.
 *
 * In secretEditMode (editing an existing record), the field starts omitted with a Change
 * control so the stored secret is kept unless the operator replaces it.
 *
 * @param props - The `WidgetProps` for this component
 */
export default function PasswordWidget<
  T = never,
  S extends StrictRJSFSchema = RJSFSchema,
  F extends FormContextType = never,
>(props: WidgetProps<T, S, F>) {
  const { disabled, registry, id, onBlur, onChange, onFocus, options, placeholder, readonly, value } = props;
  const { t } = useTranslation('common');
  const { formContext } = registry;
  const { readonlyAsDisabled = true, secretEditMode = false } = formContext as GenericObjectType;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { type: _, ...inputProps } = getInputProps<T, S, F>(props.schema, 'password', options, false);

  const emptyValue = options.emptyValue || '';
  const hasIncomingValue = value !== undefined && value !== null && value !== '';
  const [changing, setChanging] = useState(!secretEditMode || hasIncomingValue);
  const { draft, updateDraft, flush, markFocused } = useDraftValue(changing && hasIncomingValue ? String(value) : '');

  if (secretEditMode && !changing) {
    return (
      <Space.Compact style={{ width: '100%' }}>
        <Input.Password
          id={id}
          name={id}
          disabled
          value="********"
          aria-describedby={ariaDescribedByIds(id)}
          style={{ flex: 1 }}
        />
        <Button
          disabled={disabled || (readonlyAsDisabled && readonly)}
          onClick={() => {
            setChanging(true);
            onChange(emptyValue);
          }}
        >
          {t('changeSecret', { defaultValue: 'Change' })}
        </Button>
      </Space.Compact>
    );
  }

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) =>
    updateDraft(target.value === '' ? emptyValue : target.value);

  const handleBlur = ({ target }: FocusEvent<HTMLInputElement>) => {
    markFocused(false);
    const next = target.value === '' ? emptyValue : target.value;
    flush(next, onChange);
    onBlur(id, next);
  };

  const handleFocus = ({ target }: FocusEvent<HTMLInputElement>) => {
    markFocused(true);
    onFocus(id, target.value);
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }} size={4}>
      <Input.Password
        {...inputProps}
        disabled={disabled || (readonlyAsDisabled && readonly)}
        id={id}
        name={id}
        onBlur={!readonly ? handleBlur : undefined}
        onChange={!readonly ? handleChange : undefined}
        onFocus={!readonly ? handleFocus : undefined}
        placeholder={placeholder}
        value={typeof draft === 'string' ? draft : ''}
        aria-describedby={ariaDescribedByIds(id)}
      />
      {secretEditMode && (
        <Typography.Link
          onClick={() => {
            setChanging(false);
            onChange(undefined);
          }}
        >
          {t('keepSavedSecret', { defaultValue: 'Keep saved secret' })}
        </Typography.Link>
      )}
    </Space>
  );
}
