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
import { Drawer } from 'antd';
import { useTranslation } from 'react-i18next';
import { JsonBlock, toJsonPayload } from '@/components/JsonBlock';
import { formatAuditDetailsJson } from '@/utils/auditLogTable';

interface AuditLogDetailDrawerProps {
  open: boolean;
  details?: API.AuditLogDetail | null;
  onClose: () => void;
}

const AuditLogDetailDrawer: React.FC<AuditLogDetailDrawerProps> = ({
  open,
  details,
  onClose,
}) => {
  const { t } = useTranslation('authorization');
  const payload = useMemo(
    () => toJsonPayload(formatAuditDetailsJson(details)),
    [details],
  );

  return (
    <Drawer
      title={t('auditLog.details')}
      open={open}
      onClose={onClose}
      width={800}
      destroyOnHidden
      getContainer=".site-layout"
      styles={{
        body: { paddingRight: 0 },
        wrapper: { maxWidth: '100%' },
      }}
    >
      <div style={{ paddingRight: 24 }}>
        <JsonBlock payload={payload} maxHeight="calc(100vh - 160px)" />
      </div>
    </Drawer>
  );
};

export default AuditLogDetailDrawer;
