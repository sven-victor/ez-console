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

import React, { useMemo } from 'react';
import { App, Button, Collapse, Drawer, Space, Tabs, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { copyText } from '@/utils/clipboard';
import {
  buildSmtpTemplateReference,
  smtpTemplateSyntax,
  smtpTemplateSyntaxGroups,
  type SmtpTemplateSyntaxGroup,
  type SmtpTemplateVariable,
} from './smtpTemplateReference';

const syntaxGroupLabels: Record<SmtpTemplateSyntaxGroup, string> = {
  action: 'Actions',
  comparison: 'Comparisons',
  logic: 'Logic',
  function: 'Functions',
};

interface SMTPTemplateReferenceDrawerProps {
  open: boolean;
  activeKey: string | null;
  onClose: () => void;
}

const tokenButtonStyle: React.CSSProperties = {
  padding: 0,
  height: 'auto',
  whiteSpace: 'normal',
  textAlign: 'left',
  fontFamily: 'monospace',
};

const SMTPTemplateReferenceDrawer: React.FC<SMTPTemplateReferenceDrawerProps> = ({ open, activeKey, onClose }) => {
  const { message } = App.useApp();
  const { t } = useTranslation('system');
  const reference = useMemo(() => buildSmtpTemplateReference(activeKey), [activeKey]);

  const copy = async (text: string) => {
    try {
      await copyText(text);
      message.success(t('settings.smtp.templateRef.copied', { defaultValue: 'Copied.' }));
    } catch {
      message.error(t('settings.smtp.templateRef.copyFailed', { defaultValue: 'Failed to copy.' }));
    }
  };

  const renderVariables = (variables: SmtpTemplateVariable[]) => (
    <Space direction="vertical" size={4} style={{ width: '100%' }}>
      {variables.map((variable) => (
        <div key={variable.name} style={{ display: 'flex', flexWrap: 'wrap', columnGap: 8, alignItems: 'baseline' }}>
          <Button type="link" size="small" style={tokenButtonStyle} onClick={() => copy(variable.token)}>
            {variable.token}
          </Button>
          <Typography.Text type="secondary">
            {t(variable.descriptionKey, { defaultValue: variable.description })}
          </Typography.Text>
        </div>
      ))}
    </Space>
  );

  const otherItems = reference.others.map((entry) => ({
    key: entry.key,
    label: t(entry.labelKey, { defaultValue: entry.key }),
    children: renderVariables(entry.variables),
  }));

  const variablesTab = (
    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
      {reference.current ? (
        <div>
          <Typography.Title level={5} style={{ marginTop: 0 }}>
            {t(reference.current.labelKey, { defaultValue: reference.current.key })}
          </Typography.Title>
          {renderVariables(reference.current.variables)}
        </div>
      ) : (
        <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
          {t('settings.smtp.templateRef.focusHint', { defaultValue: 'Focus a template editor to list its variables here.' })}
        </Typography.Paragraph>
      )}
      <div>
        <Typography.Text type="secondary">
          {reference.current
            ? t('settings.smtp.templateRef.otherTemplates', { defaultValue: 'Other templates' })
            : t('settings.smtp.templateRef.allTemplates', { defaultValue: 'All templates' })}
        </Typography.Text>
        <Collapse key={reference.current?.key ?? 'all'} items={otherItems} style={{ marginTop: 8 }} />
      </div>
    </Space>
  );

  const syntaxTab = (
    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
        {t('settings.smtp.templateRef.syntaxIntro', {
          defaultValue: 'Templates use Go html/template. HTML in field values is escaped automatically. Custom functions such as upper or trim are not available.',
        })}
      </Typography.Paragraph>
      {smtpTemplateSyntaxGroups.map((group) => (
        <div key={group}>
          <Typography.Text strong>
            {t(`settings.smtp.templateRef.groups.${group}`, { defaultValue: syntaxGroupLabels[group] })}
          </Typography.Text>
          <Space direction="vertical" size={8} style={{ width: '100%', marginTop: 8 }}>
            {smtpTemplateSyntax.filter((item) => item.group === group).map((item) => (
              <div key={item.id}>
                <Button type="link" size="small" style={tokenButtonStyle} onClick={() => copy(item.example)}>
                  {item.example}
                </Button>
                <div>
                  <Typography.Text type="secondary">
                    {t(item.descriptionKey, { defaultValue: item.description })}
                  </Typography.Text>
                </div>
              </div>
            ))}
          </Space>
        </div>
      ))}
    </Space>
  );

  return (
    <Drawer
      title={t('settings.smtp.templateRef.title', { defaultValue: 'Template reference' })}
      open={open}
      onClose={onClose}
      mask={false}
      width={440}
      destroyOnHidden
      getContainer=".site-layout"
    >
      <Tabs
        items={[
          {
            key: 'variables',
            label: t('settings.smtp.templateRef.variables', { defaultValue: 'Variables' }),
            children: variablesTab,
          },
          {
            key: 'syntax',
            label: t('settings.smtp.templateRef.syntaxTab', { defaultValue: 'Syntax' }),
            children: syntaxTab,
          },
        ]}
      />
    </Drawer>
  );
};

export default SMTPTemplateReferenceDrawer;
