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
import { Alert, Button, Card, Checkbox, Space, Typography } from 'antd';
import { CheckOutlined, TeamOutlined } from '@ant-design/icons';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { createStyles } from 'antd-style';
import Login from '@/pages/Login';
import Loading from '@/components/Loading';
import LanguageSwitch, { LanguageConfig } from '@/components/LanguageSwitch';
import ThemeSwitch from '@/components/ThemeSwitch';
import HeaderDropdown from '@/components/HeaderDropdown';
import ProfileMFA from '@/components/profile/ProfileMFA';
import ProfilePassword from '@/components/profile/ProfilePassword';
import { useAuth } from '@/hooks/useAuth';
import { useSite } from '@/contexts/SiteContext';
import api from '@/service/api';
import { clearMCPOAuthLoginReturnUrl, userNeedsMfaEnrollment } from '@/utils/mcpOAuthLoginReturn';
import {
  classifyMCPOAuthLookupFailure,
  mcpOAuthSelectedToolsClientKey,
  readMCPOAuthApiFailure,
  readMCPOAuthSelectedTools,
  resolveMCPOAuthSelectedTools,
  saveMCPOAuthSelectedTools,
  userNeedsPasswordChange,
} from '@/utils/mcpOAuthConsent';

const { Title, Paragraph, Text } = Typography;

interface MCPOAuthAuthorizeProps {
  transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
}

