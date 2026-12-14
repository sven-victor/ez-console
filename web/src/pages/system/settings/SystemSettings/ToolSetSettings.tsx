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

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  App,
  Card,
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  Tag,
  Row,
  Col,
  Switch,
  Radio,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  SettingOutlined,
  ToolOutlined,
  ThunderboltOutlined,
  BugOutlined,
} from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'ahooks';
import type { ColumnsType } from 'antd/es/table';
import api from '@/service/api';
import Actions from '@/components/Actions';
import { PermissionGuard } from '@/components/PermissionGuard';
import { JsonSchemaConfigFormItem } from '@/components/JsonSchemaConfigForm';
import type { RJSFSchema, UiSchema } from '@rjsf/utils';

const { TextArea } = Input;

interface ToolSet {
  id: string;
  name: string;
  description: string;
  type: API.ToolSetType | string;
  config?: Record<string, unknown>;
  status: 'enabled' | 'disabled';
  is_preset?: boolean;
  preset_key?: string;
  created_at: string;
  updated_at: string;
}

interface ToolSetFormData {
  name: string;
  description?: string;
  type: API.ToolSetType | string;
  config?: Record<string, unknown>;
}

const ToolSetJsonForm = ({ schema, uiSchema, name, type, secretEditMode, recordId }: { schema: RJSFSchema, uiSchema: UiSchema, name: string, type: string, secretEditMode?: boolean, recordId?: string }) => {
  const { t } = useTranslation('system', { keyPrefix: `settings.toolsets.${type}.form` });
  return <JsonSchemaConfigFormItem
    name={name}
    schema={schema}
    uiSchema={uiSchema}
    secretEditMode={secretEditMode}
    recordId={recordId}
    t={t}
  />
}

