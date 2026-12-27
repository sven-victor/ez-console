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

import React, { useState, useEffect, useMemo } from 'react';
import { App, Table, Card, Tag, Space, Form, Input, DatePicker, Button, Row, Col, Select, AutoComplete, Typography } from 'antd';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import type { Dayjs } from 'dayjs';
import api from '@/service/api';
import { formatDate } from '@/utils';
import { useRequest } from 'ahooks';
import AuditLogDetailDrawer from '@/components/authorization/AuditLogDetailDrawer';
import {
  buildAuditActionOptions,
  formatAuditOperation,
  resolveAuditActionFilter,
} from '@/utils/auditLogDisplay';
import { AUDIT_TABLE_COLUMNS, auditTableScrollX } from '@/utils/auditLogTable';

const { RangePicker } = DatePicker;
const { Option } = Select;

interface AuditLogFilterFormValues {
  search?: string;
  action?: string;
  status?: string;
  dateRange?: [Dayjs, Dayjs];
}

type AuditLogQueryParams = API.getCurrentUserLogsParams & {
  search?: string;
  action?: string;
  status?: string;
  start_time?: string;
  end_time?: string;
};

// Format IP address for display
const formatIP = (ip: string) => {
  return ip || 'N/A';
};

// Get status tag
const getStatusTag = (status: string, t: TFunction) => {
  return status === 'success' ? (
    <Tag color="success">{t('statuses.success')}</Tag>
  ) : (
    <Tag color="error">{t('statuses.failed')}</Tag>
  );
};

interface UserAuditLogsProps {
  userId?: string;
  request?: (params: API.PaginationRequest & AuditLogQueryParams) => Promise<API.PaginationResponse<API.AuditLog>>;
  columnsFilter?: (columns: ColumnsType<API.AuditLog>) => ColumnsType<API.AuditLog>;
}

