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

import React, { useState, useEffect, useRef } from 'react';
import { App, Form, Input, Button, Card, Typography, Alert, Divider, Space, Avatar, Result } from 'antd';
import { LockOutlined, UserOutlined, GithubOutlined, KeyOutlined } from '@ant-design/icons';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from 'react-i18next';
import api from '@/service/api';
import { ApiError } from '@/service/client';
import ProfilePassword from '@/components/profile/ProfilePassword';
import { getURL, maskEmail } from '@/utils';
import {
  peekMCPOAuthLoginReturnUrl,
  saveMCPOAuthLoginReturnUrl,
  takeMCPOAuthLoginReturnUrl,
  userNeedsMfaEnrollment,
} from '@/utils/mcpOAuthLoginReturn';
import LanguageSwitch, { LanguageConfig } from '@/components/LanguageSwitch';
import Loading from '@/components/Loading';
import { useSite } from '@/contexts/SiteContext';
import { clearCache } from 'ahooks';
import classNames from 'classnames';
import { createStyles } from 'antd-style';
import ThemeSwitch from '@/components/ThemeSwitch';

const { Title } = Typography;

interface LoginProps {
  transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
  /** When true, stay on the current page after login instead of navigating home. */
  stayOnPage?: boolean;
}

const useStyle = createStyles(({ css, isDarkMode }) => {
  return {
    loginPageContainer: css`
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      ${isDarkMode ? css`
        background: #424242;
      ` : css`
        background: #f0f2f5;
      `}
    `,
    loginPageCard: css`
      width: 400px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    `,
    languageSwitch: css`
      position: absolute;
      top: 0;
      right: 30px;
    `,
    themeSwitch: css`
      position: absolute;
      top: 0;
      right: 0;
    `,
    loginPageTitle: css`
      text-align: center;
      margin-bottom: 20px;
    `,
    loginPageError: css`
      margin-bottom: 20px;
    `,
    loginPageMfaAlert: css`
      margin-bottom: 20px;
    `,
    loginPageProviders: css`
      width: 100%;
    `,
  }
})
const Login: React.FC<LoginProps> = ({ transformLangConfig, stayOnPage = false }) => {
  const { message } = App.useApp();

  const { styles } = useStyle();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { login, oauthLogin, user: currentUser, updateUser } = useAuth();
  const { t, i18n } = useTranslation();
  const [error, setError] = useState<string | null>(null);
  const [oauthLoading, setOAuthLoading] = useState<{ [key: string]: boolean }>({});
  const [pageType, setPageType] = useState<'login' | 'password_expired' | 'mfa'>('login');
  const [token, setToken] = useState<string | null>(null);
  const [mfaType, setMfaType] = useState<string | null>(null);
  const [user, setUser] = useState<API.User | null>(null);
  const [form] = Form.useForm();
  const callbackRef = useRef(false)
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState<API.OAuthProvider[]>([]);
  const { siteConfig, loading: siteConfigLoading, error: fetchSiteConfigError } = useSite();

  const [siteName, setSiteName] = useState<string>('Loading...');

  const onLogin = async (values: { username: string, password: string } | { mfa_token: string, mfa_code: string } | { code: string, state: string, provider: string }) => {
    const handleLogin = async (values: { username: string, password: string } | { mfa_token: string, mfa_code: string } | { code: string, state: string, provider: string }) => {
      if ('username' in values) {
        return await login({ username: values.username, password: values.password });
      } else if ('mfa_token' in values) {
        return await login({ mfa_token: values.mfa_token, mfa_code: values.mfa_code });
      } else {
        return await oauthLogin({ code: values.code, state: values.state, provider: values.provider });
      }
    }
    try {
      setLoading(true);
      const res = await handleLogin(values);
      if (stayOnPage && res) {
        try {
          const profile = await api.authorization.getCurrentUser({ skipErrorHandler: true });
          if (profile) {
            updateUser(profile);
          }
        } catch (refreshError) {
          console.error('Failed to refresh current user after login:', refreshError);
        }
      }
      clearCache()
      await new Promise(resolve => setTimeout(resolve, 100));
      if (userNeedsMfaEnrollment(res) && location.pathname !== '/profile') {
        if (!stayOnPage) {
          const returnUrl = takeMCPOAuthLoginReturnUrl();
          if (returnUrl) {
            window.location.href = returnUrl;
          } else {
            navigate('/profile#mfa');
          }
        }
      } else if (!stayOnPage) {
        const returnUrl = takeMCPOAuthLoginReturnUrl();
        if (returnUrl) {
          window.location.href = returnUrl;
        } else {
          const redirect = searchParams.get('redirect');
          if (redirect) {
            window.location.href = redirect;
          } else if (siteConfig?.home_page) {
            window.location.href = siteConfig.home_page;
          } else {
            navigate('/');
          }
        }
      }
    } catch (error) {
      if ((error as { password_expired?: boolean }).password_expired) {
        setPageType('password_expired');
        setToken((error as { token?: string }).token || null);
        setError(null);
      } else if ((error as { needsMFA?: boolean }).needsMFA) {
        setError(null);
        setPageType('mfa');
        if (!stayOnPage) {
          navigate('/login', { replace: true });
        }
        setMfaType((error as { mfaType: string }).mfaType);
        setUser((error as { user: API.User }).user || null);
        form.setFieldValue('mfa_token', (error as { mfaToken: string }).mfaToken);
      } else if ('username' in values || 'mfa_token' in values) {
        if (error instanceof ApiError) {
          setError(t('login.error', { defaultValue: 'Login failed: {{error}}', error: t(`login.${error}`, { defaultValue: error.message }) }));
        } else if (typeof error === 'string') {
          setError(error);
        } else {
          setError(t('login.error', { defaultValue: 'Login failed' }));
        }
        if ('mfa_token' in values) {
          form.setFieldValue('mfa_code', '');
          if (error instanceof ApiError && error.code === 'E40038') {
            setPageType('login');
            form.setFieldValue('mfa_token', '');
          }
        } else if ('username' in values) {
          setPageType('login');
        }
      } else {
        if (error instanceof ApiError) {
          setError(t('login.oauthError', { defaultValue: 'OAuth login failed: {{error}}', error: t(`login.${error.code}`, { defaultValue: error.message }) }));
        } else if (typeof error === 'string') {
          setError(error);
        } else {
          setError(t('login.oauthError', { defaultValue: 'OAuth login failed: {{error}}', error: error }));
        }
        if (!stayOnPage) {
          navigate('/login', { replace: true });
        }
        fetchProviders()
      }
    } finally {
      setLoading(false);
    }
  }

  const fetchProviders = async () => {
    try {
      setProviders(await api.oauth.getProviders() || []);
    } catch (error) {
      message.error(t('login.fetchOAuthProvidersError', {
        defaultValue: 'Failed to fetch OAuth providers: {{error}}',
        error: (error as { message?: string }).message || (error as { toString: () => string }).toString() || String(error)
      }));
      setProviders([])
    }
  }

  // Handle OAuth callback
  useEffect(() => {
    if (!callbackRef.current) {
      callbackRef.current = true
      const code = searchParams.get('code');
      const state = searchParams.get('state');
      const provider = searchParams.get('provider');
      if (code && state && provider) {
        onLogin({ code, state, provider });
      } else {
        fetchProviders()
      }
    }
  }, [searchParams, oauthLogin]);


  useEffect(() => {
    if (i18n.language) {
      setSiteName(siteConfig?.name_i18n[i18n.language] || siteConfig?.name || "")
    }
  }, [siteConfig, i18n.language])


  // Get OAuth login URL and redirect
  const handleOAuthLogin = async (provider: string) => {
    try {
      setOAuthLoading({ ...oauthLoading, [provider]: true });
      if (stayOnPage) {
        saveMCPOAuthLoginReturnUrl(window.location.href);
      }
      const { url } = await api.oauth.getLoginUrl({ provider }, { headers: { 'X-Base-Path': getURL() } });
      window.location.href = url;
    } catch (error) {
      message.error(t('login.oauthError', { defaultValue: 'OAuth login failed' }));
      console.error('OAuth login error:', error);
    } finally {
      setOAuthLoading({ ...oauthLoading, [provider]: false });
    }
  };

  // Get the corresponding icon based on the provider name
  const getProviderIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'github':
        return <GithubOutlined />;
      default:
        return null;
    }
  };
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const provider = searchParams.get('provider');


  useEffect(() => {
    if (siteConfig) {
      setSiteName(siteConfig.name)
      window.document.title = siteConfig.name
      document.getElementById('site-icon')?.setAttribute('href', siteConfig.logo || '')
    }
  }, [siteConfig])

  if (siteConfigLoading) {
    return <Loading />
  }

  if (!siteConfig) {
    return <Result
      status="500"
      title="500"
      subTitle={t('login.fetchSiteConfigError', { defaultValue: 'Failed to fetch site config: {{error}}', error: fetchSiteConfigError?.message || fetchSiteConfigError })}
    />
  }

  if (code && state && provider) {
    return <Loading />
  }

  if (currentUser && currentUser.status === 'active') {
    if (stayOnPage) {
      return null;
    }
    const returnUrl = peekMCPOAuthLoginReturnUrl();
    if (returnUrl) {
      window.location.href = returnUrl;
      return <Loading />;
    }
    const redirect = searchParams.get('redirect');
    if (redirect) {
      window.location.href = redirect;
    } else if (siteConfig?.home_page) {
      window.location.href = siteConfig.home_page;
    } else {
      navigate('/');
    }
  }


  return (
    <div className={'login-page'}>
      <div className={classNames(styles.loginPageContainer, 'login-page-container')}>
        <Card className={classNames(styles.loginPageCard, 'login-page-card')}>
          <div className={classNames(styles.languageSwitch, 'language-switch')}>
            <LanguageSwitch transformLangConfig={transformLangConfig} />
          </div>
          <div className={classNames(styles.themeSwitch, 'theme-switch')}>
            <ThemeSwitch />
          </div>
          <div className={classNames(styles.loginPageTitle, 'login-page-title')}>
            <Title className='login-page-title-text' level={2}>{siteName}</Title>
            <p className={'login-page-subtitle-text'}>{t('login.subtitle', { defaultValue: 'Enter your credentials to continue' })}</p>
          </div>

          {error && (
            <Alert
              className={classNames(styles.loginPageError, 'login-page-error')}
              message={error}
              type="error"
              showIcon
            />
          )}
          {pageType === 'mfa' && mfaType && (
            <Alert
              message={t(`login.mfaTips.${mfaType}`, { defaultValue: 'You have enabled MFA based on ${mfaType}, please enter the corresponding one-time password.' })}
              type="info"
              showIcon
              className={classNames(styles.loginPageMfaAlert, 'login-page-mfa-alert')}
            />
          )}
          <Form
            name="login"
            initialValues={{ remember: true }}
            onFinish={onLogin}
            size="large"
            form={form}
            hidden={pageType === 'password_expired'}
            className={'login-page-form'}
          >
            {/* TODO: fix MFA code input */}
            {pageType === 'mfa' && (
              <>
                <Form.Item hidden={!user?.email || mfaType !== 'email'} className={classNames('login-page-form-item', 'login-page-form-email')}>
                  <Input value={maskEmail(user?.email)} />
                </Form.Item>
                <Form.Item name="mfa_token" hidden={true} className={classNames('login-page-form-item', 'login-page-form-mfa-token')}>
                  <Input />
                </Form.Item>
                <Form.Item name="mfa_code" hidden={pageType !== 'mfa'} className={classNames('login-page-form-item', 'login-page-form-mfa-code')}>
                  <Input placeholder={t('login.mfa-code', { defaultValue: 'MFA Code' })} prefix={<KeyOutlined />} />
                </Form.Item>
              </>
            )}
            {pageType === 'login' && (
              <>
                <Form.Item
                  name="username"
                  rules={[{ required: true, message: t('login.usernameRequired', { defaultValue: 'Username is required' }) }]}
                  className={classNames('login-page-form-item', 'login-page-form-username')}
                >
                  <Input prefix={<UserOutlined />} placeholder={t('login.username', { defaultValue: 'Username' })} autoComplete="username" />
                </Form.Item>

                <Form.Item
                  name="password"
                  rules={[{ required: true, message: t('login.passwordRequired', { defaultValue: 'Password is required' }) }]}
                  className={classNames('login-page-form-item', 'login-page-form-password')}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder={t('login.password', { defaultValue: 'Password' })}
                    autoComplete="current-password"
                  />
                </Form.Item>
              </>
            )}

            <Form.Item className={classNames('login-page-form-item', 'login-page-form-submit')}>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
              >
                {t('login.login', { defaultValue: 'Login' })}
              </Button>
            </Form.Item>
          </Form>

          {providers.length > 0 && pageType !== 'password_expired' && (
            <>
              <Divider className={classNames('login-page-divider', 'login-page-divider-or')}>{t('login.or', { defaultValue: 'Or' })}</Divider>

              <Space direction="vertical" className={classNames(styles.loginPageProviders, 'login-page-providers')}>
                {providers.map(provider => (
                  <Button
                    key={provider.name}
                    icon={getProviderIcon(provider.name)}
                    onClick={() => handleOAuthLogin(provider.name)}
                    loading={oauthLoading[provider.name]}
                    block
                  >
                    {provider.icon_url ? <Avatar src={provider.icon_url} /> :
                      t('login.continueWith', { defaultValue: 'Continue with {{provider}}', provider: provider.display_name })}
                  </Button>
                ))}
              </Space>
            </>
          )}
          {pageType === 'password_expired' && <ProfilePassword className={'login-page-password-expired'} onSuccess={() => {
            setPageType('login');
            form.setFieldValue('password', '')
            form.setFieldValue('mfa_code', '')
          }} token={token || undefined} />}
        </Card>
      </div>
    </div>
  );
};

export default Login; 