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

import React, { useMemo, useState } from 'react';
import {
  Alert,
  App,
  Button,
  Divider,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Spin,
  Switch,
  Table,
  Tooltip,
  Typography,
} from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, ReloadOutlined, SaveOutlined, UndoOutlined } from '@ant-design/icons';
import { useRequest } from 'ahooks';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import api from '@/service/api';
import { PermissionGuard } from '@/components/PermissionGuard';
import Actions from '@/components/Actions';
import usePermission from '@/hooks/usePermission';

const { Text } = Typography;

type SubjectType = API.RateLimitSubjectType;

function subjectTypeLabel(t: (key: string, options?: { defaultValue?: string }) => string, type?: string) {
  if (type === 'anonymous') {
    return t('settings.rateLimit.anonymous', { defaultValue: 'Anonymous (IP)' });
  }
  if (type === 'user') {
    return t('settings.rateLimit.user', { defaultValue: 'User' });
  }
  if (type === 'service_account') {
    return t('settings.rateLimit.serviceAccount', { defaultValue: 'Service account' });
  }
  return type || '';
}

function formatUserName(user: Pick<API.User, 'id' | 'username' | 'full_name'>) {
  const fullName = user.full_name?.trim();
  const username = user.username?.trim();
  if (fullName && username && fullName !== username) {
    return `${fullName} (${username})`;
  }
  return fullName || username || user.id;
}

function formatServiceAccountName(account: Pick<API.ServiceAccount, 'id' | 'name'>) {
  return account.name?.trim() || account.id;
}

type SharedBucketKey = 'anonymous' | 'user' | 'service_account';

const cellItemStyle = { marginBottom: 0 };

const SharedBucketTable: React.FC<{ onResetSubject?: (key: SharedBucketKey) => Promise<void> }> = ({ onResetSubject }) => {
  const { t } = useTranslation('system');
  const { t: tCommon } = useTranslation('common');
  const rows: { key: SharedBucketKey; label: string }[] = [
    { key: 'anonymous', label: t('settings.rateLimit.anonymous', { defaultValue: 'Anonymous (IP)' }) },
    { key: 'user', label: t('settings.rateLimit.user', { defaultValue: 'User' }) },
    { key: 'service_account', label: t('settings.rateLimit.serviceAccount', { defaultValue: 'Service account' }) },
  ];
  const columns: ColumnsType<(typeof rows)[number]> = [
    { title: t('settings.rateLimit.subjectType', { defaultValue: 'Subject' }), dataIndex: 'label', width: 180 },
    {
      title: `${t('settings.rateLimit.rate', { defaultValue: 'Rate' })} / ${t('settings.rateLimit.period', { defaultValue: 'Period' })}`,
      render: (_, row) => (
        <Form.Item style={cellItemStyle}>
          <Space.Compact>
            <Form.Item name={[row.key, 'rate']} rules={[{ required: true }]} noStyle>
              <InputNumber min={1} style={{ width: 88 }} />
            </Form.Item>
            <Form.Item name={[row.key, 'period']} noStyle>
              <Input placeholder="1m" style={{ width: 72 }} />
            </Form.Item>
          </Space.Compact>
        </Form.Item>
      ),
    },
    {
      title: t('settings.rateLimit.burst', { defaultValue: 'Burst' }),
      width: 120,
      render: (_, row) => (
        <Form.Item name={[row.key, 'burst']} style={cellItemStyle}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
      ),
    },
    {
      title: t('settings.rateLimit.quota', { defaultValue: 'Quota' }),
      width: 120,
      render: (_, row) => (
        <Form.Item name={[row.key, 'quota']} style={cellItemStyle}>
          <InputNumber min={0} style={{ width: '100%' }} placeholder="0" />
        </Form.Item>
      ),
    },
    {
      title: tCommon('actions', { defaultValue: 'Actions' }),
      width: 64,
      render: (_, row) => (
        <Actions actions={[
          {
            key: 'reset',
            permission: 'system:rate_limit:update',
            icon: <UndoOutlined />,
            htmlType: 'button',
            tooltip: t('settings.rateLimit.resetSubject', { defaultValue: 'Reset counters' }),
            confirm: { title: t('settings.rateLimit.resetSubjectConfirm', { defaultValue: 'Reset shared-bucket counters for this subject type?' }) },
            onClick: async () => { await onResetSubject?.(row.key); },
          },
        ]} />
      ),
    },
  ];
  return (
    <Table
      size="small"
      pagination={false}
      rowKey="key"
      columns={columns}
      dataSource={rows}
    />
  );
};

