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

import React, { useEffect, useState, useMemo } from 'react';
import {
  App,
  Card,
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Tag,
  Tooltip,
  Typography,
  Row,
  Col,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  CheckCircleOutlined,
  StarOutlined,
  StarFilled,
  BugOutlined,
  CopyOutlined,
  TagsOutlined,
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'ahooks';
import { useNavigate } from 'react-router-dom';
import type { ColumnsType } from 'antd/es/table';
import api from '@/service/api';
import usePermission from '@/hooks/usePermission';
import { PermissionGuard } from '@/components/PermissionGuard';
import Actions from '@/components/Actions';
import { JsonSchemaConfigFormItem } from '@/components/JsonSchemaConfigForm';
import type { RJSFSchema, UiSchema } from '@rjsf/utils';

const { TextArea } = Input;

const AIModelJsonForm = ({ schema, uiSchema, name, provider, secretEditMode }: { schema: RJSFSchema, uiSchema: UiSchema, name: string, provider: string, secretEditMode?: boolean }) => {
  const { t } = useTranslation('ai', { keyPrefix: `models.${provider}.form` });
  return <JsonSchemaConfigFormItem
    name={name}
    schema={schema}
    uiSchema={uiSchema}
    secretEditMode={secretEditMode}
    t={t}
  />
}

interface AIModel {
  id: string;
  name: string;
  description: string;
  provider: API.AIModelProvider;
  config: Record<string, unknown>;
  status: 'enabled' | 'disabled';
  is_default: boolean;
  system_prompt?: string;
  auto_cache_breakpoint?: boolean;
  max_chat_tokens?: number;
  max_chat_iterations?: number;
  purposes?: string[];
  created_at: string;
  updated_at: string;
}

interface AIModelPurposeView {
  key: string;
  name: string;
  description: string;
  fallback: boolean;
  model_id: string;
  model_name: string;
  model_status: string;
  effective_model_id: string;
  using_fallback: boolean;
}

interface AIModelFormData {
  name: string;
  description?: string;
  provider: API.AIModelProvider;
  config?: Record<string, unknown>;
  is_default?: boolean;
  status?: 'enabled' | 'disabled';
  system_prompt?: string;
  auto_cache_breakpoint?: boolean;
  max_chat_tokens?: number;
  max_chat_iterations?: number;
}

const AIModelSettings: React.FC = () => {
  const { message, modal } = App.useApp();

  const { t } = useTranslation('ai');
  const { t: tCommon } = useTranslation('common');
  const navigate = useNavigate();
  const { hasPermission } = usePermission();
  const canUpdatePurpose = hasPermission('ai:models:update');
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [schemaReady, setSchemaReady] = useState(false);
  const [editingModel, setEditingModel] = useState<AIModel | null>(null);
  const [searchText, setSearchText] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const [purposeOpen, setPurposeOpen] = useState(false);
  const [purposeLoading, setPurposeLoading] = useState(false);
  const [purposeSaving, setPurposeSaving] = useState(false);
  const [purposeRows, setPurposeRows] = useState<AIModelPurposeView[]>([]);
  const [purposeDraft, setPurposeDraft] = useState<Record<string, string>>({});
  const [purposeInitial, setPurposeInitial] = useState<Record<string, string>>({});
  const [assignModels, setAssignModels] = useState<AIModel[]>([]);
  // Fetch AI type definitions
  const { loading: typeDefinitionsLoading, data: typeDefinitions } = useRequest(
    () => api.ai.getAiTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (error) => {
        message.error(t('models.fetchTypeDefinitionsFailed', { defaultValue: 'Failed to fetch AI type definitions' }));
        console.error('Failed to fetch AI type definitions:', error);
      },
    }
  );

  // Get current selected provider definition
  const currentProviderDefinition = useMemo(() => {
    return typeDefinitions?.find((td) => td.provider === selectedProvider);
  }, [typeDefinitions, selectedProvider]);

  // Fetch AI models
  const { loading, data, refresh } = useRequest(
    () => api.ai.listAiModels({ current: 1, page_size: 100, search: searchText }),
    {
      refreshDeps: [searchText],
      onError: (error) => {
        message.error(t('models.fetchFailed', { defaultValue: 'Failed to fetch AI models' }));
        console.error('Failed to fetch AI models:', error);
      },
    }
  );

  // Create AI model
  const { loading: creating, run: createModel } = useRequest(
    ({ config, ...data }: AIModelFormData) => api.ai.createAiModel({ config: config ?? {}, ...data }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('models.createSuccess', { defaultValue: 'AI model created successfully' }));
        setIsModalVisible(false);
        refresh();
      },
      onError: (error) => {
        message.error(t('models.createFailed', { defaultValue: 'Failed to create AI model' }));
        console.error('Failed to create AI model:', error);
      },
    }
  );

  // Update AI model
  const { loading: updating, run: updateModel } = useRequest(
    ({ id, data }: { id: string; data: AIModelFormData }) => api.ai.updateAiModel({ id }, data),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('models.updateSuccess', { defaultValue: 'AI model updated successfully' }));
        setIsModalVisible(false);
        refresh();
      },
      onError: (error) => {
        message.error(t('models.updateFailed', { defaultValue: 'Failed to update AI model' }));
        console.error('Failed to update AI model:', error);
      },
    }
  );

  // Delete AI model
  const { runAsync: deleteModel } = useRequest(
    (id: string) => api.ai.deleteAiModel({ id }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('models.deleteSuccess', { defaultValue: 'AI model deleted successfully' }));
        refresh();
      },
      onError: (error) => {
        message.error(t('models.deleteFailed', { defaultValue: 'Failed to delete AI model' }));
        console.error('Failed to delete AI model:', error);
      },
    }
  );

  // Test AI model
  const { runAsync: testModel } = useRequest(
    (id: string) => api.ai.testAiModel({ id }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('models.testSuccess', { defaultValue: 'AI model connection test successful' }));
      },
      onError: (error) => {
        message.error(t('models.testFailedDetail', {
          defaultValue: 'AI model connection test failed: {{error}}',
          error: error.message,
        }));
        console.error('Failed to test AI model:', error);
      },
    }
  );

  const { loading: testingConfig, runAsync: testModelConfig } = useRequest(
    (values: AIModelFormData) => api.ai.testAiModelConfig({
      id: editingModel?.id || '',
      provider: values.provider,
      config: values.config ?? {},
    }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('models.testSuccess', { defaultValue: 'AI model connection test successful' }));
      },
      onError: (error) => {
        message.error(t('models.testFailedDetail', {
          defaultValue: 'AI model connection test failed: {{error}}',
          error: error.message,
        }));
        console.error('Failed to test AI model config:', error);
      },
    }
  );

  const handleTestConnection = async () => {
    try {
      const values = await form.validateFields() as AIModelFormData;
      await testModelConfig(values);
    } catch (error) {
      if (error && typeof error === 'object' && 'errorFields' in error) {
        return;
      }
    }
  };

  // Set default AI model
  const { runAsync: setDefaultModel } = useRequest(
    (id: string) => api.ai.setDefaultAiModel({ id }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('models.setDefaultSuccess', { defaultValue: 'Default AI model set successfully' }));
        refresh();
      },
      onError: (error) => {
        message.error(t('models.setDefaultFailed', { defaultValue: 'Failed to set default AI model' }));
        console.error('Failed to set default AI model:', error);
      },
    }
  );

  const purposeDirty = purposeRows.some(
    (row) => (purposeDraft[row.key] ?? '') !== (purposeInitial[row.key] ?? ''),
  );

  const purposeLabel = (key: string, fallback?: string) =>
    t(`models.purposes.${key}.label`, { defaultValue: fallback || key });

  const openPurposeModal = async () => {
    setPurposeOpen(true);
    setPurposeLoading(true);
    try {
      const [rows, models] = await Promise.all([
        api.ai.listAiModelPurposes() as Promise<AIModelPurposeView[]>,
        api.ai.listAiModels({ current: 1, page_size: 100, search: '' }),
      ]);
      const initial: Record<string, string> = {};
      for (const row of rows) {
        initial[row.key] = row.model_id ?? '';
      }
      setPurposeRows(rows);
      setPurposeInitial(initial);
      setPurposeDraft(initial);
      setAssignModels((models.data ?? []) as AIModel[]);
    } catch (error) {
      message.error(t('models.purposeFetchFailed', { defaultValue: 'Failed to load purpose assignments' }));
      console.error('Failed to load purpose assignments:', error);
      setPurposeOpen(false);
    } finally {
      setPurposeLoading(false);
    }
  };

  const closePurposeModal = () => {
    if (purposeSaving) {
      return;
    }
    setPurposeOpen(false);
  };

  const savePurposes = async () => {
    const changed = purposeRows.filter(
      (row) => (purposeDraft[row.key] ?? '') !== (purposeInitial[row.key] ?? ''),
    );
    if (changed.length === 0) {
      setPurposeOpen(false);
      return;
    }
    setPurposeSaving(true);
    try {
      for (const row of changed) {
        await api.ai.setAiModelPurpose({ purpose: row.key }, { model_id: purposeDraft[row.key] ?? '' });
      }
      message.success(t('models.purposeSaveSuccess', { defaultValue: 'Purpose assignments saved' }));
      setPurposeOpen(false);
      refresh();
    } catch (error) {
      message.error(t('models.purposeSaveFailed', { defaultValue: 'Failed to save purpose assignments' }));
      console.error('Failed to save purpose assignments:', error);
      refresh();
    } finally {
      setPurposeSaving(false);
    }
  };

  const handleDelete = (record: AIModel) => {
    const purposes = record.purposes ?? [];
    if (purposes.length > 0) {
      modal.warning({
        title: t('models.deleteBlockedTitle', { defaultValue: 'This model cannot be deleted' }),
        content: t('models.deletePurposeConfirm', {
          defaultValue: 'This model is used for: {{purposes}}. Unassign those purposes before deleting it.',
          purposes: purposes.map((key) => purposeLabel(key)).join(', '),
        }),
      });
      return;
    }
    deleteModel(record.id);
  };

  const closeEditor = () => {
    setIsModalVisible(false);
  };

  const handleEditorAfterClose = () => {
    setSchemaReady(false);
    window.setTimeout(() => {
      form.resetFields();
      setEditingModel(null);
      setSelectedProvider('');
    }, 0);
  };

  useEffect(() => {
    if (!isModalVisible) {
      return;
    }
    const timer = window.setTimeout(() => setSchemaReady(true), 0);
    return () => window.clearTimeout(timer);
  }, [isModalVisible]);

  const handleCreate = () => {
    setEditingModel(null);
    setSelectedProvider('');
    setSchemaReady(false);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: AIModel) => {
    setEditingModel(record);
    setSelectedProvider(record.provider);
    setSchemaReady(false);
    const config = record.config || {};
    const formData: AIModelFormData = {
      name: record.name,
      description: record.description,
      provider: record.provider,
      is_default: record.is_default,
      config: config, // Spread config fields to form
      status: record.status,
      system_prompt: record.system_prompt ?? '',
      auto_cache_breakpoint: record.auto_cache_breakpoint ?? true,
      max_chat_tokens: record.max_chat_tokens ?? 0,
      max_chat_iterations: record.max_chat_iterations ?? 0,
    };
    form.setFieldsValue(formData);
    setIsModalVisible(true);
  };

  const handleClone = async (record: AIModel) => {
    setEditingModel(null);
    setSelectedProvider(record.provider);
    setSchemaReady(false);
    form.resetFields();
    try {
      const m = (await api.ai.getAiModel({ id: record.id })) as AIModel;
      const cfg = { ...(m.config || {}) };
      if ('api_key' in cfg) {
        cfg.api_key = '';
      }
      form.setFieldsValue({
        name: `${m.name} (copy)`,
        description: m.description,
        provider: m.provider,
        config: cfg,
        is_default: false,
        status: 'enabled' as const,
        system_prompt: m.system_prompt ?? '',
        auto_cache_breakpoint: m.auto_cache_breakpoint ?? true,
        max_chat_tokens: m.max_chat_tokens ?? 0,
        max_chat_iterations: m.max_chat_iterations ?? 0,
      });
      setIsModalVisible(true);
    } catch {
      message.error(t('models.cloneLoadFailed', { defaultValue: 'Failed to load model for clone' }));
    }
  };

  const handleProviderChange = (provider: string) => {
    setSelectedProvider(provider);
    // Reset config fields when provider changes

    form.setFieldValue('config', undefined);
  };

  const handleSubmit = (values: AIModelFormData) => {
    const config: Record<string, unknown> = values.config ?? {};

    const submitData: AIModelFormData = {
      name: values.name,
      description: values.description,
      provider: values.provider,
      config,
      is_default: values.is_default,
      status: values.status,
      system_prompt: values.system_prompt ?? '',
      auto_cache_breakpoint: values.auto_cache_breakpoint ?? true,
      max_chat_tokens: values.max_chat_tokens ?? 0,
      max_chat_iterations: values.max_chat_iterations ?? 0,
    };

    if (editingModel) {
      updateModel({ id: editingModel.id, data: submitData });
    } else {
      createModel(submitData);
    }
  };



  const columns: ColumnsType<AIModel> = [
    {
      title: t('models.name', { defaultValue: 'Name' }),
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <Space>
          <span>{text}</span>
          {record.is_default && (
            <Tooltip title={t('models.defaultModel', { defaultValue: 'Default Model' })}>
              <StarFilled style={{ color: '#faad14' }} />
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: t('models.provider', { defaultValue: 'Provider' }),
      dataIndex: 'provider',
      key: 'provider',
      render: (text) => <Tag color="blue">{text.toUpperCase()}</Tag>,
    },
    {
      title: t('models.purposesColumn', { defaultValue: 'Purposes' }),
      dataIndex: 'purposes',
      key: 'purposes',
      render: (purposes?: string[]) => (
        <Space size={[4, 4]} wrap>
          {(purposes ?? []).map((key) => (
            <Tag key={key}>{purposeLabel(key)}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: t('models.status', { defaultValue: 'Status' }),
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'enabled' ? 'green' : 'red'}>
          {status === 'enabled' ? tCommon('enabled', { defaultValue: 'Enabled' }) : tCommon('disabled', { defaultValue: 'Disabled' })}
        </Tag>
      ),
    },
    {
      title: tCommon('actions', { defaultValue: 'Actions' }),
      key: 'actions',
      width: 200,
      render: (_, record) => {
        return <Actions actions={[
          {
            key: 'test',
            permission: 'ai:models:test',
            icon: <CheckCircleOutlined />,
            tooltip: t('models.test', { defaultValue: 'Test Connection' }),
            onClick: async () => testModel(record.id),
          },
          {
            key: 'setDefault',
            permission: 'ai:models:update',
            icon: <StarOutlined />,
            disabled: record.is_default,
            tooltip: t('models.setDefault', { defaultValue: 'Set as Default' }),
            onClick: async () => setDefaultModel(record.id),
          },
          {
            key: 'update',
            permission: 'ai:models:update',
            icon: <EditOutlined />,
            tooltip: t('models.editTooltip', { defaultValue: 'Edit model' }),
            onClick: async () => handleEdit(record),
          },
          {
            key: 'clone',
            permission: 'ai:models:create',
            icon: <CopyOutlined />,
            tooltip: t('models.cloneTooltip', { defaultValue: 'Clone as new model (re-enter API key if needed)' }),
            onClick: async () => handleClone(record),
          },
          {
            key: 'delete',
            permission: 'ai:models:delete',
            icon: <DeleteOutlined />,
            tooltip: t('models.deleteTooltip', { defaultValue: 'Delete model' }),
            onClick: async () => handleDelete(record),
            danger: true,
          },
        ]} key="actions" />
      },
    },
  ];

  const defaultAssignModel = assignModels.find((item) => item.is_default && item.status === 'enabled');
  const purposeColumns: ColumnsType<AIModelPurposeView> = [
    {
      title: t('models.purpose', { defaultValue: 'Purpose' }),
      dataIndex: 'key',
      width: 140,
      render: (key: string, row) => purposeLabel(key, row.name),
    },
    {
      title: t('models.purposeDescription', { defaultValue: 'Description' }),
      dataIndex: 'description',
      render: (description: string, row) => t(`models.purposes.${row.key}.description`, { defaultValue: description }),
    },
    {
      title: t('models.purposeModel', { defaultValue: 'Model' }),
      key: 'model',
      width: 280,
      render: (_, row) => {
        const selectedId = purposeDraft[row.key] ?? '';
        const known = assignModels.some((item) => item.id === selectedId);
        const options = assignModels
          .filter((item) => item.status === 'enabled' || item.id === selectedId)
          .map((item) => ({
            label: item.name,
            value: item.id,
            disabled: item.status !== 'enabled',
          }));
        if (selectedId && !known) {
          options.push({
            label: row.model_name || selectedId,
            value: selectedId,
            disabled: true,
          });
        }
        const selected = assignModels.find((item) => item.id === selectedId);
        const disabledBound = !!selectedId && (
          selected?.status === 'disabled' || (!selected && row.model_status === 'disabled' && selectedId === row.model_id)
        );
        return (
          <div>
            <Select
              allowClear
              style={{ width: '100%' }}
              disabled={!canUpdatePurpose}
              placeholder={defaultAssignModel
                ? t('models.purposePlaceholder', { defaultValue: 'Default: {{name}}', name: defaultAssignModel.name })
                : t('models.purposeNoDefault', { defaultValue: 'Use the default model' })}
              value={selectedId || undefined}
              options={options}
              onChange={(value) => {
                setPurposeDraft((prev) => ({ ...prev, [row.key]: value ?? '' }));
              }}
            />
            {disabledBound && (
              <Typography.Text type="warning">
                {t('models.purposeDisabledFallback', {
                  defaultValue: 'This model is disabled. The purpose is using the default model.',
                })}
              </Typography.Text>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div>
      {/* Search and Actions */}
      <Card style={{ marginBottom: 16 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Input.Search
              placeholder={t('models.searchPlaceholder', { defaultValue: 'Search AI models...' })}
              style={{ width: 300 }}
              onSearch={(value) => setSearchText(value)}
              allowClear
            />
          </Col>
          <Col>
            <Space>
              <PermissionGuard permission="ai:trace:manage">
                <Button
                  icon={<BugOutlined />}
                  onClick={() => navigate('/system/settings/ai-trace')}
                >
                  {t('trace.debug', { defaultValue: 'Debug' })}
                </Button>
              </PermissionGuard>
              <Button
                icon={<TagsOutlined />}
                onClick={openPurposeModal}
              >
                {t('models.assignPurposes', { defaultValue: 'Assign purposes' })}
              </Button>
              <Button
                icon={<ReloadOutlined />}
                onClick={refresh}
                loading={loading}
              >
                {tCommon('refresh', { defaultValue: 'Refresh' })}
              </Button>
              <PermissionGuard permission="ai:models:create">
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleCreate}
                >
                  {t('models.create', { defaultValue: 'Create AI Model' })}
                </Button>
              </PermissionGuard>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* AI Models Table */}
      <Card>
        <Table<AIModel>
          columns={columns}
          dataSource={data?.data || []}
          loading={loading}
          rowKey="id"
          pagination={{
            total: data?.total || 0,
            current: data?.current || 1,
            pageSize: data?.page_size || 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              tCommon('pagination.total', {
                defaultValue: `${range[0]}-${range[1]} of ${total} items`,
                start: range[0],
                end: range[1],
                total,
              }),
          }}
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={editingModel ? t('models.edit', { defaultValue: 'Edit AI Model' }) : t('models.create', { defaultValue: 'Create AI Model' })}
        open={isModalVisible}
        loading={!schemaReady}
        destroyOnHidden
        afterClose={handleEditorAfterClose}
        onCancel={closeEditor}
        footer={null}
        width={currentProviderDefinition?.ui_schema?.['ui:width'] || 600}
        getContainer=".site-layout"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete='off'
        >
          <div style={{ maxHeight: 'calc(100vh - 300px)', overflowY: 'auto', overflowX: 'hidden' }}>
            <Form.Item
              name="name"
              label={t('models.name', { defaultValue: 'Name' })}
              rules={[{ required: true, message: t('models.nameRequired', { defaultValue: 'Please enter model name' }) }]}
            >
              <Input placeholder={t('models.namePlaceholder', { defaultValue: 'Enter model name' })} />
            </Form.Item>

            <Form.Item
              name="description"
              label={t('models.description', { defaultValue: 'Description' })}
            >
              <TextArea
                rows={3}
                placeholder={t('models.descriptionPlaceholder', { defaultValue: 'Enter model description' })}
              />
            </Form.Item>

            <Form.Item
              name="provider"
              label={t('models.provider', { defaultValue: 'Provider' })}
              rules={[{ required: true, message: t('models.providerRequired', { defaultValue: 'Please select provider' }) }]}
            >
              <Select
                loading={typeDefinitionsLoading}
                placeholder={t('models.providerPlaceholder', { defaultValue: 'Select provider' })}
                onChange={handleProviderChange}
                value={selectedProvider}
                options={typeDefinitions?.map((typeDefinition) => ({
                  label: typeDefinition.name,
                  value: typeDefinition.provider,
                }))}
              />
            </Form.Item>

            {currentProviderDefinition && (
              <AIModelJsonForm
                name="config"
                schema={currentProviderDefinition.config_schema as unknown as RJSFSchema}
                uiSchema={currentProviderDefinition.ui_schema as UiSchema}
                provider={selectedProvider}
                secretEditMode={!!editingModel}
              />
            )}
            <Form.Item
              name="system_prompt"
              label={t('models.systemPrompt', { defaultValue: 'System Prompt' })}
              tooltip={t('models.systemPromptHelp', {
                defaultValue: 'Optional system prompt prepended to every conversation for this model.',
              })}
            >
              <TextArea
                rows={4}
                placeholder={t('models.systemPromptPlaceholder', {
                  defaultValue: 'Enter system prompt (optional)',
                })}
              />
            </Form.Item>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="max_chat_tokens"
                  label={t('models.maxChatTokens', { defaultValue: 'Max chat tokens (context / summarization)' })}
                  tooltip={t('models.maxChatTokensHelp', {
                    defaultValue: '0 uses provider config max_tokens only. Positive value sets WithChatMaxTokens for this model.',
                  })}
                >
                  <InputNumber min={0} style={{ width: '100%' }} placeholder="0" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="max_chat_iterations"
                  label={t('models.maxChatIterations', { defaultValue: 'Max chat iterations (tool rounds)' })}
                  tooltip={t('models.maxChatIterationsHelp', {
                    defaultValue: '0 uses default. Positive value caps tool-call iterations for this model.',
                  })}
                >
                  <InputNumber min={0} style={{ width: '100%' }} placeholder="0" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="auto_cache_breakpoint"
              valuePropName="checked"
              initialValue={true}
              label={t('models.autoCacheBreakpoint', { defaultValue: 'Automatically add cache breakpoint' })}
              tooltip={t('models.autoCacheBreakpointHelp', {
                defaultValue: 'Insert a prompt-cache breakpoint after this model\'s system prompt. Ignored when the model does not support it.',
              })}
            >
              <Switch />
            </Form.Item>
            <Form.Item
              name="is_default"
              valuePropName="checked"
              label={t('models.setAsDefault', { defaultValue: 'Set as default model' })}
            >
              <Switch />
            </Form.Item>
            <Form.Item hidden name="status" label={t('models.status', { defaultValue: 'Status' })}>
              <Input />
            </Form.Item>
          </div>
          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={creating || updating}
              >
                {editingModel ? tCommon('update', { defaultValue: 'Update' }) : tCommon('create', { defaultValue: 'Create' })}
              </Button>
              <Button
                htmlType="button"
                icon={<CheckCircleOutlined />}
                loading={testingConfig}
                onClick={handleTestConnection}
              >
                {t('models.test', { defaultValue: 'Test Connection' })}
              </Button>
              <Button onClick={closeEditor}>
                {tCommon('cancel', { defaultValue: 'Cancel' })}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        getContainer=".site-layout"
        title={t('models.assignPurposesTitle', { defaultValue: 'Assign purposes' })}
        open={purposeOpen}
        onCancel={closePurposeModal}
        width={760}
        destroyOnHidden
        footer={[
          <Button key="cancel" onClick={closePurposeModal} disabled={purposeSaving}>
            {tCommon('cancel', { defaultValue: 'Cancel' })}
          </Button>,
          canUpdatePurpose ? (
            <Button
              key="ok"
              type="primary"
              loading={purposeSaving}
              disabled={!purposeDirty || purposeLoading}
              onClick={savePurposes}
            >
              {tCommon('ok', { defaultValue: 'OK' })}
            </Button>
          ) : null,
        ]}
      >
        <Typography.Paragraph type="secondary">
          {t('models.assignPurposesHelp', {
            defaultValue: 'Leave a purpose empty to use the default model. Only changed rows are saved.',
          })}
        </Typography.Paragraph>
        <Table<AIModelPurposeView>
          columns={purposeColumns}
          dataSource={purposeRows}
          loading={purposeLoading}
          rowKey="key"
          pagination={false}
        />
      </Modal>
    </div>
  );
};

export default AIModelSettings;