const useStyle = createStyles(({ css, isDarkMode }) => {
  return {
    pageContainer: css`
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
    pageCard: css`
      position: relative;
      width: 640px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    `,
    cornerControls: css`
      position: absolute;
      top: 0;
      right: 0;
      display: flex;
      align-items: center;
    `,
    orgName: css`
      display: inline-block;
      max-width: 160px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: middle;
    `,
    title: css`
      text-align: center;
      margin-top: 28px;
      margin-bottom: 20px;
    `,
  };
});

interface ConsentCornerControlsProps {
  transformLangConfig?: (langs: LanguageConfig[]) => LanguageConfig[];
  showOrganizationSwitch?: boolean;
  organizationId?: string;
  organizations?: Array<{ id?: string; name?: string }>;
  onOrganizationChange?: (organizationId: string) => void;
}

const ConsentCornerControls: React.FC<ConsentCornerControlsProps> = ({
  transformLangConfig,
  showOrganizationSwitch,
  organizationId,
  organizations,
  onOrganizationChange,
}) => {
  const { styles } = useStyle();
  const { t } = useTranslation();
  const orgList = organizations || [];
  const currentOrg = orgList.find((org) => org.id === organizationId);
  const displayText = currentOrg?.name || t('mcpOAuth.organizationPlaceholder', { defaultValue: 'Select an organization' });

  return (
    <div className={classNames(styles.cornerControls, 'mcp-oauth-authorize-corner')}>
      {showOrganizationSwitch && orgList.length > 0 && (
        <HeaderDropdown
          className="org-switcher"
          menu={{
            selectedKeys: organizationId ? [organizationId] : [],
            items: orgList.map((org) => ({
              key: org.id || '',
              label: (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <span>{org.name}</span>
                  {organizationId === org.id && <CheckOutlined />}
                </div>
              ),
              onClick: () => {
                if (org.id) {
                  onOrganizationChange?.(org.id);
                }
              },
            })),
          }}
        >
          <TeamOutlined style={{ marginRight: 4 }} />
          <span className={styles.orgName} title={displayText}>{displayText}</span>
        </HeaderDropdown>
      )}
      <LanguageSwitch transformLangConfig={transformLangConfig} />
      <ThemeSwitch />
    </div>
  );
};

const MCPOAuthAuthorize: React.FC<MCPOAuthAuthorizeProps> = ({ transformLangConfig }) => {
  const { styles } = useStyle();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestId = searchParams.get('request_id') || '';
  const { user, loading: authLoading, updateUser, logout } = useAuth();
  const { siteConfig, enableMultiOrg, currentOrgId, setCurrentOrgId, loading: siteLoading } = useSite();
  const [details, setDetails] = useState<API.authorizationRequestView | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [organizationId, setOrganizationId] = useState<string>();
  const [toolsets, setToolsets] = useState<API.consentToolSetView[]>([]);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [toolsLoading, setToolsLoading] = useState(false);
  const [submitting, setSubmitting] = useState<'approve' | 'deny' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [accountGate, setAccountGate] = useState<'password' | 'mfa' | null>(null);

  const organizations = user?.organizations;
  const needsPasswordChange = userNeedsPasswordChange(user) || accountGate === 'password';
  const needsMfaEnrollment = userNeedsMfaEnrollment(user) || accountGate === 'mfa';

  const goToError = () => {
    navigate('/mcp/oauth/error', { replace: true });
  };

  const refreshCurrentUser = async () => {
    const userData = await api.authorization.getCurrentUser({ skipErrorHandler: true });
    updateUser(userData);
    return userData;
  };

  useEffect(() => {
    if (!requestId) {
      goToError();
    }
  }, [requestId]);

  useEffect(() => {
    if (user) {
      clearMCPOAuthLoginReturnUrl();
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) {
      return;
    }
    if (!user) {
      setProfileReady(false);
      setProfileLoading(false);
      return;
    }
    let cancelled = false;
    setProfileReady(false);
    setProfileLoading(true);
    refreshCurrentUser().catch((err) => {
      if (cancelled) {
        return;
      }
      const kind = classifyMCPOAuthLookupFailure(err);
      if (kind === 'unauthenticated') {
        logout();
        return;
      }
      if (kind === 'password_expired') {
        setAccountGate('password');
        return;
      }
      if (kind === 'mfa_required') {
        setAccountGate('mfa');
      }
    }).finally(() => {
      if (!cancelled) {
        setProfileLoading(false);
        setProfileReady(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [user?.id, authLoading]);

  useEffect(() => {
    if (
      !requestId
      || authLoading
      || profileLoading
      || !profileReady
      || !user
      || needsPasswordChange
      || needsMfaEnrollment
    ) {
      return;
    }
    let cancelled = false;
    setDetailsLoading(true);
    api.mcp.getMcpoAuthAuthorizationRequest({ request_id: requestId }, {
      skipErrorHandler: true,
    }).then((data) => {
      if (!cancelled) {
        setDetails(data);
      }
    }).catch((err) => {
      if (cancelled) {
        return;
      }
      const kind = classifyMCPOAuthLookupFailure(err);
      if (kind === 'password_expired') {
        setAccountGate('password');
        return;
      }
      if (kind === 'mfa_required') {
        setAccountGate('mfa');
        return;
      }
      if (kind === 'unauthenticated') {
        logout();
        return;
      }
      if (kind === 'other') {
        const failure = readMCPOAuthApiFailure(err);
        setError(failure.message);
        return;
      }
      goToError();
    }).finally(() => {
      if (!cancelled) {
        setDetailsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [requestId, user, authLoading, profileLoading, profileReady, needsPasswordChange, needsMfaEnrollment]);

  useEffect(() => {
    if (!user) {
      return;
    }
    if (!enableMultiOrg) {
      setOrganizationId(siteConfig?.default_organization_id || currentOrgId || undefined);
      return;
    }
    const orgList = organizations || [];
    const preferred = currentOrgId && orgList.some((org) => org.id === currentOrgId)
      ? currentOrgId
      : orgList[0]?.id;
    setOrganizationId(preferred);
  }, [user, enableMultiOrg, siteConfig?.default_organization_id, currentOrgId, organizations]);

  useEffect(() => {
    if (!requestId || !user || !organizationId || needsPasswordChange || needsMfaEnrollment) {
      return;
    }
    let cancelled = false;
    setToolsLoading(true);
    api.mcp.getMcpoAuthConsentTools({ request_id: requestId, organization_id: organizationId }, {
      skipErrorHandler: true,
    }).then((data) => {
      if (cancelled) {
        return;
      }
      const nextToolsets = data?.toolsets || [];
      setToolsets(nextToolsets);
    }).catch((err) => {
      if (cancelled) {
        return;
      }
      const kind = classifyMCPOAuthLookupFailure(err);
      if (kind === 'unauthenticated') {
        logout();
        return;
      }
      const failure = readMCPOAuthApiFailure(err);
      setError(failure.message);
      setToolsets([]);
      setSelectedTools([]);
    }).finally(() => {
      if (!cancelled) {
        setToolsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [requestId, user, organizationId, needsPasswordChange, needsMfaEnrollment]);

  useEffect(() => {
    const available = toolsets.flatMap((set) => (set.tools || []).map((tool) => `${set.id}:${tool.name}`));
    if (available.length === 0) {
      setSelectedTools([]);
      return;
    }
    const clientKey = mcpOAuthSelectedToolsClientKey(details?.client_name, details?.redirect_uri);
    const saved = user?.id && organizationId
      ? readMCPOAuthSelectedTools(user.id, clientKey, organizationId)
      : null;
    setSelectedTools(resolveMCPOAuthSelectedTools(available, saved));
  }, [toolsets, user?.id, details?.client_name, details?.redirect_uri, organizationId]);

  const handleOrganizationChange = (nextOrganizationId: string) => {
    setOrganizationId(nextOrganizationId);
    setCurrentOrgId(nextOrganizationId);
  };

  const submitConsent = async (approve: boolean) => {
    if (!requestId) {
      goToError();
      return;
    }
    if (approve && enableMultiOrg && !organizationId) {
      setError(t('mcpOAuth.organizationRequired', { defaultValue: 'Select an organization to continue.' }));
      return;
    }
    if (approve && selectedTools.length === 0) {
      setError(t('mcpOAuth.toolsRequired', { defaultValue: 'Select at least one tool.' }));
      return;
    }
    setSubmitting(approve ? 'approve' : 'deny');
    setError(null);
    try {
      const data = await api.mcp.submitMcpoAuthConsent({
        request_id: requestId,
        organization_id: organizationId || '',
        approve,
        tools: approve ? selectedTools.map((key) => {
          const [toolsetId, toolName] = key.split(':');
          return { toolset_id: toolsetId, tool_name: toolName };
        }) : [],
      }, {
        skipErrorHandler: true,
      });
      if (!data?.redirect_to) {
        goToError();
        return;
      }
      if (approve && user?.id && organizationId) {
        saveMCPOAuthSelectedTools(
          user.id,
          mcpOAuthSelectedToolsClientKey(details?.client_name, details?.redirect_uri),
          organizationId,
          selectedTools,
        );
      }
      window.location.href = data.redirect_to;
    } catch (err) {
      const kind = classifyMCPOAuthLookupFailure(err);
      if (kind === 'invalid_request') {
        goToError();
        return;
      }
      if (kind === 'password_expired') {
        setAccountGate('password');
        return;
      }
      if (kind === 'mfa_required') {
        setAccountGate('mfa');
        return;
      }
      if (kind === 'unauthenticated') {
        logout();
        return;
      }
      const failure = readMCPOAuthApiFailure(err);
      setError(t('mcpOAuth.consentFailed', {
        defaultValue: 'Failed to submit authorization: {{error}}',
        error: failure.message,
      }));
    } finally {
      setSubmitting(null);
    }
  };

  if (!requestId) {
    return <Loading />;
  }

  if (authLoading || user === undefined) {
    return <Loading />;
  }

  if (!user) {
    return <Login transformLangConfig={transformLangConfig} stayOnPage />;
  }

  if (profileLoading || !profileReady) {
    return <Loading />;
  }

  if (needsPasswordChange) {
    return (
      <div className={classNames(styles.pageContainer, 'mcp-oauth-authorize-page')}>
        <Card className={classNames(styles.pageCard, 'mcp-oauth-authorize-card')}>
          <ConsentCornerControls
            transformLangConfig={transformLangConfig}
            showOrganizationSwitch={enableMultiOrg}
            organizationId={organizationId}
            organizations={organizations}
            onOrganizationChange={handleOrganizationChange}
          />
          <div className={classNames(styles.title, 'mcp-oauth-authorize-title')}>
            <Title level={3}>{t('mcpOAuth.passwordTitle', { defaultValue: 'Change your password' })}</Title>
            <Paragraph>
              {t('mcpOAuth.passwordRequired', {
                defaultValue: 'Change your password to continue authorizing this application.',
              })}
            </Paragraph>
          </div>
          <ProfilePassword
            onSuccess={() => {
              // ChangePassword invalidates every session, so the current JWT cannot
              // refresh the profile. Stay on this consent URL and sign in again.
              setAccountGate(null);
              logout();
            }}
          />
        </Card>
      </div>
    );
  }

  if (needsMfaEnrollment) {
    return (
      <div className={classNames(styles.pageContainer, 'mcp-oauth-authorize-page')}>
        <Card className={classNames(styles.pageCard, 'mcp-oauth-authorize-card')}>
          <ConsentCornerControls
            transformLangConfig={transformLangConfig}
            showOrganizationSwitch={enableMultiOrg}
            organizationId={organizationId}
            organizations={organizations}
            onOrganizationChange={handleOrganizationChange}
          />
          <div className={classNames(styles.title, 'mcp-oauth-authorize-title')}>
            <Title level={3}>{t('mcpOAuth.mfaTitle', { defaultValue: 'Set up multi-factor authentication' })}</Title>
            <Paragraph>
              {t('mcpOAuth.mfaRequired', {
                defaultValue: 'Complete MFA enrollment to continue authorizing this application.',
              })}
            </Paragraph>
          </div>
          <ProfileMFA
            user={user}
            onSuccess={async () => {
              setAccountGate(null);
              await refreshCurrentUser();
            }}
          />
        </Card>
      </div>
    );
  }

  if (siteLoading || detailsLoading || (!details && !error)) {
    return <Loading />;
  }

  if (!details) {
    return (
      <div className={classNames(styles.pageContainer, 'mcp-oauth-authorize-page')}>
        <Card className={classNames(styles.pageCard, 'mcp-oauth-authorize-card')}>
          <ConsentCornerControls transformLangConfig={transformLangConfig} />
          <Alert
            type="error"
            showIcon
            message={error}
          />
        </Card>
      </div>
    );
  }

  return (
    <div className={classNames(styles.pageContainer, 'mcp-oauth-authorize-page')}>
      <Card className={classNames(styles.pageCard, 'mcp-oauth-authorize-card')}>
        <ConsentCornerControls
          transformLangConfig={transformLangConfig}
          showOrganizationSwitch={enableMultiOrg}
          organizationId={organizationId}
          organizations={organizations}
          onOrganizationChange={handleOrganizationChange}
        />
        <div className={classNames(styles.title, 'mcp-oauth-authorize-title')}>
          <Title level={3}>{t('mcpOAuth.title', { defaultValue: 'Authorize application' })}</Title>
          <Paragraph>
            {t('mcpOAuth.subtitle', {
              defaultValue: '{{client}} wants to access MCP tools for your account.',
              client: details.client_name || details.client_id,
            })}
          </Paragraph>
        </div>
        {error && (
          <Alert
            type="error"
            showIcon
            message={error}
            style={{ marginBottom: 16 }}
          />
        )}
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div style={{ display: 'flex', gap: 24 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Text type="secondary">{t('mcpOAuth.client', { defaultValue: 'Application' })}</Text>
              <div>{details.client_name || details.client_id}</div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Text type="secondary">{t('mcpOAuth.scope', { defaultValue: 'Requested scope' })}</Text>
              <div>{details.scope || 'mcp'}</div>
            </div>
          </div>
          {details.redirect_uri && (
            <div>
              <Text type="secondary">{t('mcpOAuth.redirectUri', { defaultValue: 'Redirect URI' })}</Text>
              <div>{details.redirect_uri}</div>
            </div>
          )}
          <div>
            <Text type="secondary">{t('mcpOAuth.tools', { defaultValue: 'Tools' })}</Text>
            <div style={{ marginTop: 8, maxHeight: 336, overflow: 'auto' }}>
              {toolsLoading ? (
                <Text type="secondary">{t('mcpOAuth.toolsLoading', { defaultValue: 'Loading tools...' })}</Text>
              ) : toolsets.length === 0 ? (
                <Text type="secondary">{t('mcpOAuth.toolsEmpty', { defaultValue: 'No tools are available for this organization.' })}</Text>
              ) : (
                <Checkbox.Group
                  style={{ width: '100%' }}
                  value={selectedTools}
                  onChange={(values) => setSelectedTools(values as string[])}
                >
                  <Space direction="vertical" style={{ width: '100%' }}>
                    {toolsets.map((set) => (
                      <div key={set.id}>
                        <Text strong>{set.name}</Text>
                        <Space direction="vertical" size={4} style={{ width: '100%', marginTop: 4 }}>
                          {(set.tools || []).map((tool) => (
                            <Checkbox key={`${set.id}:${tool.name}`} value={`${set.id}:${tool.name}`}>
                              {tool.name}
                              {tool.description ? <Text type="secondary"> — {tool.description}</Text> : null}
                            </Checkbox>
                          ))}
                        </Space>
                      </div>
                    ))}
                  </Space>
                </Checkbox.Group>
              )}
            </div>
          </div>
          <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
            <Button
              onClick={() => submitConsent(false)}
              loading={submitting === 'deny'}
              disabled={submitting !== null}
            >
              {t('mcpOAuth.deny', { defaultValue: 'Deny' })}
            </Button>
            <Button
              type="primary"
              onClick={() => submitConsent(true)}
              loading={submitting === 'approve'}
              disabled={submitting !== null || (enableMultiOrg && !organizationId) || selectedTools.length === 0}
            >
              {t('mcpOAuth.approve', { defaultValue: 'Approve' })}
            </Button>
          </Space>
        </Space>
      </Card>
    </div>
  );
};

export default MCPOAuthAuthorize;