const ToolSetSettings: React.FC = () => {
  const { message } = App.useApp();

  const { t } = useTranslation('system');
  const { t: tCommon } = useTranslation('common');

  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [schemaReady, setSchemaReady] = useState(false);
  const [editingToolSet, setEditingToolSet] = useState<ToolSet | null>(null);
  const [searchText, setSearchText] = useState('');
  const [configModalVisible, setConfigModalVisible] = useState(false);
  const [selectedConfig, setSelectedConfig] = useState<Record<string, unknown> | null>(null);
  const [selectedType, setSelectedType] = useState<string>('');
  const [toolsModalVisible, setToolsModalVisible] = useState(false);
  const [selectedTools, setSelectedTools] = useState<API.Tool[]>([]);
  const [toolSetType, setToolSetType] = useState<string>();
  // 'user' hides built-in (preset) toolsets; 'all' shows everything. Defaults to user toolsets.
  const [toolSetScope, setToolSetScope] = useState<'user' | 'all'>('user');
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  // Fetch toolsets
  const { loading, data, refresh } = useRequest(
    () => api.system.listToolSets({
      current: 1,
      page_size: 100,
      search: searchText,
      type: toolSetType,
      is_preset: toolSetScope === 'user' ? false : undefined,
    }),
    {
      refreshDeps: [searchText, toolSetType, toolSetScope],
      onError: (error) => {
        message.error(t('settings.toolsets.fetchFailed', { defaultValue: 'Failed to fetch toolsets' }));
        console.error('Failed to fetch toolsets:', error);
      },
    }
  );

  const { loading: typeDefinitionsLoading, data: typeDefinitions } = useRequest(
    () => api.system.getToolSetTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (error) => {
        message.error(t('settings.toolsets.fetchTypeDefinitionsFailed', { defaultValue: 'Failed to fetch toolset type definitions' }));
        console.error('Failed to fetch toolset type definitions:', error);
      },
    }
  );

  // Get current selected type definition
  const currentTypeDefinition = useMemo(() => {
    return typeDefinitions?.find((td) => td.tool_set_type === selectedType);
  }, [typeDefinitions, selectedType]);

  const creatableTypeDefinitions = useMemo(() => {
    return (typeDefinitions ?? []).filter(
      (td) => td.allow_manual_create || td.tool_set_type === editingToolSet?.type,
    );
  }, [typeDefinitions, editingToolSet]);

  // Create toolset
  const { loading: creating, run: createToolSet } = useRequest(
    (data: ToolSetFormData) => api.system.createToolSet({
      ...data,
      type: data.type as API.ToolSetType
    }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('settings.toolsets.createSuccess', { defaultValue: 'toolset created successfully' }));
        setIsModalVisible(false);
        refresh();
      },
      onError: (error) => {
        message.error(t('settings.toolsets.createFailed', { defaultValue: 'Failed to create toolset' }));
        console.error('Failed to create toolset:', error);
      },
    }
  );

  // Update toolset
  const { loading: updating, run: updateToolSet } = useRequest(
    ({ id, data }: { id: string; data: ToolSetFormData }) => api.system.updateToolSet({ id }, {
      ...data,
      type: data.type as API.ToolSetType
    }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('settings.toolsets.updateSuccess', { defaultValue: 'toolset updated successfully' }));
        setIsModalVisible(false);
        refresh();
      },
      onError: (error) => {
        message.error(t('settings.toolsets.updateFailed', { defaultValue: 'Failed to update toolset' }));
        console.error('Failed to update toolset:', error);
      },
    }
  );

  // Delete toolset
  const { run: deleteToolSet } = useRequest(
    (id: string) => api.system.deleteToolSet({ id }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('settings.toolsets.deleteSuccess', { defaultValue: 'toolset deleted successfully' }));
        refresh();
      },
      onError: (error) => {
        message.error(t('settings.toolsets.deleteFailed', { defaultValue: 'Failed to delete toolset' }));
        console.error('Failed to delete toolset:', error);
      },
    }
  );

  // Test toolset
  const { runAsync: testToolSet } = useRequest(
    (id: string) => api.system.testToolSet({ id }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('settings.toolsets.testSuccess', { defaultValue: 'toolset connection test successful' }));
      },
      onError: (error) => {
        message.error(t('settings.toolsets.testFailedDetail', {
          defaultValue: 'Toolset connection test failed: {{error}}',
          error: error.message,
        }));
        console.error('Failed to test toolset:', error);
      },
    }
  );

  const { loading: testingConfig, runAsync: testToolSetConfig } = useRequest(
    (values: ToolSetFormData) => api.system.testToolSetConfig({
      id: editingToolSet?.id || '',
      type: values.type as API.ToolSetType,
      config: values.config ?? {},
    }),
    {
      manual: true,
      onSuccess: () => {
        message.success(t('settings.toolsets.testSuccess', { defaultValue: 'toolset connection test successful' }));
      },
      onError: (error) => {
        message.error(t('settings.toolsets.testFailedDetail', {
          defaultValue: 'Toolset connection test failed: {{error}}',
          error: error.message,
        }));
        console.error('Failed to test toolset config:', error);
      },
    }
  );

  const handleTestConnection = async () => {
    try {
      const values = await form.validateFields() as ToolSetFormData;
      await testToolSetConfig(values);
    } catch (error) {
      if (error && typeof error === 'object' && 'errorFields' in error) {
        return;
      }
    }
  };

  // Get toolset tools
  const { loading: loadingTools, runAsync: fetchTools } = useRequest(
    (id: string) => api.system.getToolSetTools({ id }),
    {
      manual: true,
      onSuccess: (response) => {
        setSelectedTools(response || []);
        setToolsModalVisible(true);
      },
      onError: (error) => {
        message.error(t('settings.toolsets.fetchToolsFailed', { defaultValue: 'Failed to fetch tools' }));
        console.error('Failed to fetch tools:', error);
      },
    }
  );

  const handleToolSetStatusChange = useCallback(
    async (record: ToolSet, enabled: boolean) => {
      setStatusUpdatingId(record.id);
      try {
        await api.system.updateToolSetStatus(
          { id: record.id },
          { status: enabled ? 'enabled' : 'disabled' },
        );
        message.success(t('settings.toolsets.statusUpdateSuccess', { defaultValue: 'Status updated successfully' }));
        refresh();
      } catch (error) {
        message.error(t('settings.toolsets.statusUpdateFailed', { defaultValue: 'Failed to update status' }));
        console.error('Failed to update status:', error);
      } finally {
        setStatusUpdatingId(null);
      }
    },
    [t, refresh],
  );

  const closeEditor = () => {
    setIsModalVisible(false);
  };

  const handleEditorAfterClose = () => {
    setSchemaReady(false);
    window.setTimeout(() => {
      form.resetFields();
      setEditingToolSet(null);
      setSelectedType('');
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
    setEditingToolSet(null);
    setSelectedType('');
    setSchemaReady(false);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: ToolSet) => {
    setEditingToolSet(record);
    setSelectedType(record.type);
    setSchemaReady(false);
    form.setFieldsValue({ ...record });
    setIsModalVisible(true);
  };

  const handleTypeChange = (value: string) => {
    setSelectedType(value);
    form.setFieldValue('config', {});
  };

  const handleSubmit = (values: ToolSetFormData) => {
    if (editingToolSet) {
      updateToolSet({ id: editingToolSet.id, data: values });
    } else {
      createToolSet(values);
    }
  };

  const handleDelete = (id: string) => {
    deleteToolSet(id);
  };


  const handleViewConfig = (config: Record<string, unknown>) => {
    setSelectedConfig(config);
    setConfigModalVisible(true);
  };

  const columns: ColumnsType<ToolSet> = [
    {
      title: t('settings.toolsets.name', { defaultValue: 'Name' }),
      dataIndex: 'name',
      key: 'name',
      ellipsis: true,
      render: (name: string, record) => (
        <Space size={8} wrap>
          <span>{name}</span>
          {record.is_preset ? (
            <Tag color="default">{t('settings.toolsets.presetTag', { defaultValue: 'Preset' })}</Tag>
          ) : null}
        </Space>
      ),
    },
    {
      title: t('settings.toolsets.type', { defaultValue: 'Type' }),
      dataIndex: 'type',
      key: 'type',
      render: (text) => <Tag color="blue">{text.toUpperCase()}</Tag>,
    },
    {
      title: t('settings.toolsets.status', { defaultValue: 'Status' }),
      key: 'status',
      width: 120,
      render: (_, record) => {
        const enabled = record.status === 'enabled';
        return (
          <PermissionGuard
            permission="system:toolsets:update"
            fallback={
              <Tag color={enabled ? 'green' : 'red'}>
                {enabled ? tCommon('enabled', { defaultValue: 'Enabled' }) : tCommon('disabled', { defaultValue: 'Disabled' })}
              </Tag>
            }
          >
            <Tooltip
              title={
                enabled
                  ? t('settings.toolsets.tooltipDisableToolSet', { defaultValue: 'Disable this toolset' })
                  : t('settings.toolsets.tooltipEnableToolSet', { defaultValue: 'Enable this toolset' })
              }
            >
              <span>
                <Switch
                  size="small"
                  checked={enabled}
                  loading={statusUpdatingId === record.id}
                  onChange={(checked) => void handleToolSetStatusChange(record, checked)}
                />
              </span>
            </Tooltip>
          </PermissionGuard>
        );
      },
    },
    {
      title: tCommon('actions', { defaultValue: 'Actions' }),
      key: 'actions',
      width: 200,
      render: (_, record) => {
        return <Actions key='actions' actions={[
          {
            key: 'debug',
            permission: 'system:toolsets:test',
            tooltip: t('settings.toolsets.debug', { defaultValue: 'Debug Tool' }),
            icon: <BugOutlined />,
            disabled: record.status !== 'enabled',
            onClick: async () => navigate(`/system/settings/toolsets/${record.id}/debug`),
          },
          {
            key: 'test',
            permission: 'system:toolsets:test',
            tooltip: t('settings.toolsets.test', { defaultValue: 'Test Connection' }),
            icon: <ThunderboltOutlined />,
            disabled: record.status !== 'enabled',
            onClick: async () => testToolSet(record.id),
          },
          {
            key: 'viewTools',
            icon: <ToolOutlined />,
            permission: 'system:toolsets:view',
            disabled: record.status !== 'enabled',
            tooltip: t('settings.toolsets.viewTools', { defaultValue: 'View Tools' }),
            onClick: async () => fetchTools(record.id),
          },
          {
            key: 'viewConfig',
            icon: <SettingOutlined />,
            permission: 'system:toolsets:view',
            tooltip: t('settings.toolsets.viewConfig', { defaultValue: 'View Configuration' }),
            onClick: async () => handleViewConfig(record.config!),
            disabled: !record.config,
          },
          {
            key: 'edit',
            permission: 'system:toolsets:update',
            tooltip: record.is_preset
              ? t('settings.toolsets.presetDisabledEdit', {
                defaultValue: 'Built-in toolsets cannot be edited here.',
              })
              : t('settings.toolsets.edit', { defaultValue: 'Edit' }),
            icon: <EditOutlined />,
            onClick: async () => handleEdit(record),
            disabled: !!record.is_preset,
          },
          {
            key: 'delete',
            icon: <DeleteOutlined />,
            permission: 'system:toolsets:delete',
            tooltip: record.is_preset
              ? t('settings.toolsets.presetDisabledDelete', {
                defaultValue: 'Built-in toolsets cannot be deleted.',
              })
              : tCommon('delete', { defaultValue: 'Delete' }),
            onClick: async () => handleDelete(record.id),
            danger: true,
            disabled: !!record.is_preset,
            confirm: record.is_preset
              ? undefined
              : {
                title: t('settings.toolsets.deleteConfirm', { defaultValue: 'Are you sure you want to delete this toolset?' }),
                onConfirm: async () => handleDelete(record.id),
                okText: tCommon('confirm', { defaultValue: 'Confirm' }),
                cancelText: tCommon('cancel', { defaultValue: 'Cancel' }),
              },
          }
        ]
        } />
      },
    },
  ];

  return (
    <div>
      {/* Search and Actions */}
      <Card style={{ marginBottom: 16 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Space>
              <Input.Search
                placeholder={t('settings.toolsets.searchPlaceholder', { defaultValue: 'Search toolsets...' })}
                style={{ width: 300 }}
                onSearch={(value) => setSearchText(value)}
                allowClear
              />
              <Select
                placeholder={t('settings.toolsets.typePlaceholder', { defaultValue: 'Select type' })}
                value={toolSetType}
                onChange={(value) => setToolSetType(value)}
                options={typeDefinitions?.map((typeDefinition) => ({
                  label: typeDefinition.name,
                  value: typeDefinition.tool_set_type,
                }))}
                style={{ minWidth: 200 }}
                allowClear
                showSearch
              >
                <Select.Option value="">All</Select.Option>
                {typeDefinitions?.map((typeDefinition) => (
                  <Select.Option key={typeDefinition.tool_set_type} value={typeDefinition.tool_set_type}>
                    {typeDefinition.name}
                  </Select.Option>
                ))}
              </Select>
              <Radio.Group
                optionType="button"
                value={toolSetScope}
                onChange={(e) => setToolSetScope(e.target.value as 'user' | 'all')}
                options={[
                  { value: 'user', label: t('settings.toolsets.scopeUser', { defaultValue: 'User toolsets' }) },
                  { value: 'all', label: t('settings.toolsets.scopeAll', { defaultValue: 'All toolsets' }) },
                ]}
              />
            </Space>
          </Col>
          <Col>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={refresh}
                loading={loading}
              >
                {tCommon('refresh', { defaultValue: 'Refresh' })}
              </Button>
              <PermissionGuard permission="system:toolsets:create">
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleCreate}
                >
                  {t('settings.toolsets.create', { defaultValue: 'Create Toolset' })}
                </Button>
              </PermissionGuard>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Toolsets Table */}
      <Card>
        <Table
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
        title={editingToolSet ? t('settings.toolsets.edit', { defaultValue: 'Edit Toolset' }) : t('settings.toolsets.create', { defaultValue: 'Create Toolset' })}
        open={isModalVisible}
        loading={!schemaReady}
        destroyOnHidden
        afterClose={handleEditorAfterClose}
        onCancel={closeEditor}
        footer={null}
        width={currentTypeDefinition?.ui_schema?.['ui:width'] || 600}
        getContainer=".site-layout"
        centered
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
              label={t('settings.toolsets.name', { defaultValue: 'Name' })}
              rules={[{ required: true, message: t('settings.toolsets.nameRequired', { defaultValue: 'Please enter toolset name' }) }]}
            >
              <Input placeholder={t('settings.toolsets.namePlaceholder', { defaultValue: 'Enter toolset name' })} />
            </Form.Item>

            <Form.Item
              name="description"
              label={t('settings.toolsets.description', { defaultValue: 'Description' })}
            >
              <TextArea
                rows={3}
                placeholder={t('settings.toolsets.descriptionPlaceholder', { defaultValue: 'Enter toolset description' })}
              />
            </Form.Item>

            <Form.Item
              name="type"
              label={t('settings.toolsets.type', { defaultValue: 'Type' })}
              rules={[{ required: true, message: t('settings.toolsets.typeRequired', { defaultValue: 'Please select type' }) }]}
            >
              <Select
                loading={typeDefinitionsLoading}
                placeholder={t('settings.toolsets.typePlaceholder', { defaultValue: 'Select type' })}
                onChange={handleTypeChange}
                value={selectedType}
                options={creatableTypeDefinitions.map((typeDefinition) => ({
                  label: typeDefinition.name,
                  value: typeDefinition.tool_set_type,
                }))}
                showSearch
              />
            </Form.Item>

            <ToolSetJsonForm
              name="config"
              schema={currentTypeDefinition?.config_schema as unknown as RJSFSchema}
              uiSchema={currentTypeDefinition?.ui_schema as UiSchema}
              type={selectedType}
              secretEditMode={!!editingToolSet}
              recordId={editingToolSet?.id}
            />
            <Form.Item hidden name="status" label={t('settings.toolsets.status', { defaultValue: 'Status' })}>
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
                {editingToolSet ? tCommon('update', { defaultValue: 'Update' }) : tCommon('create', { defaultValue: 'Create' })}
              </Button>
              <Button
                htmlType="button"
                icon={<ThunderboltOutlined />}
                loading={testingConfig}
                onClick={handleTestConnection}
              >
                {t('settings.toolsets.test', { defaultValue: 'Test Connection' })}
              </Button>
              <Button onClick={closeEditor}>
                {tCommon('cancel', { defaultValue: 'Cancel' })}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Configuration View Modal */}
      <Modal
        title={t('settings.toolsets.configuration', { defaultValue: 'Configuration' })}
        open={configModalVisible}
        onCancel={() => setConfigModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setConfigModalVisible(false)}>
            {tCommon('close', { defaultValue: 'Close' })}
          </Button>,
        ]}
        width={600}
        getContainer=".site-layout"
        centered
      >
        <pre style={{ background: '#f5f5f5', padding: 16, borderRadius: 4, overflow: 'auto' }}>
          {JSON.stringify(selectedConfig, null, 2)}
        </pre>
      </Modal>

      {/* Tools View Modal */}
      <Modal
        title={t('settings.toolsets.tools', { defaultValue: 'Tools' })}
        open={toolsModalVisible}
        onCancel={() => setToolsModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setToolsModalVisible(false)}>
            {tCommon('close', { defaultValue: 'Close' })}
          </Button>,
        ]}
        width={800}
        getContainer=".site-layout"
        centered
      >
        <div style={{ maxHeight: '600px', overflow: 'auto' }}>
          {loadingTools ? (
            <div style={{ textAlign: 'center', padding: 40 }}>
              <ReloadOutlined style={{ fontSize: 24 }} spin />
            </div>
          ) : selectedTools.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>
              {t('settings.toolsets.noTools', { defaultValue: 'No tools available' })}
            </div>
          ) : (
            selectedTools.map((tool, index) => (
              <Card
                key={index}
                style={{ marginBottom: 16 }}
                title={
                  <Space>
                    <ToolOutlined />
                    <strong>{tool.function?.name || 'Unknown'}</strong>
                  </Space>
                }
              >
                <Row gutter={16}>
                  <Col span={24}>
                    <p><strong>{t('settings.toolsets.description', { defaultValue: 'Description' })}:</strong></p>
                    <p style={{ marginBottom: 16 }}>{tool.function?.description || '-'}</p>
                  </Col>
                  {tool.function?.parameters && (
                    <Col span={24}>
                      <p><strong>{t('settings.toolsets.parameters', { defaultValue: 'Parameters' })}:</strong></p>
                      <pre style={{ background: '#f5f5f5', padding: 16, borderRadius: 4, overflow: 'auto', fontSize: 12 }}>
                        {JSON.stringify(tool.function.parameters, null, 2)}
                      </pre>
                    </Col>
                  )}
                </Row>
              </Card>
            ))
          )}
        </div>
      </Modal>
    </div >
  );
};

export default ToolSetSettings;
