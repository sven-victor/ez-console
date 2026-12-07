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

import React, { useEffect, useState } from 'react';
import { App, Form, Input, Select, Switch, Button, Modal, Spin, Radio, Divider, InputNumber, Space, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import api from '@/service/api';
import { useRequest } from 'ahooks';
import { PermissionGuard } from '@/components/PermissionGuard';
import SavedSecretInput from '@/components/SavedSecretInput';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import SMTPTemplateReferenceDrawer from './SMTPTemplateReferenceDrawer';

const TemplateEditor: React.FC<{
  readOnly?: boolean;
  onActivate?: () => void;
  value?: string;
  onChange?: (value: string) => void;
}> = ({ onActivate, ...props }) => (
  <div onFocusCapture={onActivate}>
    <ReactQuill theme="snow" {...props} />
  </div>
);

const SMTPSettingsForm: React.FC = () => {
  const { message } = App.useApp();

  const { t } = useTranslation('system');
  const { t: tCommon } = useTranslation('common');
  const [form] = Form.useForm<API.SMTPSettings>();
  const [testResult, setTestResult] = useState<API.SMTPTestResponse | null>(null);
  const [testModalVisible, setTestModalVisible] = useState(false);
  const [testForm] = Form.useForm();
  const [isEnabled, setIsEnabled] = useState(false);
  const [referenceOpen, setReferenceOpen] = useState(false);
  const [activeTemplateKey, setActiveTemplateKey] = useState<string | null>(null);
  const { data: smtpFieldDefs } = useRequest(api.system.getSmtpSettingFields);
  const { loading: loadingSettings } = useRequest(api.system.getSmtpSettings, {
    onSuccess: (data: API.SMTPSettings) => {
      form.setFieldsValue(data);
      setIsEnabled(data.enabled);
    },
    onError: (error) => {
      message.error(t('settings.smtp.loadError', { defaultValue: 'Failed to load SMTP settings: {{error}}', error: `${(error as Error).message}` }));
    }
  });

  useEffect(() => {
    setTestResult(null);
  }, [testModalVisible]);

  const { run: handleSubmit, loading: submitLoading } = useRequest(({ port, ...values }) => api.system.updateSmtpSettings({ ...values, port: Number(port) }), {
    manual: true,
    onSuccess: () => {
      message.success(t('settings.smtp.saveSuccess', { defaultValue: 'SMTP settings saved successfully.' }));
    },
    onError: (error: unknown) => {
      message.error(t('settings.smtp.saveError', { defaultValue: 'Failed to save SMTP settings: {{error}}', error: `${(error as Error).message}` }));
    },
  });

  const { run: handleTest, loading: testLoading } = useRequest(async (values: API.SMTPTestRequest) => {
    const { port, ...smtpSettings } = await form.validateFields();
    return await api.system.testSmtpConnection({
      ...values,
      ...smtpSettings,
      port: Number(port),
    });
  }, {
    onSuccess: (data: API.SMTPTestResponse) => {
      setTestResult(data);
    },
    onError: (error: unknown) => {
      message.error(t('settings.smtp.testError', { defaultValue: 'SMTP connection test failed: {{error}}', error: `${(error as Error).message}` }));
    },
    manual: true,
  });

  const renderFieldControl = (field: API.SettingFieldDefinition) => {
    switch (field.value_type) {
      case 'number':
        return <InputNumber style={{ width: '100%' }} disabled={!isEnabled} min={field.min} max={field.max} step={field.step} />;
      case 'percentage':
        return <InputNumber style={{ width: '100%' }} disabled={!isEnabled} min={0} max={100} step={field.step || 0.01} addonAfter="%" />;
      case 'string_list':
        return <Select mode="tags" tokenSeparators={[',']} disabled={!isEnabled} />;
      case 'enum':
        return <Select disabled={!isEnabled} options={field.enum_options || []} />;
      case 'rich_text':
        return <TemplateEditor readOnly={!isEnabled} onActivate={() => setActiveTemplateKey(field.key)} />;
      case 'string':
      default:
        return <Input disabled={!isEnabled} />;
    }
  };

  return (
    <>
      <Spin spinning={loadingSettings}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            port: 587,
            encryption: 'STARTTLS',
          }}
        >
          <Form.Item
            label={t('settings.smtp.enabled', { defaultValue: 'Enable SMTP' })}
            name="enabled"
            valuePropName="checked"
          >
            <Switch onChange={(checked) => setIsEnabled(checked)} />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.host', { defaultValue: 'SMTP Host' })}
            name="host"
            rules={[{ required: isEnabled, message: t('settings.smtp.hostRequired', { defaultValue: 'SMTP Host is required.' }) }]}
          >
            <Input disabled={!isEnabled} placeholder="smtp.example.com" />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.port', { defaultValue: 'SMTP Port' })}
            name="port"
            rules={[{ required: isEnabled, message: t('settings.smtp.portRequired', { defaultValue: 'SMTP Port is required.' }) }]}
          >
            <Input type="number" disabled={!isEnabled} placeholder="587" />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.username', { defaultValue: 'Username' })}
            name="username"
            rules={[{ required: isEnabled, message: t('settings.smtp.usernameRequired', { defaultValue: 'Username is required.' }) }]}
          >
            <Input disabled={!isEnabled} placeholder="user@example.com" autoComplete='off' />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.password', { defaultValue: 'Password' })}
            name="password"
          >
            <SavedSecretInput disabled={!isEnabled} hasSavedSecret />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.encryption', { defaultValue: 'Encryption' })}
            name="encryption"
            rules={[{ required: isEnabled, message: t('settings.smtp.encryptionRequired', { defaultValue: 'Encryption is required.' }) }]}
          >
            <Radio.Group disabled={!isEnabled}>
              <Radio.Button value="None">{t('settings.smtp.encryptionNone', { defaultValue: 'None' })}</Radio.Button>
              <Radio.Button value="SSL/TLS">{t('settings.smtp.encryptionSslTls', { defaultValue: 'SSL/TLS' })}</Radio.Button>
              <Radio.Button value="STARTTLS">{t('settings.smtp.encryptionStartTls', { defaultValue: 'STARTTLS' })}</Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.fromAddress', { defaultValue: 'From Address' })}
            name="from_address"
            rules={[
              { required: isEnabled, message: t('settings.smtp.fromAddressRequired', { defaultValue: 'From Address is required.' }) },
              { type: 'email', message: t('settings.smtp.fromAddressInvalid', { defaultValue: 'Invalid email address.' }) }
            ]}
          >
            <Input disabled={!isEnabled} placeholder="noreply@example.com" />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.fromName', { defaultValue: 'From Name' })}
            name="from_name"
          >
            <Input disabled={!isEnabled} placeholder={t('settings.smtp.fromNamePlaceholder', { defaultValue: 'System Notifications' })} />
          </Form.Item>

          <Form.Item
            label={t('settings.smtp.adminEmails', { defaultValue: 'Admin Emails' })}
            name="admin_emails"
            tooltip={t('settings.smtp.adminEmailsTooltip', { defaultValue: 'Email addresses that receive admin notifications.' })}
          >
            <Select
              mode="tags"
              tokenSeparators={[',']}
              disabled={!isEnabled}
              placeholder={t('settings.smtp.adminEmailsPlaceholder', { defaultValue: 'Enter email addresses' })}
            />
          </Form.Item>

          <Divider>
            <Space size="small">
              <span>{t('settings.smtp.templateDivider', { defaultValue: 'Template Configuration' })}</span>
              <Typography.Link
                onClick={(event) => {
                  event.preventDefault();
                  setReferenceOpen(true);
                }}
              >
                {t('settings.smtp.templateReference', { defaultValue: 'Template reference' })}
              </Typography.Link>
            </Space>
          </Divider>

          {(smtpFieldDefs || []).map((field) => (
            <Form.Item
              key={field.key}
              label={t(field.label_key || `settings.smtp.${field.key}`, { defaultValue: field.key })}
              name={field.key}
              tooltip={field.tooltip_key ? t(field.tooltip_key, { defaultValue: '' }) : undefined}
            >
              {renderFieldControl(field)}
            </Form.Item>
          ))}

          <Form.Item>
            <PermissionGuard permission="system:settings:update">
              <Button type="primary" htmlType="submit" loading={submitLoading} style={{ marginRight: 8 }}>
                {tCommon('save', { defaultValue: 'Save' })}
              </Button>
            </PermissionGuard>
            <Button
              onClick={() => setTestModalVisible(true)}
              disabled={!isEnabled || testLoading}
              loading={testLoading}
            >
              {t('settings.smtp.testConnection', { defaultValue: 'Test Connection' })}
            </Button>
          </Form.Item>
        </Form>
      </Spin>
      <Modal
        title={t('settings.smtp.testConnectionTitle', { defaultValue: 'Test SMTP Connection' })}
        open={testModalVisible}
        onCancel={() => setTestModalVisible(false)}
        footer={[
          <Button key="back" onClick={() => setTestModalVisible(false)}>
            {tCommon('cancel', { defaultValue: 'Cancel' })}
          </Button>,
          <Button key="submit" type="primary" loading={testLoading} onClick={() => testForm.submit()}>
            {t('settings.smtp.sendTestEmail', { defaultValue: 'Send Test Email' })}
          </Button>,
        ]}
        getContainer=".site-layout"
      >
        <Form
          form={testForm}
          layout="vertical"
          onFinish={(values) => handleTest(values as API.SMTPTestRequest)}
        >
          <Form.Item
            label={t('settings.smtp.testEmailRecipient', { defaultValue: 'Recipient Email Address' })}
            name="to"
            rules={[
              { required: true, message: t('settings.smtp.testEmailRecipientRequired', { defaultValue: 'Recipient email address is required.' }) },
              { type: 'email', message: t('settings.smtp.testEmailRecipientInvalid', { defaultValue: 'Invalid email address.' }) }
            ]}
          >
            <Input placeholder="test@example.com" />
          </Form.Item>
          {testResult && (
            <Form.Item label={t('settings.smtp.testResult', { defaultValue: 'Test Result' })}>
              {testResult.success ? (
                <span style={{ color: 'green' }}>{t('settings.smtp.testSuccess', { defaultValue: 'Connection successful!' })}</span>
              ) : (
                <span style={{ color: 'red' }}>{t('settings.smtp.testFailed', { defaultValue: 'Connection failed: {{error}}', error: testResult.message })}</span>
              )}
            </Form.Item>
          )}
        </Form>
      </Modal>
      <SMTPTemplateReferenceDrawer
        open={referenceOpen}
        activeKey={activeTemplateKey}
        onClose={() => setReferenceOpen(false)}
      />
    </>
  );
};

export default SMTPSettingsForm; 