const RateLimitSettings: React.FC = () => {
  const { message } = App.useApp();
  const { t } = useTranslation('system');
  const { t: tCommon } = useTranslation('common');
  const { hasPermission } = usePermission();
  const canUpdate = hasPermission('system:rate_limit:update');
  const [form] = Form.useForm();
  const [ruleForm] = Form.useForm();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<API.RateLimitRule | null>(null);
  const [page, setPage] = useState({ current: 1, page_size: 10 });
  const [search, setSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [accountSearch, setAccountSearch] = useState('');
  const subjectType = Form.useWatch('subject_type', ruleForm) as SubjectType | undefined;
  const subjectId = Form.useWatch('subject_id', ruleForm) as string | undefined;

  const { data, loading, refresh } = useRequest(api.system.getRateLimitSettings, {
    onSuccess: (settings) => form.setFieldsValue(settings),
    onError: () => message.error(t('settings.fetchFailed', { defaultValue: 'Failed to fetch settings' })),
  });

  const { loading: submitting, run: saveSettings } = useRequest(api.system.updateRateLimitSettings, {
    manual: true,
    onSuccess: () => {
      message.success(t('settings.updateSuccess', { defaultValue: 'Settings updated successfully' }));
      refresh();
    },
    onError: (error) => message.error(error.message || t('settings.updateFailed', { defaultValue: 'Failed to update settings' })),
  });

  const { data: rules, loading: rulesLoading, refresh: refreshRules } = useRequest(
    () => api.system.listRateLimitRules({ current: page.current, page_size: page.page_size, search: search || undefined }),
    { refreshDeps: [page.current, page.page_size, search] },
  );

  const { data: usersPage, loading: usersLoading } = useRequest(
    () => api.authorization.listUsers({ current: 1, page_size: 100 }),
  );
  const { data: userSearchPage, loading: userSearchLoading } = useRequest(
    () => api.authorization.listUsers({ current: 1, page_size: 100, keywords: userSearch.trim() }),
    { debounceWait: 300, refreshDeps: [userSearch], ready: userSearch.trim().length > 0 },
  );
  const { data: accountsPage, loading: accountsLoading } = useRequest(
    () => api.authorization.getServiceAccounts({ current: 1, page_size: 100 }),
  );
  const { data: accountSearchPage, loading: accountSearchLoading } = useRequest(
    () => api.authorization.getServiceAccounts({ current: 1, page_size: 100, search: accountSearch.trim() }),
    { debounceWait: 300, refreshDeps: [accountSearch], ready: accountSearch.trim().length > 0 },
  );

  const unresolvedUserIds = useMemo(() => {
    const known = new Set((usersPage?.data ?? []).map((user) => user.id));
    const ids = new Set<string>();
    for (const row of rules?.data ?? []) {
      if (row.subject_type === 'user' && row.subject_id && !known.has(row.subject_id)) {
        ids.add(row.subject_id);
      }
    }
    if (editing?.subject_type === 'user' && editing.subject_id && !known.has(editing.subject_id)) {
      ids.add(editing.subject_id);
    }
    return Array.from(ids).sort();
  }, [usersPage, rules, editing]);

  const unresolvedAccountIds = useMemo(() => {
    const known = new Set((accountsPage?.data ?? []).map((account) => account.id));
    const ids = new Set<string>();
    for (const row of rules?.data ?? []) {
      if (row.subject_type === 'service_account' && row.subject_id && !known.has(row.subject_id)) {
        ids.add(row.subject_id);
      }
    }
    if (editing?.subject_type === 'service_account' && editing.subject_id && !known.has(editing.subject_id)) {
      ids.add(editing.subject_id);
    }
    return Array.from(ids).sort();
  }, [accountsPage, rules, editing]);

  const { data: extraUsers } = useRequest(
    async () => {
      const loaded = await Promise.all(unresolvedUserIds.map(async (id) => {
        try {
          return await api.authorization.getUser({ id });
        } catch {
          return undefined;
        }
      }));
      return loaded.filter((user): user is API.User => !!user);
    },
    { ready: unresolvedUserIds.length > 0, refreshDeps: [unresolvedUserIds.join('\n')] },
  );

  const { data: extraAccounts } = useRequest(
    async () => {
      const loaded = await Promise.all(unresolvedAccountIds.map(async (id) => {
        try {
          return await api.authorization.getServiceAccountById({ id });
        } catch {
          return undefined;
        }
      }));
      return loaded.filter((account): account is API.ServiceAccount => !!account);
    },
    { ready: unresolvedAccountIds.length > 0, refreshDeps: [unresolvedAccountIds.join('\n')] },
  );

  const userById = useMemo(() => {
    const map = new Map<string, API.User>();
    for (const user of [...(usersPage?.data ?? []), ...(userSearchPage?.data ?? []), ...(extraUsers ?? [])]) {
      map.set(user.id, user);
    }
    return map;
  }, [usersPage, userSearchPage, extraUsers]);

  const accountById = useMemo(() => {
    const map = new Map<string, API.ServiceAccount>();
    for (const account of [...(accountsPage?.data ?? []), ...(accountSearchPage?.data ?? []), ...(extraAccounts ?? [])]) {
      map.set(account.id, account);
    }
    return map;
  }, [accountsPage, accountSearchPage, extraAccounts]);

  const userOptions = useMemo(() => {
    const listed = (userSearch.trim() ? userSearchPage?.data : usersPage?.data) ?? [];
    const options = listed.map((user) => ({ value: user.id, label: formatUserName(user) }));
    if (subjectType === 'user' && subjectId && !options.some((option) => option.value === subjectId)) {
      const user = userById.get(subjectId);
      options.unshift({ value: subjectId, label: user ? formatUserName(user) : subjectId });
    }
    return options;
  }, [userSearch, userSearchPage, usersPage, subjectType, subjectId, userById]);

  const accountOptions = useMemo(() => {
    const listed = (accountSearch.trim() ? accountSearchPage?.data : accountsPage?.data) ?? [];
    const options = listed.map((account) => ({ value: account.id, label: formatServiceAccountName(account) }));
    if (subjectType === 'service_account' && subjectId && !options.some((option) => option.value === subjectId)) {
      const account = accountById.get(subjectId);
      options.unshift({ value: subjectId, label: account ? formatServiceAccountName(account) : subjectId });
    }
    return options;
  }, [accountSearch, accountSearchPage, accountsPage, subjectType, subjectId, accountById]);

  const subjectTypeOptions = [
    { value: 'anonymous', label: t('settings.rateLimit.anonymous', { defaultValue: 'Anonymous (IP)' }) },
    { value: 'user', label: t('settings.rateLimit.user', { defaultValue: 'User' }) },
    { value: 'service_account', label: t('settings.rateLimit.serviceAccount', { defaultValue: 'Service account' }) },
  ];

  const renderSubjectName = (type: string | undefined, id?: string) => {
    if (!id) {
      return <Text type="secondary">{t('settings.rateLimit.subjectAll', { defaultValue: 'All' })}</Text>;
    }
    if (type === 'user') {
      const user = userById.get(id);
      const name = user ? formatUserName(user) : id;
      return name === id ? name : <Tooltip title={id}>{name}</Tooltip>;
    }
    if (type === 'service_account') {
      const account = accountById.get(id);
      const name = account ? formatServiceAccountName(account) : id;
      return name === id ? name : <Tooltip title={id}>{name}</Tooltip>;
    }
    return id;
  };

  const openCreate = () => {
    setEditing(null);
    ruleForm.resetFields();
    ruleForm.setFieldsValue({ subject_type: 'user', period: '1m', enabled: true, method: 'GET', quota: 0 });
    setModalOpen(true);
  };

  const openEdit = (row: API.RateLimitRule) => {
    setEditing(row);
    ruleForm.setFieldsValue(row);
    setModalOpen(true);
  };

  const { run: submitRule, loading: ruleSaving } = useRequest(
    async (values: API.RateLimitRule) => {
      const payload = { ...values, subject_id: values.subject_id || '', enabled: values.enabled !== false };
      if (editing?.id) {
        return api.system.updateRateLimitRule({ id: editing.id }, payload);
      }
      return api.system.createRateLimitRule(payload);
    },
    {
      manual: true,
      onSuccess: () => {
        message.success(tCommon('success', { defaultValue: 'Operation successful' }));
        setModalOpen(false);
        refreshRules();
      },
      onError: (error) => message.error(error.message),
    },
  );

  const resetCounters = async (body: API.RateLimitResetRequest) => {
    try {
      await api.system.resetRateLimitCounters(body);
      message.success(t('settings.rateLimit.resetSuccess', { defaultValue: 'Counters reset' }));
    } catch (error) {
      message.error(error instanceof Error ? error.message : t('settings.rateLimit.resetFailed', { defaultValue: 'Failed to reset counters' }));
      throw error;
    }
  };

  const columns: ColumnsType<API.RateLimitRule> = [
    {
      title: t('settings.rateLimit.subjectType', { defaultValue: 'Subject' }),
      dataIndex: 'subject_type',
      width: 160,
      render: (value: string) => subjectTypeLabel(t, value),
    },
    {
      title: t('settings.rateLimit.subjectName', { defaultValue: 'Subject' }),
      dataIndex: 'subject_id',
      ellipsis: true,
      render: (value: string, row) => renderSubjectName(row.subject_type, value),
    },
    { title: t('settings.rateLimit.method', { defaultValue: 'Method' }), dataIndex: 'method', width: 90 },
    { title: t('settings.rateLimit.path', { defaultValue: 'Path' }), dataIndex: 'path', ellipsis: true },
    { title: t('settings.rateLimit.rate', { defaultValue: 'Rate' }), dataIndex: 'rate', width: 80 },
    { title: t('settings.rateLimit.period', { defaultValue: 'Period' }), dataIndex: 'period', width: 80 },
    { title: t('settings.rateLimit.burst', { defaultValue: 'Burst' }), dataIndex: 'burst', width: 80 },
    {
      title: tCommon('actions', { defaultValue: 'Actions' }),
      width: 150,
      render: (_, row) => (
        <Actions actions={[
          {
            key: 'edit',
            permission: 'system:rate_limit:update',
            icon: <EditOutlined />,
            tooltip: tCommon('edit', { defaultValue: 'Edit' }),
            onClick: async () => { openEdit(row); },
          },
          {
            key: 'delete',
            permission: 'system:rate_limit:update',
            icon: <DeleteOutlined />,
            danger: true,
            tooltip: tCommon('delete', { defaultValue: 'Delete' }),
            confirm: { title: t('settings.rateLimit.deleteConfirm', { defaultValue: 'Delete this rule?' }) },
            onClick: async () => { await api.system.deleteRateLimitRule({ id: row.id }); refreshRules(); },
          },
          {
            key: 'reset',
            permission: 'system:rate_limit:update',
            icon: <UndoOutlined />,
            tooltip: t('settings.rateLimit.resetRule', { defaultValue: 'Reset counters' }),
            confirm: { title: t('settings.rateLimit.resetRuleConfirm', { defaultValue: 'Reset counters for this rule?' }) },
            onClick: async () => {
              await resetCounters({
                scope: 'rule',
                rule_id: row.id,
                subject_type: row.subject_type,
                subject_id: row.subject_id || '',
              });
            },
          },
        ]} />
      ),
    },
  ];

  return (
    <Spin spinning={loading}>
      {data?.memory_warn && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          message={t('settings.rateLimit.memoryWarn', { defaultValue: 'Cluster mode with in-memory store: limits are per node. Use rate_limit.store=redis for cluster-wide limits.' })}
        />
      )}
      <Form form={form} layout="vertical" onFinish={saveSettings} disabled={!canUpdate}>
        <Space wrap align="center" style={{ marginBottom: 16 }}>
          <Form.Item name="enabled" label={t('settings.rateLimit.enabled', { defaultValue: 'Enable rate limiting' })} valuePropName="checked" style={{ marginBottom: 0 }}>
            <Switch />
          </Form.Item>
          <Text type="secondary">
            {t('settings.rateLimit.storeLabel', { defaultValue: 'Store' })}: {data?.store || 'memory'}
            {' · '}
            {t('settings.rateLimit.failOpen', { defaultValue: 'Fail open' })}: {String(data?.fail_open ?? true)}
          </Text>
        </Space>
        <Divider>{t('settings.rateLimit.defaults', { defaultValue: 'Default shared buckets' })}</Divider>
        <SharedBucketTable
          onResetSubject={(subjectType) => resetCounters({
            scope: 'subject',
            subject_type: subjectType,
            subject_id: '',
            rule_id: '',
          })}
        />
        <PermissionGuard permission="system:rate_limit:update">
          <Space style={{ marginTop: 12 }}>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={submitting}>{tCommon('save', { defaultValue: 'Save' })}</Button>
            <Button icon={<ReloadOutlined />} onClick={() => refresh()}>{tCommon('refresh', { defaultValue: 'Refresh' })}</Button>
            <Popconfirm
              title={t('settings.rateLimit.resetAllConfirm', { defaultValue: 'Reset every rate-limit and quota counter? Currently blocked clients will be allowed immediately.' })}
              onConfirm={() => resetCounters({
                scope: 'global',
                subject_type: 'anonymous',
                subject_id: '',
                rule_id: '',
              })}
            >
              <Button danger htmlType="button" icon={<UndoOutlined />}>
                {t('settings.rateLimit.resetAll', { defaultValue: 'Reset all counters' })}
              </Button>
            </Popconfirm>
          </Space>
        </PermissionGuard>
      </Form>
      <Divider>{t('settings.rateLimit.routeRules', { defaultValue: 'Route rules' })}</Divider>
      <Space style={{ marginBottom: 12 }}>
        <Input.Search
          allowClear
          placeholder={tCommon('search', { defaultValue: 'Search' })}
          onSearch={(value) => {
            setSearch(value);
            setPage((p) => ({ ...p, current: 1 }));
          }}
          style={{ width: 240 }}
        />
        <PermissionGuard permission="system:rate_limit:update">
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>{tCommon('create', { defaultValue: 'Create' })}</Button>
        </PermissionGuard>
        <Button icon={<ReloadOutlined />} onClick={() => refreshRules()}>{tCommon('refresh', { defaultValue: 'Refresh' })}</Button>
      </Space>
      <Table
        rowKey="id"
        loading={rulesLoading}
        columns={columns}
        dataSource={rules?.data || []}
        pagination={{
          current: rules?.current || page.current,
          pageSize: rules?.page_size || page.page_size,
          total: rules?.total || 0,
          onChange: (current, page_size) => setPage({ current, page_size }),
        }}
      />
      <Modal
        open={modalOpen}
        title={editing ? t('settings.rateLimit.editRule', { defaultValue: 'Edit rule' }) : t('settings.rateLimit.createRule', { defaultValue: 'Create rule' })}
        onCancel={() => {
          setModalOpen(false);
          setUserSearch('');
          setAccountSearch('');
        }}
        onOk={() => ruleForm.submit()}
        confirmLoading={ruleSaving}
        destroyOnHidden
      >
        <Form form={ruleForm} layout="vertical" onFinish={submitRule} disabled={!canUpdate}>
          <Form.Item name="subject_type" label={t('settings.rateLimit.subjectType', { defaultValue: 'Subject' })} rules={[{ required: true }]}>
            <Select
              options={subjectTypeOptions}
              onChange={() => {
                ruleForm.setFieldValue('subject_id', undefined);
                setUserSearch('');
                setAccountSearch('');
              }}
            />
          </Form.Item>
          <Form.Item
            name="subject_id"
            label={subjectType === 'anonymous'
              ? t('settings.rateLimit.subjectId', { defaultValue: 'Subject ID' })
              : t('settings.rateLimit.subjectName', { defaultValue: 'Subject' })}
            extra={t('settings.rateLimit.subjectIdHint', { defaultValue: 'Empty = all subjects of this type' })}
          >
            {subjectType === 'user' ? (
              <Select
                allowClear
                showSearch
                filterOption={false}
                placeholder={t('settings.rateLimit.selectUser', { defaultValue: 'Select a user' })}
                loading={usersLoading || userSearchLoading}
                options={userOptions}
                onSearch={setUserSearch}
                onOpenChange={(open) => { if (!open) setUserSearch(''); }}
              />
            ) : subjectType === 'service_account' ? (
              <Select
                allowClear
                showSearch
                filterOption={false}
                placeholder={t('settings.rateLimit.selectServiceAccount', { defaultValue: 'Select a service account' })}
                loading={accountsLoading || accountSearchLoading}
                options={accountOptions}
                onSearch={setAccountSearch}
                onOpenChange={(open) => { if (!open) setAccountSearch(''); }}
              />
            ) : (
              <Input placeholder={t('settings.rateLimit.subjectIdHint', { defaultValue: 'Empty = all subjects of this type' })} />
            )}
          </Form.Item>
          <Form.Item name="method" label={t('settings.rateLimit.method', { defaultValue: 'Method' })}>
            <Input placeholder="GET" />
          </Form.Item>
          <Form.Item name="path" label={t('settings.rateLimit.path', { defaultValue: 'Path' })} extra={t('settings.rateLimit.pathHint', { defaultValue: 'Gin full path, e.g. /api/ai/chat/sessions/:sessionId. Empty = shared bucket.' })}>
            <Input />
          </Form.Item>
          <Form.Item name="rate" label={t('settings.rateLimit.rate', { defaultValue: 'Rate' })} rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="period" label={t('settings.rateLimit.period', { defaultValue: 'Period' })}>
            <Input placeholder="1m" />
          </Form.Item>
          <Form.Item name="burst" label={t('settings.rateLimit.burst', { defaultValue: 'Burst' })}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="quota" label={t('settings.rateLimit.quota', { defaultValue: 'Daily quota' })}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="enabled"
            label={t('settings.rateLimit.enabled', { defaultValue: 'Enabled' })}
            valuePropName="checked"
            initialValue={true}
            extra={t('settings.rateLimit.enabledHint', { defaultValue: 'Off: this rule is ignored and the next layer applies.' })}
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Spin>
  );
};

export default RateLimitSettings;
