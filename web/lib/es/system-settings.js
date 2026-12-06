import { j as e, h as Ht, k as Wt } from "./vendor.js";
import { App as be, Form as o, Spin as ve, Switch as pe, Select as K, Input as S, Alert as ot, Divider as Ye, Space as Y, Button as L, InputNumber as fe, Modal as je, Skeleton as xs, Descriptions as Ve, Steps as ys, Tag as me, Table as De, Radio as Ke, Tabs as Jt, Popconfirm as Kt, Tooltip as Ze, Typography as et, Card as ue, Row as Xe, Col as Le, Checkbox as pt, Empty as Ge, AutoComplete as It, Upload as js, Tree as bs, Menu as Vs, Collapse as ks, Timeline as vs, Segmented as ct, Drawer as _s, Statistic as nt, Progress as Ss, Result as ws } from "antd";
import { useTranslation as ee } from "react-i18next";
import { useState as h, useEffect as Ne, useMemo as ge, useCallback as we, Suspense as kt, lazy as vt, useRef as Cs } from "react";
import { useRequest as w } from "ahooks";
import { SaveOutlined as Qe, ReloadOutlined as Pe, LoadingOutlined as Ts, CheckCircleTwoTone as Fs, ClearOutlined as Is, StarFilled as As, CheckCircleOutlined as At, StarOutlined as Es, EditOutlined as $e, CopyOutlined as Gt, DeleteOutlined as Ue, BugOutlined as Zt, TagsOutlined as zs, PlusOutlined as Be, ThunderboltOutlined as Et, ToolOutlined as jt, SettingOutlined as Ls, FileTextOutlined as rt, EyeOutlined as Xt, UploadOutlined as zt, UnorderedListOutlined as Qt, CalendarOutlined as Os, UndoOutlined as bt, ArrowLeftOutlined as _t, FolderOutlined as Yt, FileOutlined as es, FileAddOutlined as Ps, FolderAddOutlined as Rs, SearchOutlined as Ms, DownloadOutlined as Ns, ApartmentOutlined as Ds, WarningOutlined as Us, DashboardOutlined as qs, MessageOutlined as $s, SendOutlined as Bs, CloseCircleOutlined as ts, AlignLeftOutlined as ss, CodeOutlined as ls, PlayCircleOutlined as Hs } from "@ant-design/icons";
import { a as V } from "./index.js";
import { g as Lt, k as as, l as tt } from "./base.js";
import { i as ye, e as Ws, c as He, g as is, L as St, J as Js } from "./components.js";
import ns from "react-quill-new";
import { b as wt, u as Ks, a as Ct } from "./contexts.js";
import { useNavigate as Me, useLocation as Gs, useParams as mt, useSearchParams as os } from "react-router-dom";
import { l as Zs, c as Xs, u as Qs, d as Ys, g as el, b as tl, e as sl, f as ll, r as al } from "./system.js";
import { l as il, b as nl } from "./authorization.js";
import { createStyles as Tt } from "antd-style";
import ol from "classnames";
import dt from "@uiw/react-json-view";
const We = /^(https?:\/\/)(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9-]*[A-Za-z0-9])(:[0-9]+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)*$/, rl = {
  github: {
    email_field: "email",
    username_field: "login",
    full_name_field: "name",
    avatar_field: "avatar_url",
    role_field: "",
    icon_url: "https://github.githubassets.com/favicons/favicon.svg",
    display_name: "GitHub",
    endpoints: {
      auth_endpoint: "https://github.com/login/oauth/authorize",
      token_endpoint: "https://github.com/login/oauth/access_token",
      userinfo_endpoint: "https://api.github.com/user"
    },
    scope: "user:email"
  },
  google: {
    email_field: "email",
    username_field: "email",
    full_name_field: "name",
    avatar_field: "picture",
    role_field: "",
    icon_url: "https://www.google.com/favicon.ico",
    display_name: "Google",
    endpoints: {
      auth_endpoint: "https://accounts.google.com/o/oauth2/v2/auth",
      token_endpoint: "https://oauth2.googleapis.com/token",
      userinfo_endpoint: "https://openidconnect.googleapis.com/v1/userinfo"
    },
    scope: "profile email"
  },
  dingtalk: {
    email_field: "email",
    username_field: "nick",
    full_name_field: "name",
    avatar_field: "avatar",
    role_field: "",
    icon_url: "https://img.alicdn.com/tfs/TB1pTD.XQT2gK0jSZFkXXcIQFXa-160-160.png",
    display_name: "DingTalk",
    endpoints: {
      auth_endpoint: "https://oapi.dingtalk.com/connect/qrconnect",
      token_endpoint: "https://oapi.dingtalk.com/gettoken",
      userinfo_endpoint: "https://oapi.dingtalk.com/topapi/user/get"
    },
    scope: "snsapi_login"
  },
  wechat: {
    email_field: "",
    username_field: "openid",
    full_name_field: "nickname",
    avatar_field: "headimgurl",
    role_field: "",
    icon_url: "https://res.wx.qq.com/a/wx_fed/assets/res/NTI4MWU5.ico",
    display_name: "WeChat",
    endpoints: {
      auth_endpoint: "https://open.weixin.qq.com/connect/qrconnect",
      token_endpoint: "https://api.weixin.qq.com/sns/oauth2/access_token",
      userinfo_endpoint: "https://api.weixin.qq.com/sns/userinfo"
    },
    scope: "snsapi_login"
  },
  custom: {
    email_field: "",
    username_field: "",
    full_name_field: "",
    avatar_field: "",
    role_field: "",
    icon_url: "",
    display_name: "",
    endpoints: {
      auth_endpoint: "",
      token_endpoint: "",
      userinfo_endpoint: ""
    },
    scope: ""
  }
}, dl = ({ initialData: s, onRefresh: t }) => {
  const { message: a } = be.useApp(), { t: l } = ee("system"), { t: n } = ee("common"), [i] = o.useForm(), [r, p] = h((s == null ? void 0 : s.provider) || "custom"), [u, d] = h((s == null ? void 0 : s.provider) === "custom" || (s == null ? void 0 : s.provider) === "autoDiscover"), [m, b] = h((s == null ? void 0 : s.enabled) || !1), [y, M] = h((s == null ? void 0 : s.auto_create_user) || !1), { loading: A, data: $, refresh: _ } = w(V.system.getOauthSettings, {
    manual: !!s,
    onSuccess: (z) => {
      i.setFieldsValue(z), p(z.provider), d(z.provider === "custom" || z.provider === "autoDiscover"), b(z.enabled), M(z.auto_create_user);
    },
    onError: (z) => {
      a.error(l("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get OAuth settings", z);
    }
  });
  Ne(() => {
    s && (i.setFieldsValue(s), p(s.provider), d(s.provider === "custom" || s.provider === "autoDiscover"), b(s.enabled), M(s.auto_create_user));
  }, [s, i]);
  const q = (z) => {
    p(z), d(z === "custom" || z === "autoDiscover");
    const P = rl[z];
    P && i.setFieldsValue({
      auth_endpoint: P.endpoints.auth_endpoint,
      token_endpoint: P.endpoints.token_endpoint,
      userinfo_endpoint: P.endpoints.userinfo_endpoint,
      scope: P.scope,
      // Set field mappings
      email_field: P.email_field,
      username_field: P.username_field,
      full_name_field: P.full_name_field,
      avatar_field: P.avatar_field,
      role_field: P.role_field,
      // Set display configuration
      icon_url: P.icon_url,
      display_name: P.display_name
    });
  }, C = (z) => {
    b(z);
  }, U = (z) => {
    M(z);
  }, { loading: f, run: W } = w(V.system.updateOauthSettings, {
    manual: !0,
    onSuccess: () => {
      a.success(l("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), t ? t() : _();
    },
    onError: (z) => {
      a.error(l("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update OAuth settings", z);
    }
  }), ie = (z) => {
    W(z);
  }, Z = () => {
    t ? t() : _();
  }, { loading: de, run: te } = w(async ({ redirect_uri: z, ...P }) => {
    let X;
    return z ? X = new URL(z) : X = new URL(window.location.origin), X.pathname = Lt("/system/settings/oauth/test-callback"), X.searchParams.set("provider", r), V.system.testOauthConnection({ redirect_uri: X.toString(), ...P });
  }, {
    manual: !0,
    onSuccess: ({ url: z }) => {
      window.open(z, "_blank");
    },
    onError: (z) => {
      a.error(l("settings.oauth.testConnection.failed", { defaultValue: "Failed to test connection: {{error}}", error: z.message })), console.error("Failed to test OAuth connection", z);
    }
  }), B = () => r === "custom";
  return /* @__PURE__ */ e.jsx(ve, { spinning: A, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: i,
      layout: "vertical",
      onFinish: ie,
      initialValues: s || $,
      children: [
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "enabled",
            label: l("settings.oauth.enabled.label", { defaultValue: "Enable OAuth" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.enabled.tooltip", { defaultValue: "Enable or disable OAuth login for the system." }),
            children: /* @__PURE__ */ e.jsx(pe, { onChange: C })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "provider",
            label: l("settings.oauth.provider.label", { defaultValue: "OAuth Provider" }),
            tooltip: l("settings.oauth.provider.tooltip", { defaultValue: "Select an OAuth provider or configure a custom one." }),
            rules: [
              {
                required: m,
                message: l("settings.oauth.provider.required", { defaultValue: "Please select an OAuth provider." })
              }
            ],
            children: /* @__PURE__ */ e.jsxs(K, { onChange: q, disabled: !m, children: [
              /* @__PURE__ */ e.jsx(K.Option, { value: "github", children: l("settings.oauth.provider.options.github", { defaultValue: "GitHub" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "google", children: l("settings.oauth.provider.options.google", { defaultValue: "Google" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "dingtalk", children: l("settings.oauth.provider.options.dingtalk", { defaultValue: "DingTalk" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "wechat", children: l("settings.oauth.provider.options.wechat", { defaultValue: "WeChat" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "autoDiscover", children: l("settings.oauth.provider.options.autoDiscover", { defaultValue: "Auto Discover" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "custom", children: l("settings.oauth.provider.options.custom", { defaultValue: "Custom" }) })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "display_name",
            label: l("settings.oauth.displayName.label", { defaultValue: "Display Name" }),
            tooltip: l("settings.oauth.displayName.tooltip", { defaultValue: "The name displayed on the login button for this provider." }),
            children: /* @__PURE__ */ e.jsx(
              S,
              {
                disabled: !m,
                placeholder: r !== "custom" ? l(`settings.oauth.provider.options.${r}`, { defaultValue: r }) : ""
              }
            )
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "icon_url",
            label: l("settings.oauth.iconUrl.label", { defaultValue: "Icon URL" }),
            tooltip: l("settings.oauth.iconUrl.tooltip", { defaultValue: "URL of the icon for this provider. Displayed on the login button." }),
            rules: [
              {
                pattern: We,
                message: l("settings.oauth.iconUrl.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m, placeholder: "https://example.com/icon.png" })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "client_id",
            label: l("settings.oauth.clientId.label", { defaultValue: "Client ID" }),
            tooltip: l("settings.oauth.clientId.tooltip", { defaultValue: "The Client ID provided by the OAuth provider." }),
            rules: [
              {
                required: m,
                message: l("settings.oauth.clientId.required", { defaultValue: "Client ID is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "client_secret",
            label: l("settings.oauth.clientSecret.label", { defaultValue: "Client Secret" }),
            tooltip: l("settings.oauth.clientSecret.tooltip", { defaultValue: "The Client Secret provided by the OAuth provider. This will be stored encrypted." }),
            rules: [
              {
                required: m,
                message: l("settings.oauth.clientSecret.required", { defaultValue: "Client Secret is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S.Password, { disabled: !m, autoComplete: "new-password", visibilityToggle: !1, placeholder: l("settings.oauth.clientSecret.unchanged", { defaultValue: "Leave blank to keep unchanged" }) })
          }
        ),
        B() && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "auth_endpoint",
            label: l("settings.oauth.authEndpoint.label", { defaultValue: "Authorization Endpoint" }),
            tooltip: l("settings.oauth.authEndpoint.tooltip", { defaultValue: "The authorization endpoint URL of the OAuth provider." }),
            rules: [
              {
                required: m && r === "custom",
                message: l("settings.oauth.authEndpoint.required", { defaultValue: "Authorization Endpoint is required." })
              },
              {
                pattern: We,
                message: l("settings.oauth.authEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "wellknown_endpoint",
            hidden: r !== "autoDiscover",
            label: l("settings.oauth.wellknownEndpoint.label", { defaultValue: "Wellknown Endpoint" }),
            tooltip: l("settings.oauth.wellknownEndpoint.tooltip", { defaultValue: "The wellknown endpoint URL of the OAuth provider." }),
            rules: [
              {
                pattern: We,
                message: l("settings.oauth.wellknownEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              },
              {
                required: m && r === "autoDiscover",
                message: l("settings.oauth.wellknownEndpoint.required", { defaultValue: "Wellknown Endpoint is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m })
          }
        ),
        B() && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "token_endpoint",
            label: l("settings.oauth.tokenEndpoint.label", { defaultValue: "Token Endpoint" }),
            tooltip: l("settings.oauth.tokenEndpoint.tooltip", { defaultValue: "The token endpoint URL of the OAuth provider." }),
            rules: [
              {
                required: m && r === "custom",
                message: l("settings.oauth.tokenEndpoint.required", { defaultValue: "Token Endpoint is required." })
              },
              {
                pattern: We,
                message: l("settings.oauth.tokenEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m })
          }
        ),
        B() && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "userinfo_endpoint",
            label: l("settings.oauth.userInfoEndpoint.label", { defaultValue: "User Info Endpoint" }),
            tooltip: l("settings.oauth.userInfoEndpoint.tooltip", { defaultValue: "The user information endpoint URL of the OAuth provider." }),
            rules: [
              {
                required: m && r === "custom",
                message: l("settings.oauth.userInfoEndpoint.required", { defaultValue: "User Info Endpoint is required." })
              },
              {
                pattern: We,
                message: l("settings.oauth.userInfoEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "scope",
            label: l("settings.oauth.scope.label", { defaultValue: "Authorization Scope" }),
            tooltip: l("settings.oauth.scope.tooltip", { defaultValue: "The scopes to request from the OAuth provider, separated by spaces." }),
            rules: [
              {
                required: m,
                message: l("settings.oauth.scope.required", { defaultValue: "Scope is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "redirect_uri",
            label: l("settings.oauth.redirectUri.label", { defaultValue: "Redirect URI" }),
            tooltip: l("settings.oauth.redirectUri.tooltip", { defaultValue: "The Redirect URI registered with the OAuth provider. This should match the one configured in your application." }),
            rules: [(z) => z.getFieldValue("redirect_uri") !== "" ? {
              pattern: We,
              message: l("settings.oauth.redirectUri.invalidUrl", { defaultValue: "Please enter a valid URL." })
            } : { required: !1 }],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m, placeholder: `http://${window.location.host}${Lt(`/login?provider=settings.${r}`)}` })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "auto_create_user",
            label: l("settings.oauth.autoCreateUser.label", { defaultValue: "Auto Create User" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.autoCreateUser.tooltip", { defaultValue: "Automatically create a new user if one does not exist with the OAuth email." }),
            children: /* @__PURE__ */ e.jsx(pe, { onChange: U, disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "default_role",
            label: l("settings.oauth.defaultRole.label", { defaultValue: "Default Role" }),
            tooltip: l("settings.oauth.defaultRole.tooltip", { defaultValue: "The default role to assign to new users created via OAuth. Enter role ID." }),
            rules: [
              {
                required: m && y,
                message: l("settings.oauth.defaultRole.required", { defaultValue: "Default Role is required when auto create user is enabled." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !m || !y })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "role_mapping_mode",
            label: l("settings.oauth.roleMappingMode.label", { defaultValue: "Role Mapping Mode" }),
            tooltip: l("settings.oauth.roleMappingMode.tooltip", { defaultValue: "Controls how user roles are synchronized from OAuth2 provider." }),
            initialValue: "new_user_only",
            children: /* @__PURE__ */ e.jsxs(K, { disabled: !m, children: [
              /* @__PURE__ */ e.jsx(K.Option, { value: "disabled", children: l("settings.oauth.roleMappingMode.options.disabled.label", { defaultValue: "Disabled" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "new_user_only", children: l("settings.oauth.roleMappingMode.options.new_user_only.label", { defaultValue: "New User Only" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "temporary", children: l("settings.oauth.roleMappingMode.options.temporary.label", { defaultValue: "Temporary" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "enforce", children: l("settings.oauth.roleMappingMode.options.enforce.label", { defaultValue: "Enforce" }) })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          ot,
          {
            style: { marginBottom: 16 },
            type: "info",
            showIcon: !0,
            message: l("settings.oauth.roleMappingMode.infoTitle", { defaultValue: "Role Mapping Mode Information" }),
            description: /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsxs("p", { children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  l("settings.oauth.roleMappingMode.options.disabled.label", { defaultValue: "Disabled" }),
                  ":"
                ] }),
                " ",
                l("settings.oauth.roleMappingMode.options.disabled.description", { defaultValue: "Ignores role information from OAuth2 provider. New users get the default role." })
              ] }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  l("settings.oauth.roleMappingMode.options.new_user_only.label", { defaultValue: "New User Only" }),
                  ":"
                ] }),
                " ",
                l("settings.oauth.roleMappingMode.options.new_user_only.description", { defaultValue: "Uses OAuth2 roles only for newly created users. Existing users keep their current roles." })
              ] }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  l("settings.oauth.roleMappingMode.options.temporary.label", { defaultValue: "Temporary" }),
                  ":"
                ] }),
                " ",
                l("settings.oauth.roleMappingMode.options.temporary.description", { defaultValue: "Applies OAuth2 roles for the current session only without persisting them. Other login methods still use database roles." })
              ] }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  l("settings.oauth.roleMappingMode.options.enforce.label", { defaultValue: "Enforce" }),
                  ":"
                ] }),
                " ",
                l("settings.oauth.roleMappingMode.options.enforce.description", { defaultValue: "Always overwrites user roles with OAuth2 roles when available." })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "mfa_enabled",
            label: l("settings.oauth.mfaEnabled.label", { defaultValue: "MFA Enabled" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.mfaEnabled.tooltip", { defaultValue: "Enable MFA for OAuth login(Only valid when MFA is enabled by the user)." }),
            children: /* @__PURE__ */ e.jsx(pe, { disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(Ye, { children: l("settings.oauth.fieldMapping.title", { defaultValue: "Field Mapping" }) }),
        /* @__PURE__ */ e.jsx(
          ot,
          {
            style: { marginBottom: 16 },
            type: "info",
            showIcon: !0,
            message: l("settings.oauth.fieldMapping.autoDetectHint", { defaultValue: "For preset providers, fields are typically auto-detected. Customize if needed." }),
            description: u ? "" : l("settings.oauth.fieldMapping.presetDescription", { defaultValue: 'These fields are pre-filled based on the selected provider. You can switch to "Custom" provider to edit them directly.' })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "email_field",
            label: l("settings.oauth.fieldMapping.emailField.label", { defaultValue: "Email Field" }),
            tooltip: l("settings.oauth.fieldMapping.emailField.tooltip", { defaultValue: "The field name in the user info response that contains the user email. (e.g., email)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "email", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "username_field",
            label: l("settings.oauth.fieldMapping.usernameField.label", { defaultValue: "Username Field" }),
            tooltip: l("settings.oauth.fieldMapping.usernameField.tooltip", { defaultValue: "The field name in the user info response that contains the username. (e.g., login, sub)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "login", autoComplete: "off", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "full_name_field",
            label: l("settings.oauth.fieldMapping.fullNameField.label", { defaultValue: "Full Name Field" }),
            tooltip: l("settings.oauth.fieldMapping.fullNameField.tooltip", { defaultValue: "The field name in the user info response that contains the user's full name. (e.g., name)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "name", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "avatar_field",
            label: l("settings.oauth.fieldMapping.avatarField.label", { defaultValue: "Avatar URL Field" }),
            tooltip: l("settings.oauth.fieldMapping.avatarField.tooltip", { defaultValue: "The field name in the user info response that contains the URL to the user's avatar. (e.g., picture, avatar_url)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "avatar_url", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "role_field",
            label: l("settings.oauth.fieldMapping.roleField.label", { defaultValue: "Role Field" }),
            tooltip: l("settings.oauth.fieldMapping.roleField.tooltip", { defaultValue: "The field name in the user info response that contains the user's role. (Optional)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "role", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(
            L,
            {
              type: "primary",
              htmlType: "submit",
              loading: f,
              icon: /* @__PURE__ */ e.jsx(Qe, {}),
              children: n("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            L,
            {
              loading: de,
              onClick: async () => {
                const z = i.getFieldsValue();
                te(z);
              },
              children: l("settings.oauth.testConnection.button", { defaultValue: "Test Connection" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            L,
            {
              onClick: Z,
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: n("refresh", { defaultValue: "Refresh" })
            }
          )
        ] }) })
      ]
    }
  ) });
}, ul = () => {
  const { message: s } = be.useApp(), { t } = ee("system"), { t: a } = ee("common"), [l] = o.useForm(), { loading: n, data: i, refresh: r } = w(V.system.getSecuritySettings, {
    onSuccess: (m) => {
      l.setFieldsValue(m);
    },
    onError: (m) => {
      s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get system settings", m);
    }
  }), { loading: p, run: u } = w(V.system.updateSecuritySettings, {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), r();
    },
    onError: (m) => {
      s.error(t("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update system settings", m);
    }
  }), d = (m) => {
    u(m);
  };
  return /* @__PURE__ */ e.jsx(ve, { spinning: n, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: l,
      layout: "vertical",
      onFinish: d,
      initialValues: i,
      children: [
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "mfa_enforced",
            label: t("settings.security.mfa.label", { defaultValue: "Enforce Multi-Factor Authentication (MFA)" }),
            valuePropName: "checked",
            tooltip: t("settings.security.mfa.tooltip", { defaultValue: "If enabled, all users will be required to set up MFA." }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "password_complexity",
            label: t("settings.security.passwordComplexity.label", { defaultValue: "Password Complexity" }),
            tooltip: t("settings.security.passwordComplexity.tooltip", { defaultValue: "Define the complexity requirements for user passwords." }),
            children: /* @__PURE__ */ e.jsxs(K, { children: [
              /* @__PURE__ */ e.jsx(K.Option, { value: "low", children: t("settings.security.passwordComplexity.options.low", { defaultValue: "Low" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "medium", children: t("settings.security.passwordComplexity.options.medium", { defaultValue: "Medium" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "high", children: t("settings.security.passwordComplexity.options.high", { defaultValue: "High" }) }),
              /* @__PURE__ */ e.jsx(K.Option, { value: "very_high", children: t("settings.security.passwordComplexity.options.veryHigh", { defaultValue: "Very High" }) })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "password_min_length",
            label: t("settings.security.passwordMinLength.label", { defaultValue: "Minimum Password Length" }),
            tooltip: t("settings.security.passwordMinLength.tooltip", { defaultValue: "The minimum number of characters required for a password." }),
            rules: [{ type: "number", min: 6, max: 32 }],
            children: /* @__PURE__ */ e.jsx(fe, { min: 6, max: 32, style: { width: "100%" } })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "password_expiry_days",
            label: t("settings.security.passwordExpiry.label", { defaultValue: "Password Expiry (Days)" }),
            tooltip: t("settings.security.passwordExpiry.tooltip", { defaultValue: "Number of days after which passwords expire. Set to 0 to disable expiry." }),
            children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, addonAfter: t("settings.days", { defaultValue: "Days" }) })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "password_expiry_notify_days",
            label: t("settings.security.passwordExpiryNotify.label", { defaultValue: "Password Expiry Notification (Days Before Expiry)" }),
            tooltip: t("settings.security.passwordExpiryNotify.tooltip", { defaultValue: "Notify users by email this many days before password expiry. Set to 0 to disable." }),
            children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, addonAfter: t("settings.days", { defaultValue: "Days" }) })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "login_failure_lock",
            label: t("settings.security.loginFailureLock.label", { defaultValue: "Lock Account on Login Failure" }),
            valuePropName: "checked",
            tooltip: t("settings.security.loginFailureLock.tooltip", { defaultValue: "Lock user accounts after a specified number of failed login attempts." }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            noStyle: !0,
            shouldUpdate: (m, b) => m.login_failure_lock !== b.login_failure_lock,
            children: ({ getFieldValue: m }) => m("login_failure_lock") ? /* @__PURE__ */ e.jsx(
              o.Item,
              {
                name: "login_failure_attempts",
                label: t("settings.security.loginFailureAttempts.label", { defaultValue: "Login Failure Attempts" }),
                tooltip: t("settings.security.loginFailureAttempts.tooltip", { defaultValue: "Number of failed login attempts before locking the account." }),
                children: /* @__PURE__ */ e.jsx(fe, { min: 1, max: 10, style: { width: "100%" } })
              }
            ) : null
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            noStyle: !0,
            shouldUpdate: (m, b) => m.login_failure_lock !== b.login_failure_lock,
            children: ({ getFieldValue: m }) => m("login_failure_lock") ? /* @__PURE__ */ e.jsx(
              o.Item,
              {
                name: "login_failure_lockout_minutes",
                label: t("settings.security.loginFailureLockoutMinutes.label", { defaultValue: "Login Failure Lockout (Minutes)" }),
                tooltip: t("settings.security.loginFailureLockoutMinutes.tooltip", { defaultValue: "Number of minutes to lock the account after a specified number of failed login attempts." }),
                children: /* @__PURE__ */ e.jsx(fe, { min: 1, max: 10, style: { width: "100%" }, addonAfter: t("settings.minutes", { defaultValue: "Minutes" }) })
              }
            ) : null
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "history_password_check",
            label: t("settings.security.historyPasswordCheck.label", { defaultValue: "Enforce Password History Policy" }),
            valuePropName: "checked",
            tooltip: t("settings.security.historyPasswordCheck.tooltip", { defaultValue: "Prevent users from reusing recent passwords." }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            noStyle: !0,
            shouldUpdate: (m, b) => m.history_password_check !== b.history_password_check,
            children: ({ getFieldValue: m }) => m("history_password_check") ? /* @__PURE__ */ e.jsx(
              o.Item,
              {
                name: "history_password_count",
                label: t("settings.security.historyPasswordCount.label", { defaultValue: "Password History Count" }),
                tooltip: t("settings.security.historyPasswordCount.tooltip", { defaultValue: "Number of previous passwords to remember and prevent reuse." }),
                children: /* @__PURE__ */ e.jsx(fe, { min: 1, max: 10, style: { width: "100%" } })
              }
            ) : null
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "user_inactive_days",
            label: t("settings.security.inactiveAccountLock.label", { defaultValue: "Auto-lock Inactive Accounts (Days)" }),
            tooltip: t("settings.security.inactiveAccountLock.tooltip", { defaultValue: "Number of days of inactivity after which user accounts are automatically locked. Set to 0 to disable." }),
            children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, addonAfter: t("settings.days", { defaultValue: "Days" }) })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "session_timeout_minutes",
            label: t("settings.security.sessionTimeout.label", { defaultValue: "Session Timeout (Minutes)" }),
            tooltip: t("settings.security.sessionTimeout.tooltip", { defaultValue: "Automatically log out users after a period of inactivity." }),
            children: /* @__PURE__ */ e.jsx(fe, { min: 5, style: { width: "100%" }, addonAfter: t("settings.minutes", { defaultValue: "Minutes" }) })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "session_idle_timeout_minutes",
            label: t("settings.security.sessionIdleTimeout.label", { defaultValue: "Session Idle Timeout (Minutes)" }),
            tooltip: t("settings.security.sessionIdleTimeout.tooltip", { defaultValue: "Automatically log out users after a period of inactivity." }),
            children: /* @__PURE__ */ e.jsx(fe, { min: 5, style: { width: "100%" }, addonAfter: t("settings.minutes", { defaultValue: "Minutes" }) })
          }
        ),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(
            L,
            {
              type: "primary",
              htmlType: "submit",
              loading: p,
              icon: /* @__PURE__ */ e.jsx(Qe, {}),
              children: a("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            L,
            {
              onClick: () => r(),
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: a("refresh", { defaultValue: "Refresh" })
            }
          )
        ] }) })
      ]
    }
  ) });
}, cl = ({ fetchItems: s, importItems: t, columns: a, ...l }) => {
  const { message: n } = be.useApp(), { t: i } = ee("system"), [r, p] = h([]), [u, d] = h([]), { run: m, loading: b } = w(s, {
    onError: (A) => {
      n.error(i("settings.ldap.importError", { error: `${A.message}` }));
    },
    onSuccess: (A) => {
      p(A);
    },
    manual: !0
  }), { run: y, loading: M } = w(async () => {
    for (const A of u.filter(($) => {
      const _ = r.find((q) => q.ldap_dn === $);
      return !(!_ || _.status === "imported");
    })) {
      const $ = await t([A]);
      p((_) => [..._].map((C) => {
        for (const U of $)
          if (C.ldap_dn === U.ldap_dn)
            return { ...U, status: "imported" };
        return C;
      }));
    }
  }, {
    manual: !0
  });
  return Ne(() => {
    l.visible && (p([]), m(), d([]));
  }, [l.visible]), /* @__PURE__ */ e.jsx(
    je,
    {
      title: i("settings.ldap.importTitle"),
      ...l,
      onOk: () => {
        y();
      },
      width: 900,
      confirmLoading: M,
      loading: b,
      children: /* @__PURE__ */ e.jsx(
        De,
        {
          rowKey: "ldap_dn",
          rowSelection: {
            onChange: (A) => {
              d(A);
            },
            getCheckboxProps: (A) => ({
              disabled: A.status === "imported"
            })
          },
          columns: a.map(({ render: A, ...$ }) => A ? {
            ...$,
            render: (_, q, C) => {
              const U = u.includes(q.ldap_dn) && M && q.status !== "imported";
              return A(_, q, C, U);
            }
          } : $),
          dataSource: r,
          pagination: !1,
          scroll: { y: 400, x: "max-content" }
        }
      )
    }
  );
}, ml = () => {
  var q, C, U;
  const { message: s } = be.useApp(), { t } = ee("system"), [a] = o.useForm(), [l, n] = h(!1), [i, r] = h(null), [p, u] = h(!1), [d, m] = h(!1), [b] = o.useForm(), [y, M] = h(!1);
  w(V.system.getLdapSettings, {
    onSuccess: (f) => {
      a.setFieldsValue(f), M(f.enabled);
    },
    onError: (f) => {
      s.error(t("settings.ldap.loadError", { defaultValue: "Failed to load LDAP settings: {{error}}", error: `${f.message}` }));
    }
  }), Ne(() => {
    r(null);
  }, [p]);
  const A = async (f) => {
    n(!0);
    try {
      await V.system.updateLdapSettings(f), s.success(t("settings.ldap.saveSuccess", { defaultValue: "LDAP settings saved successfully." }));
    } catch {
      s.error(t("settings.ldap.saveError", { defaultValue: "Failed to save LDAP settings." }));
    } finally {
      n(!1);
    }
  }, { run: $, loading: _ } = w(async (f) => {
    const W = await a.validateFields();
    return await V.system.testLdapConnection({
      ...f,
      ...W
    });
  }, {
    onSuccess: (f) => {
      r(f);
    },
    onError: (f) => {
      s.error(t("settings.ldap.testError", { defaultValue: "LDAP connection test failed: {{error}}", error: `${f.message}` }));
    },
    manual: !0
  });
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(
      o,
      {
        form: a,
        layout: "vertical",
        onFinish: A,
        initialValues: {
          user_attr: "uid",
          email_attr: "mail",
          display_name_attr: "displayName",
          default_role: "user"
        },
        children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.enabled", { defaultValue: "Enable LDAP Authentication" }),
              name: "enabled",
              valuePropName: "checked",
              children: /* @__PURE__ */ e.jsx(pe, { onChange: (f) => M(f) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.serverUrl", { defaultValue: "LDAP Server URL" }),
              name: "server_url",
              rules: [{ required: y, message: t("settings.ldap.serverUrlRequired", { defaultValue: "LDAP Server URL is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y, placeholder: "ldap://ldap.example.com:389" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.bindDn", { defaultValue: "Bind DN" }),
              name: "bind_dn",
              rules: [{ required: y, message: t("settings.ldap.bindDnRequired", { defaultValue: "Bind DN is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y, placeholder: "cn=admin,dc=example,dc=com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.bindPassword", { defaultValue: "Bind Password" }),
              name: "bind_password",
              rules: [{ required: y, message: t("settings.ldap.bindPasswordRequired", { defaultValue: "Bind Password is required." }) }],
              children: /* @__PURE__ */ e.jsx(S.Password, { hidden: !0, autoComplete: "new-password" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.baseDn", { defaultValue: "Base DN" }),
              name: "base_dn",
              rules: [{ required: y, message: t("settings.ldap.baseDnRequired", { defaultValue: "Base DN is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y, placeholder: "dc=example,dc=com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.userFilter", { defaultValue: "User Filter" }),
              name: "user_filter",
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y, hidden: !0, autoComplete: "off", placeholder: "(objectClass=person)" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.userAttr", { defaultValue: "User Attribute" }),
              name: "user_attr",
              rules: [{ required: y, message: t("settings.ldap.userAttrRequired", { defaultValue: "User Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.emailAttr", { defaultValue: "Email Attribute" }),
              name: "email_attr",
              rules: [{ required: y, message: t("settings.ldap.emailAttrRequired", { defaultValue: "Email Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.displayNameAttr", { defaultValue: "Display Name Attribute" }),
              name: "display_name_attr",
              rules: [{ required: y, message: t("settings.ldap.displayNameAttrRequired", { defaultValue: "Display Name Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.defaultRole", { defaultValue: "Default Role" }),
              name: "default_role",
              rules: [{ required: y, message: t("settings.ldap.defaultRoleRequired", { defaultValue: "Default Role is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "timeout",
              label: t("settings.ldap.timeout", { defaultValue: "Timeout" }),
              tooltip: t("settings.ldap.timeoutTooltip", { defaultValue: "Timeout for LDAP connection in seconds" }),
              children: /* @__PURE__ */ e.jsx(S, { type: "number", defaultValue: 15, disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(Ye, { children: t("settings.ldap.tlsDivider", { defaultValue: "TLS Configuration" }) }),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.startTls", { defaultValue: "Use StartTLS" }),
              name: "start_tls",
              valuePropName: "checked",
              children: /* @__PURE__ */ e.jsx(pe, { disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.insecure", { defaultValue: "Skip TLS Verification (Insecure)" }),
              name: "insecure",
              valuePropName: "checked",
              children: /* @__PURE__ */ e.jsx(pe, { disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.caCert", { defaultValue: "CA Certificate" }),
              name: "ca_cert",
              children: /* @__PURE__ */ e.jsx(S.TextArea, { placeholder: t("settings.ldap.caCertPlaceholder", { defaultValue: `-----BEGIN CERTIFICATE-----
...` }), disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.clientCert", { defaultValue: "Client Certificate" }),
              name: "client_cert",
              children: /* @__PURE__ */ e.jsx(S.TextArea, { placeholder: t("settings.ldap.clientCertPlaceholder", { defaultValue: `-----BEGIN CERTIFICATE-----
...` }), disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.clientKey", { defaultValue: "Client Key" }),
              name: "client_key",
              children: /* @__PURE__ */ e.jsx(S.TextArea, { placeholder: t("settings.ldap.clientKeyPlaceholder", { defaultValue: `-----BEGIN PRIVATE KEY-----
...` }), disabled: !y })
            }
          ),
          /* @__PURE__ */ e.jsxs(o.Item, { children: [
            /* @__PURE__ */ e.jsx(ye, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", loading: l, children: t("settings.ldap.save", { defaultValue: "Save Settings" }) }) }),
            /* @__PURE__ */ e.jsx(ye, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(
              L,
              {
                disabled: !y,
                style: { marginLeft: 8 },
                onClick: () => u(!0),
                children: t("settings.ldap.testConnection", { defaultValue: "Test Connection" })
              }
            ) }),
            /* @__PURE__ */ e.jsx(ye, { permissions: ["authorization:user:create"], children: /* @__PURE__ */ e.jsx(
              L,
              {
                disabled: !y,
                style: { marginLeft: 8 },
                onClick: () => {
                  m(!0);
                },
                children: t("settings.ldap.import", { defaultValue: "Import Users" })
              }
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs(
      je,
      {
        getContainer: ".site-layout",
        title: t("settings.ldap.test.title", { defaultValue: "Test LDAP Connection" }),
        open: p,
        onCancel: () => u(!1),
        footer: null,
        children: [
          /* @__PURE__ */ e.jsxs(
            o,
            {
              form: b,
              layout: "vertical",
              onFinish: $,
              children: [
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    label: t("settings.ldap.test.username", { defaultValue: "LDAP Username" }),
                    name: "username",
                    rules: [{ required: !0, message: t("settings.ldap.test.usernameRequired", { defaultValue: "Please enter LDAP username for testing." }) }],
                    children: /* @__PURE__ */ e.jsx(S, { disabled: !y })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    label: t("settings.ldap.test.password", { defaultValue: "LDAP Password" }),
                    name: "password",
                    rules: [{ required: !0, message: t("settings.ldap.test.passwordRequired", { defaultValue: "Please enter LDAP password for testing." }) }],
                    children: /* @__PURE__ */ e.jsx(S.Password, { disabled: !y })
                  }
                ),
                /* @__PURE__ */ e.jsxs(o.Item, { children: [
                  /* @__PURE__ */ e.jsx(ye, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(L, { disabled: !y, type: "primary", htmlType: "submit", children: t("settings.ldap.test.test", { defaultValue: "Test" }) }) }),
                  /* @__PURE__ */ e.jsx(
                    L,
                    {
                      style: { marginLeft: 8 },
                      onClick: () => u(!1),
                      children: t("settings.ldap.test.cancel", { defaultValue: "Cancel" })
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(ve, { spinning: _, children: /* @__PURE__ */ e.jsx(xs, { active: _, loading: _, children: i && (i.user ? /* @__PURE__ */ e.jsxs(Ve, { bordered: !0, children: [
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "Username", span: 3, children: i.user.username }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "Email", span: 3, children: i.user.email }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "FullName", span: 3, children: i.user.full_name }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "CreatedAt", span: 3, children: i.user.created_at }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "UpdatedAt", span: 3, children: i.user.updated_at })
          ] }) : /* @__PURE__ */ e.jsx(
            ys,
            {
              direction: "vertical",
              current: (q = i.message) == null ? void 0 : q.findIndex((f) => !f.success),
              status: (C = i.message) != null && C.find((f) => !f.success) ? "error" : "finish",
              items: (U = i.message) == null ? void 0 : U.map((f) => ({
                status: f.success ? "finish" : "error",
                title: f.message
              }))
            }
          )) }) })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(
      cl,
      {
        visible: d,
        onCancel: () => m(!1),
        fetchItems: () => V.system.importLdapUsers({}),
        importItems: (f) => V.system.importLdapUsers({ user_dn: f }),
        columns: [{
          title: t("settings.ldap.username", { defaultValue: "Username" }),
          dataIndex: "username"
        }, {
          title: t("settings.ldap.email", { defaultValue: "Email" }),
          dataIndex: "email"
        }, {
          title: t("settings.ldap.fullName", { defaultValue: "Full Name" }),
          dataIndex: "full_name"
        }, {
          title: t("settings.ldap.importStatus", { defaultValue: "Import Status" }),
          dataIndex: "imported",
          fixed: "right",
          render: (f, W, ie, Z) => Z ? /* @__PURE__ */ e.jsx(ve, { indicator: /* @__PURE__ */ e.jsx(Ts, { spin: !0 }) }) : f ? /* @__PURE__ */ e.jsx(Fs, { twoToneColor: "#52c41a" }) : W.id ? /* @__PURE__ */ e.jsx(me, { color: "blue", children: t("settings.ldap.importTypeBound", { defaultValue: "Bound" }) }) : /* @__PURE__ */ e.jsx(me, { color: "green", children: t("settings.ldap.importTypeNew", { defaultValue: "New" }) })
        }]
      }
    )
  ] });
}, pl = () => {
  const { message: s } = be.useApp(), { t } = ee("system"), { t: a } = ee("common"), [l] = o.useForm(), [n, i] = h(null), [r, p] = h(!1), [u] = o.useForm(), [d, m] = h(!1), { data: b } = w(V.system.getSmtpSettingFields), { loading: y } = w(V.system.getSmtpSettings, {
    onSuccess: (C) => {
      l.setFieldsValue(C), m(C.enabled);
    },
    onError: (C) => {
      s.error(t("settings.smtp.loadError", { defaultValue: "Failed to load SMTP settings: {{error}}", error: `${C.message}` }));
    }
  });
  Ne(() => {
    i(null);
  }, [r]);
  const { run: M, loading: A } = w(({ port: C, ...U }) => V.system.updateSmtpSettings({ ...U, port: Number(C) }), {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.smtp.saveSuccess", { defaultValue: "SMTP settings saved successfully." }));
    },
    onError: (C) => {
      s.error(t("settings.smtp.saveError", { defaultValue: "Failed to save SMTP settings: {{error}}", error: `${C.message}` }));
    }
  }), { run: $, loading: _ } = w(async (C) => {
    const { port: U, ...f } = await l.validateFields();
    return await V.system.testSmtpConnection({
      ...C,
      ...f,
      port: Number(U)
    });
  }, {
    onSuccess: (C) => {
      i(C);
    },
    onError: (C) => {
      s.error(t("settings.smtp.testError", { defaultValue: "SMTP connection test failed: {{error}}", error: `${C.message}` }));
    },
    manual: !0
  }), q = (C) => {
    switch (C.value_type) {
      case "number":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, disabled: !d, min: C.min, max: C.max, step: C.step });
      case "percentage":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, disabled: !d, min: 0, max: 100, step: C.step || 0.01, addonAfter: "%" });
      case "string_list":
        return /* @__PURE__ */ e.jsx(K, { mode: "tags", tokenSeparators: [","], disabled: !d });
      case "enum":
        return /* @__PURE__ */ e.jsx(K, { disabled: !d, options: C.enum_options || [] });
      case "rich_text":
        return /* @__PURE__ */ e.jsx(ns, { theme: "snow", readOnly: !d });
      case "string":
      default:
        return /* @__PURE__ */ e.jsx(S, { disabled: !d });
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(ve, { spinning: y, children: /* @__PURE__ */ e.jsxs(
      o,
      {
        form: l,
        layout: "vertical",
        onFinish: M,
        initialValues: {
          port: 587,
          encryption: "STARTTLS"
        },
        children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.enabled", { defaultValue: "Enable SMTP" }),
              name: "enabled",
              valuePropName: "checked",
              children: /* @__PURE__ */ e.jsx(pe, { onChange: (C) => m(C) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.host", { defaultValue: "SMTP Host" }),
              name: "host",
              rules: [{ required: d, message: t("settings.smtp.hostRequired", { defaultValue: "SMTP Host is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !d, placeholder: "smtp.example.com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.port", { defaultValue: "SMTP Port" }),
              name: "port",
              rules: [{ required: d, message: t("settings.smtp.portRequired", { defaultValue: "SMTP Port is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { type: "number", disabled: !d, placeholder: "587" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.username", { defaultValue: "Username" }),
              name: "username",
              rules: [{ required: d, message: t("settings.smtp.usernameRequired", { defaultValue: "Username is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !d, placeholder: "user@example.com", autoComplete: "off" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.password", { defaultValue: "Password" }),
              name: "password",
              children: /* @__PURE__ */ e.jsx(S.Password, { disabled: !d, autoComplete: "new-password" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.encryption", { defaultValue: "Encryption" }),
              name: "encryption",
              rules: [{ required: d, message: t("settings.smtp.encryptionRequired", { defaultValue: "Encryption is required." }) }],
              children: /* @__PURE__ */ e.jsxs(Ke.Group, { disabled: !d, children: [
                /* @__PURE__ */ e.jsx(Ke.Button, { value: "None", children: t("settings.smtp.encryptionNone", { defaultValue: "None" }) }),
                /* @__PURE__ */ e.jsx(Ke.Button, { value: "SSL/TLS", children: t("settings.smtp.encryptionSslTls", { defaultValue: "SSL/TLS" }) }),
                /* @__PURE__ */ e.jsx(Ke.Button, { value: "STARTTLS", children: t("settings.smtp.encryptionStartTls", { defaultValue: "STARTTLS" }) })
              ] })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.fromAddress", { defaultValue: "From Address" }),
              name: "from_address",
              rules: [
                { required: d, message: t("settings.smtp.fromAddressRequired", { defaultValue: "From Address is required." }) },
                { type: "email", message: t("settings.smtp.fromAddressInvalid", { defaultValue: "Invalid email address." }) }
              ],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !d, placeholder: "noreply@example.com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.fromName", { defaultValue: "From Name" }),
              name: "from_name",
              children: /* @__PURE__ */ e.jsx(S, { disabled: !d, placeholder: t("settings.smtp.fromNamePlaceholder", { defaultValue: "System Notifications" }) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.adminEmails", { defaultValue: "Admin Emails" }),
              name: "admin_emails",
              tooltip: t("settings.smtp.adminEmailsTooltip", { defaultValue: "Email addresses that receive admin notifications." }),
              children: /* @__PURE__ */ e.jsx(
                K,
                {
                  mode: "tags",
                  tokenSeparators: [","],
                  disabled: !d,
                  placeholder: t("settings.smtp.adminEmailsPlaceholder", { defaultValue: "Enter email addresses" })
                }
              )
            }
          ),
          /* @__PURE__ */ e.jsx(Ye, { children: t("settings.smtp.templateDivider", { defaultValue: "Template Configuration" }) }),
          (b || []).map((C) => /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t(C.label_key || `settings.smtp.${C.key}`, { defaultValue: C.key }),
              name: C.key,
              tooltip: C.tooltip_key ? t(C.tooltip_key, { defaultValue: "" }) : void 0,
              children: q(C)
            },
            C.key
          )),
          /* @__PURE__ */ e.jsxs(o.Item, { children: [
            /* @__PURE__ */ e.jsx(ye, { permission: "system:settings:update", children: /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", loading: A, style: { marginRight: 8 }, children: a("save", { defaultValue: "Save" }) }) }),
            /* @__PURE__ */ e.jsx(
              L,
              {
                onClick: () => p(!0),
                disabled: !d || _,
                loading: _,
                children: t("settings.smtp.testConnection", { defaultValue: "Test Connection" })
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: t("settings.smtp.testConnectionTitle", { defaultValue: "Test SMTP Connection" }),
        open: r,
        onCancel: () => p(!1),
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: () => p(!1), children: a("cancel", { defaultValue: "Cancel" }) }, "back"),
          /* @__PURE__ */ e.jsx(L, { type: "primary", loading: _, onClick: () => u.submit(), children: t("settings.smtp.sendTestEmail", { defaultValue: "Send Test Email" }) }, "submit")
        ],
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: u,
            layout: "vertical",
            onFinish: (C) => $(C),
            children: [
              /* @__PURE__ */ e.jsx(
                o.Item,
                {
                  label: t("settings.smtp.testEmailRecipient", { defaultValue: "Recipient Email Address" }),
                  name: "to",
                  rules: [
                    { required: !0, message: t("settings.smtp.testEmailRecipientRequired", { defaultValue: "Recipient email address is required." }) },
                    { type: "email", message: t("settings.smtp.testEmailRecipientInvalid", { defaultValue: "Invalid email address." }) }
                  ],
                  children: /* @__PURE__ */ e.jsx(S, { placeholder: "test@example.com" })
                }
              ),
              n && /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.smtp.testResult", { defaultValue: "Test Result" }), children: n.success ? /* @__PURE__ */ e.jsx("span", { style: { color: "green" }, children: t("settings.smtp.testSuccess", { defaultValue: "Connection successful!" }) }) : /* @__PURE__ */ e.jsx("span", { style: { color: "red" }, children: t("settings.smtp.testFailed", { defaultValue: "Connection failed: {{error}}", error: n.message }) }) })
            ]
          }
        )
      }
    )
  ] });
}, fl = () => {
  const { message: s } = be.useApp(), { t, i18n: a } = ee("system"), { t: l } = ee("common"), [n] = o.useForm(), { fetchSiteConfig: i, currentOrgId: r } = wt(), { user: p } = Ks(), u = o.useWatch("enable_multi_org", n), d = o.useWatch("default_organization_id", n), m = ge(() => {
    var W;
    const f = (W = p == null ? void 0 : p.organizations) == null ? void 0 : W.find((ie) => ie.id === r);
    return f != null && f.name ? `${f.name} (${r})` : r || "";
  }, [p == null ? void 0 : p.organizations, r]), b = ge(() => {
    var W;
    const f = (W = p == null ? void 0 : p.organizations) == null ? void 0 : W.find((ie) => ie.id === d);
    return f != null && f.name ? `${f.name} (${d})` : d || "";
  }, [p == null ? void 0 : p.organizations, d]), { loading: y, data: M, refresh: A } = w(V.system.getSystemBaseSettings, {
    onSuccess: (f) => {
      n.setFieldsValue(f);
    },
    onError: (f) => {
      s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get system settings", f);
    }
  }), { loading: $, run: _ } = w(V.system.updateSystemBaseSettings, {
    manual: !0,
    onSuccess: async () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), A(), await i();
    },
    onError: (f) => {
      s.error(t("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update system settings", f);
    }
  }), { loading: q, run: C } = w(V.system.clearSiteCache, {
    manual: !0,
    onSuccess: () => {
      s.success(
        t("settings.base.clearSiteCacheSuccess", { defaultValue: "Site cache cleared successfully" })
      );
    },
    onError: (f) => {
      s.error(t("settings.base.clearSiteCacheFailed", { defaultValue: "Failed to clear site cache" })), console.error("Failed to clear site cache", f);
    }
  }), U = (f) => {
    _(f);
  };
  return /* @__PURE__ */ e.jsx(ve, { spinning: y, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: n,
      layout: "vertical",
      onFinish: U,
      initialValues: M,
      children: [
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.name", { defaultValue: "Name" }), children: /* @__PURE__ */ e.jsx(Jt, { items: [{
          key: "default",
          label: l("language.default", { defaultValue: "Default" }),
          forceRender: !0,
          children: /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", children: /* @__PURE__ */ e.jsx(S, {}) }) })
        }, ...Ws.map((f) => ({
          key: f.lang,
          label: a.language !== f.lang ? l(`language.${f.lang}`, { defaultValue: f.label, lang: f.label }) : f.label,
          forceRender: !0,
          children: /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(o.Item, { name: ["name_i18n", f.lang], children: /* @__PURE__ */ e.jsx(S, {}) }) })
        }))] }) }),
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.logo", { defaultValue: "Logo" }), name: "logo", children: /* @__PURE__ */ e.jsx(S, {}) }),
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.homePage", { defaultValue: "Home Page" }), name: "home_page", children: /* @__PURE__ */ e.jsx(S, {}) }),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.disableLocalUserLogin", { defaultValue: "Disable Local User Login" }),
            name: "disable_local_user_login",
            tooltip: t("settings.base.disableLocalUserLoginTooltip", { defaultValue: "Disable local user login, It is only valid when other authentication methods are enabled." }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.enableMultiOrg", { defaultValue: "Enable Multi-Organization" }),
            name: "enable_multi_org",
            tooltip: t("settings.base.enableMultiOrgTooltip", {
              defaultValue: "Enable multi-organization feature. When enabled, organizations can be managed in the Organization Management tab. When disabled, the current organization becomes the default organization."
            }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(o.Item, { name: "default_organization_id", hidden: !0, children: /* @__PURE__ */ e.jsx(S, {}) }),
        !u && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.defaultOrganization", { defaultValue: "Default Organization" }),
            tooltip: t("settings.base.defaultOrganizationTooltip", {
              defaultValue: "Used when multi-organization is disabled. Switching multi-organization off sets this to the currently selected organization."
            }),
            children: /* @__PURE__ */ e.jsx(S, { value: b, disabled: !0 })
          }
        ),
        u && m && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.currentOrganization", { defaultValue: "Current Organization" }),
            tooltip: t("settings.base.currentOrganizationTooltip", {
              defaultValue: "If you disable multi-organization, this organization will become the default organization."
            }),
            children: /* @__PURE__ */ e.jsx(S, { value: m, disabled: !0 })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.enableSkillToolBinding", { defaultValue: "Link AI tools to skills" }),
            name: "enable_skill_tool_binding",
            tooltip: t("settings.base.enableSkillToolBindingTooltip", {
              defaultValue: "When enabled, AI chat narrows tools by skill bindings when skills are in scope (still within role AI tool permissions)."
            }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.showToolCalls", { defaultValue: "Show tool calls" }),
            name: "show_tool_calls",
            valuePropName: "checked",
            tooltip: t("settings.base.showToolCallsTooltip", {
              defaultValue: "When enabled, AI chat shows server tool calls under each assistant message. Client tools and confirmation cards are unchanged."
            }),
            children: /* @__PURE__ */ e.jsx(pe, {})
          }
        ),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(
            L,
            {
              type: "primary",
              htmlType: "submit",
              loading: $,
              icon: /* @__PURE__ */ e.jsx(Qe, {}),
              children: l("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            L,
            {
              onClick: () => A(),
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: l("refresh", { defaultValue: "Refresh" })
            }
          ),
          /* @__PURE__ */ e.jsx(ye, { permission: "system:settings:update", children: /* @__PURE__ */ e.jsx(
            Kt,
            {
              title: t("settings.base.clearSiteCacheConfirm", {
                defaultValue: "Clear all server-side application caches? Active sessions may need to sign in again."
              }),
              okText: l("ok", { defaultValue: "OK" }),
              cancelText: l("cancel", { defaultValue: "Cancel" }),
              onConfirm: () => C(),
              children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Is, {}), loading: q, children: t("settings.base.clearSiteCache", { defaultValue: "Clear site cache" }) })
            }
          ) })
        ] }) })
      ]
    }
  ) });
}, { TextArea: Ot } = S, gl = ({ schema: s, uiSchema: t, name: a, provider: l }) => {
  const { t: n } = ee("ai", { keyPrefix: `models.${l}.form` });
  return /* @__PURE__ */ e.jsx(
    is,
    {
      name: a,
      schema: s,
      uiSchema: t,
      t: n
    }
  );
}, hl = () => {
  var lt;
  const { message: s, modal: t } = be.useApp(), { t: a } = ee("ai"), { t: l } = ee("common"), n = Me(), { hasPermission: i } = Ct(), r = i("ai:models:update"), [p] = o.useForm(), [u, d] = h(!1), [m, b] = h(!1), [y, M] = h(null), [A, $] = h(""), [_, q] = h(""), [C, U] = h(!1), [f, W] = h(!1), [ie, Z] = h(!1), [de, te] = h([]), [B, z] = h({}), [P, X] = h({}), [Q, k] = h([]), { loading: j, data: v } = w(
    () => V.ai.getAiTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (g) => {
        s.error(a("models.fetchTypeDefinitionsFailed", { defaultValue: "Failed to fetch AI type definitions" })), console.error("Failed to fetch AI type definitions:", g);
      }
    }
  ), N = ge(() => v == null ? void 0 : v.find((g) => g.provider === _), [v, _]), { loading: J, data: H, refresh: ne } = w(
    () => V.ai.listAiModels({ current: 1, page_size: 100, search: A }),
    {
      refreshDeps: [A],
      onError: (g) => {
        s.error(a("models.fetchFailed", { defaultValue: "Failed to fetch AI models" })), console.error("Failed to fetch AI models:", g);
      }
    }
  ), { loading: he, run: Ie } = w(
    ({ config: g, ...R }) => V.ai.createAiModel({ config: g ?? {}, ...R }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.createSuccess", { defaultValue: "AI model created successfully" })), d(!1), ne();
      },
      onError: (g) => {
        s.error(a("models.createFailed", { defaultValue: "Failed to create AI model" })), console.error("Failed to create AI model:", g);
      }
    }
  ), { loading: Ae, run: Ce } = w(
    ({ id: g, data: R }) => V.ai.updateAiModel({ id: g }, R),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.updateSuccess", { defaultValue: "AI model updated successfully" })), d(!1), ne();
      },
      onError: (g) => {
        s.error(a("models.updateFailed", { defaultValue: "Failed to update AI model" })), console.error("Failed to update AI model:", g);
      }
    }
  ), { runAsync: _e } = w(
    (g) => V.ai.deleteAiModel({ id: g }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.deleteSuccess", { defaultValue: "AI model deleted successfully" })), ne();
      },
      onError: (g) => {
        s.error(a("models.deleteFailed", { defaultValue: "Failed to delete AI model" })), console.error("Failed to delete AI model:", g);
      }
    }
  ), { runAsync: Se } = w(
    (g) => V.ai.testAiModel({ id: g }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.testSuccess", { defaultValue: "AI model connection test successful" }));
      },
      onError: (g) => {
        s.error(a("models.testFailedDetail", {
          defaultValue: "AI model connection test failed: {{error}}",
          error: g.message
        })), console.error("Failed to test AI model:", g);
      }
    }
  ), { loading: Ee, runAsync: T } = w(
    (g) => V.ai.testAiModelConfig({
      provider: g.provider,
      config: g.config ?? {}
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.testSuccess", { defaultValue: "AI model connection test successful" }));
      },
      onError: (g) => {
        s.error(a("models.testFailedDetail", {
          defaultValue: "AI model connection test failed: {{error}}",
          error: g.message
        })), console.error("Failed to test AI model config:", g);
      }
    }
  ), oe = async () => {
    try {
      const g = await p.validateFields();
      await T(g);
    } catch (g) {
      if (g && typeof g == "object" && "errorFields" in g)
        return;
    }
  }, { runAsync: xe } = w(
    (g) => V.ai.setDefaultAiModel({ id: g }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.setDefaultSuccess", { defaultValue: "Default AI model set successfully" })), ne();
      },
      onError: (g) => {
        s.error(a("models.setDefaultFailed", { defaultValue: "Failed to set default AI model" })), console.error("Failed to set default AI model:", g);
      }
    }
  ), Te = de.some(
    (g) => (B[g.key] ?? "") !== (P[g.key] ?? "")
  ), Re = (g, R) => a(`models.purposes.${g}.label`, { defaultValue: R || g }), O = async () => {
    U(!0), W(!0);
    try {
      const [g, R] = await Promise.all([
        V.ai.listAiModelPurposes(),
        V.ai.listAiModels({ current: 1, page_size: 100, search: "" })
      ]), ce = {};
      for (const at of g)
        ce[at.key] = at.model_id ?? "";
      te(g), X(ce), z(ce), k(R.data ?? []);
    } catch (g) {
      s.error(a("models.purposeFetchFailed", { defaultValue: "Failed to load purpose assignments" })), console.error("Failed to load purpose assignments:", g), U(!1);
    } finally {
      W(!1);
    }
  }, D = () => {
    ie || U(!1);
  }, re = async () => {
    const g = de.filter(
      (R) => (B[R.key] ?? "") !== (P[R.key] ?? "")
    );
    if (g.length === 0) {
      U(!1);
      return;
    }
    Z(!0);
    try {
      for (const R of g)
        await V.ai.setAiModelPurpose({ purpose: R.key }, { model_id: B[R.key] ?? "" });
      s.success(a("models.purposeSaveSuccess", { defaultValue: "Purpose assignments saved" })), U(!1), ne();
    } catch (R) {
      s.error(a("models.purposeSaveFailed", { defaultValue: "Failed to save purpose assignments" })), console.error("Failed to save purpose assignments:", R), ne();
    } finally {
      Z(!1);
    }
  }, E = (g) => {
    const R = g.purposes ?? [];
    if (R.length > 0) {
      t.warning({
        title: a("models.deleteBlockedTitle", { defaultValue: "This model cannot be deleted" }),
        content: a("models.deletePurposeConfirm", {
          defaultValue: "This model is used for: {{purposes}}. Unassign those purposes before deleting it.",
          purposes: R.map((ce) => Re(ce)).join(", ")
        })
      });
      return;
    }
    _e(g.id);
  }, I = () => {
    d(!1);
  }, G = () => {
    b(!1), window.setTimeout(() => {
      p.resetFields(), M(null), q("");
    }, 0);
  };
  Ne(() => {
    if (!u)
      return;
    const g = window.setTimeout(() => b(!0), 0);
    return () => window.clearTimeout(g);
  }, [u]);
  const Fe = () => {
    M(null), q(""), b(!1), p.resetFields(), d(!0);
  }, x = (g) => {
    M(g), q(g.provider), b(!1);
    const R = g.config || {}, ce = {
      name: g.name,
      description: g.description,
      provider: g.provider,
      is_default: g.is_default,
      config: R,
      // Spread config fields to form
      status: g.status,
      system_prompt: g.system_prompt ?? "",
      auto_cache_breakpoint: g.auto_cache_breakpoint ?? !0,
      max_chat_tokens: g.max_chat_tokens ?? 0,
      max_chat_iterations: g.max_chat_iterations ?? 0
    };
    p.setFieldsValue(ce), d(!0);
  }, c = async (g) => {
    M(null), q(g.provider), b(!1), p.resetFields();
    try {
      const R = await V.ai.getAiModel({ id: g.id }), ce = { ...R.config || {} };
      "api_key" in ce && (ce.api_key = ""), p.setFieldsValue({
        name: `${R.name} (copy)`,
        description: R.description,
        provider: R.provider,
        config: ce,
        is_default: !1,
        status: "enabled",
        system_prompt: R.system_prompt ?? "",
        auto_cache_breakpoint: R.auto_cache_breakpoint ?? !0,
        max_chat_tokens: R.max_chat_tokens ?? 0,
        max_chat_iterations: R.max_chat_iterations ?? 0
      }), d(!0);
    } catch {
      s.error(a("models.cloneLoadFailed", { defaultValue: "Failed to load model for clone" }));
    }
  }, F = (g) => {
    q(g), p.setFieldValue("config", void 0);
  }, le = (g) => {
    const R = g.config ?? {}, ce = {
      name: g.name,
      description: g.description,
      provider: g.provider,
      config: R,
      is_default: g.is_default,
      status: g.status,
      system_prompt: g.system_prompt ?? "",
      auto_cache_breakpoint: g.auto_cache_breakpoint ?? !0,
      max_chat_tokens: g.max_chat_tokens ?? 0,
      max_chat_iterations: g.max_chat_iterations ?? 0
    };
    y ? Ce({ id: y.id, data: ce }) : Ie(ce);
  }, se = [
    {
      title: a("models.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      render: (g, R) => /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx("span", { children: g }),
        R.is_default && /* @__PURE__ */ e.jsx(Ze, { title: a("models.defaultModel", { defaultValue: "Default Model" }), children: /* @__PURE__ */ e.jsx(As, { style: { color: "#faad14" } }) })
      ] })
    },
    {
      title: a("models.provider", { defaultValue: "Provider" }),
      dataIndex: "provider",
      key: "provider",
      render: (g) => /* @__PURE__ */ e.jsx(me, { color: "blue", children: g.toUpperCase() })
    },
    {
      title: a("models.purposesColumn", { defaultValue: "Purposes" }),
      dataIndex: "purposes",
      key: "purposes",
      render: (g) => /* @__PURE__ */ e.jsx(Y, { size: [4, 4], wrap: !0, children: (g ?? []).map((R) => /* @__PURE__ */ e.jsx(me, { children: Re(R) }, R)) })
    },
    {
      title: a("models.status", { defaultValue: "Status" }),
      dataIndex: "status",
      key: "status",
      render: (g) => /* @__PURE__ */ e.jsx(me, { color: g === "enabled" ? "green" : "red", children: g === "enabled" ? l("enabled", { defaultValue: "Enabled" }) : l("disabled", { defaultValue: "Disabled" }) })
    },
    {
      title: l("actions", { defaultValue: "Actions" }),
      key: "actions",
      width: 200,
      render: (g, R) => /* @__PURE__ */ e.jsx(He, { actions: [
        {
          key: "test",
          permission: "ai:models:test",
          icon: /* @__PURE__ */ e.jsx(At, {}),
          tooltip: a("models.test", { defaultValue: "Test Connection" }),
          onClick: async () => Se(R.id)
        },
        {
          key: "setDefault",
          permission: "ai:models:update",
          icon: /* @__PURE__ */ e.jsx(Es, {}),
          disabled: R.is_default,
          tooltip: a("models.setDefault", { defaultValue: "Set as Default" }),
          onClick: async () => xe(R.id)
        },
        {
          key: "update",
          permission: "ai:models:update",
          icon: /* @__PURE__ */ e.jsx($e, {}),
          tooltip: a("models.editTooltip", { defaultValue: "Edit model" }),
          onClick: async () => x(R)
        },
        {
          key: "clone",
          permission: "ai:models:create",
          icon: /* @__PURE__ */ e.jsx(Gt, {}),
          tooltip: a("models.cloneTooltip", { defaultValue: "Clone as new model (re-enter API key if needed)" }),
          onClick: async () => c(R)
        },
        {
          key: "delete",
          permission: "ai:models:delete",
          icon: /* @__PURE__ */ e.jsx(Ue, {}),
          tooltip: a("models.deleteTooltip", { defaultValue: "Delete model" }),
          onClick: async () => E(R),
          danger: !0
        }
      ] }, "actions")
    }
  ], ae = Q.find((g) => g.is_default && g.status === "enabled"), qe = [
    {
      title: a("models.purpose", { defaultValue: "Purpose" }),
      dataIndex: "key",
      width: 140,
      render: (g, R) => Re(g, R.name)
    },
    {
      title: a("models.purposeDescription", { defaultValue: "Description" }),
      dataIndex: "description",
      render: (g, R) => a(`models.purposes.${R.key}.description`, { defaultValue: g })
    },
    {
      title: a("models.purposeModel", { defaultValue: "Model" }),
      key: "model",
      width: 280,
      render: (g, R) => {
        const ce = B[R.key] ?? "", at = Q.some((ze) => ze.id === ce), Ft = Q.filter((ze) => ze.status === "enabled" || ze.id === ce).map((ze) => ({
          label: ze.name,
          value: ze.id,
          disabled: ze.status !== "enabled"
        }));
        ce && !at && Ft.push({
          label: R.model_name || ce,
          value: ce,
          disabled: !0
        });
        const it = Q.find((ze) => ze.id === ce), gs = !!ce && ((it == null ? void 0 : it.status) === "disabled" || !it && R.model_status === "disabled" && ce === R.model_id);
        return /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(
            K,
            {
              allowClear: !0,
              style: { width: "100%" },
              disabled: !r,
              placeholder: ae ? a("models.purposePlaceholder", { defaultValue: "Default: {{name}}", name: ae.name }) : a("models.purposeNoDefault", { defaultValue: "Use the default model" }),
              value: ce || void 0,
              options: Ft,
              onChange: (ze) => {
                z((hs) => ({ ...hs, [R.key]: ze ?? "" }));
              }
            }
          ),
          gs && /* @__PURE__ */ e.jsx(et.Text, { type: "warning", children: a("models.purposeDisabledFallback", {
            defaultValue: "This model is disabled. The purpose is using the default model."
          }) })
        ] });
      }
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Xe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsx(
        S.Search,
        {
          placeholder: a("models.searchPlaceholder", { defaultValue: "Search AI models..." }),
          style: { width: 300 },
          onSearch: (g) => $(g),
          allowClear: !0
        }
      ) }),
      /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(ye, { permission: "ai:trace:manage", children: /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(Zt, {}),
            onClick: () => n("/system/settings/ai-trace"),
            children: a("trace.debug", { defaultValue: "Debug" })
          }
        ) }),
        /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(zs, {}),
            onClick: O,
            children: a("models.assignPurposes", { defaultValue: "Assign purposes" })
          }
        ),
        /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(Pe, {}),
            onClick: ne,
            loading: J,
            children: l("refresh", { defaultValue: "Refresh" })
          }
        ),
        /* @__PURE__ */ e.jsx(ye, { permission: "ai:models:create", children: /* @__PURE__ */ e.jsx(
          L,
          {
            type: "primary",
            icon: /* @__PURE__ */ e.jsx(Be, {}),
            onClick: Fe,
            children: a("models.create", { defaultValue: "Create AI Model" })
          }
        ) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      De,
      {
        columns: se,
        dataSource: (H == null ? void 0 : H.data) || [],
        loading: J,
        rowKey: "id",
        pagination: {
          total: (H == null ? void 0 : H.total) || 0,
          current: (H == null ? void 0 : H.current) || 1,
          pageSize: (H == null ? void 0 : H.page_size) || 10,
          showSizeChanger: !0,
          showQuickJumper: !0,
          showTotal: (g, R) => l("pagination.total", {
            defaultValue: `${R[0]}-${R[1]} of ${g} items`,
            start: R[0],
            end: R[1],
            total: g
          })
        }
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: y ? a("models.edit", { defaultValue: "Edit AI Model" }) : a("models.create", { defaultValue: "Create AI Model" }),
        open: u,
        loading: !m,
        destroyOnHidden: !0,
        afterClose: G,
        onCancel: I,
        footer: null,
        width: ((lt = N == null ? void 0 : N.ui_schema) == null ? void 0 : lt["ui:width"]) || 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: p,
            layout: "vertical",
            onFinish: le,
            autoComplete: "off",
            children: [
              /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: "calc(100vh - 300px)", overflowY: "auto", overflowX: "hidden" }, children: [
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "name",
                    label: a("models.name", { defaultValue: "Name" }),
                    rules: [{ required: !0, message: a("models.nameRequired", { defaultValue: "Please enter model name" }) }],
                    children: /* @__PURE__ */ e.jsx(S, { placeholder: a("models.namePlaceholder", { defaultValue: "Enter model name" }) })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "description",
                    label: a("models.description", { defaultValue: "Description" }),
                    children: /* @__PURE__ */ e.jsx(
                      Ot,
                      {
                        rows: 3,
                        placeholder: a("models.descriptionPlaceholder", { defaultValue: "Enter model description" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "provider",
                    label: a("models.provider", { defaultValue: "Provider" }),
                    rules: [{ required: !0, message: a("models.providerRequired", { defaultValue: "Please select provider" }) }],
                    children: /* @__PURE__ */ e.jsx(
                      K,
                      {
                        loading: j,
                        placeholder: a("models.providerPlaceholder", { defaultValue: "Select provider" }),
                        onChange: F,
                        value: _,
                        options: v == null ? void 0 : v.map((g) => ({
                          label: g.name,
                          value: g.provider
                        }))
                      }
                    )
                  }
                ),
                N && /* @__PURE__ */ e.jsx(
                  gl,
                  {
                    name: "config",
                    schema: N.config_schema,
                    uiSchema: N.ui_schema,
                    provider: _
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "system_prompt",
                    label: a("models.systemPrompt", { defaultValue: "System Prompt" }),
                    tooltip: a("models.systemPromptHelp", {
                      defaultValue: "Optional system prompt prepended to every conversation for this model."
                    }),
                    children: /* @__PURE__ */ e.jsx(
                      Ot,
                      {
                        rows: 4,
                        placeholder: a("models.systemPromptPlaceholder", {
                          defaultValue: "Enter system prompt (optional)"
                        })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ e.jsxs(Xe, { gutter: 16, children: [
                  /* @__PURE__ */ e.jsx(Le, { span: 12, children: /* @__PURE__ */ e.jsx(
                    o.Item,
                    {
                      name: "max_chat_tokens",
                      label: a("models.maxChatTokens", { defaultValue: "Max chat tokens (context / summarization)" }),
                      tooltip: a("models.maxChatTokensHelp", {
                        defaultValue: "0 uses provider config max_tokens only. Positive value sets WithChatMaxTokens for this model."
                      }),
                      children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, placeholder: "0" })
                    }
                  ) }),
                  /* @__PURE__ */ e.jsx(Le, { span: 12, children: /* @__PURE__ */ e.jsx(
                    o.Item,
                    {
                      name: "max_chat_iterations",
                      label: a("models.maxChatIterations", { defaultValue: "Max chat iterations (tool rounds)" }),
                      tooltip: a("models.maxChatIterationsHelp", {
                        defaultValue: "0 uses default. Positive value caps tool-call iterations for this model."
                      }),
                      children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, placeholder: "0" })
                    }
                  ) })
                ] }),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "auto_cache_breakpoint",
                    valuePropName: "checked",
                    initialValue: !0,
                    label: a("models.autoCacheBreakpoint", { defaultValue: "Automatically add cache breakpoint" }),
                    tooltip: a("models.autoCacheBreakpointHelp", {
                      defaultValue: "Insert a prompt-cache breakpoint after this model's system prompt. Ignored when the model does not support it."
                    }),
                    children: /* @__PURE__ */ e.jsx(pe, {})
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "is_default",
                    valuePropName: "checked",
                    label: a("models.setAsDefault", { defaultValue: "Set as default model" }),
                    children: /* @__PURE__ */ e.jsx(pe, {})
                  }
                ),
                /* @__PURE__ */ e.jsx(o.Item, { hidden: !0, name: "status", label: a("models.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(S, {}) })
              ] }),
              /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    type: "primary",
                    htmlType: "submit",
                    loading: he || Ae,
                    children: y ? l("update", { defaultValue: "Update" }) : l("create", { defaultValue: "Create" })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    htmlType: "button",
                    icon: /* @__PURE__ */ e.jsx(At, {}),
                    loading: Ee,
                    onClick: oe,
                    children: a("models.test", { defaultValue: "Test Connection" })
                  }
                ),
                /* @__PURE__ */ e.jsx(L, { onClick: I, children: l("cancel", { defaultValue: "Cancel" }) })
              ] }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ e.jsxs(
      je,
      {
        getContainer: ".site-layout",
        title: a("models.assignPurposesTitle", { defaultValue: "Assign purposes" }),
        open: C,
        onCancel: D,
        width: 760,
        destroyOnHidden: !0,
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: D, disabled: ie, children: l("cancel", { defaultValue: "Cancel" }) }, "cancel"),
          r ? /* @__PURE__ */ e.jsx(
            L,
            {
              type: "primary",
              loading: ie,
              disabled: !Te || f,
              onClick: re,
              children: l("ok", { defaultValue: "OK" })
            },
            "ok"
          ) : null
        ],
        children: [
          /* @__PURE__ */ e.jsx(et.Paragraph, { type: "secondary", children: a("models.assignPurposesHelp", {
            defaultValue: "Leave a purpose empty to use the default model. Only changed rows are saved."
          }) }),
          /* @__PURE__ */ e.jsx(
            De,
            {
              columns: qe,
              dataSource: de,
              loading: f,
              rowKey: "key",
              pagination: !1
            }
          )
        ]
      }
    )
  ] });
}, { TextArea: xl } = S, yl = ({ schema: s, uiSchema: t, name: a, type: l }) => {
  const { t: n } = ee("system", { keyPrefix: `settings.toolsets.${l}.form` });
  return /* @__PURE__ */ e.jsx(
    is,
    {
      name: a,
      schema: s,
      uiSchema: t,
      t: n
    }
  );
}, jl = () => {
  var x;
  const { message: s } = be.useApp(), { t } = ee("system"), { t: a } = ee("common"), l = Me(), [n] = o.useForm(), [i, r] = h(!1), [p, u] = h(!1), [d, m] = h(null), [b, y] = h(""), [M, A] = h(!1), [$, _] = h(null), [q, C] = h(""), [U, f] = h(!1), [W, ie] = h([]), [Z, de] = h(), [te, B] = h("user"), [z, P] = h(null), { loading: X, data: Q, refresh: k } = w(
    () => V.system.listToolSets({
      current: 1,
      page_size: 100,
      search: b,
      type: Z,
      is_preset: te === "user" ? !1 : void 0
    }),
    {
      refreshDeps: [b, Z, te],
      onError: (c) => {
        s.error(t("settings.toolsets.fetchFailed", { defaultValue: "Failed to fetch toolsets" })), console.error("Failed to fetch toolsets:", c);
      }
    }
  ), { loading: j, data: v } = w(
    () => V.system.getToolSetTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (c) => {
        s.error(t("settings.toolsets.fetchTypeDefinitionsFailed", { defaultValue: "Failed to fetch toolset type definitions" })), console.error("Failed to fetch toolset type definitions:", c);
      }
    }
  ), N = ge(() => v == null ? void 0 : v.find((c) => c.tool_set_type === q), [v, q]), J = ge(() => (v ?? []).filter(
    (c) => c.allow_manual_create || c.tool_set_type === (d == null ? void 0 : d.type)
  ), [v, d]), { loading: H, run: ne } = w(
    (c) => V.system.createToolSet({
      ...c,
      type: c.type
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.createSuccess", { defaultValue: "toolset created successfully" })), r(!1), k();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.createFailed", { defaultValue: "Failed to create toolset" })), console.error("Failed to create toolset:", c);
      }
    }
  ), { loading: he, run: Ie } = w(
    ({ id: c, data: F }) => V.system.updateToolSet({ id: c }, {
      ...F,
      type: F.type
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.updateSuccess", { defaultValue: "toolset updated successfully" })), r(!1), k();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.updateFailed", { defaultValue: "Failed to update toolset" })), console.error("Failed to update toolset:", c);
      }
    }
  ), { run: Ae } = w(
    (c) => V.system.deleteToolSet({ id: c }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.deleteSuccess", { defaultValue: "toolset deleted successfully" })), k();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.deleteFailed", { defaultValue: "Failed to delete toolset" })), console.error("Failed to delete toolset:", c);
      }
    }
  ), { runAsync: Ce } = w(
    (c) => V.system.testToolSet({ id: c }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.testSuccess", { defaultValue: "toolset connection test successful" }));
      },
      onError: (c) => {
        s.error(t("settings.toolsets.testFailedDetail", {
          defaultValue: "Toolset connection test failed: {{error}}",
          error: c.message
        })), console.error("Failed to test toolset:", c);
      }
    }
  ), { loading: _e, runAsync: Se } = w(
    (c) => V.system.testToolSetConfig({
      type: c.type,
      config: c.config ?? {}
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.testSuccess", { defaultValue: "toolset connection test successful" }));
      },
      onError: (c) => {
        s.error(t("settings.toolsets.testFailedDetail", {
          defaultValue: "Toolset connection test failed: {{error}}",
          error: c.message
        })), console.error("Failed to test toolset config:", c);
      }
    }
  ), Ee = async () => {
    try {
      const c = await n.validateFields();
      await Se(c);
    } catch (c) {
      if (c && typeof c == "object" && "errorFields" in c)
        return;
    }
  }, { loading: T, runAsync: oe } = w(
    (c) => V.system.getToolSetTools({ id: c }),
    {
      manual: !0,
      onSuccess: (c) => {
        ie(c || []), f(!0);
      },
      onError: (c) => {
        s.error(t("settings.toolsets.fetchToolsFailed", { defaultValue: "Failed to fetch tools" })), console.error("Failed to fetch tools:", c);
      }
    }
  ), xe = we(
    async (c, F) => {
      P(c.id);
      try {
        await V.system.updateToolSetStatus(
          { id: c.id },
          { status: F ? "enabled" : "disabled" }
        ), s.success(t("settings.toolsets.statusUpdateSuccess", { defaultValue: "Status updated successfully" })), k();
      } catch (le) {
        s.error(t("settings.toolsets.statusUpdateFailed", { defaultValue: "Failed to update status" })), console.error("Failed to update status:", le);
      } finally {
        P(null);
      }
    },
    [t, k]
  ), Te = () => {
    r(!1);
  }, Re = () => {
    u(!1), window.setTimeout(() => {
      n.resetFields(), m(null), C("");
    }, 0);
  };
  Ne(() => {
    if (!i)
      return;
    const c = window.setTimeout(() => u(!0), 0);
    return () => window.clearTimeout(c);
  }, [i]);
  const O = () => {
    m(null), C(""), u(!1), n.resetFields(), r(!0);
  }, D = (c) => {
    m(c), C(c.type), u(!1), n.setFieldsValue({ ...c }), r(!0);
  }, re = (c) => {
    C(c), n.setFieldValue("config", {});
  }, E = (c) => {
    d ? Ie({ id: d.id, data: c }) : ne(c);
  }, I = (c) => {
    Ae(c);
  }, G = (c) => {
    _(c), A(!0);
  }, Fe = [
    {
      title: t("settings.toolsets.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      ellipsis: !0,
      render: (c, F) => /* @__PURE__ */ e.jsxs(Y, { size: 8, wrap: !0, children: [
        /* @__PURE__ */ e.jsx("span", { children: c }),
        F.is_preset ? /* @__PURE__ */ e.jsx(me, { color: "default", children: t("settings.toolsets.presetTag", { defaultValue: "Preset" }) }) : null
      ] })
    },
    {
      title: t("settings.toolsets.type", { defaultValue: "Type" }),
      dataIndex: "type",
      key: "type",
      render: (c) => /* @__PURE__ */ e.jsx(me, { color: "blue", children: c.toUpperCase() })
    },
    {
      title: t("settings.toolsets.status", { defaultValue: "Status" }),
      key: "status",
      width: 120,
      render: (c, F) => {
        const le = F.status === "enabled";
        return /* @__PURE__ */ e.jsx(
          ye,
          {
            permission: "system:toolsets:update",
            fallback: /* @__PURE__ */ e.jsx(me, { color: le ? "green" : "red", children: le ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" }) }),
            children: /* @__PURE__ */ e.jsx(
              Ze,
              {
                title: le ? t("settings.toolsets.tooltipDisableToolSet", { defaultValue: "Disable this toolset" }) : t("settings.toolsets.tooltipEnableToolSet", { defaultValue: "Enable this toolset" }),
                children: /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx(
                  pe,
                  {
                    size: "small",
                    checked: le,
                    loading: z === F.id,
                    onChange: (se) => void xe(F, se)
                  }
                ) })
              }
            )
          }
        );
      }
    },
    {
      title: a("actions", { defaultValue: "Actions" }),
      key: "actions",
      width: 200,
      render: (c, F) => /* @__PURE__ */ e.jsx(He, { actions: [
        {
          key: "debug",
          permission: "system:toolsets:test",
          tooltip: t("settings.toolsets.debug", { defaultValue: "Debug Tool" }),
          icon: /* @__PURE__ */ e.jsx(Zt, {}),
          disabled: F.status !== "enabled",
          onClick: async () => l(`/system/settings/toolsets/${F.id}/debug`)
        },
        {
          key: "test",
          permission: "system:toolsets:test",
          tooltip: t("settings.toolsets.test", { defaultValue: "Test Connection" }),
          icon: /* @__PURE__ */ e.jsx(Et, {}),
          disabled: F.status !== "enabled",
          onClick: async () => Ce(F.id)
        },
        {
          key: "viewTools",
          icon: /* @__PURE__ */ e.jsx(jt, {}),
          permission: "system:toolsets:view",
          disabled: F.status !== "enabled",
          tooltip: t("settings.toolsets.viewTools", { defaultValue: "View Tools" }),
          onClick: async () => oe(F.id)
        },
        {
          key: "viewConfig",
          icon: /* @__PURE__ */ e.jsx(Ls, {}),
          permission: "system:toolsets:view",
          tooltip: t("settings.toolsets.viewConfig", { defaultValue: "View Configuration" }),
          onClick: async () => G(F.config),
          disabled: !F.config
        },
        {
          key: "edit",
          permission: "system:toolsets:update",
          tooltip: F.is_preset ? t("settings.toolsets.presetDisabledEdit", {
            defaultValue: "Built-in toolsets cannot be edited here."
          }) : t("settings.toolsets.edit", { defaultValue: "Edit" }),
          icon: /* @__PURE__ */ e.jsx($e, {}),
          onClick: async () => D(F),
          disabled: !!F.is_preset
        },
        {
          key: "delete",
          icon: /* @__PURE__ */ e.jsx(Ue, {}),
          permission: "system:toolsets:delete",
          tooltip: F.is_preset ? t("settings.toolsets.presetDisabledDelete", {
            defaultValue: "Built-in toolsets cannot be deleted."
          }) : a("delete", { defaultValue: "Delete" }),
          onClick: async () => I(F.id),
          danger: !0,
          disabled: !!F.is_preset,
          confirm: F.is_preset ? void 0 : {
            title: t("settings.toolsets.deleteConfirm", { defaultValue: "Are you sure you want to delete this toolset?" }),
            onConfirm: async () => I(F.id),
            okText: a("confirm", { defaultValue: "Confirm" }),
            cancelText: a("cancel", { defaultValue: "Cancel" })
          }
        }
      ] }, "actions")
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Xe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(
          S.Search,
          {
            placeholder: t("settings.toolsets.searchPlaceholder", { defaultValue: "Search toolsets..." }),
            style: { width: 300 },
            onSearch: (c) => y(c),
            allowClear: !0
          }
        ),
        /* @__PURE__ */ e.jsxs(
          K,
          {
            placeholder: t("settings.toolsets.typePlaceholder", { defaultValue: "Select type" }),
            value: Z,
            onChange: (c) => de(c),
            options: v == null ? void 0 : v.map((c) => ({
              label: c.name,
              value: c.tool_set_type
            })),
            style: { minWidth: 200 },
            allowClear: !0,
            showSearch: !0,
            children: [
              /* @__PURE__ */ e.jsx(K.Option, { value: "", children: "All" }),
              v == null ? void 0 : v.map((c) => /* @__PURE__ */ e.jsx(K.Option, { value: c.tool_set_type, children: c.name }, c.tool_set_type))
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ke.Group,
          {
            optionType: "button",
            value: te,
            onChange: (c) => B(c.target.value),
            options: [
              { value: "user", label: t("settings.toolsets.scopeUser", { defaultValue: "User toolsets" }) },
              { value: "all", label: t("settings.toolsets.scopeAll", { defaultValue: "All toolsets" }) }
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(Pe, {}),
            onClick: k,
            loading: X,
            children: a("refresh", { defaultValue: "Refresh" })
          }
        ),
        /* @__PURE__ */ e.jsx(ye, { permission: "system:toolsets:create", children: /* @__PURE__ */ e.jsx(
          L,
          {
            type: "primary",
            icon: /* @__PURE__ */ e.jsx(Be, {}),
            onClick: O,
            children: t("settings.toolsets.create", { defaultValue: "Create Toolset" })
          }
        ) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      De,
      {
        columns: Fe,
        dataSource: (Q == null ? void 0 : Q.data) || [],
        loading: X,
        rowKey: "id",
        pagination: {
          total: (Q == null ? void 0 : Q.total) || 0,
          current: (Q == null ? void 0 : Q.current) || 1,
          pageSize: (Q == null ? void 0 : Q.page_size) || 10,
          showSizeChanger: !0,
          showQuickJumper: !0,
          showTotal: (c, F) => a("pagination.total", {
            defaultValue: `${F[0]}-${F[1]} of ${c} items`,
            start: F[0],
            end: F[1],
            total: c
          })
        }
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: d ? t("settings.toolsets.edit", { defaultValue: "Edit Toolset" }) : t("settings.toolsets.create", { defaultValue: "Create Toolset" }),
        open: i,
        loading: !p,
        destroyOnHidden: !0,
        afterClose: Re,
        onCancel: Te,
        footer: null,
        width: ((x = N == null ? void 0 : N.ui_schema) == null ? void 0 : x["ui:width"]) || 600,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: n,
            layout: "vertical",
            onFinish: E,
            autoComplete: "off",
            children: [
              /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: "calc(100vh - 300px)", overflowY: "auto", overflowX: "hidden" }, children: [
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "name",
                    label: t("settings.toolsets.name", { defaultValue: "Name" }),
                    rules: [{ required: !0, message: t("settings.toolsets.nameRequired", { defaultValue: "Please enter toolset name" }) }],
                    children: /* @__PURE__ */ e.jsx(S, { placeholder: t("settings.toolsets.namePlaceholder", { defaultValue: "Enter toolset name" }) })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "description",
                    label: t("settings.toolsets.description", { defaultValue: "Description" }),
                    children: /* @__PURE__ */ e.jsx(
                      xl,
                      {
                        rows: 3,
                        placeholder: t("settings.toolsets.descriptionPlaceholder", { defaultValue: "Enter toolset description" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "type",
                    label: t("settings.toolsets.type", { defaultValue: "Type" }),
                    rules: [{ required: !0, message: t("settings.toolsets.typeRequired", { defaultValue: "Please select type" }) }],
                    children: /* @__PURE__ */ e.jsx(
                      K,
                      {
                        loading: j,
                        placeholder: t("settings.toolsets.typePlaceholder", { defaultValue: "Select type" }),
                        onChange: re,
                        value: q,
                        options: J.map((c) => ({
                          label: c.name,
                          value: c.tool_set_type
                        })),
                        showSearch: !0
                      }
                    )
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  yl,
                  {
                    name: "config",
                    schema: N == null ? void 0 : N.config_schema,
                    uiSchema: N == null ? void 0 : N.ui_schema,
                    type: q
                  }
                ),
                /* @__PURE__ */ e.jsx(o.Item, { hidden: !0, name: "status", label: t("settings.toolsets.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(S, {}) })
              ] }),
              /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    type: "primary",
                    htmlType: "submit",
                    loading: H || he,
                    children: d ? a("update", { defaultValue: "Update" }) : a("create", { defaultValue: "Create" })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    htmlType: "button",
                    icon: /* @__PURE__ */ e.jsx(Et, {}),
                    loading: _e,
                    onClick: Ee,
                    children: t("settings.toolsets.test", { defaultValue: "Test Connection" })
                  }
                ),
                /* @__PURE__ */ e.jsx(L, { onClick: Te, children: a("cancel", { defaultValue: "Cancel" }) })
              ] }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: t("settings.toolsets.configuration", { defaultValue: "Configuration" }),
        open: M,
        onCancel: () => A(!1),
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: () => A(!1), children: a("close", { defaultValue: "Close" }) }, "close")
        ],
        width: 600,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsx("pre", { style: { background: "#f5f5f5", padding: 16, borderRadius: 4, overflow: "auto" }, children: JSON.stringify($, null, 2) })
      }
    ),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: t("settings.toolsets.tools", { defaultValue: "Tools" }),
        open: U,
        onCancel: () => f(!1),
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: () => f(!1), children: a("close", { defaultValue: "Close" }) }, "close")
        ],
        width: 800,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsx("div", { style: { maxHeight: "600px", overflow: "auto" }, children: T ? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40 }, children: /* @__PURE__ */ e.jsx(Pe, { style: { fontSize: 24 }, spin: !0 }) }) : W.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40, color: "#999" }, children: t("settings.toolsets.noTools", { defaultValue: "No tools available" }) }) : W.map((c, F) => {
          var le, se, ae;
          return /* @__PURE__ */ e.jsx(
            ue,
            {
              style: { marginBottom: 16 },
              title: /* @__PURE__ */ e.jsxs(Y, { children: [
                /* @__PURE__ */ e.jsx(jt, {}),
                /* @__PURE__ */ e.jsx("strong", { children: ((le = c.function) == null ? void 0 : le.name) || "Unknown" })
              ] }),
              children: /* @__PURE__ */ e.jsxs(Xe, { gutter: 16, children: [
                /* @__PURE__ */ e.jsxs(Le, { span: 24, children: [
                  /* @__PURE__ */ e.jsx("p", { children: /* @__PURE__ */ e.jsxs("strong", { children: [
                    t("settings.toolsets.description", { defaultValue: "Description" }),
                    ":"
                  ] }) }),
                  /* @__PURE__ */ e.jsx("p", { style: { marginBottom: 16 }, children: ((se = c.function) == null ? void 0 : se.description) || "-" })
                ] }),
                ((ae = c.function) == null ? void 0 : ae.parameters) && /* @__PURE__ */ e.jsxs(Le, { span: 24, children: [
                  /* @__PURE__ */ e.jsx("p", { children: /* @__PURE__ */ e.jsxs("strong", { children: [
                    t("settings.toolsets.parameters", { defaultValue: "Parameters" }),
                    ":"
                  ] }) }),
                  /* @__PURE__ */ e.jsx("pre", { style: { background: "#f5f5f5", padding: 16, borderRadius: 4, overflow: "auto", fontSize: 12 }, children: JSON.stringify(c.function.parameters, null, 2) })
                ] })
              ] })
            },
            F
          );
        }) })
      }
    )
  ] });
}, { TextArea: Pt } = S;
function bl(s, t) {
  const a = {}, l = [], n = new Map(t.map((i) => [i.id, i]));
  for (const i of s) {
    if (i.toolset_id === "*") {
      l.push({ toolset_id: i.toolset_id, tool_name: i.tool_name });
      continue;
    }
    const r = n.get(i.toolset_id);
    if (!r) {
      l.push({ toolset_id: i.toolset_id, tool_name: i.tool_name });
      continue;
    }
    const p = (r.tools || []).map((u) => u.name);
    if (i.tool_name === "*") {
      a[i.toolset_id] = [...p];
      continue;
    }
    p.includes(i.tool_name) ? (a[i.toolset_id] || (a[i.toolset_id] = []), a[i.toolset_id].includes(i.tool_name) || a[i.toolset_id].push(i.tool_name)) : l.push({ toolset_id: i.toolset_id, tool_name: i.tool_name });
  }
  return { selections: a, extraPatterns: l };
}
function Vl(s, t) {
  const a = [], l = /* @__PURE__ */ new Set();
  for (const [n, i] of Object.entries(s))
    for (const r of i) {
      const p = `${n}|${r}`;
      l.has(p) || (l.add(p), a.push({ toolset_id: n, tool_name: r }));
    }
  for (const n of t) {
    const i = n.toolset_id.trim(), r = n.tool_name.trim();
    if (!i || !r)
      continue;
    const p = `${i}|${r}`;
    l.has(p) || (l.add(p), a.push({ toolset_id: i, tool_name: r }));
  }
  return a;
}
function rs(s, t) {
  const a = t.trim();
  return !a || s.some((l) => l.value === a) ? s : [...s, { value: a, label: a }];
}
function kl(s, t, a, l) {
  const i = [{ value: "*", label: l }], r = /* @__PURE__ */ new Set(["*"]), p = (u, d) => {
    r.has(u) || (r.add(u), i.push({
      value: u,
      label: d ? `${u} — ${d}` : u
    }));
  };
  if (t && t !== "*") {
    const u = s.find((d) => d.id === t);
    for (const d of (u == null ? void 0 : u.tools) || [])
      p(d.name, d.description);
  } else
    for (const u of s)
      for (const d of u.tools || [])
        p(d.name, d.description);
  return rs(i, a);
}
const vl = () => {
  const { message: s } = be.useApp(), { t } = ee("system"), { t: a } = ee("common"), l = Me(), { enableSkillToolBinding: n } = wt(), [i] = o.useForm(), [r, p] = h(""), [u, d] = h(), [m, b] = h("user"), [y, M] = h(!1), [A, $] = h(null), [_, q] = h(null), [C, U] = h(!1), [f] = o.useForm(), [W, ie] = h(!1), [Z, de] = h(null), [te, B] = h([]), [z, P] = h({}), [X, Q] = h([]), [k, j] = h(!1), v = ge(() => [
    {
      value: "*",
      label: t("settings.skills.patternToolsetAll", { defaultValue: "* (all toolsets)" })
    },
    ...te.map((x) => ({
      value: x.id,
      label: `${x.name} (${x.id})`
    }))
  ], [te, t]), N = we(() => {
    B([]), P({}), Q([]);
  }, []), { loading: J, data: H, refresh: ne } = w(
    () => V.system.listSkills({
      current: 1,
      page_size: 100,
      search: r || void 0,
      domain: u,
      is_preset: m === "user" ? !1 : void 0
    }),
    {
      refreshDeps: [r, u, m],
      onError: () => {
        s.error(t("settings.skills.fetchFailed", { defaultValue: "Failed to fetch skills" }));
      }
    }
  ), { data: he = [] } = w(() => V.system.listSkillDomains()), Ie = (H == null ? void 0 : H.data) || [], Ae = (H == null ? void 0 : H.total) || 0, { run: Ce } = w(
    (x) => V.system.deleteSkill({ id: x }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.skills.deleteSuccess", { defaultValue: "Skill deleted" })), ne();
      },
      onError: () => {
        s.error(t("settings.skills.deleteFailed", { defaultValue: "Failed to delete skill" }));
      }
    }
  ), _e = we(
    async (x, c) => {
      de(x.id);
      try {
        await V.system.updateSkillStatus({ id: x.id }, { status: c ? "enabled" : "disabled" }), s.success(t("settings.skills.statusUpdateSuccess", { defaultValue: "Skill status updated" })), ne();
      } catch {
        s.error(t("settings.skills.statusUpdateFailed", { defaultValue: "Failed to update skill status" }));
      } finally {
        de(null);
      }
    },
    [t, ne]
  ), { loading: Se, run: Ee } = w(
    (x) => V.system.uploadSkill(x.body, x.file),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.skills.uploadSuccess", { defaultValue: "Skill uploaded" })), U(!1), f.resetFields(), ne();
      },
      onError: () => {
        s.error(t("settings.skills.uploadFailed", { defaultValue: "Upload failed" }));
      }
    }
  ), T = we(
    async (x) => {
      var c;
      j(!0);
      try {
        const [F, le] = await Promise.all([
          V.system.listToolSets(
            { page_size: 1e3, include_tools: !0 }
          ),
          V.system.listSkillAiToolBindings(
            { id: x, current: 1, page_size: 1e3 }
          )
        ]), se = ((c = F.data) == null ? void 0 : c.filter((lt) => lt.status === "enabled")) || [];
        B(se);
        const { selections: ae, extraPatterns: qe } = bl(le.data || [], se);
        P(ae), Q(qe);
      } catch {
        s.error(t("settings.skills.aiToolsLoadFailed", { defaultValue: "Failed to load AI tool bindings" })), N();
      } finally {
        j(!1);
      }
    },
    [N, t]
  );
  Ne(() => {
    !y || !(A != null && A.id) || !n || T(A.id);
  }, [y, A == null ? void 0 : A.id, n, T]);
  const oe = (x, c) => {
    P((F) => ({ ...F, [x]: c }));
  }, xe = (x, c, F) => {
    P((le) => ({
      ...le,
      [x]: F ? [...c] : []
    }));
  }, Te = () => {
    $(null), q(null), i.resetFields(), N(), M(!0);
  }, Re = (x) => {
    $(x), q(null), i.setFieldsValue({
      name: x.name,
      description: x.description,
      category: x.category,
      domain: x.domain
    }), N(), M(!0);
  }, O = (x) => {
    $(null), q(x), i.setFieldsValue({
      name: t("settings.skills.cloneNameDefault", { name: x.name, defaultValue: "{{name}} (copy)" }),
      description: x.description,
      category: x.category,
      domain: x.domain
    }), N(), M(!0);
  }, D = () => {
    i.validateFields().then(async (x) => {
      ie(!0);
      try {
        if (A) {
          const c = {
            name: x.name,
            description: x.description ?? "",
            category: x.category ?? "",
            domain: x.domain ?? ""
          };
          if (await V.system.updateSkill({ id: A.id }, c), n) {
            const F = Vl(z, X);
            await V.system.replaceSkillAiToolBindings(
              { id: A.id },
              { bindings: F }
            );
          }
          s.success(t("settings.skills.updateSuccess", { defaultValue: "Skill updated" }));
        } else if (_) {
          const c = {
            source_id: _.id,
            name: x.name,
            description: x.description ?? "",
            category: x.category ?? "",
            domain: x.domain ?? ""
          }, { id: F } = await V.system.cloneSkill(c);
          s.success(t("settings.skills.cloneSuccess", { defaultValue: "Skill cloned" })), M(!1), q(null), i.resetFields(), N(), ne(), F && l(`/system/settings/skills/${F}/edit`);
          return;
        } else {
          const c = {
            name: x.name,
            description: x.description ?? "",
            category: x.category ?? "",
            domain: x.domain ?? "",
            content: x.content ?? ""
          };
          await V.system.createSkill(c), s.success(t("settings.skills.createSuccess", { defaultValue: "Skill created" }));
        }
        M(!1), $(null), q(null), i.resetFields(), N(), ne();
      } catch {
        s.error(
          A ? t("settings.skills.updateFailed", { defaultValue: "Failed to update skill" }) : _ ? t("settings.skills.cloneFailed", { defaultValue: "Failed to clone skill" }) : t("settings.skills.createFailed", { defaultValue: "Failed to create skill" })
        );
      } finally {
        ie(!1);
      }
    });
  }, re = () => {
    var se, ae;
    const x = (se = f.getFieldValue("file")) == null ? void 0 : se.fileList, c = ((ae = x == null ? void 0 : x[0]) == null ? void 0 : ae.originFileObj) ?? (x == null ? void 0 : x[0]);
    if (!c) {
      s.error(t("settings.skills.selectFile", { defaultValue: "Please select a file" }));
      return;
    }
    const F = f.getFieldValue("category"), le = f.getFieldValue("domain");
    Ee({ body: { category: F, domain: le }, file: c });
  }, E = n && A, I = E ? 720 : 560, G = !A && !_, Fe = [
    {
      title: t("settings.skills.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      ellipsis: !0,
      render: (x, c) => /* @__PURE__ */ e.jsxs(Y, { size: 8, wrap: !0, children: [
        /* @__PURE__ */ e.jsx("span", { children: x }),
        c.is_preset ? /* @__PURE__ */ e.jsx(me, { color: "default", children: t("settings.skills.presetTag", { defaultValue: "Preset" }) }) : null
      ] })
    },
    { title: t("settings.skills.description", { defaultValue: "Description" }), dataIndex: "description", key: "description", ellipsis: !0 },
    { title: t("settings.skills.category", { defaultValue: "Category" }), dataIndex: "category", key: "category", render: (x) => x ? /* @__PURE__ */ e.jsx(me, { children: x }) : "-", width: 180 },
    { title: t("settings.skills.domain", { defaultValue: "Domain" }), dataIndex: "domain", key: "domain", render: (x) => x ? /* @__PURE__ */ e.jsx(me, { color: "blue", children: x }) : "-", width: 180 },
    {
      title: t("settings.skills.statusForAi", { defaultValue: "AI chat" }),
      key: "status",
      width: 120,
      render: (x, c) => {
        const F = c.status !== "disabled";
        return /* @__PURE__ */ e.jsx(
          ye,
          {
            permission: "system:skills:update",
            fallback: /* @__PURE__ */ e.jsx(me, { color: F ? "green" : "red", children: F ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" }) }),
            children: /* @__PURE__ */ e.jsx(
              Ze,
              {
                title: F ? t("settings.skills.tooltipDisableSkillForAi", { defaultValue: "Disable this skill for AI chat" }) : t("settings.skills.tooltipEnableSkillForAi", { defaultValue: "Enable this skill for AI chat" }),
                children: /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx(
                  pe,
                  {
                    size: "small",
                    checked: F,
                    loading: Z === c.id,
                    onChange: (le) => void _e(c, le)
                  }
                ) })
              }
            )
          }
        );
      }
    },
    {
      title: a("actions", { defaultValue: "Actions" }),
      key: "actions",
      width: 220,
      render: (x, c) => /* @__PURE__ */ e.jsx(
        He,
        {
          actions: [
            {
              key: "edit_files",
              icon: /* @__PURE__ */ e.jsx(rt, {}),
              tooltip: c.is_preset ? t("settings.skills.presetDisabledManageFiles", {
                defaultValue: "Built-in skills cannot edit files."
              }) : t("settings.skills.actionManageFiles", { defaultValue: "Manage files" }),
              onClick: async () => l(`/system/settings/skills/${c.id}/edit`),
              permission: "system:skills:edit_files",
              disabled: !!c.is_preset
            },
            {
              key: "view",
              icon: /* @__PURE__ */ e.jsx(Xt, {}),
              tooltip: t("settings.skills.actionPreview", { defaultValue: "Preview" }),
              onClick: async () => l(`/system/settings/skills/${c.id}/preview`),
              permission: "system:skills:view"
            },
            {
              key: "update",
              icon: /* @__PURE__ */ e.jsx($e, {}),
              tooltip: c.is_preset ? t("settings.skills.presetDisabledEditMetadata", {
                defaultValue: "Built-in skills cannot change metadata."
              }) : t("settings.skills.actionEditMetadata", { defaultValue: "Edit metadata" }),
              onClick: async () => Re(c),
              permission: "system:skills:update",
              disabled: !!c.is_preset
            },
            {
              key: "clone",
              icon: /* @__PURE__ */ e.jsx(Gt, {}),
              tooltip: t("settings.skills.actionClone", { defaultValue: "Clone" }),
              onClick: async () => O(c),
              permission: "system:skills:create"
            },
            {
              key: "delete",
              icon: /* @__PURE__ */ e.jsx(Ue, {}),
              tooltip: c.is_preset ? t("settings.skills.presetDisabledDelete", {
                defaultValue: "Built-in skills cannot be deleted."
              }) : t("settings.skills.actionDelete", { defaultValue: "Delete" }),
              danger: !0,
              disabled: !!c.is_preset,
              confirm: c.is_preset ? void 0 : {
                title: t("settings.skills.deleteSkillConfirm", { defaultValue: "Delete this skill?" }),
                description: t("settings.skills.deleteSkillConfirmDescription", {
                  defaultValue: "The skill and all its files will be removed. This cannot be undone."
                }),
                okText: a("confirm", { defaultValue: "Confirm" }),
                cancelText: a("cancel", { defaultValue: "Cancel" }),
                onConfirm: async () => Ce(c.id)
              },
              permission: "system:skills:delete"
            }
          ]
        }
      )
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Xe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(
          S.Search,
          {
            placeholder: a("search", { defaultValue: "Search" }),
            allowClear: !0,
            onSearch: p,
            style: { width: 300 }
          }
        ),
        /* @__PURE__ */ e.jsx(
          K,
          {
            placeholder: t("settings.skills.domain", { defaultValue: "Domain" }),
            allowClear: !0,
            style: { width: 200 },
            value: u,
            onChange: d,
            options: he.map((x) => ({ value: x, label: x }))
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ke.Group,
          {
            optionType: "button",
            value: m,
            onChange: (x) => b(x.target.value),
            options: [
              { value: "user", label: t("settings.skills.scopeUser", { defaultValue: "User skills" }) },
              { value: "all", label: t("settings.skills.scopeAll", { defaultValue: "All skills" }) }
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => ne(), children: a("refresh", { defaultValue: "Refresh" }) }),
        /* @__PURE__ */ e.jsx(ye, { permission: "system:skills:create", children: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(Be, {}), onClick: Te, children: t("settings.skills.create", { defaultValue: "Create skill" }) }) }),
        /* @__PURE__ */ e.jsx(ye, { permission: "system:skills:create", children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(zt, {}), onClick: () => U(!0), children: t("settings.skills.upload", { defaultValue: "Upload skill" }) }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs(ue, { children: [
      /* @__PURE__ */ e.jsx(
        De,
        {
          rowKey: "id",
          loading: J,
          columns: Fe,
          dataSource: Ie,
          pagination: { total: Ae, pageSize: 10, showSizeChanger: !0 }
        }
      ),
      /* @__PURE__ */ e.jsx(
        je,
        {
          title: A ? t("settings.skills.editSkill", { defaultValue: "Edit skill" }) : _ ? t("settings.skills.cloneSkill", { defaultValue: "Clone skill" }) : t("settings.skills.createSkill", { defaultValue: "Create skill" }),
          open: y,
          onOk: D,
          onCancel: () => {
            M(!1), $(null), q(null), N();
          },
          confirmLoading: W,
          width: I,
          getContainer: ".site-layout",
          children: /* @__PURE__ */ e.jsxs(o, { form: i, layout: "vertical", autoComplete: "off", children: [
            /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: t("settings.skills.name", { defaultValue: "Name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(S, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "description", label: t("settings.skills.description", { defaultValue: "Description" }), children: /* @__PURE__ */ e.jsx(Pt, { rows: 2 }) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "category", label: t("settings.skills.category", { defaultValue: "Category" }), children: /* @__PURE__ */ e.jsx(S, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "domain", label: t("settings.skills.domain", { defaultValue: "Domain" }), children: /* @__PURE__ */ e.jsx(K, { allowClear: !0, placeholder: a("optional", { defaultValue: "Optional" }), options: he.map((x) => ({ value: x, label: x })) }) }),
            G && /* @__PURE__ */ e.jsx(o.Item, { name: "content", label: t("settings.skills.initialContent", { defaultValue: "Initial SKILL.md content (optional)" }), children: /* @__PURE__ */ e.jsx(Pt, { rows: 6, placeholder: `---
name: my-skill
description: ...
---

# My Skill` }) }),
            E && /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(ve, { spinning: k, children: te.length > 0 ? /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx(Y, { direction: "vertical", size: "middle", style: {
                width: "100%",
                overflow: "auto",
                maxHeight: "calc(100vh - 800px)",
                minHeight: "calc(300px)"
              }, children: te.map((x) => {
                const c = (x.tools || []).map((ae) => ae.name), F = z[x.id] || [], le = c.length > 0 && F.length === c.length, se = F.length > 0 && F.length < c.length;
                return /* @__PURE__ */ e.jsx(
                  ue,
                  {
                    size: "small",
                    title: /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                      /* @__PURE__ */ e.jsx(
                        pt,
                        {
                          checked: le,
                          indeterminate: se,
                          onChange: (ae) => xe(x.id, c, ae.target.checked)
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { children: x.name })
                    ] }),
                    extra: x.description ? /* @__PURE__ */ e.jsx("span", { children: x.description }) : void 0,
                    children: (x.tools || []).length > 0 ? /* @__PURE__ */ e.jsx(pt.Group, { style: { width: "100%" }, value: F, onChange: (ae) => oe(x.id, ae), children: /* @__PURE__ */ e.jsx(Y, { direction: "vertical", style: { width: "100%" }, children: (x.tools || []).map((ae) => /* @__PURE__ */ e.jsx(pt, { value: ae.name, children: /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("div", { children: ae.name }),
                      ae.description && /* @__PURE__ */ e.jsx("div", { style: { color: "rgba(0,0,0,0.45)", fontSize: 12 }, children: ae.description })
                    ] }) }, ae.name)) }) }) : /* @__PURE__ */ e.jsx(
                      Ge,
                      {
                        image: Ge.PRESENTED_IMAGE_SIMPLE,
                        description: t("settings.skills.aiToolsetNoTools", { defaultValue: "No tools available in this toolset." })
                      }
                    )
                  },
                  x.id
                );
              }) }),
              /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 12 }, children: [
                /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: t("settings.skills.wildcardPatterns", { defaultValue: "Wildcard patterns (optional)" }) }),
                /* @__PURE__ */ e.jsx("div", { style: { color: "rgba(0,0,0,0.45)", fontSize: 12, marginBottom: 8 }, children: t("settings.skills.wildcardPatternsHelp", {
                  defaultValue: "Use * for toolset_id or tool_name (e.g. *:sleep for all toolsets, uuid:* for all tools in one toolset)."
                }) }),
                /* @__PURE__ */ e.jsxs(Y, { direction: "vertical", style: { width: "100%" }, children: [
                  X.map((x, c) => /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        width: "100%"
                      },
                      children: [
                        /* @__PURE__ */ e.jsx(
                          It,
                          {
                            allowClear: !0,
                            style: { flex: 1, minWidth: 0 },
                            placeholder: t("settings.skills.patternToolsetPlaceholder", { defaultValue: "Toolset ID" }),
                            value: x.toolset_id,
                            options: rs(v, x.toolset_id),
                            filterOption: (F, le) => {
                              const se = le;
                              return `${(se == null ? void 0 : se.value) ?? ""} ${(se == null ? void 0 : se.label) ?? ""}`.toLowerCase().includes(F.toLowerCase());
                            },
                            onChange: (F) => {
                              const le = typeof F == "string" ? F : "";
                              Q(
                                (se) => se.map((ae, qe) => qe === c ? { ...ae, toolset_id: le } : ae)
                              );
                            }
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          It,
                          {
                            allowClear: !0,
                            style: { flex: 1, minWidth: 0 },
                            placeholder: t("settings.skills.patternToolNamePlaceholder", { defaultValue: "Tool name" }),
                            value: x.tool_name,
                            options: kl(
                              te,
                              x.toolset_id,
                              x.tool_name,
                              t("settings.skills.patternToolNameAll", { defaultValue: "* (all tools)" })
                            ),
                            filterOption: (F, le) => {
                              const se = le;
                              return `${(se == null ? void 0 : se.value) ?? ""} ${(se == null ? void 0 : se.label) ?? ""}`.toLowerCase().includes(F.toLowerCase());
                            },
                            onChange: (F) => {
                              const le = typeof F == "string" ? F : "";
                              Q(
                                (se) => se.map((ae, qe) => qe === c ? { ...ae, tool_name: le } : ae)
                              );
                            }
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          L,
                          {
                            type: "default",
                            danger: !0,
                            style: { flexShrink: 0 },
                            onClick: () => Q((F) => F.filter((le, se) => se !== c)),
                            children: a("delete", { defaultValue: "Delete" })
                          }
                        )
                      ]
                    },
                    c
                  )),
                  /* @__PURE__ */ e.jsx(L, { type: "dashed", onClick: () => Q((x) => [...x, { toolset_id: "", tool_name: "" }]), block: !0, children: t("settings.skills.addWildcardRow", { defaultValue: "Add pattern row" }) })
                ] })
              ] })
            ] }) : /* @__PURE__ */ e.jsx(
              Ge,
              {
                image: Ge.PRESENTED_IMAGE_SIMPLE,
                description: t("settings.skills.aiToolsetsEmpty", { defaultValue: "No AI toolsets available for this organization." })
              }
            ) }) })
          ] })
        }
      ),
      /* @__PURE__ */ e.jsx(
        je,
        {
          title: t("settings.skills.upload", { defaultValue: "Upload skill" }),
          open: C,
          onOk: re,
          onCancel: () => U(!1),
          confirmLoading: Se,
          getContainer: ".site-layout",
          children: /* @__PURE__ */ e.jsxs(o, { form: f, layout: "vertical", children: [
            /* @__PURE__ */ e.jsx(o.Item, { name: "file", label: t("settings.skills.file", { defaultValue: "File (.md or .zip)" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(js, { maxCount: 1, beforeUpload: () => !1, accept: ".md,.zip", children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(zt, {}), children: a("selectFile", { defaultValue: "Select file" }) }) }) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "category", label: t("settings.skills.category", { defaultValue: "Category" }), children: /* @__PURE__ */ e.jsx(S, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "domain", label: t("settings.skills.domain", { defaultValue: "Domain" }), children: /* @__PURE__ */ e.jsx(K, { allowClear: !0, placeholder: a("optional", { defaultValue: "Optional" }), options: he.map((x) => ({ value: x, label: x })) }) })
          ] })
        }
      )
    ] })
  ] });
}, _l = () => {
  const { message: s } = be.useApp(), t = Me(), { t: a } = ee("system"), { t: l } = ee("task"), { t: n } = ee("common"), [i] = o.useForm(), { data: r } = w(V.system.listLogStorageBackends), { data: p } = w(V.system.getTaskSettingFields), u = (r ?? []).map((_) => ({
    value: _.id,
    label: a(`settings.task.logStorage.${_.id}`, { defaultValue: _.name })
  })), { loading: d, refresh: m } = w(V.system.getTaskSettings, {
    onSuccess: (_) => {
      _ && i.setFieldsValue(_);
    },
    onError: () => {
      s.error(a("settings.fetchFailed", { defaultValue: "Failed to fetch settings" }));
    }
  }), { loading: b, run: y } = w(V.system.updateTaskSettings, {
    manual: !0,
    onSuccess: () => {
      s.success(a("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), m();
    },
    onError: () => {
      s.error(a("settings.updateFailed", { defaultValue: "Failed to update settings" }));
    }
  }), M = (_) => {
    y(_);
  }, A = (_) => {
    switch (_.value_type) {
      case "int":
      case "number":
        return /* @__PURE__ */ e.jsx(
          fe,
          {
            style: { width: "100%" },
            addonAfter: _.key.includes("retention_days") ? a("settings.days", { defaultValue: "Days" }) : void 0
          }
        );
      case "percentage":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, min: 0, max: 100, step: 0.01, addonAfter: "%" });
      case "bool":
        return /* @__PURE__ */ e.jsx(pe, {});
      case "string_list":
        return /* @__PURE__ */ e.jsx(K, { mode: "tags", tokenSeparators: [","] });
      case "enum":
        return /* @__PURE__ */ e.jsx(K, { options: _.enum_options || [] });
      case "rich_text":
        return /* @__PURE__ */ e.jsx(ns, { theme: "snow" });
      default:
        return /* @__PURE__ */ e.jsx(S, {});
    }
  }, $ = (_) => _.value_type === "int" || _.value_type === "number" || _.value_type === "percentage" ? [{ type: "number" }] : [];
  return /* @__PURE__ */ e.jsx(ve, { spinning: d, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: i,
      layout: "vertical",
      onFinish: M,
      children: [
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "log_storage_backend",
            label: a("settings.task.logStorageBackend", { defaultValue: "Log storage" }),
            tooltip: a("settings.task.logStorageBackendTooltip", {
              defaultValue: "Where task execution logs are stored. Database stores logs in the application database."
            }),
            children: /* @__PURE__ */ e.jsx(
              K,
              {
                options: u,
                placeholder: a("settings.task.logStoragePlaceholder", { defaultValue: "Select backend" }),
                loading: r === void 0
              }
            )
          }
        ),
        (p ?? []).map((_) => /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: _.key,
            label: a(`settings.task.fields.${_.key}`, { defaultValue: _.key }),
            rules: $(_),
            valuePropName: _.value_type === "bool" ? "checked" : "value",
            children: A(_)
          },
          _.key
        )),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", loading: b, icon: /* @__PURE__ */ e.jsx(Qe, {}), children: n("save", { defaultValue: "Save" }) }),
          /* @__PURE__ */ e.jsx(L, { onClick: () => m(), icon: /* @__PURE__ */ e.jsx(Pe, {}), children: n("refresh", { defaultValue: "Refresh" }) }),
          /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Qt, {}), onClick: () => t("/tasks"), children: l("listTitle", { defaultValue: "Task List" }) }),
          /* @__PURE__ */ e.jsx(ye, { permission: "task:schedule:list", children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Os, {}), onClick: () => t("/tasks/schedules"), children: l("scheduledTasks", { defaultValue: "Scheduled Tasks" }) }) })
        ] }) })
      ]
    }
  ) });
}, { Text: Rt } = et;
function Sl(s, t) {
  return t === "anonymous" ? s("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) : t === "user" ? s("settings.rateLimit.user", { defaultValue: "User" }) : t === "service_account" ? s("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) : t || "";
}
function ft(s) {
  var l, n;
  const t = (l = s.full_name) == null ? void 0 : l.trim(), a = (n = s.username) == null ? void 0 : n.trim();
  return t && a && t !== a ? `${t} (${a})` : t || a || s.id;
}
function gt(s) {
  var t;
  return ((t = s.name) == null ? void 0 : t.trim()) || s.id;
}
const ht = { marginBottom: 0 }, wl = ({ onResetSubject: s }) => {
  const { t } = ee("system"), { t: a } = ee("common"), l = [
    { key: "anonymous", label: t("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) },
    { key: "user", label: t("settings.rateLimit.user", { defaultValue: "User" }) },
    { key: "service_account", label: t("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) }
  ], n = [
    { title: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }), dataIndex: "label", width: 180 },
    {
      title: `${t("settings.rateLimit.rate", { defaultValue: "Rate" })} / ${t("settings.rateLimit.period", { defaultValue: "Period" })}`,
      render: (i, r) => /* @__PURE__ */ e.jsx(o.Item, { style: ht, children: /* @__PURE__ */ e.jsxs(Y.Compact, { children: [
        /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "rate"], rules: [{ required: !0 }], noStyle: !0, children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: 88 } }) }),
        /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "period"], noStyle: !0, children: /* @__PURE__ */ e.jsx(S, { placeholder: "1m", style: { width: 72 } }) })
      ] }) })
    },
    {
      title: t("settings.rateLimit.burst", { defaultValue: "Burst" }),
      width: 120,
      render: (i, r) => /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "burst"], style: ht, children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: "100%" } }) })
    },
    {
      title: t("settings.rateLimit.quota", { defaultValue: "Quota" }),
      width: 120,
      render: (i, r) => /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "quota"], style: ht, children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, placeholder: "0" }) })
    },
    {
      title: a("actions", { defaultValue: "Actions" }),
      width: 64,
      render: (i, r) => /* @__PURE__ */ e.jsx(He, { actions: [
        {
          key: "reset",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx(bt, {}),
          htmlType: "button",
          tooltip: t("settings.rateLimit.resetSubject", { defaultValue: "Reset counters" }),
          confirm: { title: t("settings.rateLimit.resetSubjectConfirm", { defaultValue: "Reset shared-bucket counters for this subject type?" }) },
          onClick: async () => {
            await (s == null ? void 0 : s(r.key));
          }
        }
      ] })
    }
  ];
  return /* @__PURE__ */ e.jsx(
    De,
    {
      size: "small",
      pagination: !1,
      rowKey: "key",
      columns: n,
      dataSource: l
    }
  );
}, Cl = () => {
  const { message: s } = be.useApp(), { t } = ee("system"), { t: a } = ee("common"), { hasPermission: l } = Ct(), n = l("system:rate_limit:update"), [i] = o.useForm(), [r] = o.useForm(), [p, u] = h(!1), [d, m] = h(null), [b, y] = h({ current: 1, page_size: 10 }), [M, A] = h(""), [$, _] = h(""), [q, C] = h(""), U = o.useWatch("subject_type", r), f = o.useWatch("subject_id", r), { data: W, loading: ie, refresh: Z } = w(V.system.getRateLimitSettings, {
    onSuccess: (E) => i.setFieldsValue(E),
    onError: () => s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" }))
  }), { loading: de, run: te } = w(V.system.updateRateLimitSettings, {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), Z();
    },
    onError: (E) => s.error(E.message || t("settings.updateFailed", { defaultValue: "Failed to update settings" }))
  }), { data: B, loading: z, refresh: P } = w(
    () => V.system.listRateLimitRules({ current: b.current, page_size: b.page_size, search: M || void 0 }),
    { refreshDeps: [b.current, b.page_size, M] }
  ), { data: X, loading: Q } = w(
    () => V.authorization.listUsers({ current: 1, page_size: 100 })
  ), { data: k, loading: j } = w(
    () => V.authorization.listUsers({ current: 1, page_size: 100, keywords: $.trim() }),
    { debounceWait: 300, refreshDeps: [$], ready: $.trim().length > 0 }
  ), { data: v, loading: N } = w(
    () => V.authorization.getServiceAccounts({ current: 1, page_size: 100 })
  ), { data: J, loading: H } = w(
    () => V.authorization.getServiceAccounts({ current: 1, page_size: 100, search: q.trim() }),
    { debounceWait: 300, refreshDeps: [q], ready: q.trim().length > 0 }
  ), ne = ge(() => {
    const E = new Set(((X == null ? void 0 : X.data) ?? []).map((G) => G.id)), I = /* @__PURE__ */ new Set();
    for (const G of (B == null ? void 0 : B.data) ?? [])
      G.subject_type === "user" && G.subject_id && !E.has(G.subject_id) && I.add(G.subject_id);
    return (d == null ? void 0 : d.subject_type) === "user" && d.subject_id && !E.has(d.subject_id) && I.add(d.subject_id), Array.from(I).sort();
  }, [X, B, d]), he = ge(() => {
    const E = new Set(((v == null ? void 0 : v.data) ?? []).map((G) => G.id)), I = /* @__PURE__ */ new Set();
    for (const G of (B == null ? void 0 : B.data) ?? [])
      G.subject_type === "service_account" && G.subject_id && !E.has(G.subject_id) && I.add(G.subject_id);
    return (d == null ? void 0 : d.subject_type) === "service_account" && d.subject_id && !E.has(d.subject_id) && I.add(d.subject_id), Array.from(I).sort();
  }, [v, B, d]), { data: Ie } = w(
    async () => (await Promise.all(ne.map(async (I) => {
      try {
        return await V.authorization.getUser({ id: I });
      } catch {
        return;
      }
    }))).filter((I) => !!I),
    { ready: ne.length > 0, refreshDeps: [ne.join(`
`)] }
  ), { data: Ae } = w(
    async () => (await Promise.all(he.map(async (I) => {
      try {
        return await V.authorization.getServiceAccountById({ id: I });
      } catch {
        return;
      }
    }))).filter((I) => !!I),
    { ready: he.length > 0, refreshDeps: [he.join(`
`)] }
  ), Ce = ge(() => {
    const E = /* @__PURE__ */ new Map();
    for (const I of [...(X == null ? void 0 : X.data) ?? [], ...(k == null ? void 0 : k.data) ?? [], ...Ie ?? []])
      E.set(I.id, I);
    return E;
  }, [X, k, Ie]), _e = ge(() => {
    const E = /* @__PURE__ */ new Map();
    for (const I of [...(v == null ? void 0 : v.data) ?? [], ...(J == null ? void 0 : J.data) ?? [], ...Ae ?? []])
      E.set(I.id, I);
    return E;
  }, [v, J, Ae]), Se = ge(() => {
    const I = (($.trim() ? k == null ? void 0 : k.data : X == null ? void 0 : X.data) ?? []).map((G) => ({ value: G.id, label: ft(G) }));
    if (U === "user" && f && !I.some((G) => G.value === f)) {
      const G = Ce.get(f);
      I.unshift({ value: f, label: G ? ft(G) : f });
    }
    return I;
  }, [$, k, X, U, f, Ce]), Ee = ge(() => {
    const I = ((q.trim() ? J == null ? void 0 : J.data : v == null ? void 0 : v.data) ?? []).map((G) => ({ value: G.id, label: gt(G) }));
    if (U === "service_account" && f && !I.some((G) => G.value === f)) {
      const G = _e.get(f);
      I.unshift({ value: f, label: G ? gt(G) : f });
    }
    return I;
  }, [q, J, v, U, f, _e]), T = [
    { value: "anonymous", label: t("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) },
    { value: "user", label: t("settings.rateLimit.user", { defaultValue: "User" }) },
    { value: "service_account", label: t("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) }
  ], oe = (E, I) => {
    if (!I)
      return /* @__PURE__ */ e.jsx(Rt, { type: "secondary", children: t("settings.rateLimit.subjectAll", { defaultValue: "All" }) });
    if (E === "user") {
      const G = Ce.get(I), Fe = G ? ft(G) : I;
      return Fe === I ? Fe : /* @__PURE__ */ e.jsx(Ze, { title: I, children: Fe });
    }
    if (E === "service_account") {
      const G = _e.get(I), Fe = G ? gt(G) : I;
      return Fe === I ? Fe : /* @__PURE__ */ e.jsx(Ze, { title: I, children: Fe });
    }
    return I;
  }, xe = () => {
    m(null), r.resetFields(), r.setFieldsValue({ subject_type: "user", period: "1m", enabled: !0, method: "GET", quota: 0 }), u(!0);
  }, Te = (E) => {
    m(E), r.setFieldsValue(E), u(!0);
  }, { run: Re, loading: O } = w(
    async (E) => {
      const I = { ...E, subject_id: E.subject_id || "", enabled: E.enabled !== !1 };
      return d != null && d.id ? V.system.updateRateLimitRule({ id: d.id }, I) : V.system.createRateLimitRule(I);
    },
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("success", { defaultValue: "Operation successful" })), u(!1), P();
      },
      onError: (E) => s.error(E.message)
    }
  ), D = async (E) => {
    try {
      await V.system.resetRateLimitCounters(E), s.success(t("settings.rateLimit.resetSuccess", { defaultValue: "Counters reset" }));
    } catch (I) {
      throw s.error(I instanceof Error ? I.message : t("settings.rateLimit.resetFailed", { defaultValue: "Failed to reset counters" })), I;
    }
  }, re = [
    {
      title: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }),
      dataIndex: "subject_type",
      width: 160,
      render: (E) => Sl(t, E)
    },
    {
      title: t("settings.rateLimit.subjectName", { defaultValue: "Subject" }),
      dataIndex: "subject_id",
      ellipsis: !0,
      render: (E, I) => oe(I.subject_type, E)
    },
    { title: t("settings.rateLimit.method", { defaultValue: "Method" }), dataIndex: "method", width: 90 },
    { title: t("settings.rateLimit.path", { defaultValue: "Path" }), dataIndex: "path", ellipsis: !0 },
    { title: t("settings.rateLimit.rate", { defaultValue: "Rate" }), dataIndex: "rate", width: 80 },
    { title: t("settings.rateLimit.period", { defaultValue: "Period" }), dataIndex: "period", width: 80 },
    { title: t("settings.rateLimit.burst", { defaultValue: "Burst" }), dataIndex: "burst", width: 80 },
    {
      title: a("actions", { defaultValue: "Actions" }),
      width: 150,
      render: (E, I) => /* @__PURE__ */ e.jsx(He, { actions: [
        {
          key: "edit",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx($e, {}),
          tooltip: a("edit", { defaultValue: "Edit" }),
          onClick: async () => {
            Te(I);
          }
        },
        {
          key: "delete",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx(Ue, {}),
          danger: !0,
          tooltip: a("delete", { defaultValue: "Delete" }),
          confirm: { title: t("settings.rateLimit.deleteConfirm", { defaultValue: "Delete this rule?" }) },
          onClick: async () => {
            await V.system.deleteRateLimitRule({ id: I.id }), P();
          }
        },
        {
          key: "reset",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx(bt, {}),
          tooltip: t("settings.rateLimit.resetRule", { defaultValue: "Reset counters" }),
          confirm: { title: t("settings.rateLimit.resetRuleConfirm", { defaultValue: "Reset counters for this rule?" }) },
          onClick: async () => {
            await D({
              scope: "rule",
              rule_id: I.id,
              subject_type: I.subject_type,
              subject_id: I.subject_id || ""
            });
          }
        }
      ] })
    }
  ];
  return /* @__PURE__ */ e.jsxs(ve, { spinning: ie, children: [
    (W == null ? void 0 : W.memory_warn) && /* @__PURE__ */ e.jsx(
      ot,
      {
        type: "warning",
        showIcon: !0,
        style: { marginBottom: 16 },
        message: t("settings.rateLimit.memoryWarn", { defaultValue: "Cluster mode with in-memory store: limits are per node. Use rate_limit.store=redis for cluster-wide limits." })
      }
    ),
    /* @__PURE__ */ e.jsxs(o, { form: i, layout: "vertical", onFinish: te, disabled: !n, children: [
      /* @__PURE__ */ e.jsxs(Y, { wrap: !0, align: "center", style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsx(o.Item, { name: "enabled", label: t("settings.rateLimit.enabled", { defaultValue: "Enable rate limiting" }), valuePropName: "checked", style: { marginBottom: 0 }, children: /* @__PURE__ */ e.jsx(pe, {}) }),
        /* @__PURE__ */ e.jsxs(Rt, { type: "secondary", children: [
          t("settings.rateLimit.storeLabel", { defaultValue: "Store" }),
          ": ",
          (W == null ? void 0 : W.store) || "memory",
          " · ",
          t("settings.rateLimit.failOpen", { defaultValue: "Fail open" }),
          ": ",
          String((W == null ? void 0 : W.fail_open) ?? !0)
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(Ye, { children: t("settings.rateLimit.defaults", { defaultValue: "Default shared buckets" }) }),
      /* @__PURE__ */ e.jsx(
        wl,
        {
          onResetSubject: (E) => D({
            scope: "subject",
            subject_type: E,
            subject_id: "",
            rule_id: ""
          })
        }
      ),
      /* @__PURE__ */ e.jsx(ye, { permission: "system:rate_limit:update", children: /* @__PURE__ */ e.jsxs(Y, { style: { marginTop: 12 }, children: [
        /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", icon: /* @__PURE__ */ e.jsx(Qe, {}), loading: de, children: a("save", { defaultValue: "Save" }) }),
        /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => Z(), children: a("refresh", { defaultValue: "Refresh" }) }),
        /* @__PURE__ */ e.jsx(
          Kt,
          {
            title: t("settings.rateLimit.resetAllConfirm", { defaultValue: "Reset every rate-limit and quota counter? Currently blocked clients will be allowed immediately." }),
            onConfirm: () => D({
              scope: "global",
              subject_type: "anonymous",
              subject_id: "",
              rule_id: ""
            }),
            children: /* @__PURE__ */ e.jsx(L, { danger: !0, htmlType: "button", icon: /* @__PURE__ */ e.jsx(bt, {}), children: t("settings.rateLimit.resetAll", { defaultValue: "Reset all counters" }) })
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ e.jsx(Ye, { children: t("settings.rateLimit.routeRules", { defaultValue: "Route rules" }) }),
    /* @__PURE__ */ e.jsxs(Y, { style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ e.jsx(
        S.Search,
        {
          allowClear: !0,
          placeholder: a("search", { defaultValue: "Search" }),
          onSearch: (E) => {
            A(E), y((I) => ({ ...I, current: 1 }));
          },
          style: { width: 240 }
        }
      ),
      /* @__PURE__ */ e.jsx(ye, { permission: "system:rate_limit:update", children: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(Be, {}), onClick: xe, children: a("create", { defaultValue: "Create" }) }) }),
      /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => P(), children: a("refresh", { defaultValue: "Refresh" }) })
    ] }),
    /* @__PURE__ */ e.jsx(
      De,
      {
        rowKey: "id",
        loading: z,
        columns: re,
        dataSource: (B == null ? void 0 : B.data) || [],
        pagination: {
          current: (B == null ? void 0 : B.current) || b.current,
          pageSize: (B == null ? void 0 : B.page_size) || b.page_size,
          total: (B == null ? void 0 : B.total) || 0,
          onChange: (E, I) => y({ current: E, page_size: I })
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      je,
      {
        open: p,
        title: d ? t("settings.rateLimit.editRule", { defaultValue: "Edit rule" }) : t("settings.rateLimit.createRule", { defaultValue: "Create rule" }),
        onCancel: () => {
          u(!1), _(""), C("");
        },
        onOk: () => r.submit(),
        confirmLoading: O,
        destroyOnHidden: !0,
        children: /* @__PURE__ */ e.jsxs(o, { form: r, layout: "vertical", onFinish: Re, disabled: !n, children: [
          /* @__PURE__ */ e.jsx(o.Item, { name: "subject_type", label: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(
            K,
            {
              options: T,
              onChange: () => {
                r.setFieldValue("subject_id", void 0), _(""), C("");
              }
            }
          ) }),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "subject_id",
              label: U === "anonymous" ? t("settings.rateLimit.subjectId", { defaultValue: "Subject ID" }) : t("settings.rateLimit.subjectName", { defaultValue: "Subject" }),
              extra: t("settings.rateLimit.subjectIdHint", { defaultValue: "Empty = all subjects of this type" }),
              children: U === "user" ? /* @__PURE__ */ e.jsx(
                K,
                {
                  allowClear: !0,
                  showSearch: !0,
                  filterOption: !1,
                  placeholder: t("settings.rateLimit.selectUser", { defaultValue: "Select a user" }),
                  loading: Q || j,
                  options: Se,
                  onSearch: _,
                  onOpenChange: (E) => {
                    E || _("");
                  }
                }
              ) : U === "service_account" ? /* @__PURE__ */ e.jsx(
                K,
                {
                  allowClear: !0,
                  showSearch: !0,
                  filterOption: !1,
                  placeholder: t("settings.rateLimit.selectServiceAccount", { defaultValue: "Select a service account" }),
                  loading: N || H,
                  options: Ee,
                  onSearch: C,
                  onOpenChange: (E) => {
                    E || C("");
                  }
                }
              ) : /* @__PURE__ */ e.jsx(S, { placeholder: t("settings.rateLimit.subjectIdHint", { defaultValue: "Empty = all subjects of this type" }) })
            }
          ),
          /* @__PURE__ */ e.jsx(o.Item, { name: "method", label: t("settings.rateLimit.method", { defaultValue: "Method" }), children: /* @__PURE__ */ e.jsx(S, { placeholder: "GET" }) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "path", label: t("settings.rateLimit.path", { defaultValue: "Path" }), extra: t("settings.rateLimit.pathHint", { defaultValue: "Gin full path, e.g. /api/ai/chat/sessions/:sessionId. Empty = shared bucket." }), children: /* @__PURE__ */ e.jsx(S, {}) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "rate", label: t("settings.rateLimit.rate", { defaultValue: "Rate" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: "100%" } }) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "period", label: t("settings.rateLimit.period", { defaultValue: "Period" }), children: /* @__PURE__ */ e.jsx(S, { placeholder: "1m" }) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "burst", label: t("settings.rateLimit.burst", { defaultValue: "Burst" }), children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: "100%" } }) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "quota", label: t("settings.rateLimit.quota", { defaultValue: "Daily quota" }), children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" } }) }),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "enabled",
              label: t("settings.rateLimit.enabled", { defaultValue: "Enabled" }),
              valuePropName: "checked",
              initialValue: !0,
              extra: t("settings.rateLimit.enabledHint", { defaultValue: "Off: this rule is ignored and the next layer applies." }),
              children: /* @__PURE__ */ e.jsx(pe, {})
            }
          )
        ] })
      }
    )
  ] });
}, { TextArea: Tl } = S, Fl = /^[-_a-zA-Z0-9.]+$/, Il = () => {
  const { message: s, modal: t } = be.useApp(), a = Me(), { t: l, i18n: n } = ee("system"), { t: i } = ee("common"), r = (k) => {
    if (!k) return "-";
    const j = new Date(k);
    return Number.isNaN(j.getTime()) ? "-" : j.toLocaleString(n.language, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }, [p] = o.useForm(), [u, d] = h(!1), [m, b] = h(null), [y, M] = h(""), [A, $] = h(1), [_, q] = h(10), { loading: C, data: U, refresh: f } = w(
    () => Zs({ current: A, page_size: _, search: y }),
    {
      refreshDeps: [A, _, y],
      onError: (k) => {
        s.error(l("settings.organizations.fetchFailed", { defaultValue: "Failed to fetch organizations" })), console.error("Failed to fetch organizations:", k);
      }
    }
  ), { loading: W, run: ie } = w(
    (k) => Xs(k),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.createSuccess", { defaultValue: "Organization created successfully" })), d(!1), p.resetFields(), b(null), f();
      },
      onError: (k) => {
        s.error((k == null ? void 0 : k.err) || l("settings.organizations.createFailed", { defaultValue: "Failed to create organization" }));
      }
    }
  ), { loading: Z, run: de } = w(
    ({ id: k, ...j }) => Qs({ id: k }, j),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.updateSuccess", { defaultValue: "Organization updated successfully" })), d(!1), p.resetFields(), b(null), f();
      },
      onError: (k) => {
        s.error((k == null ? void 0 : k.err) || l("settings.organizations.updateFailed", { defaultValue: "Failed to update organization" }));
      }
    }
  ), { run: te } = w(
    (k) => Ys({ id: k }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.deleteSuccess", { defaultValue: "Organization deleted successfully" })), f();
      },
      onError: (k) => {
        s.error((k == null ? void 0 : k.err) || l("settings.organizations.deleteFailed", { defaultValue: "Failed to delete organization" }));
      }
    }
  ), B = () => {
    b(null), p.resetFields(), p.setFieldsValue({ status: "active" }), d(!0);
  }, z = (k) => {
    b(k), p.setFieldsValue({
      name: k.name,
      slug: k.slug,
      description: k.description,
      status: k.status
    }), d(!0);
  }, P = (k) => {
    t.confirm({
      title: l("settings.organizations.deleteConfirm", { defaultValue: "Delete Organization" }),
      content: l("settings.organizations.deleteConfirmContent", {
        defaultValue: `Are you sure you want to delete organization "${k.name}"? This action cannot be undone.`
      }),
      onOk: () => te(k.id)
    });
  }, X = () => {
    p.validateFields().then((k) => {
      m ? de({ id: m.id, ...k }) : ie(k);
    });
  }, Q = [
    {
      title: l("settings.organizations.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name"
    },
    {
      title: l("settings.organizations.slug", { defaultValue: "Slug" }),
      dataIndex: "slug",
      key: "slug",
      render: (k) => k || "-"
    },
    {
      title: l("settings.organizations.description", { defaultValue: "Description" }),
      dataIndex: "description",
      key: "description"
    },
    {
      title: l("settings.organizations.status", { defaultValue: "Status" }),
      dataIndex: "status",
      key: "status",
      render: (k) => /* @__PURE__ */ e.jsx(me, { color: k === "active" ? "green" : "default", children: k === "active" ? l("settings.organizations.active", { defaultValue: "Active" }) : l("settings.organizations.disabled", { defaultValue: "Disabled" }) })
    },
    {
      title: l("settings.organizations.createdAt", { defaultValue: "Created At" }),
      dataIndex: "created_at",
      key: "created_at",
      width: 200,
      render: (k) => r(k)
    },
    {
      title: i("actions", { defaultValue: "Actions" }),
      key: "actions",
      render: (k, j) => /* @__PURE__ */ e.jsx(
        He,
        {
          actions: [
            {
              key: "view",
              icon: /* @__PURE__ */ e.jsx(Xt, {}),
              onClick: async () => a(`/system/settings/organizations/${j.id}`),
              permission: "system:organization:view"
            },
            {
              key: "edit",
              icon: /* @__PURE__ */ e.jsx($e, {}),
              onClick: async () => z(j),
              permission: "system:organization:update"
            },
            {
              key: "delete",
              icon: /* @__PURE__ */ e.jsx(Ue, {}),
              danger: !0,
              onClick: async () => P(j),
              permission: "system:organization:delete"
            }
          ]
        }
      )
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      ue,
      {
        style: { marginBottom: 16 },
        children: /* @__PURE__ */ e.jsxs(Xe, { justify: "space-between", align: "middle", children: [
          /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsx(
            S.Search,
            {
              placeholder: l("settings.organizations.searchPlaceholder", { defaultValue: "Search organizations..." }),
              allowClear: !0,
              onSearch: (k) => {
                M(k), $(1);
              },
              style: { width: 300 }
            }
          ) }),
          /* @__PURE__ */ e.jsx(Le, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
            /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: f, children: i("refresh", { defaultValue: "Refresh" }) }),
            /* @__PURE__ */ e.jsx(ye, { permission: "system:organization:create", children: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(Be, {}), onClick: B, children: l("settings.organizations.create", { defaultValue: "Create Organization" }) }) })
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      De,
      {
        columns: Q,
        dataSource: (U == null ? void 0 : U.data) || [],
        loading: C,
        rowKey: "id",
        pagination: {
          current: A,
          pageSize: _,
          total: (U == null ? void 0 : U.total) || 0,
          showSizeChanger: !0,
          showTotal: (k, j) => i("pagination.total", {
            defaultValue: `${j[0]}-${j[1]} of ${k} items`,
            start: j[0],
            end: j[1],
            total: k
          }),
          onChange: (k, j) => {
            $(k), q(j);
          }
        }
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: m ? l("settings.organizations.edit", { defaultValue: "Edit Organization" }) : l("settings.organizations.create", { defaultValue: "Create Organization" }),
        open: u,
        onOk: X,
        onCancel: () => {
          d(!1), p.resetFields(), b(null);
        },
        confirmLoading: W || Z,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: p, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "name",
              label: l("settings.organizations.name", { defaultValue: "Name" }),
              rules: [{ required: !0, message: l("settings.organizations.nameRequired", { defaultValue: "Please enter organization name" }) }],
              children: /* @__PURE__ */ e.jsx(S, {})
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "slug",
              label: l("settings.organizations.slug", { defaultValue: "Slug" }),
              tooltip: l("settings.organizations.slugTooltip", { defaultValue: "Optional unique identifier. Only letters, digits, hyphens, underscores, and dots are allowed." }),
              rules: [{
                pattern: Fl,
                message: l("settings.organizations.slugInvalid", { defaultValue: "Slug may only contain letters, digits, hyphens, underscores, and dots" })
              }],
              children: /* @__PURE__ */ e.jsx(S, { placeholder: "my-org" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "description",
              label: l("settings.organizations.description", { defaultValue: "Description" }),
              children: /* @__PURE__ */ e.jsx(Tl, { rows: 3 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "status",
              label: l("settings.organizations.status", { defaultValue: "Status" }),
              rules: [{ required: !0 }],
              children: /* @__PURE__ */ e.jsxs(K, { children: [
                /* @__PURE__ */ e.jsx(K.Option, { value: "active", children: l("settings.organizations.active", { defaultValue: "Active" }) }),
                /* @__PURE__ */ e.jsx(K.Option, { value: "disabled", children: l("settings.organizations.disabled", { defaultValue: "Disabled" }) })
              ] })
            }
          )
        ] })
      }
    )
  ] });
}, Al = ({
  transformItems: s = (t) => t
}) => {
  const { t } = ee("system"), a = Me(), l = Gs(), r = l.hash.replace("#", "") || "base", { enableMultiOrg: p } = wt(), { hasPermission: u } = Ct(), d = [
    {
      key: "base",
      label: t("settings.tabs.base", { defaultValue: "Base Settings" }),
      children: /* @__PURE__ */ e.jsx(fl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "security",
      label: t("settings.tabs.security", { defaultValue: "Security Settings" }),
      children: /* @__PURE__ */ e.jsx(ul, {}),
      hidden: !u("system:security:update")
    },
    {
      key: "oauth",
      label: t("settings.tabs.oauth", { defaultValue: "OAuth Settings" }),
      children: /* @__PURE__ */ e.jsx(dl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "ldap",
      label: t("settings.tabs.ldap", { defaultValue: "LDAP Settings" }),
      children: /* @__PURE__ */ e.jsx(ml, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "smtp",
      label: t("settings.tabs.smtp", { defaultValue: "SMTP Settings" }),
      children: /* @__PURE__ */ e.jsx(pl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "ai-models",
      label: t("settings.tabs.aiModels", { defaultValue: "AI Models" }),
      children: /* @__PURE__ */ e.jsx(hl, {}),
      hidden: !u("ai:models:view")
    },
    {
      key: "ai-toolsets",
      label: t("settings.tabs.toolSets", { defaultValue: "Tool Sets" }),
      children: /* @__PURE__ */ e.jsx(jl, {}),
      hidden: !u("system:toolsets:view")
    },
    {
      key: "skills",
      label: t("settings.tabs.skills", { defaultValue: "Skills" }),
      children: /* @__PURE__ */ e.jsx(vl, {}),
      hidden: !u("system:skills:view")
    },
    {
      key: "task",
      label: t("settings.tabs.task", { defaultValue: "Task Settings" }),
      children: /* @__PURE__ */ e.jsx(_l, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "rate-limit",
      label: t("settings.tabs.rateLimit", { defaultValue: "Rate Limit" }),
      children: /* @__PURE__ */ e.jsx(Cl, {}),
      hidden: !u("system:rate_limit:view") && !u("system:rate_limit:update")
    },
    // Only show organization tab if multi-org is enabled
    ...p ? [{
      key: "organizations",
      label: t("settings.tabs.organizations", { defaultValue: "Organizations" }),
      children: /* @__PURE__ */ e.jsx(Il, {}),
      hidden: !u("system:organization:view")
    }] : []
  ];
  return /* @__PURE__ */ e.jsx(ue, { title: t("settings.title", { defaultValue: "System Settings" }), children: /* @__PURE__ */ e.jsx(
    Jt,
    {
      defaultActiveKey: r,
      onChange: (m) => {
        a(`${l.pathname}#${m}`);
      },
      items: s(d.filter((m) => !m.hidden), t)
    }
  ) });
}, Va = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Al
}, Symbol.toStringTag, { value: "Module" })), El = () => {
  var _e, Se, Ee;
  const { message: s, modal: t } = be.useApp(), a = Me(), { id: l } = mt(), { t: n } = ee("system"), { t: i } = ee("common"), [r] = o.useForm(), [p] = o.useForm(), [u, d] = h(!1), [m, b] = h(!1), [y, M] = h(null), [A, $] = h(""), [_, q] = h(1), [C, U] = h(10), { data: f, loading: W, refresh: ie } = w(
    () => el({ id: l }),
    {
      ready: !!l,
      onError: (T) => {
        s.error(n("settings.organizations.fetchFailed", { defaultValue: "Failed to fetch organization" })), console.error("Failed to fetch organization:", T);
      }
    }
  ), { data: Z, loading: de, refresh: te } = w(
    () => tl({ id: l, current: _, page_size: C, search: A }),
    {
      ready: !!l,
      refreshDeps: [l, _, C, A],
      onError: (T) => {
        s.error(n("settings.organizations.users.fetchFailed", { defaultValue: "Failed to fetch organization users" })), console.error("Failed to fetch organization users:", T);
      }
    }
  ), { data: B, loading: z } = w(
    () => il({ current: 1, page_size: 1e3 }),
    {
      ready: u
    }
  ), { data: P, loading: X } = w(
    () => nl({ organization_id: l, current: 1, page_size: 1e3 }),
    {
      ready: !!l
    }
  ), { loading: Q, run: k } = w(
    (T) => sl({ id: l }, T),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.addSuccess", { defaultValue: "User added to organization successfully" })), d(!1), r.resetFields(), te();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.addFailed", { defaultValue: "Failed to add user to organization" }));
      }
    }
  ), { loading: j, run: v } = w(
    (T) => ll({ id: l, user_id: y.id }, T),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.updateRolesSuccess", { defaultValue: "User roles updated successfully" })), b(!1), p.resetFields(), M(null), te();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.updateRolesFailed", { defaultValue: "Failed to update user roles" }));
      }
    }
  ), { run: N } = w(
    (T) => al({ id: l, user_id: T }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.removeSuccess", { defaultValue: "User removed from organization successfully" })), te();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.removeFailed", { defaultValue: "Failed to remove user from organization" }));
      }
    }
  ), J = () => {
    d(!0), r.resetFields();
  }, H = (T) => {
    var oe;
    M(T), p.setFieldsValue({
      role_ids: ((oe = T.organization_roles) == null ? void 0 : oe.map((xe) => xe.id)) || []
    }), b(!0);
  }, ne = (T) => {
    t.confirm({
      title: n("settings.organizations.users.removeConfirm", { defaultValue: "Remove User" }),
      content: n("settings.organizations.users.removeConfirmContent", {
        defaultValue: `Are you sure you want to remove user "${T.full_name || T.username}" from this organization? This will also remove all their roles in this organization.`
      }),
      onOk: () => N(T.id)
    });
  }, he = () => {
    r.validateFields().then((T) => {
      k(T);
    });
  }, Ie = () => {
    p.validateFields().then((T) => {
      v(T);
    });
  }, Ae = ((_e = B == null ? void 0 : B.data) == null ? void 0 : _e.filter((T) => {
    var oe;
    return !((oe = Z == null ? void 0 : Z.data) != null && oe.some((xe) => xe.id === T.id));
  })) || [], Ce = [
    {
      title: n("settings.organizations.users.username", { defaultValue: "Username" }),
      dataIndex: "username",
      key: "username"
    },
    {
      title: n("settings.organizations.users.email", { defaultValue: "Email" }),
      dataIndex: "email",
      key: "email"
    },
    {
      title: n("settings.organizations.users.fullName", { defaultValue: "Full Name" }),
      dataIndex: "full_name",
      key: "full_name"
    },
    {
      title: n("settings.organizations.users.status", { defaultValue: "Status" }),
      dataIndex: "status",
      key: "status",
      render: (T) => /* @__PURE__ */ e.jsx(me, { color: T === "active" ? "green" : "default", children: T === "active" ? n("settings.organizations.active", { defaultValue: "Active" }) : T })
    },
    {
      title: n("settings.organizations.users.roles", { defaultValue: "Roles" }),
      key: "roles",
      render: (T, oe) => {
        var xe;
        return /* @__PURE__ */ e.jsx(Y, { wrap: !0, children: ((xe = oe.organization_roles) == null ? void 0 : xe.map((Te) => /* @__PURE__ */ e.jsx(me, { children: Te.name }, Te.id))) || /* @__PURE__ */ e.jsx(me, { children: "No roles" }) });
      }
    },
    {
      title: i("actions", { defaultValue: "Actions" }),
      key: "actions",
      render: (T, oe) => /* @__PURE__ */ e.jsx(
        He,
        {
          actions: [
            {
              key: "edit",
              label: n("settings.organizations.users.editRoles", { defaultValue: "Edit Roles" }),
              icon: /* @__PURE__ */ e.jsx($e, {}),
              onClick: async () => H(oe)
            },
            {
              key: "delete",
              label: n("settings.organizations.users.remove", { defaultValue: "Remove" }),
              icon: /* @__PURE__ */ e.jsx(Ue, {}),
              danger: !0,
              onClick: async () => ne(oe)
            }
          ]
        }
      )
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      ue,
      {
        title: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(
            L,
            {
              icon: /* @__PURE__ */ e.jsx(_t, {}),
              onClick: () => a("/system/settings#organizations"),
              children: i("back", { defaultValue: "Back" })
            }
          ),
          /* @__PURE__ */ e.jsxs("span", { children: [
            n("settings.organizations.detail", { defaultValue: "Organization Detail" }),
            ": ",
            f == null ? void 0 : f.name
          ] })
        ] }),
        extra: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => {
          ie(), te();
        }, children: i("refresh", { defaultValue: "Refresh" }) }),
        loading: W,
        children: /* @__PURE__ */ e.jsxs(Ve, { column: 2, bordered: !0, children: [
          /* @__PURE__ */ e.jsx(Ve.Item, { label: n("settings.organizations.name", { defaultValue: "Name" }), children: f == null ? void 0 : f.name }),
          /* @__PURE__ */ e.jsx(Ve.Item, { label: n("settings.organizations.slug", { defaultValue: "Slug" }), children: (f == null ? void 0 : f.slug) || "-" }),
          /* @__PURE__ */ e.jsx(Ve.Item, { label: n("settings.organizations.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(me, { color: (f == null ? void 0 : f.status) === "active" ? "green" : "default", children: (f == null ? void 0 : f.status) === "active" ? n("settings.organizations.active", { defaultValue: "Active" }) : n("settings.organizations.disabled", { defaultValue: "Disabled" }) }) }),
          /* @__PURE__ */ e.jsx(Ve.Item, { label: n("settings.organizations.description", { defaultValue: "Description" }), span: 2, children: (f == null ? void 0 : f.description) || "-" })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      ue,
      {
        title: n("settings.organizations.users.title", { defaultValue: "Organization Users" }),
        extra: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(Be, {}), onClick: J, children: n("settings.organizations.users.add", { defaultValue: "Add User" }) }),
        style: { marginTop: 16 },
        children: /* @__PURE__ */ e.jsxs(Y, { direction: "vertical", style: { width: "100%" }, size: "middle", children: [
          /* @__PURE__ */ e.jsx(
            S.Search,
            {
              placeholder: n("settings.organizations.users.searchPlaceholder", { defaultValue: "Search users..." }),
              allowClear: !0,
              onSearch: (T) => {
                $(T), q(1);
              },
              style: { width: 300 }
            }
          ),
          /* @__PURE__ */ e.jsx(
            De,
            {
              columns: Ce,
              dataSource: (Z == null ? void 0 : Z.data) || [],
              loading: de,
              rowKey: "id",
              pagination: {
                current: _,
                pageSize: C,
                total: (Z == null ? void 0 : Z.total) || 0,
                showSizeChanger: !0,
                showTotal: (T, [oe, xe]) => i("pagination.total", {
                  defaultValue: "{{start}}-{{end}} of {{total}} items",
                  start: oe,
                  end: xe,
                  total: T
                }),
                onChange: (T, oe) => {
                  q(T), U(oe);
                }
              }
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: n("settings.organizations.users.add", { defaultValue: "Add User" }),
        open: u,
        onOk: he,
        onCancel: () => {
          d(!1), r.resetFields();
        },
        confirmLoading: Q,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: r, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "user_id",
              label: n("settings.organizations.users.user", { defaultValue: "User" }),
              rules: [{ required: !0, message: n("settings.organizations.users.userRequired", { defaultValue: "Please select a user" }) }],
              children: /* @__PURE__ */ e.jsx(
                K,
                {
                  showSearch: !0,
                  placeholder: n("settings.organizations.users.selectUser", { defaultValue: "Select a user" }),
                  loading: z,
                  filterOption: (T, oe) => ((oe == null ? void 0 : oe.label) ?? "").toLowerCase().includes(T.toLowerCase()),
                  options: Ae.map((T) => ({
                    label: `${T.full_name || T.username} (${T.email})`,
                    value: T.id
                  }))
                }
              )
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "role_ids",
              label: n("settings.organizations.users.roles", { defaultValue: "Roles" }),
              children: /* @__PURE__ */ e.jsx(
                K,
                {
                  mode: "multiple",
                  placeholder: n("settings.organizations.users.selectRoles", { defaultValue: "Select roles (optional)" }),
                  loading: X,
                  options: ((Se = P == null ? void 0 : P.data) == null ? void 0 : Se.map((T) => ({
                    label: T.name,
                    value: T.id
                  }))) || []
                }
              )
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      je,
      {
        title: n("settings.organizations.users.editRoles", { defaultValue: "Edit Roles" }),
        open: m,
        onOk: Ie,
        onCancel: () => {
          b(!1), p.resetFields(), M(null);
        },
        confirmLoading: j,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: p, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: n("settings.organizations.users.user", { defaultValue: "User" }),
              children: /* @__PURE__ */ e.jsx(
                S,
                {
                  value: (y == null ? void 0 : y.full_name) || (y == null ? void 0 : y.username),
                  disabled: !0
                }
              )
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "role_ids",
              label: n("settings.organizations.users.roles", { defaultValue: "Roles" }),
              children: /* @__PURE__ */ e.jsx(
                K,
                {
                  mode: "multiple",
                  placeholder: n("settings.organizations.users.selectRoles", { defaultValue: "Select roles" }),
                  loading: X,
                  options: ((Ee = P == null ? void 0 : P.data) == null ? void 0 : Ee.map((T) => ({
                    label: T.name,
                    value: T.id
                  }))) || []
                }
              )
            }
          )
        ] })
      }
    )
  ] });
}, ka = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: El
}, Symbol.toStringTag, { value: "Module" })), zl = vt(() => import("./markdown-viewer.js")), Ll = Tt(({ css: s }) => ({
  fileTree: s`
    .ant-tree-node-content-wrapper{
      padding-inline: 0px;
    }
    .ant-tree-draggable-icon{
      display: none;
    }
    `,
  editorSpin: s`
    flex: 1;
    display: flex;
    min-height: 0;
    min-width: 0;
    .ant-spin-container{
      display: flex;
      flex: 1;
      min-height: 0;
      min-width: 0;
    }
    `
})), { TextArea: Mt } = S, Ol = (s) => s.toLowerCase().endsWith(".md");
function ds(s) {
  return s.map((t) => {
    var a;
    return {
      key: t.path,
      title: t.name,
      isLeaf: !t.is_dir,
      icon: t.is_dir ? /* @__PURE__ */ e.jsx(Yt, {}) : /* @__PURE__ */ e.jsx(es, {}),
      children: (a = t.children) != null && a.length ? ds(t.children) : void 0
    };
  });
}
function xt(s) {
  return s.includes("/") ? s.replace(/\/[^/]+$/, "") : "";
}
const Pl = () => {
  const { message: s, modal: t } = be.useApp(), { styles: a } = Ll(), { id: l } = mt(), n = Me(), { t: i } = ee("system"), [r, p] = h(null), [u, d] = h(null), [m, b] = h(!1), [y, M] = h(""), [A, $] = h(!1), [_, q] = h([]), [C, U] = h(!1), [f, W] = h(!1), [ie, Z] = h(""), [de] = o.useForm(), [te, B] = h(null), [z, P] = h(null), [X, Q] = h(""), [k] = o.useForm(), { data: j } = w(
    () => l ? V.system.getSkill({ id: l }) : Promise.reject(new Error("No id")),
    { refreshDeps: [l], ready: !!l }
  ), { data: v, loading: N, refresh: J } = w(
    () => l ? V.system.listSkillFilesTree({ id: l }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [l],
      ready: !!l,
      onSuccess: (O) => {
        if (!r) {
          for (const D of O)
            if (!D.is_dir && D.name === "SKILL.md") {
              d(D.path), p(D.path), b(!1);
              return;
            }
          for (const D of O)
            if (!D.is_dir && D.name === "SKILLS.md") {
              d(D.path), p(D.path), b(!1);
              return;
            }
        }
      }
    }
  ), H = !!(j != null && j.is_preset), ne = ge(() => ds(v || []), [v]), he = m && u ? u : r ? xt(r) : "", { loading: Ie } = w(() => !l || !r ? Promise.reject(new Error("No id or selected file")) : V.system.getSkillFile({ id: l, path: r || "" }), {
    refreshDeps: [l, r],
    ready: !!l && !!r,
    onSuccess: (O) => {
      M(O.data);
    },
    onBefore: () => {
      M("");
    },
    onError: () => s.error(i("settings.skills.editor.failedToLoadFile", { defaultValue: "Failed to load file" }))
  }), Ae = () => {
    !l || !r || H || V.system.putSkillFile({ id: l, path: r }, y).then(() => {
      s.success(i("settings.skills.editor.saved", { defaultValue: "Saved" })), $(!1);
    }).catch(() => s.error(i("settings.skills.editor.failedToSave", { defaultValue: "Failed to save" })));
  }, Ce = (O, D) => {
    const re = String(D.node.key), E = !D.node.isLeaf;
    d(re), b(E), D.node.isLeaf ? p(re) : p(null);
  }, _e = (O) => {
    O.event.preventDefault(), B({
      path: String(O.node.key),
      isDir: !O.node.isLeaf,
      x: O.event.clientX,
      y: O.event.clientY
    });
  }, Se = we(() => B(null), []), Ee = we(
    (O) => {
      if (!l || !te || H) return;
      const { path: D, isDir: re } = te;
      switch (Se(), O) {
        case "open":
          p(D), d(D), b(!1);
          break;
        case "rename": {
          const E = D.includes("/") ? D.split("/").pop() : D;
          P({ path: D, isDir: re }), Q(E), setTimeout(() => k.setFieldsValue({ name: E }), 0);
          break;
        }
        case "delete":
          t.confirm({
            title: i("settings.skills.editor.deleteConfirm", { defaultValue: "Delete?" }),
            content: re ? i("settings.skills.editor.deleteConfirmContentDir", { path: D, defaultValue: `Delete ${D}? This will remove the folder and all its contents.` }) : i("settings.skills.editor.deleteConfirmContent", { path: D, defaultValue: `Delete ${D}?` }),
            onOk: () => V.system.deleteSkillPath({ id: l, path: D }).then(() => {
              s.success(i("settings.skills.editor.deleted", { defaultValue: "Deleted" })), r === D && (p(null), M("")), u === D && (d(null), b(!1)), J();
            }).catch(() => s.error(i("settings.skills.editor.failedToDelete", { defaultValue: "Failed to delete" })))
          });
          break;
        case "newFile":
          d(D), b(re), U(!0);
          break;
        case "newDir":
          d(D), b(re), W(!0);
          break;
      }
    },
    [l, te, Se, J, r, u, k, i, H]
  ), T = () => {
    if (!l || !z || H) return;
    const O = (k.getFieldValue("name") ?? X).trim();
    if (!O) {
      s.error(i("settings.skills.editor.nameRequired", { defaultValue: "Name is required" }));
      return;
    }
    if (!z.isDir && !/\.(md|txt)$/i.test(O)) {
      s.error(i("settings.skills.editor.fileNameExtension", { defaultValue: "File name must end with .md or .txt" }));
      return;
    }
    const D = xt(z.path), re = D ? `${D}/${O}` : O;
    if (re === z.path) {
      P(null);
      return;
    }
    V.system.moveSkillPath({ id: l }, { from_path: z.path, to_path: re }).then(() => {
      s.success(i("settings.skills.editor.renamed", { defaultValue: "Renamed" })), r === z.path && p(re), u === z.path && d(re), P(null), J();
    }).catch(() => s.error(i("settings.skills.editor.failedToRename", { defaultValue: "Failed to rename" })));
  }, oe = (O) => {
    if (!l || H) return;
    const D = String(O.dragNode.key), re = String(O.dragNode.title);
    let E;
    if (O.dropToGap) {
      const I = xt(String(O.node.key));
      E = I ? `${I}/${re}` : re;
    } else
      E = `${O.node.key}/${re}`;
    E !== D && V.system.moveSkillPath({ id: l }, { from_path: D, to_path: E }).then(() => {
      s.success(i("settings.skills.editor.moved", { defaultValue: "Moved" })), r === D && p(E), u === D && d(E), J();
    }).catch(() => s.error(i("settings.skills.editor.failedToMove", { defaultValue: "Failed to move" })));
  }, xe = () => {
    const O = ie.trim();
    if (!O || !l || H) return;
    const D = he ? `${he}/${O}` : O;
    if (!/\.(md|txt)$/i.test(O)) {
      s.error(i("settings.skills.editor.onlyMdTxtAllowed", { defaultValue: "Only .md and .txt files are allowed" }));
      return;
    }
    V.system.putSkillFile({ id: l, path: D }, "").then(() => {
      s.success(i("settings.skills.editor.fileCreated", { defaultValue: "File created" })), U(!1), Z(""), J(), p(D), M("");
    }).catch(() => s.error(i("settings.skills.editor.failedToCreateFile", { defaultValue: "Failed to create file" })));
  }, Te = () => {
    var re;
    const O = (re = de.getFieldValue("name")) == null ? void 0 : re.trim();
    if (!O || !l || H) return;
    const D = he ? `${he}/${O}` : O;
    V.system.createSkillDir({ id: l }, { path: D }).then(() => {
      s.success(i("settings.skills.editor.folderCreated", { defaultValue: "Folder created" })), W(!1), de.resetFields(), J();
    }).catch(() => s.error(i("settings.skills.editor.failedToCreateFolder", { defaultValue: "Failed to create folder" })));
  }, Re = () => {
    const O = u || r;
    !l || !O || H || t.confirm({
      title: i("settings.skills.editor.deleteConfirm", { defaultValue: "Delete?" }),
      content: i("settings.skills.editor.deleteConfirmContent", { path: O, defaultValue: `Delete ${O}?` }),
      onOk: () => V.system.deleteSkillPath({ id: l, path: O }).then(() => {
        s.success(i("settings.skills.editor.deleted", { defaultValue: "Deleted" })), r === O && (p(null), M("")), u === O && (d(null), b(!1)), J();
      }).catch(() => s.error(i("settings.skills.editor.failedToDelete", { defaultValue: "Failed to delete" })))
    });
  };
  return l ? /* @__PURE__ */ e.jsxs(
    ue,
    {
      title: (j == null ? void 0 : j.name) ?? i("settings.skills.editor.skill", { defaultValue: "Skill" }),
      extra: /* @__PURE__ */ e.jsx(L, { type: "link", onClick: () => n("/system/settings#skills"), children: i("settings.skills.editor.backToSkills", { defaultValue: "Back to Skills" }) }),
      style: { height: "100%", display: "flex", flexDirection: "column", minHeight: "calc(100vh - 160px)" },
      styles: {
        body: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }
      },
      children: [
        H ? /* @__PURE__ */ e.jsx(
          ot,
          {
            type: "info",
            showIcon: !0,
            style: { marginBottom: 12 },
            message: i("settings.skills.editor.presetReadOnly", {
              defaultValue: "This is a built-in skill. Files are read-only; use Preview to view content."
            })
          }
        ) : null,
        /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 16, flex: 1, minHeight: 0 }, children: [
          /* @__PURE__ */ e.jsxs("div", { style: { width: 260, border: "1px solid #d9d9d9", borderRadius: 8, padding: 8, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
            /* @__PURE__ */ e.jsxs(Y, { style: { marginBottom: 8, flexShrink: 0 }, children: [
              /* @__PURE__ */ e.jsx(L, { size: "small", icon: /* @__PURE__ */ e.jsx(Be, {}), disabled: H, onClick: () => U(!0), children: i("settings.skills.editor.file", { defaultValue: "File" }) }),
              /* @__PURE__ */ e.jsx(L, { size: "small", icon: /* @__PURE__ */ e.jsx(Yt, {}), disabled: H, onClick: () => W(!0), children: i("settings.skills.editor.folder", { defaultValue: "Folder" }) })
            ] }),
            N ? /* @__PURE__ */ e.jsx("div", { children: i("settings.skills.editor.loading", { defaultValue: "Loading..." }) }) : /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, overflow: "auto" }, children: /* @__PURE__ */ e.jsx(
              bs,
              {
                showIcon: !0,
                blockNode: !0,
                draggable: !H,
                expandedKeys: _,
                onExpand: (O) => q(O),
                selectedKeys: u ? [u] : [],
                onSelect: Ce,
                onRightClick: H ? void 0 : _e,
                onDrop: oe,
                className: a.fileTree,
                treeData: ne
              }
            ) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
            r && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs(Y, { style: { marginBottom: 8, flexShrink: 0 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: r }),
                /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(Qe, {}), disabled: H || !A, onClick: Ae, children: i("settings.skills.editor.save", { defaultValue: "Save" }) }),
                /* @__PURE__ */ e.jsx(L, { danger: !0, icon: /* @__PURE__ */ e.jsx(Ue, {}), disabled: H, onClick: Re, children: i("settings.skills.editor.delete", { defaultValue: "Delete" }) })
              ] }),
              /* @__PURE__ */ e.jsx(ve, { spinning: Ie, wrapperClassName: ol(a.editorSpin, "ez-editor-spin"), children: Ol(r) ? /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minHeight: 0, minWidth: 0, display: "flex", gap: 16 }, children: [
                /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, minWidth: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ e.jsx(
                  Mt,
                  {
                    value: y,
                    readOnly: H,
                    onChange: (O) => {
                      M(O.target.value), $(!0);
                    },
                    style: { flex: 1, minHeight: 0, fontFamily: "monospace", resize: "none" },
                    spellCheck: !1
                  }
                ) }),
                /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, minWidth: 0, overflow: "auto", border: "1px solid #d9d9d9", borderRadius: 8, padding: 12 }, children: /* @__PURE__ */ e.jsx(kt, { fallback: /* @__PURE__ */ e.jsx(St, {}), children: /* @__PURE__ */ e.jsx(zl, { content: as(y) }) }) })
              ] }) : /* @__PURE__ */ e.jsx(
                Mt,
                {
                  value: y,
                  readOnly: H,
                  onChange: (O) => {
                    M(O.target.value), $(!0);
                  },
                  style: { flex: 1, minHeight: 0, fontFamily: "monospace", resize: "none" },
                  spellCheck: !1
                }
              ) })
            ] }),
            !r && /* @__PURE__ */ e.jsx("div", { style: { color: "#999" }, children: i("settings.skills.editor.selectFileToEdit", { defaultValue: "Select a file to edit" }) })
          ] })
        ] }),
        te && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              style: { position: "fixed", inset: 0, zIndex: 999 },
              onClick: Se,
              onContextMenu: (O) => O.preventDefault(),
              "aria-hidden": !0
            }
          ),
          /* @__PURE__ */ e.jsx("div", { style: { position: "fixed", left: te.x, top: te.y, zIndex: 1e3 }, children: /* @__PURE__ */ e.jsx(
            Vs,
            {
              selectable: !1,
              items: [
                ...te.isDir ? [] : [{ key: "open", icon: /* @__PURE__ */ e.jsx(es, {}), label: i("settings.skills.editor.open", { defaultValue: "Open" }) }],
                { key: "rename", icon: /* @__PURE__ */ e.jsx($e, {}), label: i("settings.skills.editor.rename", { defaultValue: "Rename" }) },
                { key: "delete", icon: /* @__PURE__ */ e.jsx(Ue, {}), label: i("settings.skills.editor.delete", { defaultValue: "Delete" }), danger: !0 },
                { key: "newFile", icon: /* @__PURE__ */ e.jsx(Ps, {}), label: i("settings.skills.editor.newFile", { defaultValue: "New file" }) },
                { key: "newDir", icon: /* @__PURE__ */ e.jsx(Rs, {}), label: i("settings.skills.editor.newFolder", { defaultValue: "New folder" }) }
              ],
              onClick: ({ key: O }) => Ee(O)
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsx(je, { getContainer: ".site-layout", title: i("settings.skills.editor.newFileTitle", { defaultValue: "New file" }), open: C, onOk: xe, onCancel: () => {
          U(!1), Z("");
        }, okText: i("settings.skills.editor.create", { defaultValue: "Create" }), children: /* @__PURE__ */ e.jsx(S, { placeholder: i("settings.skills.editor.placeholderNewFile", { defaultValue: "filename.md or filename.txt" }), value: ie, onChange: (O) => Z(O.target.value) }) }),
        /* @__PURE__ */ e.jsx(je, { getContainer: ".site-layout", title: i("settings.skills.editor.newFolderTitle", { defaultValue: "New folder" }), open: f, onOk: () => de.validateFields().then(Te), onCancel: () => W(!1), okText: i("settings.skills.editor.create", { defaultValue: "Create" }), children: /* @__PURE__ */ e.jsx(o, { form: de, layout: "vertical", children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: i("settings.skills.editor.folderName", { defaultValue: "Folder name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(S, { placeholder: i("settings.skills.editor.placeholderFolder", { defaultValue: "folder-name" }) }) }) }) }),
        /* @__PURE__ */ e.jsx(
          je,
          {
            title: i("settings.skills.editor.renameTitle", { defaultValue: "Rename" }),
            open: !!z,
            onOk: T,
            onCancel: () => P(null),
            okText: i("settings.skills.editor.rename", { defaultValue: "Rename" }),
            destroyOnHidden: !0,
            getContainer: ".site-layout",
            children: /* @__PURE__ */ e.jsx(o, { form: k, layout: "vertical", onValuesChange: (O, D) => Q(D.name ?? ""), children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: z != null && z.isDir ? i("settings.skills.editor.folderName", { defaultValue: "Folder name" }) : i("settings.skills.editor.fileName", { defaultValue: "File name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(
              S,
              {
                placeholder: z != null && z.isDir ? i("settings.skills.editor.placeholderFolder", { defaultValue: "folder-name" }) : i("settings.skills.editor.placeholderFileName", { defaultValue: "name.md" }),
                onPressEnter: () => T()
              }
            ) }) })
          }
        )
      ]
    }
  ) : null;
}, va = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pl
}, Symbol.toStringTag, { value: "Module" })), Rl = vt(() => import("./markdown-viewer.js")), Ml = () => {
  const { message: s } = be.useApp(), { id: t } = mt(), a = Me(), { t: l } = ee("system"), { data: n, loading: i } = w(
    () => t ? V.system.getSkill({ id: t }) : Promise.reject(new Error("No id")),
    { refreshDeps: [t], ready: !!t }
  ), { data: r, loading: p, mutate: u } = w(
    () => t ? V.system.previewSkill({ id: t }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [t],
      ready: !!t,
      onError: () => s.error(l("settings.skills.previewFailed", { defaultValue: "Failed to load preview" })),
      onBefore: () => u()
    }
  ), d = ge(() => r == null ? void 0 : r.map((b) => ({
    key: b.file_name,
    label: b.file_name,
    children: /* @__PURE__ */ e.jsx(kt, { fallback: /* @__PURE__ */ e.jsx(St, {}), children: /* @__PURE__ */ e.jsx(Rl, { content: as(b.content) }) })
  })), [r]);
  if (!t) return null;
  const m = i || p;
  return /* @__PURE__ */ e.jsx(ve, { spinning: m, children: /* @__PURE__ */ e.jsx(
    ue,
    {
      title: (n == null ? void 0 : n.name) ?? l("settings.skills.editor.previewTitle", { defaultValue: "Skill Preview" }),
      extra: /* @__PURE__ */ e.jsx(L, { type: "link", onClick: () => a("/system/settings#skills"), children: l("settings.skills.editor.backToSkills", { defaultValue: "Back to Skills" }) }),
      tabList: d
    }
  ) });
}, _a = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ml
}, Symbol.toStringTag, { value: "Module" })), { Text: ke, Title: Nl } = et, Vt = ["agent", "llm", "tool"], Nt = {
  llm_request: { color: "blue", icon: /* @__PURE__ */ e.jsx(Bs, {}) },
  llm_response: { color: "green", icon: /* @__PURE__ */ e.jsx($s, {}) },
  token_usage: { color: "purple", icon: /* @__PURE__ */ e.jsx(qs, {}) },
  tool_call: { color: "orange", icon: /* @__PURE__ */ e.jsx(jt, {}) },
  tool_result: { color: "cyan", icon: /* @__PURE__ */ e.jsx(rt, {}) },
  error: { color: "red", icon: /* @__PURE__ */ e.jsx(Us, {}) },
  summary: { color: "geekblue", icon: /* @__PURE__ */ e.jsx(rt, {}) }
}, Dt = {
  agent: "#1677ff",
  llm: "#52c41a",
  tool: "#fa8c16"
}, Dl = {
  llm_request: "#1677ff",
  llm_response: "#52c41a",
  tool_call: "#fa8c16",
  tool_result: "#13c2c2",
  token_usage: "#722ed1",
  error: "#ff4d4f",
  summary: "#2f54eb"
}, us = Tt(({ css: s }) => ({
  rawToggleWrap: s`
  position: relative;
  .json-block-mode-toggle{
    right: 90px !important;
  }
`,
  rawToggleHeader: s`
    position: absolute;
    top: 6px;
    right: 20px;
    z-index: 2;
  `
})), cs = Tt(({ token: s, css: t }) => ({
  sequenceWrap: t`
    overflow-x: auto;
    padding: 8px 4px 16px;
  `,
  sequenceInner: t`
    min-width: 560px;
    position: relative;
  `,
  actorHeader: t`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    margin-bottom: 8px;
  `,
  actorBox: t`
    text-align: center;
    padding: 8px 12px;
    margin: 0 24px;
    border: 2px solid ${s.colorBorder};
    border-radius: ${s.borderRadius}px;
    background: ${s.colorBgContainer};
    font-weight: 600;
    font-size: 13px;
  `,
  messageList: t`
    position: relative;
  `,
  lifelineBg: t`
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    pointer-events: none;
    z-index: 0;
  `,
  lifeline: t`
    position: relative;
    &::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 0;
      border-left: 2px dashed ${s.colorBorderSecondary};
      transform: translateX(-50%);
    }
  `,
  messageRow: t`
    position: relative;
    z-index: 1;
    min-height: 52px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-items: center;
    cursor: pointer;
    border-radius: ${s.borderRadius}px;
    transition: background 0.15s;

    &:hover {
      background: ${s.colorFillTertiary};
    }
  `,
  messageRowActive: t`
    background: ${s.colorPrimaryBg} !important;
    outline: 1px solid ${s.colorPrimaryBorder};
  `,
  arrowTrack: t`
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    height: 0;
    pointer-events: none;
  `,
  arrowLine: t`
    position: absolute;
    top: 0;
    height: 0;
    border-top-width: 2px;
    border-top-style: solid;
  `,
  arrowHead: t`
    position: absolute;
    top: -5px;
    width: 0;
    height: 0;
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
  `,
  arrowLabel: t`
    position: absolute;
    top: -22px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    font-size: 12px;
    line-height: 1.2;
    padding: 1px 8px;
    border-radius: 10px;
    background: ${s.colorBgElevated};
    border: 1px solid ${s.colorBorderSecondary};
    max-width: 90%;
    overflow: hidden;
    text-overflow: ellipsis;
    pointer-events: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  `,
  arrowLabelFailed: t`
    background: ${s.colorErrorBg};
    border-color: ${s.colorErrorBorder};
    color: ${s.colorError} !important;
    font-weight: 600;
  `,
  noteBox: t`
    grid-column: 1 / -1;
    justify-self: center;
    max-width: 70%;
    padding: 6px 12px;
    border-radius: ${s.borderRadius}px;
    border: 1px dashed ${s.colorBorder};
    background: ${s.colorFillQuaternary};
    font-size: 12px;
    text-align: center;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  `,
  noteBoxFailed: t`
    background: ${s.colorErrorBg};
    border-style: solid;
    border-color: ${s.colorErrorBorder};
    color: ${s.colorError};
    font-weight: 600;
  `,
  failIcon: t`
    font-size: 12px;
    flex-shrink: 0;
  `,
  stepMeta: t`
    position: absolute;
    left: 4px;
    top: 4px;
    font-size: 11px;
    color: ${s.colorTextSecondary};
    z-index: 2;
  `,
  tokenPanel: t`
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: inherit;
    overflow: auto;
  `,
  tokenGrid: t`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
  `,
  tokenStat: t`
    padding: 8px 12px;
    border-radius: ${s.borderRadius}px;
    background: ${s.colorFillQuaternary};
    .ant-statistic-title {
      margin-bottom: 2px;
      font-size: 12px;
    }
    .ant-statistic-content {
      font-size: 20px;
      font-variant-numeric: tabular-nums;
    }
  `,
  cacheHint: t`
    display: block;
    margin-top: 6px;
    font-size: 12px;
  `
}));
function ms(s) {
  const { parsed: t, isJSON: a } = tt(s);
  return a && typeof t == "object" && t !== null ? { text: s, value: t } : { text: s };
}
function Ut(s) {
  if (typeof s == "string") return { text: s };
  const t = JSON.stringify(s, null, 2);
  return typeof s == "object" && s !== null ? { text: t, value: s } : { text: t };
}
function Ul(s) {
  const t = s.map((l) => {
    const { parsed: n, isJSON: i } = tt(l.content);
    return {
      event: l,
      isJSON: i,
      parsed: n,
      display: {
        text: l.content,
        value: i && typeof n == "object" && n !== null ? n : void 0
      }
    };
  });
  let a = null;
  for (const l of t) {
    const n = l.event.event_type;
    if (n === "llm_request") {
      a = l;
      continue;
    }
    if (n !== "llm_response") continue;
    const i = l.display.value;
    if (i && ("raw_request" in i || "raw_response" in i)) {
      const { raw_request: r, raw_response: p, ...u } = i;
      l.display = { text: JSON.stringify(u, null, 2), value: u }, r !== void 0 && a && (a.rawRequest = Ut(r)), p !== void 0 && (l.rawResponse = Ut(p));
    }
    a = null;
  }
  return t;
}
const st = ({ children: s, fallback: t }) => {
  const [a, l] = h(!1);
  return Ne(() => {
    let n = 0;
    const i = window.requestAnimationFrame(() => {
      n = window.requestAnimationFrame(() => l(!0));
    });
    return () => {
      window.cancelAnimationFrame(i), window.cancelAnimationFrame(n);
    };
  }, []), a ? /* @__PURE__ */ e.jsx(e.Fragment, { children: s }) : /* @__PURE__ */ e.jsx(e.Fragment, { children: t ?? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: "16px 0" }, children: /* @__PURE__ */ e.jsx(ve, { size: "small" }) }) });
}, Oe = ({
  payload: s,
  maxHeight: t
}) => {
  const [a, l] = h("raw"), n = /* @__PURE__ */ e.jsx(
    "pre",
    {
      style: {
        background: "var(--ant-color-bg-container)",
        border: "1px solid var(--ant-color-border)",
        borderRadius: 6,
        padding: 12,
        maxHeight: t,
        overflow: "auto",
        fontSize: 12,
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        margin: 0
      },
      children: s.text
    }
  );
  return s.value ? /* @__PURE__ */ e.jsxs("div", { style: { position: "relative" }, children: [
    /* @__PURE__ */ e.jsx("div", { className: "json-block-mode-toggle", style: { position: "absolute", top: 6, right: 6, zIndex: 2 }, children: /* @__PURE__ */ e.jsx(
      ct,
      {
        size: "small",
        value: a,
        onChange: (i) => l(i),
        options: [
          { value: "raw", icon: /* @__PURE__ */ e.jsx(ss, {}), title: "Raw" },
          { value: "json", icon: /* @__PURE__ */ e.jsx(ls, {}), title: "JSON" }
        ]
      }
    ) }),
    a === "json" ? /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(
      dt,
      {
        style: {
          background: "var(--ant-color-bg-container)",
          border: "1px solid var(--ant-color-border)",
          borderRadius: 6,
          padding: 12,
          maxHeight: t,
          overflow: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
          margin: 0
        },
        value: s.value
      }
    ) }) : n
  ] }) : n;
};
function ql(s) {
  return s.cache_read_tokens != null || s.cache_write_tokens != null;
}
function ps(s, t) {
  return s <= 0 || t <= 0 ? 0 : Math.min(100, Math.round(t / s * 1e3) / 10);
}
function $l(s) {
  if (!s || s.total_tokens == null) return "";
  const t = s.total_tokens.toLocaleString();
  return s.cache_read_tokens == null || s.prompt_tokens <= 0 || s.cache_read_tokens <= 0 ? ` · ${t}` : ` · ${t} · cache ${ps(s.prompt_tokens, s.cache_read_tokens)}%`;
}
const yt = "#ff4d4f";
function fs(s, t) {
  if (!t || !s) return !1;
  if (typeof s.ok == "boolean") return !s.ok;
  const a = (s.result || "").trim();
  return a ? !!(a === "tool call failed" || /^unknown tool:/i.test(a) || /^tool .+ failed:/i.test(a)) : !1;
}
const Bl = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const { styles: l } = cs();
  if (!s.isJSON)
    return /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a });
  const n = s.parsed, i = ql(n), r = n.cache_read_tokens ?? 0, p = n.cache_write_tokens ?? 0, u = ps(n.prompt_tokens, r), d = [
    { key: "prompt", label: t("trace.promptTokens", { defaultValue: "Prompt Tokens" }), value: n.prompt_tokens },
    { key: "completion", label: t("trace.completionTokens", { defaultValue: "Completion Tokens" }), value: n.completion_tokens },
    { key: "total", label: t("trace.totalTokens", { defaultValue: "Total Tokens" }), value: n.total_tokens },
    { key: "active", label: t("trace.activeTokens", { defaultValue: "Active Tokens" }), value: n.active_tokens }
  ];
  return /* @__PURE__ */ e.jsxs("div", { className: l.tokenPanel, style: { maxHeight: a }, children: [
    /* @__PURE__ */ e.jsx("div", { className: l.tokenGrid, children: d.map((m) => m.value !== void 0 ? /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(nt, { title: m.label, value: m.value, groupSeparator: "," }) }, m.key) : null) }),
    i && /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsxs("div", { className: l.tokenGrid, children: [
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          nt,
          {
            title: t("trace.cacheReadTokens", { defaultValue: "Cache read" }),
            value: r,
            groupSeparator: ","
          }
        ) }),
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          nt,
          {
            title: t("trace.cacheWriteTokens", { defaultValue: "Cache write" }),
            value: p,
            groupSeparator: ","
          }
        ) }),
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          nt,
          {
            title: t("trace.cacheHitRate", { defaultValue: "Cache hit rate" }),
            value: u,
            precision: u % 1 === 0 ? 0 : 1,
            suffix: "%"
          }
        ) })
      ] }),
      /* @__PURE__ */ e.jsx(
        Ss,
        {
          percent: u,
          showInfo: !1,
          size: "small",
          style: { marginTop: 8, marginBottom: 0 }
        }
      ),
      /* @__PURE__ */ e.jsx(ke, { type: "secondary", className: l.cacheHint, children: t("trace.cacheIncludedHint", {
        defaultValue: "Cache tokens are included in prompt tokens."
      }) })
    ] })
  ] });
}, Hl = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const l = s.isJSON ? s.parsed : null, n = ge(
    () => l != null && l.arguments ? ms(l.arguments) : null,
    [l]
  );
  return l ? /* @__PURE__ */ e.jsxs("div", { children: [
    l.tool_call_id && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 8, maxHeight: a, overflow: "auto" }, children: [
      /* @__PURE__ */ e.jsxs(ke, { strong: !0, children: [
        t("trace.toolCallId", { defaultValue: "Tool Call ID" }),
        ":",
        " "
      ] }),
      /* @__PURE__ */ e.jsx(ke, { code: !0, children: l.tool_call_id })
    ] }),
    l.tool && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 8, maxHeight: a, overflow: "auto" }, children: [
      /* @__PURE__ */ e.jsxs(ke, { strong: !0, children: [
        t("trace.tool", { defaultValue: "Tool" }),
        ": "
      ] }),
      /* @__PURE__ */ e.jsx(me, { color: "blue", children: l.tool })
    ] }),
    n && /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsxs(ke, { strong: !0, children: [
        t("trace.arguments", { defaultValue: "Arguments" }),
        ":"
      ] }),
      /* @__PURE__ */ e.jsx(Oe, { payload: n, maxHeight: a })
    ] })
  ] }) : /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a });
}, Wl = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const l = s.isJSON ? s.parsed : null, n = ge(
    () => l != null && l.result ? ms(l.result) : null,
    [l]
  );
  if (!l)
    return /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a });
  const i = fs(l, !0);
  return /* @__PURE__ */ e.jsxs("div", { children: [
    l.tool_call_id && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 8, maxHeight: a, overflow: "auto" }, children: [
      /* @__PURE__ */ e.jsxs(ke, { strong: !0, children: [
        t("trace.toolCallId", { defaultValue: "Tool Call ID" }),
        ":",
        " "
      ] }),
      /* @__PURE__ */ e.jsx(ke, { code: !0, children: l.tool_call_id })
    ] }),
    (typeof l.ok == "boolean" || i) && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ e.jsxs(ke, { strong: !0, children: [
        t("trace.status", { defaultValue: "Status" }),
        ": "
      ] }),
      /* @__PURE__ */ e.jsx(me, { color: i ? "error" : "success", children: i ? t("trace.failed", { defaultValue: "Failed" }) : t("trace.succeeded", { defaultValue: "Succeeded" }) })
    ] }),
    n && /* @__PURE__ */ e.jsxs("div", { style: { overflow: "auto" }, children: [
      /* @__PURE__ */ e.jsxs(ke, { strong: !0, children: [
        t("trace.result", { defaultValue: "Result" }),
        ":"
      ] }),
      /* @__PURE__ */ e.jsx(Oe, { payload: n, maxHeight: a })
    ] })
  ] });
}, ut = { verticalAlign: "-2px" }, Jl = ({ entry: s, t, maxHeight: a }) => {
  const [l, n] = h("request"), { styles: i } = us({ isRaw: l === "raw" });
  return s.rawRequest ? /* @__PURE__ */ e.jsxs("div", { className: i.rawToggleWrap, children: [
    /* @__PURE__ */ e.jsx("div", { className: i.rawToggleHeader, children: /* @__PURE__ */ e.jsx(
      ct,
      {
        size: "small",
        value: l,
        onChange: (r) => n(r),
        options: [
          {
            value: "request",
            icon: /* @__PURE__ */ e.jsx(Ht, { style: ut }),
            title: t("trace.request", { defaultValue: "Request" })
          },
          {
            value: "raw",
            icon: /* @__PURE__ */ e.jsx(Wt, { style: ut }),
            title: t("trace.rawRequest", { defaultValue: "Raw Request" })
          }
        ]
      }
    ) }),
    l === "raw" ? /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(Oe, { payload: s.rawRequest, maxHeight: a }) }) : /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a })
  ] }) : /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a });
}, Kl = ({ entry: s, t, maxHeight: a }) => {
  const [l, n] = h("response"), { styles: i } = us({ isRaw: l === "raw" });
  return s.rawResponse ? /* @__PURE__ */ e.jsxs("div", { className: i.rawToggleWrap, children: [
    /* @__PURE__ */ e.jsx("div", { className: i.rawToggleHeader, children: /* @__PURE__ */ e.jsx(
      ct,
      {
        size: "small",
        value: l,
        onChange: (r) => n(r),
        options: [
          {
            value: "response",
            icon: /* @__PURE__ */ e.jsx(Ht, { style: ut }),
            title: t("trace.response", { defaultValue: "Response" })
          },
          {
            value: "raw",
            icon: /* @__PURE__ */ e.jsx(Wt, { style: ut }),
            title: t("trace.rawResponse", { defaultValue: "Raw Response" })
          }
        ]
      }
    ) }),
    l === "raw" ? /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(Oe, { payload: s.rawResponse, maxHeight: a }) }) : /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a })
  ] }) : /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a });
}, qt = ({ entry: s, t, maxHeight: a }) => {
  const { event: l } = s;
  switch (l.event_type) {
    case "llm_request":
      return /* @__PURE__ */ e.jsx(Jl, { entry: s, t, maxHeight: a });
    case "llm_response":
      return /* @__PURE__ */ e.jsx(Kl, { entry: s, t, maxHeight: a });
    case "token_usage":
      return /* @__PURE__ */ e.jsx(Bl, { entry: s, t, maxHeight: a });
    case "tool_call":
      return /* @__PURE__ */ e.jsx(Hl, { entry: s, t, maxHeight: a });
    case "tool_result":
      return /* @__PURE__ */ e.jsx(Wl, { entry: s, t, maxHeight: a });
    case "error":
      return /* @__PURE__ */ e.jsx(
        "pre",
        {
          style: {
            background: "var(--ant-color-error-bg)",
            border: "1px solid var(--ant-color-error-border)",
            borderRadius: 6,
            padding: 12,
            maxHeight: a,
            overflow: "auto",
            fontSize: 12,
            color: "var(--ant-color-error)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            margin: 0
          },
          children: l.content
        }
      );
    default:
      return /* @__PURE__ */ e.jsx(Oe, { payload: s.display, maxHeight: a });
  }
};
function $t(s) {
  return Vt.indexOf(s);
}
function Bt(s, t) {
  return s > 0 ? ` (${t("trace.durationMs", {
    ms: s,
    defaultValue: `${s}ms`
  })})` : "";
}
function Gl(s, t) {
  const a = /* @__PURE__ */ new Map();
  for (const n of s) {
    if (n.event.event_type !== "tool_call" || !n.isJSON) continue;
    const i = n.parsed;
    i.tool_call_id && i.tool && a.set(i.tool_call_id, i.tool);
  }
  const l = t("trace.failed", { defaultValue: "Failed" });
  return s.map((n, i) => {
    const { event: r } = n, p = t(`trace.eventTypes.${r.event_type}`, {
      defaultValue: r.event_type
    }), u = Dl[r.event_type] || "#8c8c8c";
    switch (r.event_type) {
      case "llm_request":
        return {
          id: r.id,
          entry: n,
          from: "agent",
          to: "llm",
          label: p,
          kind: "call",
          color: u
        };
      case "llm_response":
        return {
          id: r.id,
          entry: n,
          from: "llm",
          to: "agent",
          label: `${p}${Bt(r.duration_ms, t)}`,
          kind: "return",
          color: u
        };
      case "tool_call": {
        const d = n.isJSON ? n.parsed : null, m = (d == null ? void 0 : d.tool) || p;
        return {
          id: r.id,
          entry: n,
          from: "agent",
          to: "tool",
          label: m,
          kind: "call",
          color: u
        };
      }
      case "tool_result": {
        const d = n.isJSON ? n.parsed : null, m = fs(d, n.isJSON), b = (d == null ? void 0 : d.tool_call_id) && a.get(d.tool_call_id) || "", y = b ? `${p}: ${b}` : p;
        return {
          id: r.id,
          entry: n,
          from: "tool",
          to: "agent",
          label: m ? `${y} · ${l}` : y,
          kind: "return",
          color: m ? yt : u,
          failed: m
        };
      }
      case "summary":
        return {
          id: r.id,
          entry: n,
          from: "agent",
          to: "llm",
          label: p,
          kind: "call",
          color: u
        };
      case "token_usage": {
        const d = n.isJSON ? n.parsed : null, m = $l(d);
        return {
          id: r.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: `${p}${m}`,
          kind: "note",
          color: u
        };
      }
      case "error": {
        const d = i > 0 ? s[i - 1].event : void 0, m = (d == null ? void 0 : d.event_type) === "llm_request", b = `${p}${Bt(r.duration_ms, t)} · ${l}`;
        return m ? {
          id: r.id,
          entry: n,
          from: "llm",
          to: "agent",
          label: b,
          kind: "return",
          color: yt,
          failed: !0
        } : {
          id: r.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: b,
          kind: "note",
          color: yt,
          failed: !0
        };
      }
      default:
        return {
          id: r.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: p,
          kind: "note",
          color: u
        };
    }
  });
}
const Zl = ({ from: s, to: t, label: a, color: l, kind: n, failed: i, styles: r, cx: p }) => {
  const u = $t(s), d = $t(t), m = (Math.min(u, d) + 0.5) * (100 / 3), b = (Math.max(u, d) + 0.5) * (100 / 3), y = b - m, M = d > u, A = n === "return";
  return /* @__PURE__ */ e.jsxs("div", { className: r.arrowTrack, children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: r.arrowLine,
        style: {
          left: `${m}%`,
          width: `${y}%`,
          borderTopColor: l,
          borderTopStyle: A ? "dashed" : "solid"
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: r.arrowHead,
        style: M ? {
          left: `calc(${b}% - 2px)`,
          borderLeft: `8px solid ${l}`
        } : {
          left: `calc(${m}% - 6px)`,
          borderRight: `8px solid ${l}`
        }
      }
    ),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: p(r.arrowLabel, i && r.arrowLabelFailed),
        style: { color: l, borderColor: l },
        title: a,
        children: [
          i && /* @__PURE__ */ e.jsx(ts, { className: r.failIcon }),
          /* @__PURE__ */ e.jsx("span", { children: a })
        ]
      }
    )
  ] });
}, Xl = ({ entries: s, t, selectedId: a, onSelect: l }) => {
  const { styles: n, cx: i } = cs(), r = ge(
    () => Gl(s, t),
    [s, t]
  ), p = (u) => t(`trace.actors.${u}`, {
    defaultValue: u === "agent" ? "Agent" : u === "llm" ? "LLM" : "Tool"
  });
  return r.length === 0 ? /* @__PURE__ */ e.jsx(
    Ge,
    {
      description: t("trace.noEvents", {
        defaultValue: "No trace events found for this trace ID"
      })
    }
  ) : /* @__PURE__ */ e.jsx("div", { className: n.sequenceWrap, children: /* @__PURE__ */ e.jsxs("div", { className: n.sequenceInner, children: [
    /* @__PURE__ */ e.jsx("div", { className: n.actorHeader, children: Vt.map((u) => /* @__PURE__ */ e.jsx(
      "div",
      {
        className: n.actorBox,
        style: { borderColor: Dt[u], color: Dt[u] },
        children: p(u)
      },
      u
    )) }),
    /* @__PURE__ */ e.jsxs("div", { className: n.messageList, children: [
      /* @__PURE__ */ e.jsx("div", { className: n.lifelineBg, children: Vt.map((u) => /* @__PURE__ */ e.jsx("div", { className: n.lifeline }, u)) }),
      r.map((u) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          role: "button",
          tabIndex: 0,
          className: i(
            n.messageRow,
            a === u.id && n.messageRowActive
          ),
          onClick: () => l(u.entry),
          onKeyDown: (d) => {
            (d.key === "Enter" || d.key === " ") && (d.preventDefault(), l(u.entry));
          },
          children: [
            /* @__PURE__ */ e.jsxs("span", { className: n.stepMeta, children: [
              "#",
              u.entry.event.step_order
            ] }),
            u.kind === "note" ? /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: i(
                  n.noteBox,
                  u.failed && n.noteBoxFailed
                ),
                style: { borderColor: u.color, color: u.color },
                title: u.label,
                children: [
                  u.failed && /* @__PURE__ */ e.jsx(ts, { className: n.failIcon }),
                  /* @__PURE__ */ e.jsx("span", { children: u.label })
                ]
              }
            ) : /* @__PURE__ */ e.jsx(
              Zl,
              {
                from: u.from,
                to: u.to,
                label: u.label,
                color: u.color,
                kind: u.kind,
                failed: u.failed,
                styles: n,
                cx: i
              }
            )
          ]
        },
        u.id
      ))
    ] })
  ] }) });
}, Ql = () => {
  const { message: s, modal: t } = be.useApp(), { t: a } = ee("ai"), l = Me(), [n, i] = os(), [r, p] = h(""), [u, d] = h(""), [m, b] = h("sequence"), [y, M] = h(
    null
  ), {
    data: A,
    loading: $,
    refresh: _
  } = w(() => V.ai.getAiTraceStatus(), {
    onError: () => {
      s.error(
        a("trace.statusFetchFailed", {
          defaultValue: "Failed to fetch AI debug status"
        })
      );
    }
  }), q = (A == null ? void 0 : A.enabled) ?? !1, { loading: C, run: U } = w(
    (j) => V.ai.toggleAiTrace({ enabled: j }),
    {
      manual: !0,
      onSuccess: (j, [v]) => {
        s.success(
          v ? a("trace.enableSuccess", {
            defaultValue: "AI debug tracing enabled"
          }) : a("trace.disableSuccess", {
            defaultValue: "AI debug tracing disabled"
          })
        ), _(), v || d("");
      },
      onError: () => {
        s.error(
          a("trace.toggleFailed", {
            defaultValue: "Failed to toggle AI debug tracing"
          })
        );
      }
    }
  ), {
    data: f,
    loading: W,
    run: ie
  } = w(
    (j) => V.ai.getAiTraceEvents({ trace_id: j }),
    {
      manual: !0,
      onError: () => {
        s.error(
          a("trace.fetchFailed", {
            defaultValue: "Failed to fetch trace events"
          })
        );
      }
    }
  ), Z = we(
    (j) => {
      d(j), M(null), ie(j);
    },
    [ie]
  ), de = Cs(!1);
  Ne(() => {
    var N, J;
    if (de.current) return;
    de.current = !0;
    const j = (N = n.get("trace_id")) == null ? void 0 : N.trim();
    j && (p(j), Z(j));
    const v = (J = n.get("view")) == null ? void 0 : J.trim();
    v && b(v);
  }, [n, Z, b]);
  const te = we(() => {
    const j = r.trim();
    j && (i(
      (v) => {
        const N = new URLSearchParams(v);
        return N.set("trace_id", j), N;
      },
      { replace: !0 }
    ), Z(j));
  }, [r, Z, i]), B = we(
    (j) => {
      const v = j ? a("trace.enableConfirm", {
        defaultValue: "Enable AI debug tracing? This will record detailed AI interaction data."
      }) : a("trace.disableConfirm", {
        defaultValue: "Disable AI debug tracing? All stored trace data will be deleted."
      });
      t.confirm({
        title: j ? a("trace.debugEnabled", { defaultValue: "AI Debug Enabled" }) : a("trace.debugDisabled", { defaultValue: "AI Debug Disabled" }),
        content: v,
        onOk: () => U(j)
      });
    },
    [a, U, t]
  ), z = we(async () => {
    if (u)
      try {
        const j = await fetch(
          `/api/ai/trace/events/download?trace_id=${encodeURIComponent(u)}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
          }
        );
        if (!j.ok) throw new Error("download failed");
        const v = await j.blob(), N = window.URL.createObjectURL(v), J = document.createElement("a");
        J.href = N, J.download = `ai-trace-${u}.json`, document.body.appendChild(J), J.click(), window.URL.revokeObjectURL(N), document.body.removeChild(J);
      } catch {
        s.error(
          a("trace.downloadFailed", {
            defaultValue: "Failed to download trace data"
          })
        );
      }
  }, [u, a]), P = ge(() => f ?? [], [f]), X = ge(() => Ul(P), [P]);
  Ne(() => {
    M(null);
  }, [u, m]);
  const Q = ge(
    () => X.map((j) => {
      const { event: v } = j, N = Nt[v.event_type] || {
        color: "gray",
        icon: /* @__PURE__ */ e.jsx(rt, {})
      }, J = a(`trace.eventTypes.${v.event_type}`, {
        defaultValue: v.event_type
      });
      return {
        key: v.id,
        dot: N.icon,
        color: N.color,
        children: /* @__PURE__ */ e.jsx(
          ks,
          {
            size: "small",
            defaultActiveKey: [v.id],
            items: [
              {
                key: v.id,
                label: /* @__PURE__ */ e.jsxs(Y, { size: "middle", children: [
                  /* @__PURE__ */ e.jsx(me, { color: N.color, children: J }),
                  /* @__PURE__ */ e.jsxs(ke, { type: "secondary", style: { fontSize: 12 }, children: [
                    "#",
                    v.step_order
                  ] }),
                  v.duration_ms > 0 && /* @__PURE__ */ e.jsxs(ke, { type: "secondary", style: { fontSize: 12 }, children: [
                    a("trace.duration", { defaultValue: "Duration" }),
                    ":",
                    " ",
                    v.duration_ms,
                    "ms"
                  ] }),
                  /* @__PURE__ */ e.jsx(ke, { type: "secondary", style: { fontSize: 12 }, children: new Date(v.created_at).toLocaleString() })
                ] }),
                children: /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(qt, { entry: j, t: a, maxHeight: 400 }) })
              }
            ]
          }
        )
      };
    }),
    [X, a]
  ), k = y ? Nt[y.event.event_type] : null;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        },
        children: [
          /* @__PURE__ */ e.jsxs(Y, { children: [
            /* @__PURE__ */ e.jsx(
              L,
              {
                icon: /* @__PURE__ */ e.jsx(_t, {}),
                onClick: () => l("/system/settings#ai-models"),
                children: a("trace.back", { defaultValue: "Back" })
              }
            ),
            /* @__PURE__ */ e.jsx(Nl, { level: 4, style: { margin: 0 }, children: a("trace.title", { defaultValue: "AI Trace Viewer" }) })
          ] }),
          /* @__PURE__ */ e.jsxs(Y, { children: [
            /* @__PURE__ */ e.jsx(ke, { children: q ? a("trace.debugEnabled", {
              defaultValue: "AI Debug Enabled"
            }) : a("trace.debugDisabled", {
              defaultValue: "AI Debug Disabled"
            }) }),
            /* @__PURE__ */ e.jsx(
              pe,
              {
                checked: q,
                loading: $ || C,
                onChange: B
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Y.Compact, { style: { width: "100%" }, children: [
      /* @__PURE__ */ e.jsx(
        S,
        {
          placeholder: a("trace.traceIdPlaceholder", {
            defaultValue: "Enter trace ID to search"
          }),
          value: r,
          onChange: (j) => p(j.target.value),
          onPressEnter: te,
          prefix: /* @__PURE__ */ e.jsx(Ms, {}),
          allowClear: !0
        }
      ),
      /* @__PURE__ */ e.jsx(L, { type: "primary", onClick: te, loading: W, children: a("trace.search", { defaultValue: "Search" }) }),
      u && P.length > 0 && /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Ns, {}), onClick: z, children: a("trace.download", { defaultValue: "Download" }) })
    ] }) }),
    W ? /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40 }, children: /* @__PURE__ */ e.jsx(ve, { size: "large" }) }) }) : u && P.length === 0 ? /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      Ge,
      {
        description: a("trace.noEvents", {
          defaultValue: "No trace events found for this trace ID"
        })
      }
    ) }) : P.length > 0 ? /* @__PURE__ */ e.jsx(
      ue,
      {
        title: /* @__PURE__ */ e.jsx(
          ct,
          {
            value: m,
            onChange: (j) => {
              b(j), i(
                (v) => {
                  const N = new URLSearchParams(v);
                  return N.set("view", j), N;
                },
                { replace: !0 }
              );
            },
            options: [
              {
                label: a("trace.viewSequence", {
                  defaultValue: "Sequence"
                }),
                value: "sequence",
                icon: /* @__PURE__ */ e.jsx(Ds, {})
              },
              {
                label: a("trace.viewTimeline", {
                  defaultValue: "Timeline"
                }),
                value: "timeline",
                icon: /* @__PURE__ */ e.jsx(Qt, {})
              }
            ]
          }
        ),
        children: m === "sequence" ? /* @__PURE__ */ e.jsx(
          Xl,
          {
            entries: X,
            t: a,
            selectedId: y == null ? void 0 : y.event.id,
            onSelect: M
          }
        ) : /* @__PURE__ */ e.jsx(vs, { items: Q })
      }
    ) : null,
    /* @__PURE__ */ e.jsx(
      _s,
      {
        title: y ? /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(me, { color: (k == null ? void 0 : k.color) || "default", children: a(`trace.eventTypes.${y.event.event_type}`, {
            defaultValue: y.event.event_type
          }) }),
          /* @__PURE__ */ e.jsxs(ke, { type: "secondary", children: [
            "#",
            y.event.step_order
          ] }),
          y.event.duration_ms > 0 && /* @__PURE__ */ e.jsxs(ke, { type: "secondary", children: [
            a("trace.duration", { defaultValue: "Duration" }),
            ":",
            " ",
            y.event.duration_ms,
            "ms"
          ] })
        ] }) : null,
        open: m === "sequence" && !!y,
        onClose: () => M(null),
        width: 800,
        getContainer: ".site-layout",
        styles: {
          body: { paddingRight: 0 },
          wrapper: { maxWidth: "100%" }
        },
        children: y && /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(qt, { entry: y, t: a }) }, y.event.id)
      }
    )
  ] });
}, Sa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ql
}, Symbol.toStringTag, { value: "Module" })), { Text: Je, Title: Yl } = et, ea = vt(
  () => Promise.all([
    import("@uiw/react-codemirror"),
    import("@codemirror/lang-json")
  ]).then(([{ default: s }, { json: t }]) => {
    const a = [t()];
    return { default: (n) => /* @__PURE__ */ e.jsx(s, { ...n, extensions: a }) };
  })
), ta = ({
  content: s,
  maxHeight: t = 400
}) => {
  const { parsed: a, isJSON: l } = tt(s);
  return l ? /* @__PURE__ */ e.jsx(
    dt,
    {
      style: {
        background: "var(--ant-color-bg-container)",
        border: "1px solid var(--ant-color-border)",
        borderRadius: 6,
        padding: 12,
        maxHeight: t,
        overflow: "auto",
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        margin: 0
      },
      value: a
    }
  ) : /* @__PURE__ */ e.jsx(
    "pre",
    {
      style: {
        background: "var(--ant-color-bg-container)",
        border: "1px solid var(--ant-color-border)",
        borderRadius: 6,
        padding: 12,
        maxHeight: t,
        overflow: "auto",
        fontSize: 12,
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        margin: 0
      },
      children: s
    }
  );
}, sa = () => {
  var k;
  const { message: s } = be.useApp(), { t } = ee("system"), { t: a } = ee("common"), l = Me(), { id: n } = mt(), [i, r] = h(void 0), [p, u] = h("schema"), [d, m] = h({}), [b, y] = h("{}"), [M, A] = h(null), [$, _] = h(null), { loading: q, data: C } = w(
    () => V.system.getToolSet({ id: n }),
    {
      ready: !!n,
      onError: () => {
        s.error(t("settings.toolsets.fetchFailed", { defaultValue: "Failed to fetch toolset" }));
      }
    }
  ), { loading: U, data: f } = w(
    () => V.system.getToolSetTools({ id: n }),
    {
      ready: !!n,
      onError: () => {
        s.error(t("settings.toolsets.fetchToolsFailed", { defaultValue: "Failed to fetch tools" }));
      }
    }
  ), W = f == null ? void 0 : f.find(
    (j) => {
      var v;
      return ((v = j.function) == null ? void 0 : v.name) === i;
    }
  ), { loading: ie, run: Z } = w(
    (j, v) => V.system.callTool({ id: n }, { name: j, parameters: v }),
    {
      manual: !0,
      onSuccess: (j) => {
        A((j == null ? void 0 : j.result) ?? "");
      },
      onError: (j) => {
        var N, J;
        const v = ((J = (N = j.response) == null ? void 0 : N.data) == null ? void 0 : J.message) || j.message || t("settings.toolsets.callToolFailed", { defaultValue: "Tool call failed" });
        s.error(v), A(null);
      }
    }
  ), de = we((j) => {
    r(j), m({}), y("{}"), A(null), _(null);
  }, []), te = we(() => {
    if (p === "schema")
      y(JSON.stringify(d, null, 2)), u("code");
    else {
      const { parsed: j, isJSON: v } = tt(b);
      v && (m(j), _(null)), u("schema");
    }
  }, [p, d, b]), B = we((j) => {
    y(j);
    const { parsed: v, isJSON: N } = tt(j);
    N ? (m(v), _(null)) : _(t("settings.toolsets.invalidJSON", { defaultValue: "Invalid JSON" }));
  }, [t]), z = we(() => {
    if (!i) {
      s.warning(t("settings.toolsets.selectToolFirst", { defaultValue: "Please select a tool first" }));
      return;
    }
    let j;
    if (p === "code") {
      if ($) {
        s.error(t("settings.toolsets.invalidJSON", { defaultValue: "Invalid JSON" }));
        return;
      }
      j = b;
    } else
      j = JSON.stringify(d);
    A(null), Z(i, j);
  }, [i, p, d, b, $, Z, t]), P = C, X = (P == null ? void 0 : P.status) === "enabled" ? "green" : "red", Q = (P == null ? void 0 : P.status) === "enabled" ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" });
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsx("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: /* @__PURE__ */ e.jsxs(Y, { children: [
      /* @__PURE__ */ e.jsx(
        L,
        {
          icon: /* @__PURE__ */ e.jsx(_t, {}),
          onClick: () => l("/system/settings#ai-toolsets"),
          children: t("settings.toolsets.backToList", { defaultValue: "Back" })
        }
      ),
      /* @__PURE__ */ e.jsx(Yl, { level: 4, style: { margin: 0 }, children: t("settings.toolsets.debugTitle", { defaultValue: "Tool Debug" }) })
    ] }) }) }),
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, loading: q, children: P && /* @__PURE__ */ e.jsxs(Ve, { column: 2, size: "small", children: [
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.name", { defaultValue: "Name" }), children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: P.name }) }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.type", { defaultValue: "Type" }), children: /* @__PURE__ */ e.jsx(me, { color: "blue", children: String(P.type).toUpperCase() }) }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.description", { defaultValue: "Description" }), span: 2, children: P.description || "-" }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(me, { color: X, children: Q }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs(ue, { children: [
      /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.selectTool", { defaultValue: "Select Tool" }) }) }),
        U ? /* @__PURE__ */ e.jsx(ve, { size: "small" }) : /* @__PURE__ */ e.jsx(
          K,
          {
            style: { width: "100%" },
            placeholder: t("settings.toolsets.selectToolPlaceholder", { defaultValue: "Select a tool to debug" }),
            value: i,
            onChange: de,
            optionLabelProp: "label",
            children: (f ?? []).map((j) => {
              var H, ne;
              const v = ((H = j.function) == null ? void 0 : H.name) ?? "", N = ((ne = j.function) == null ? void 0 : ne.description) ?? "", J = N ? `${v} - ${N}` : v;
              return /* @__PURE__ */ e.jsx(K.Option, { value: v, label: J, children: /* @__PURE__ */ e.jsx(
                "div",
                {
                  style: {
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  title: J,
                  children: J
                }
              ) }, v);
            })
          }
        )
      ] }),
      W && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }, children: [
          /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.parameters", { defaultValue: "Parameters" }) }),
          /* @__PURE__ */ e.jsx(
            Ze,
            {
              title: p === "schema" ? t("settings.toolsets.switchToCodeEditor", { defaultValue: "Switch to JSON editor" }) : t("settings.toolsets.switchToFormEditor", { defaultValue: "Switch to form editor" }),
              children: /* @__PURE__ */ e.jsx(
                L,
                {
                  size: "small",
                  icon: p === "schema" ? /* @__PURE__ */ e.jsx(ls, {}) : /* @__PURE__ */ e.jsx(ss, {}),
                  onClick: te
                }
              )
            }
          )
        ] }),
        p === "schema" ? (k = W.function) != null && k.parameters ? /* @__PURE__ */ e.jsx(
          Js,
          {
            schema: W.function.parameters,
            value: d,
            onChange: m
          }
        ) : /* @__PURE__ */ e.jsx(Je, { type: "secondary", children: t("settings.toolsets.noParameters", { defaultValue: "This tool has no parameters" }) }) : /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(
            kt,
            {
              fallback: /* @__PURE__ */ e.jsx("div", { style: { height: 200, display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ e.jsx(ve, {}) }),
              children: /* @__PURE__ */ e.jsx(
                ea,
                {
                  value: b,
                  height: "200px",
                  onChange: B,
                  basicSetup: { lineNumbers: !0, foldGutter: !0 }
                }
              )
            }
          ),
          $ && /* @__PURE__ */ e.jsx(Je, { type: "danger", style: { fontSize: 12, marginTop: 4, display: "block" }, children: $ })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("div", { style: { marginBottom: M !== null ? 16 : 0 }, children: /* @__PURE__ */ e.jsx(
        L,
        {
          type: "primary",
          icon: /* @__PURE__ */ e.jsx(Hs, {}),
          loading: ie,
          disabled: !i,
          onClick: z,
          children: t("settings.toolsets.callTool", { defaultValue: "Run" })
        }
      ) }),
      M !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.result", { defaultValue: "Result" }) }) }),
        /* @__PURE__ */ e.jsx(ta, { content: M, maxHeight: 300 })
      ] })
    ] })
  ] });
}, wa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sa
}, Symbol.toStringTag, { value: "Module" })), la = () => {
  const { t: s } = ee("system"), [t] = os(), a = t.get("provider"), l = t.get("code"), n = t.get("state"), [i, r] = h(null), [p, u] = h(null), [d, m] = h(null);
  return w(async () => {
    if (!l || !n || !a)
      throw new Error(s("settings.oauth.testConnection.missingRequiredParameters", { defaultValue: "Missing required parameters" }));
    const b = await V.system.testOauthCallback({ code: l, state: n, provider: a });
    if (!b.user_info)
      throw new Error(s("settings.oauth.testConnection.responseUserInfoIsNull", { defaultValue: "response user_info is null" }));
    if (!b.user)
      throw new Error(s("settings.oauth.testConnection.responseUserIsNull", { defaultValue: "response user is null" }));
    r(b.user), u(b.user_info);
  }, {
    onSuccess: () => {
      m({
        status: "success",
        message: s("settings.oauth.testConnection.success", { defaultValue: "Successfully tested connection" })
      });
    },
    onError: (b) => {
      m({
        status: "error",
        message: s("settings.oauth.testConnection.callbackFailed", { defaultValue: "Failed to test connection" }),
        error: b.message
      });
    }
  }), d ? /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx(
    ws,
    {
      status: d.status,
      title: d.message,
      subTitle: d.error,
      extra: /* @__PURE__ */ e.jsxs(Y, { style: { display: !p || !i ? "none" : "inline-block", textAlign: "left" }, direction: "vertical", children: [
        /* @__PURE__ */ e.jsx(ue, { title: s("settings.oauth.testConnection.oauthUserInfo", { defaultValue: "OAuth User Info" }), children: /* @__PURE__ */ e.jsx(dt, { value: p || {} }) }),
        /* @__PURE__ */ e.jsx(ue, { title: s("settings.oauth.testConnection.loginUserInfo", { defaultValue: "Login User Info" }), style: { marginTop: 16 }, children: /* @__PURE__ */ e.jsx(dt, { value: i || {} }) })
      ] })
    }
  ) }) : /* @__PURE__ */ e.jsx(St, {});
}, Ca = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: la
}, Symbol.toStringTag, { value: "Module" }));
export {
  Sa as A,
  ka as O,
  va as S,
  wa as T,
  _a as a,
  Ca as b,
  Va as i
};
