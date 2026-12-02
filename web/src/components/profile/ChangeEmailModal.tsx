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
import { App, Button, Form, Input, Modal } from 'antd';
import { useTranslation } from 'react-i18next';
import api from '@/service/api';
import { ApiError } from '@/service/client';

interface ChangeEmailModalProps {
  open: boolean;
  user?: API.User | null;
  onClose: () => void;
  onSuccess: () => void;
}

const ChangeEmailModal: React.FC<ChangeEmailModalProps> = ({ open, user, onClose, onSuccess }) => {
  const { message } = App.useApp();
  const { t } = useTranslation('authorization');
  const { t: tCommon } = useTranslation('common');
  const [form] = Form.useForm<{ email: string; code?: string }>();
  const [step, setStep] = useState<'edit' | 'code'>('edit');
  const [token, setToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const needsCode = user?.email_change_requires_verification === true;

  useEffect(() => {
    if (!open) {
      setStep('edit');
      setToken('');
      form.resetFields();
    }
  }, [open, form]);

  const showError = (error: unknown) => {
    message.error(error instanceof Error ? error.message : tCommon('operationFailed'));
  };

  const sendCode = async () => {
    const email = form.getFieldValue('email') as string;
    setSubmitting(true);
    try {
      const result = await api.authorization.sendCurrentUserEmailCode({ email });
      setToken(result.token);
      setStep('code');
      message.success(t('profile.codeSent'));
    } catch (error) {
      showError(error);
    } finally {
      setSubmitting(false);
    }
  };

  const confirm = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      await api.authorization.confirmCurrentUserEmailChange({
        email: values.email,
        token: needsCode ? token : '',
        code: needsCode ? values.code || '' : '',
      });
      message.success(t('profile.emailChanged'));
      onSuccess();
      onClose();
    } catch (error) {
      const msg = error instanceof ApiError ? error.message : error instanceof Error ? error.message : '';
      if (msg === 'invalid verification code') {
        setToken('');
        setStep('edit');
        form.setFieldsValue({ code: undefined });
        showError(error);
        return;
      }
      showError(error);
    } finally {
      setSubmitting(false);
    }
  };

  const backToEmailStep = () => {
    form.setFieldsValue({ code: undefined });
    setStep('edit');
  };

  return (
    <Modal
      open={open}
      title={t('profile.changeEmailTitle')}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="email"
          label={t('profile.newEmail')}
          rules={[
            { required: true, message: t('user.emailRequired') },
            { type: 'email', message: t('user.emailInvalid') },
          ]}
        >
          <Input disabled={needsCode && step === 'code'} />
        </Form.Item>
        {needsCode && step === 'code' && (
          <Form.Item
            name="code"
            label={t('profile.verificationCode')}
            rules={[{ required: true, message: t('profile.verificationCode') }]}
          >
            <Input />
          </Form.Item>
        )}
        {needsCode && step === 'edit' ? (
          <Button type="primary" loading={submitting} onClick={() => form.validateFields(['email']).then(sendCode)}>
            {t('profile.sendCode')}
          </Button>
        ) : (
          <>
            {needsCode && (
              <Button style={{ marginRight: 8 }} onClick={backToEmailStep}>
                {t('profile.back')}
              </Button>
            )}
            <Button type="primary" loading={submitting} onClick={confirm}>
              {t('profile.confirmChange')}
            </Button>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default ChangeEmailModal;