const UserAuditLogs: React.FC<UserAuditLogsProps> = ({
  userId,
  request = (params: API.PaginationRequest & AuditLogQueryParams) => {
    if (!userId) {
      return api.authorization.getCurrentUserLogs(params);
    }
    return api.authorization.getUserLogs({ id: userId, ...params });
  },
  columnsFilter = (columns: ColumnsType<API.AuditLog>) => columns,
}) => {
  const { message } = App.useApp();
  const { t, i18n } = useTranslation('authorization');
  const { t: tCommon } = useTranslation('common');
  const [permissionGroups, setPermissionGroups] = useState<API.PermissionGroup[]>([]);
  const actionOptions = useMemo(() => buildAuditActionOptions(permissionGroups, t), [permissionGroups, t]);
  const [detailRecord, setDetailRecord] = useState<API.AuditLog | null>(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [filters, setFilters] = useState<AuditLogQueryParams>({});
  const [form] = Form.useForm();
  const { loading, run, data: { data } = {} } = useRequest(async (params: AuditLogQueryParams = filters, page = 1, pageSize = 10) => {
    return request({
      ...params,
      current: page ?? 1,
      page_size: pageSize ?? 10,
    });
  }, {
    onError(error) {
      message.error(t('auditLog.fetchFailed', { error: error }));
    },
    onSuccess({ total }) {
      setPagination((current) => ({
        ...current,
        total,
      }));
    },
  })

  // Load data on initial load and when user ID changes
  useEffect(() => {
    run(filters, 1, pagination.pageSize);
  }, []);

  useEffect(() => {
    api.authorization.listPermissions().then((groups) => {
      setPermissionGroups(groups ?? []);
    }).catch(() => {
      setPermissionGroups([]);
    });
  }, []);

  // Handle table pagination change
  const handleTableChange = (newPagination: TablePaginationConfig) => {
    setPagination({
      ...pagination,
      current: newPagination.current || 1,
      pageSize: newPagination.pageSize || 10,
    });
    run(filters, newPagination.current, newPagination.pageSize);
  };

  // Handle filter form submission
  const handleFilterSubmit = (values: AuditLogFilterFormValues) => {
    const nextFilters: AuditLogQueryParams = {
      search: values.search,
      action: resolveAuditActionFilter(values.action, actionOptions),
      status: values.status,
      start_time: values.dateRange?.[0]?.toISOString(),
      end_time: values.dateRange?.[1]?.toISOString(),
    };
    setFilters(nextFilters);
    setPagination((current) => ({ ...current, current: 1 }));
    run(nextFilters, 1, pagination.pageSize)
  };

  // Reset filter conditions
  const handleReset = () => {
    form.resetFields();
    setFilters({});
    setPagination({ ...pagination, current: 1 });
    run({}, 1, pagination.pageSize);
  };

  // Table column definitions
  const columns: ColumnsType<API.AuditLog> = [
    {
      title: t('auditLog.timestamp'),
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: AUDIT_TABLE_COLUMNS.timestamp.width,
      render: (timestamp: string) => formatDate(timestamp),
    },
    {
      title: t('auditLog.action'),
      dataIndex: 'action',
      key: 'action',
      onCell: () => ({ style: { minWidth: AUDIT_TABLE_COLUMNS.operation.minWidth } }),
      render: (_action: string, record: API.AuditLog) => formatAuditOperation(record, t, i18n.language),
    },
    {
      title: t('auditLog.user_agent'),
      dataIndex: 'user_agent',
      key: 'user_agent',
      width: AUDIT_TABLE_COLUMNS.userAgent.width,
      ellipsis: AUDIT_TABLE_COLUMNS.userAgent.ellipsis,
      render: (userAgent: string) => (
        <Typography.Text ellipsis={{ tooltip: userAgent || 'N/A' }}>
          {userAgent || 'N/A'}
        </Typography.Text>
      ),
    },
    {
      title: t('auditLog.ip'),
      dataIndex: 'ip',
      key: 'ip',
      width: AUDIT_TABLE_COLUMNS.ip.width,
      ellipsis: AUDIT_TABLE_COLUMNS.ip.ellipsis,
      render: (ip: string) => formatIP(ip),
    },
    {
      title: t('auditLog.status'),
      dataIndex: 'status',
      key: 'status',
      width: AUDIT_TABLE_COLUMNS.status.width,
      render: (status: string) => getStatusTag(status, t),
    },
    {
      title: t('auditLog.details'),
      dataIndex: 'details',
      key: 'details',
      width: AUDIT_TABLE_COLUMNS.details.width,
      render: (_details: API.AuditLogDetail, record: API.AuditLog) => {
        return <Button type='link' icon={<EyeOutlined />} onClick={() => setDetailRecord(record)} />
      },
    },
  ];
  const tableColumns = columnsFilter(columns).map((column) => {
    if (column.key !== 'username') {
      return column;
    }
    return {
      ...column,
      width: column.width ?? AUDIT_TABLE_COLUMNS.username.width,
      ellipsis: column.ellipsis ?? AUDIT_TABLE_COLUMNS.username.ellipsis,
      render: column.render ?? ((username: string) => (
        <Typography.Text ellipsis={{ tooltip: username }}>{username}</Typography.Text>
      )),
    };
  });
  const includeUsername = tableColumns.some((column) => column.key === 'username');


  return (
    <div>
      {/* Search filter form */}
      <Card style={{ marginBottom: 16 }}>
        <Form
          form={form}
          layout="horizontal"
          onFinish={handleFilterSubmit}
          initialValues={filters}
        >
          <Row gutter={[16, 16]}>
            <Col xxl={6} xl={6} lg={8} sm={12} xs={24} >
              <Form.Item name="search" noStyle>
                <Input placeholder={t('auditLog.searchPlaceholder')} />
              </Form.Item>
            </Col>
            <Col xxl={4} xl={6} lg={8} sm={12} xs={24} >
              <Form.Item name="action" noStyle>
                <AutoComplete
                  allowClear
                  options={actionOptions}
                  placeholder={t('auditLog.selectAction')}
                  style={{ width: '100%' }}
                  filterOption={(input, option) => {
                    const query = input.trim().toLowerCase();
                    if (!query) {
                      return true;
                    }
                    const value = String(option?.value ?? '').toLowerCase();
                    const label = String(option?.label ?? '').toLowerCase();
                    return value.includes(query) || label.includes(query);
                  }}
                />
              </Form.Item>
            </Col>
            <Col xxl={3} xl={6} lg={8} sm={12} xs={24} >
              <Form.Item name="status" noStyle>
                <Select allowClear placeholder={t('auditLog.selectStatus')} style={{ width: '100%' }}>
                  <Option value="success">{t('statuses.success')}</Option>
                  <Option value="failed">{t('statuses.failed')}</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xxl={6} xl={6} lg={10} md={12} sm={12} xs={24} >
              <Form.Item name="dateRange" noStyle>
                <RangePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xxl={5} xl={24} lg={14} md={24} sm={24} xs={24} style={{ textAlign: 'right' }}>
              <Space>
                <Button onClick={handleReset}>{tCommon('reset')}</Button>
                <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                  {tCommon('search')}
                </Button>
              </Space>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* Audit log table */}
      <Card>
        <Table
          rowKey="id"
          columns={tableColumns}
          dataSource={data}
          tableLayout="fixed"
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showTotal: (total) => tCommon('totalItems', { total }),
          }}
          loading={loading}
          onChange={handleTableChange}
          scroll={{ x: auditTableScrollX(includeUsername) }}
        />
      </Card>
      <AuditLogDetailDrawer
        open={!!detailRecord}
        details={detailRecord?.details}
        onClose={() => setDetailRecord(null)}
      />
    </div>
  );
};

export default UserAuditLogs; 