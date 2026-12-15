import { j as e, h as Jt, k as Gt } from "./vendor.js";
import { App as ye, Form as o, Spin as ve, Switch as pe, Select as G, Input as S, Alert as ot, Divider as et, Space as X, Button as z, InputNumber as fe, Modal as be, Skeleton as Vs, Descriptions as Ve, Steps as ks, Tag as me, Table as Ue, Typography as Ie, Collapse as Zt, Drawer as Xt, Tabs as vt, Radio as Ge, Popconfirm as Qt, Tooltip as Xe, Card as ue, Row as Qe, Col as Oe, Checkbox as ft, Empty as Ze, AutoComplete as Et, Upload as vs, Tree as _s, Menu as Ss, Timeline as ws, Segmented as mt, Statistic as nt, Progress as Cs, Result as Ts } from "antd";
import { useTranslation as te } from "react-i18next";
import { useState as x, useEffect as De, useMemo as ge, useCallback as we, Suspense as _t, lazy as St, useRef as Fs } from "react";
import { useRequest as w } from "ahooks";
import { SaveOutlined as Ye, ReloadOutlined as Pe, LoadingOutlined as Is, CheckCircleTwoTone as As, ClearOutlined as Es, StarFilled as Ls, CheckCircleOutlined as Lt, StarOutlined as zs, EditOutlined as Be, CopyOutlined as Yt, DeleteOutlined as qe, BugOutlined as es, TagsOutlined as Os, PlusOutlined as He, ThunderboltOutlined as zt, ToolOutlined as bt, SettingOutlined as Rs, FileTextOutlined as rt, EyeOutlined as ts, UploadOutlined as Ot, UnorderedListOutlined as ss, CalendarOutlined as Ps, UndoOutlined as Vt, ArrowLeftOutlined as wt, FolderOutlined as ls, FileOutlined as as, FileAddOutlined as Ns, FolderAddOutlined as Ms, SearchOutlined as Ds, DownloadOutlined as Us, ApartmentOutlined as qs, WarningOutlined as $s, DashboardOutlined as Bs, MessageOutlined as Hs, SendOutlined as Ks, CloseCircleOutlined as is, AlignLeftOutlined as ns, CodeOutlined as os, PlayCircleOutlined as Ws } from "@ant-design/icons";
import { a as V } from "./index.js";
import { S as dt, i as je, e as Js, c as Ke, g as rs, L as Ct, J as Gs } from "./components.js";
import { g as Rt, d as Zs, k as ds, l as tt } from "./base.js";
import us from "react-quill-new";
import { b as Tt, u as Xs, a as Ft } from "./contexts.js";
import { useNavigate as Me, useLocation as Qs, useParams as pt, useSearchParams as cs } from "react-router-dom";
import { l as Ys, c as el, u as tl, d as sl, g as ll, b as al, e as il, f as nl, r as ol } from "./system.js";
import { l as rl, b as dl } from "./authorization.js";
import { createStyles as It } from "antd-style";
import ul from "classnames";
import ut from "@uiw/react-json-view";
const We = /^(https?:\/\/)(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9-]*[A-Za-z0-9])(:[0-9]+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)*$/, cl = {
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
}, ml = ({ initialData: s, onRefresh: t }) => {
  const { message: a } = ye.useApp(), { t: l } = te("system"), { t: n } = te("common"), [i] = o.useForm(), [d, m] = x((s == null ? void 0 : s.provider) || "custom"), [u, r] = x((s == null ? void 0 : s.provider) === "custom" || (s == null ? void 0 : s.provider) === "autoDiscover"), [p, j] = x((s == null ? void 0 : s.enabled) || !1), [g, C] = x((s == null ? void 0 : s.auto_create_user) || !1), { loading: A, data: $, refresh: _ } = w(V.system.getOauthSettings, {
    manual: !!s,
    onSuccess: (O) => {
      i.setFieldsValue(O), m(O.provider), r(O.provider === "custom" || O.provider === "autoDiscover"), j(O.enabled), C(O.auto_create_user);
    },
    onError: (O) => {
      a.error(l("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get OAuth settings", O);
    }
  });
  De(() => {
    s && (i.setFieldsValue(s), m(s.provider), r(s.provider === "custom" || s.provider === "autoDiscover"), j(s.enabled), C(s.auto_create_user));
  }, [s, i]);
  const q = (O) => {
    m(O), r(O === "custom" || O === "autoDiscover");
    const P = cl[O];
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
  }, Q = (O) => {
    j(O);
  }, U = (O) => {
    C(O);
  }, { loading: f, run: B } = w(V.system.updateOauthSettings, {
    manual: !0,
    onSuccess: () => {
      a.success(l("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), t ? t() : _();
    },
    onError: (O) => {
      a.error(l("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update OAuth settings", O);
    }
  }), E = (O) => {
    B(O);
  }, W = () => {
    t ? t() : _();
  }, { loading: ne, run: se } = w(async ({ redirect_uri: O, ...P }) => {
    let Y;
    return O ? Y = new URL(O) : Y = new URL(window.location.origin), Y.pathname = Rt("/system/settings/oauth/test-callback"), Y.searchParams.set("provider", d), V.system.testOauthConnection({ redirect_uri: Y.toString(), ...P });
  }, {
    manual: !0,
    onSuccess: ({ url: O }) => {
      window.open(O, "_blank");
    },
    onError: (O) => {
      a.error(l("settings.oauth.testConnection.failed", { defaultValue: "Failed to test connection: {{error}}", error: O.message })), console.error("Failed to test OAuth connection", O);
    }
  }), H = () => d === "custom";
  return /* @__PURE__ */ e.jsx(ve, { spinning: A, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: i,
      layout: "vertical",
      onFinish: E,
      initialValues: s || $,
      children: [
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "enabled",
            label: l("settings.oauth.enabled.label", { defaultValue: "Enable OAuth" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.enabled.tooltip", { defaultValue: "Enable or disable OAuth login for the system." }),
            children: /* @__PURE__ */ e.jsx(pe, { onChange: Q })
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
                required: p,
                message: l("settings.oauth.provider.required", { defaultValue: "Please select an OAuth provider." })
              }
            ],
            children: /* @__PURE__ */ e.jsxs(G, { onChange: q, disabled: !p, children: [
              /* @__PURE__ */ e.jsx(G.Option, { value: "github", children: l("settings.oauth.provider.options.github", { defaultValue: "GitHub" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "google", children: l("settings.oauth.provider.options.google", { defaultValue: "Google" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "dingtalk", children: l("settings.oauth.provider.options.dingtalk", { defaultValue: "DingTalk" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "wechat", children: l("settings.oauth.provider.options.wechat", { defaultValue: "WeChat" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "autoDiscover", children: l("settings.oauth.provider.options.autoDiscover", { defaultValue: "Auto Discover" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "custom", children: l("settings.oauth.provider.options.custom", { defaultValue: "Custom" }) })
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
                disabled: !p,
                placeholder: d !== "custom" ? l(`settings.oauth.provider.options.${d}`, { defaultValue: d }) : ""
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
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p, placeholder: "https://example.com/icon.png" })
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
                required: p,
                message: l("settings.oauth.clientId.required", { defaultValue: "Client ID is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "client_secret",
            label: l("settings.oauth.clientSecret.label", { defaultValue: "Client Secret" }),
            tooltip: l("settings.oauth.clientSecret.tooltip", { defaultValue: "The Client Secret provided by the OAuth provider. This will be stored encrypted." }),
            children: /* @__PURE__ */ e.jsx(dt, { disabled: !p, hasSavedSecret: !0 })
          }
        ),
        H() && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "auth_endpoint",
            label: l("settings.oauth.authEndpoint.label", { defaultValue: "Authorization Endpoint" }),
            tooltip: l("settings.oauth.authEndpoint.tooltip", { defaultValue: "The authorization endpoint URL of the OAuth provider." }),
            rules: [
              {
                required: p && d === "custom",
                message: l("settings.oauth.authEndpoint.required", { defaultValue: "Authorization Endpoint is required." })
              },
              {
                pattern: We,
                message: l("settings.oauth.authEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "wellknown_endpoint",
            hidden: d !== "autoDiscover",
            label: l("settings.oauth.wellknownEndpoint.label", { defaultValue: "Wellknown Endpoint" }),
            tooltip: l("settings.oauth.wellknownEndpoint.tooltip", { defaultValue: "The wellknown endpoint URL of the OAuth provider." }),
            rules: [
              {
                pattern: We,
                message: l("settings.oauth.wellknownEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              },
              {
                required: p && d === "autoDiscover",
                message: l("settings.oauth.wellknownEndpoint.required", { defaultValue: "Wellknown Endpoint is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p })
          }
        ),
        H() && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "token_endpoint",
            label: l("settings.oauth.tokenEndpoint.label", { defaultValue: "Token Endpoint" }),
            tooltip: l("settings.oauth.tokenEndpoint.tooltip", { defaultValue: "The token endpoint URL of the OAuth provider." }),
            rules: [
              {
                required: p && d === "custom",
                message: l("settings.oauth.tokenEndpoint.required", { defaultValue: "Token Endpoint is required." })
              },
              {
                pattern: We,
                message: l("settings.oauth.tokenEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p })
          }
        ),
        H() && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "userinfo_endpoint",
            label: l("settings.oauth.userInfoEndpoint.label", { defaultValue: "User Info Endpoint" }),
            tooltip: l("settings.oauth.userInfoEndpoint.tooltip", { defaultValue: "The user information endpoint URL of the OAuth provider." }),
            rules: [
              {
                required: p && d === "custom",
                message: l("settings.oauth.userInfoEndpoint.required", { defaultValue: "User Info Endpoint is required." })
              },
              {
                pattern: We,
                message: l("settings.oauth.userInfoEndpoint.invalidUrl", { defaultValue: "Please enter a valid URL." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p })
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
                required: p,
                message: l("settings.oauth.scope.required", { defaultValue: "Scope is required." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "redirect_uri",
            label: l("settings.oauth.redirectUri.label", { defaultValue: "Redirect URI" }),
            tooltip: l("settings.oauth.redirectUri.tooltip", { defaultValue: "The Redirect URI registered with the OAuth provider. This should match the one configured in your application." }),
            rules: [(O) => O.getFieldValue("redirect_uri") !== "" ? {
              pattern: We,
              message: l("settings.oauth.redirectUri.invalidUrl", { defaultValue: "Please enter a valid URL." })
            } : { required: !1 }],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p, placeholder: `http://${window.location.host}${Rt(`/login?provider=settings.${d}`)}` })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "auto_create_user",
            label: l("settings.oauth.autoCreateUser.label", { defaultValue: "Auto Create User" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.autoCreateUser.tooltip", { defaultValue: "Automatically create a new user if one does not exist with the OAuth email." }),
            children: /* @__PURE__ */ e.jsx(pe, { onChange: U, disabled: !p })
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
                required: p && g,
                message: l("settings.oauth.defaultRole.required", { defaultValue: "Default Role is required when auto create user is enabled." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(S, { disabled: !p || !g })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "role_mapping_mode",
            label: l("settings.oauth.roleMappingMode.label", { defaultValue: "Role Mapping Mode" }),
            tooltip: l("settings.oauth.roleMappingMode.tooltip", { defaultValue: "Controls how user roles are synchronized from OAuth2 provider." }),
            initialValue: "new_user_only",
            children: /* @__PURE__ */ e.jsxs(G, { disabled: !p, children: [
              /* @__PURE__ */ e.jsx(G.Option, { value: "disabled", children: l("settings.oauth.roleMappingMode.options.disabled.label", { defaultValue: "Disabled" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "new_user_only", children: l("settings.oauth.roleMappingMode.options.new_user_only.label", { defaultValue: "New User Only" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "temporary", children: l("settings.oauth.roleMappingMode.options.temporary.label", { defaultValue: "Temporary" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "enforce", children: l("settings.oauth.roleMappingMode.options.enforce.label", { defaultValue: "Enforce" }) })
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
            children: /* @__PURE__ */ e.jsx(pe, { disabled: !p })
          }
        ),
        /* @__PURE__ */ e.jsx(et, { children: l("settings.oauth.fieldMapping.title", { defaultValue: "Field Mapping" }) }),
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
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "email", disabled: !p || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "username_field",
            label: l("settings.oauth.fieldMapping.usernameField.label", { defaultValue: "Username Field" }),
            tooltip: l("settings.oauth.fieldMapping.usernameField.tooltip", { defaultValue: "The field name in the user info response that contains the username. (e.g., login, sub)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "login", autoComplete: "off", disabled: !p || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "full_name_field",
            label: l("settings.oauth.fieldMapping.fullNameField.label", { defaultValue: "Full Name Field" }),
            tooltip: l("settings.oauth.fieldMapping.fullNameField.tooltip", { defaultValue: "The field name in the user info response that contains the user's full name. (e.g., name)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "name", disabled: !p || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "avatar_field",
            label: l("settings.oauth.fieldMapping.avatarField.label", { defaultValue: "Avatar URL Field" }),
            tooltip: l("settings.oauth.fieldMapping.avatarField.tooltip", { defaultValue: "The field name in the user info response that contains the URL to the user's avatar. (e.g., picture, avatar_url)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "avatar_url", disabled: !p || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "role_field",
            label: l("settings.oauth.fieldMapping.roleField.label", { defaultValue: "Role Field" }),
            tooltip: l("settings.oauth.fieldMapping.roleField.tooltip", { defaultValue: "The field name in the user info response that contains the user's role. (Optional)" }),
            children: /* @__PURE__ */ e.jsx(S, { placeholder: "role", disabled: !p || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(X, { children: [
          /* @__PURE__ */ e.jsx(
            z,
            {
              type: "primary",
              htmlType: "submit",
              loading: f,
              icon: /* @__PURE__ */ e.jsx(Ye, {}),
              children: n("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            z,
            {
              loading: ne,
              onClick: async () => {
                const O = i.getFieldsValue();
                se(O);
              },
              children: l("settings.oauth.testConnection.button", { defaultValue: "Test Connection" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            z,
            {
              onClick: W,
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: n("refresh", { defaultValue: "Refresh" })
            }
          )
        ] }) })
      ]
    }
  ) });
}, pl = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), [l] = o.useForm(), { loading: n, data: i, refresh: d } = w(V.system.getSecuritySettings, {
    onSuccess: (p) => {
      l.setFieldsValue(p);
    },
    onError: (p) => {
      s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get system settings", p);
    }
  }), { loading: m, run: u } = w(V.system.updateSecuritySettings, {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), d();
    },
    onError: (p) => {
      s.error(t("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update system settings", p);
    }
  }), r = (p) => {
    u(p);
  };
  return /* @__PURE__ */ e.jsx(ve, { spinning: n, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: l,
      layout: "vertical",
      onFinish: r,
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
            children: /* @__PURE__ */ e.jsxs(G, { children: [
              /* @__PURE__ */ e.jsx(G.Option, { value: "low", children: t("settings.security.passwordComplexity.options.low", { defaultValue: "Low" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "medium", children: t("settings.security.passwordComplexity.options.medium", { defaultValue: "Medium" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "high", children: t("settings.security.passwordComplexity.options.high", { defaultValue: "High" }) }),
              /* @__PURE__ */ e.jsx(G.Option, { value: "very_high", children: t("settings.security.passwordComplexity.options.veryHigh", { defaultValue: "Very High" }) })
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
            shouldUpdate: (p, j) => p.login_failure_lock !== j.login_failure_lock,
            children: ({ getFieldValue: p }) => p("login_failure_lock") ? /* @__PURE__ */ e.jsx(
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
            shouldUpdate: (p, j) => p.login_failure_lock !== j.login_failure_lock,
            children: ({ getFieldValue: p }) => p("login_failure_lock") ? /* @__PURE__ */ e.jsx(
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
            shouldUpdate: (p, j) => p.history_password_check !== j.history_password_check,
            children: ({ getFieldValue: p }) => p("history_password_check") ? /* @__PURE__ */ e.jsx(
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
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(X, { children: [
          /* @__PURE__ */ e.jsx(
            z,
            {
              type: "primary",
              htmlType: "submit",
              loading: m,
              icon: /* @__PURE__ */ e.jsx(Ye, {}),
              children: a("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            z,
            {
              onClick: () => d(),
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: a("refresh", { defaultValue: "Refresh" })
            }
          )
        ] }) })
      ]
    }
  ) });
}, fl = ({ fetchItems: s, importItems: t, columns: a, ...l }) => {
  const { message: n } = ye.useApp(), { t: i } = te("system"), [d, m] = x([]), [u, r] = x([]), { run: p, loading: j } = w(s, {
    onError: (A) => {
      n.error(i("settings.ldap.importError", { error: `${A.message}` }));
    },
    onSuccess: (A) => {
      m(A);
    },
    manual: !0
  }), { run: g, loading: C } = w(async () => {
    for (const A of u.filter(($) => {
      const _ = d.find((q) => q.ldap_dn === $);
      return !(!_ || _.status === "imported");
    })) {
      const $ = await t([A]);
      m((_) => [..._].map((Q) => {
        for (const U of $)
          if (Q.ldap_dn === U.ldap_dn)
            return { ...U, status: "imported" };
        return Q;
      }));
    }
  }, {
    manual: !0
  });
  return De(() => {
    l.visible && (m([]), p(), r([]));
  }, [l.visible]), /* @__PURE__ */ e.jsx(
    be,
    {
      title: i("settings.ldap.importTitle"),
      ...l,
      onOk: () => {
        g();
      },
      width: 900,
      confirmLoading: C,
      loading: j,
      children: /* @__PURE__ */ e.jsx(
        Ue,
        {
          rowKey: "ldap_dn",
          rowSelection: {
            onChange: (A) => {
              r(A);
            },
            getCheckboxProps: (A) => ({
              disabled: A.status === "imported"
            })
          },
          columns: a.map(({ render: A, ...$ }) => A ? {
            ...$,
            render: (_, q, Q) => {
              const U = u.includes(q.ldap_dn) && C && q.status !== "imported";
              return A(_, q, Q, U);
            }
          } : $),
          dataSource: d,
          pagination: !1,
          scroll: { y: 400, x: "max-content" }
        }
      )
    }
  );
}, gl = () => {
  var q, Q, U;
  const { message: s } = ye.useApp(), { t } = te("system"), [a] = o.useForm(), [l, n] = x(!1), [i, d] = x(null), [m, u] = x(!1), [r, p] = x(!1), [j] = o.useForm(), [g, C] = x(!1);
  w(V.system.getLdapSettings, {
    onSuccess: (f) => {
      a.setFieldsValue(f), C(f.enabled);
    },
    onError: (f) => {
      s.error(t("settings.ldap.loadError", { defaultValue: "Failed to load LDAP settings: {{error}}", error: `${f.message}` }));
    }
  }), De(() => {
    d(null);
  }, [m]);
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
    const B = await a.validateFields();
    return await V.system.testLdapConnection({
      ...f,
      ...B
    });
  }, {
    onSuccess: (f) => {
      d(f);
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
              children: /* @__PURE__ */ e.jsx(pe, { onChange: (f) => C(f) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.serverUrl", { defaultValue: "LDAP Server URL" }),
              name: "server_url",
              rules: [{ required: g, message: t("settings.ldap.serverUrlRequired", { defaultValue: "LDAP Server URL is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g, placeholder: "ldap://ldap.example.com:389" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.bindDn", { defaultValue: "Bind DN" }),
              name: "bind_dn",
              rules: [{ required: g, message: t("settings.ldap.bindDnRequired", { defaultValue: "Bind DN is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g, placeholder: "cn=admin,dc=example,dc=com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.bindPassword", { defaultValue: "Bind Password" }),
              name: "bind_password",
              children: /* @__PURE__ */ e.jsx(dt, { disabled: !g, hasSavedSecret: !0 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.baseDn", { defaultValue: "Base DN" }),
              name: "base_dn",
              rules: [{ required: g, message: t("settings.ldap.baseDnRequired", { defaultValue: "Base DN is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g, placeholder: "dc=example,dc=com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.userFilter", { defaultValue: "User Filter" }),
              name: "user_filter",
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g, hidden: !0, autoComplete: "off", placeholder: "(objectClass=person)" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.userAttr", { defaultValue: "User Attribute" }),
              name: "user_attr",
              rules: [{ required: g, message: t("settings.ldap.userAttrRequired", { defaultValue: "User Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.emailAttr", { defaultValue: "Email Attribute" }),
              name: "email_attr",
              rules: [{ required: g, message: t("settings.ldap.emailAttrRequired", { defaultValue: "Email Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.displayNameAttr", { defaultValue: "Display Name Attribute" }),
              name: "display_name_attr",
              rules: [{ required: g, message: t("settings.ldap.displayNameAttrRequired", { defaultValue: "Display Name Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.defaultRole", { defaultValue: "Default Role" }),
              name: "default_role",
              rules: [{ required: g, message: t("settings.ldap.defaultRoleRequired", { defaultValue: "Default Role is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "timeout",
              label: t("settings.ldap.timeout", { defaultValue: "Timeout" }),
              tooltip: t("settings.ldap.timeoutTooltip", { defaultValue: "Timeout for LDAP connection in seconds" }),
              children: /* @__PURE__ */ e.jsx(S, { type: "number", defaultValue: 15, disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(et, { children: t("settings.ldap.tlsDivider", { defaultValue: "TLS Configuration" }) }),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.startTls", { defaultValue: "Use StartTLS" }),
              name: "start_tls",
              valuePropName: "checked",
              children: /* @__PURE__ */ e.jsx(pe, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.insecure", { defaultValue: "Skip TLS Verification (Insecure)" }),
              name: "insecure",
              valuePropName: "checked",
              children: /* @__PURE__ */ e.jsx(pe, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.caCert", { defaultValue: "CA Certificate" }),
              name: "ca_cert",
              children: /* @__PURE__ */ e.jsx(S.TextArea, { placeholder: t("settings.ldap.caCertPlaceholder", { defaultValue: `-----BEGIN CERTIFICATE-----
...` }), disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.clientCert", { defaultValue: "Client Certificate" }),
              name: "client_cert",
              children: /* @__PURE__ */ e.jsx(S.TextArea, { placeholder: t("settings.ldap.clientCertPlaceholder", { defaultValue: `-----BEGIN CERTIFICATE-----
...` }), disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.clientKey", { defaultValue: "Client Key" }),
              name: "client_key",
              children: /* @__PURE__ */ e.jsx(dt, { disabled: !g, hasSavedSecret: !0, placeholder: t("settings.ldap.clientKeyPlaceholder", { defaultValue: `-----BEGIN PRIVATE KEY-----
...` }) })
            }
          ),
          /* @__PURE__ */ e.jsxs(o.Item, { children: [
            /* @__PURE__ */ e.jsx(je, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(z, { type: "primary", htmlType: "submit", loading: l, children: t("settings.ldap.save", { defaultValue: "Save Settings" }) }) }),
            /* @__PURE__ */ e.jsx(je, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(
              z,
              {
                disabled: !g,
                style: { marginLeft: 8 },
                onClick: () => u(!0),
                children: t("settings.ldap.testConnection", { defaultValue: "Test Connection" })
              }
            ) }),
            /* @__PURE__ */ e.jsx(je, { permissions: ["authorization:user:create"], children: /* @__PURE__ */ e.jsx(
              z,
              {
                disabled: !g,
                style: { marginLeft: 8 },
                onClick: () => {
                  p(!0);
                },
                children: t("settings.ldap.import", { defaultValue: "Import Users" })
              }
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs(
      be,
      {
        getContainer: ".site-layout",
        title: t("settings.ldap.test.title", { defaultValue: "Test LDAP Connection" }),
        open: m,
        onCancel: () => u(!1),
        footer: null,
        children: [
          /* @__PURE__ */ e.jsxs(
            o,
            {
              form: j,
              layout: "vertical",
              onFinish: $,
              children: [
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    label: t("settings.ldap.test.username", { defaultValue: "LDAP Username" }),
                    name: "username",
                    rules: [{ required: !0, message: t("settings.ldap.test.usernameRequired", { defaultValue: "Please enter LDAP username for testing." }) }],
                    children: /* @__PURE__ */ e.jsx(S, { disabled: !g })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    label: t("settings.ldap.test.password", { defaultValue: "LDAP Password" }),
                    name: "password",
                    rules: [{ required: !0, message: t("settings.ldap.test.passwordRequired", { defaultValue: "Please enter LDAP password for testing." }) }],
                    children: /* @__PURE__ */ e.jsx(S.Password, { disabled: !g })
                  }
                ),
                /* @__PURE__ */ e.jsxs(o.Item, { children: [
                  /* @__PURE__ */ e.jsx(je, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(z, { disabled: !g, type: "primary", htmlType: "submit", children: t("settings.ldap.test.test", { defaultValue: "Test" }) }) }),
                  /* @__PURE__ */ e.jsx(
                    z,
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
          /* @__PURE__ */ e.jsx(ve, { spinning: _, children: /* @__PURE__ */ e.jsx(Vs, { active: _, loading: _, children: i && (i.user ? /* @__PURE__ */ e.jsxs(Ve, { bordered: !0, children: [
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "Username", span: 3, children: i.user.username }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "Email", span: 3, children: i.user.email }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "FullName", span: 3, children: i.user.full_name }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "CreatedAt", span: 3, children: i.user.created_at }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "UpdatedAt", span: 3, children: i.user.updated_at })
          ] }) : /* @__PURE__ */ e.jsx(
            ks,
            {
              direction: "vertical",
              current: (q = i.message) == null ? void 0 : q.findIndex((f) => !f.success),
              status: (Q = i.message) != null && Q.find((f) => !f.success) ? "error" : "finish",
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
      fl,
      {
        visible: r,
        onCancel: () => p(!1),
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
          render: (f, B, E, W) => W ? /* @__PURE__ */ e.jsx(ve, { indicator: /* @__PURE__ */ e.jsx(Is, { spin: !0 }) }) : f ? /* @__PURE__ */ e.jsx(As, { twoToneColor: "#52c41a" }) : B.id ? /* @__PURE__ */ e.jsx(me, { color: "blue", children: t("settings.ldap.importTypeBound", { defaultValue: "Bound" }) }) : /* @__PURE__ */ e.jsx(me, { color: "green", children: t("settings.ldap.importTypeNew", { defaultValue: "New" }) })
        }]
      }
    )
  ] });
}, hl = {
  Username: "Account username",
  FullName: "User's full name",
  Email: "Account email address",
  UserID: "User ID",
  Avatar: "Avatar URL",
  Password: "Temporary password",
  Code: "Verification code",
  ActivationURL: "Account activation link",
  Expires: "Expiration time",
  DaysLeft: "Days until the password expires",
  PasswordExpiresAt: "Password expiration time",
  OldEmail: "Email address before the change",
  NewEmail: "Email address after the change"
}, xl = [
  {
    key: "reset_password_template",
    labelKey: "settings.smtp.resetPasswordTemplate",
    fields: ["Username", "FullName", "Email", "UserID", "Avatar", "Password"]
  },
  {
    key: "mfa_code_template",
    labelKey: "settings.smtp.mfaCodeTemplate",
    fields: ["Username", "FullName", "Email", "UserID", "Avatar", "Code", "Expires"]
  },
  {
    key: "activation_template",
    labelKey: "settings.smtp.activationTemplate",
    fields: ["Username", "FullName", "Email", "Avatar", "ActivationURL", "Expires"]
  },
  {
    key: "password_expiry_template",
    labelKey: "settings.smtp.passwordExpiryTemplate",
    fields: ["Username", "FullName", "Email", "UserID", "Avatar", "DaysLeft", "PasswordExpiresAt"]
  },
  {
    key: "login_failure_lock_template",
    labelKey: "settings.smtp.loginFailureLockTemplate",
    fields: ["Username", "FullName", "Email", "UserID", "Avatar"]
  },
  {
    key: "inactive_lock_template",
    labelKey: "settings.smtp.inactiveLockTemplate",
    fields: ["Username", "FullName", "Email", "UserID", "Avatar"]
  },
  {
    key: "mfa_disabled_template",
    labelKey: "settings.smtp.mfaDisabledTemplate",
    fields: ["Username", "FullName", "Email", "UserID", "Avatar"]
  },
  {
    key: "email_change_code_template",
    labelKey: "settings.smtp.emailChangeCodeTemplate",
    fields: ["Username", "FullName", "Code", "OldEmail", "NewEmail"]
  },
  {
    key: "email_change_notice_template",
    labelKey: "settings.smtp.emailChangeNoticeTemplate",
    fields: ["Username", "FullName", "OldEmail", "NewEmail"]
  }
];
function yl(s) {
  return {
    key: s.key,
    labelKey: s.labelKey,
    variables: s.fields.map((t) => ({
      name: t,
      token: `{{.${t}}}`,
      descriptionKey: `settings.smtp.templateRef.vars.${t}`,
      description: hl[t]
    }))
  };
}
function jl(s) {
  const t = xl.map(yl), a = s ? t.find((l) => l.key === s) ?? null : null;
  return {
    current: a,
    others: a ? t.filter((l) => l.key !== a.key) : t
  };
}
const bl = {
  field: "Insert a field value.",
  if: "Render one branch when the condition is true.",
  with: "Use the field as the current value inside the block.",
  comment: "Omit this text from the email.",
  eq: "True when the two values are equal.",
  ne: "True when the two values differ.",
  lt: "True when the first value is less than the second.",
  le: "True when the first value is less than or equal to the second.",
  gt: "True when the first value is greater than the second.",
  ge: "True when the first value is greater than or equal to the second.",
  and: "True when every value is non-empty.",
  or: "True when any value is non-empty.",
  not: "Negate a condition.",
  len: "Length of the value.",
  printf: "Format a value.",
  urlquery: "Escape a value for a URL query string."
}, Vl = [
  { id: "field", group: "action", example: "{{.FullName}}" },
  { id: "if", group: "action", example: "{{if .FullName}}{{.FullName}}{{else}}{{.Username}}{{end}}" },
  { id: "with", group: "action", example: "{{with .FullName}}Hello {{.}}{{end}}" },
  { id: "comment", group: "action", example: "{{/* greeting */}}" },
  { id: "eq", group: "comparison", example: '{{if eq .Username "admin"}}yes{{end}}' },
  { id: "ne", group: "comparison", example: '{{if ne .Code ""}}{{.Code}}{{end}}' },
  { id: "lt", group: "comparison", example: "{{if lt .DaysLeft 3}}soon{{end}}" },
  { id: "le", group: "comparison", example: "{{if le .DaysLeft 7}}soon{{end}}" },
  { id: "gt", group: "comparison", example: "{{if gt .DaysLeft 0}}later{{end}}" },
  { id: "ge", group: "comparison", example: "{{if ge .DaysLeft 1}}later{{end}}" },
  { id: "and", group: "logic", example: "{{if and .FullName .Email}}{{.FullName}}{{end}}" },
  { id: "or", group: "logic", example: "{{if or .FullName .Username}}{{.Username}}{{end}}" },
  { id: "not", group: "logic", example: "{{if not .FullName}}{{.Username}}{{end}}" },
  { id: "len", group: "function", example: "{{len .Code}}" },
  { id: "printf", group: "function", example: '{{printf "%d" .DaysLeft}}' },
  { id: "urlquery", group: "function", example: "{{.Email | urlquery}}" }
], kl = Vl.map((s) => ({
  ...s,
  descriptionKey: `settings.smtp.templateRef.syntax.${s.id}`,
  description: bl[s.id]
})), vl = ["action", "comparison", "logic", "function"], _l = {
  action: "Actions",
  comparison: "Comparisons",
  logic: "Logic",
  function: "Functions"
}, Pt = {
  padding: 0,
  height: "auto",
  whiteSpace: "normal",
  textAlign: "left",
  fontFamily: "monospace"
}, Sl = ({ open: s, activeKey: t, onClose: a }) => {
  var j;
  const { message: l } = ye.useApp(), { t: n } = te("system"), i = ge(() => jl(t), [t]), d = async (g) => {
    try {
      await Zs(g), l.success(n("settings.smtp.templateRef.copied", { defaultValue: "Copied." }));
    } catch {
      l.error(n("settings.smtp.templateRef.copyFailed", { defaultValue: "Failed to copy." }));
    }
  }, m = (g) => /* @__PURE__ */ e.jsx(X, { direction: "vertical", size: 4, style: { width: "100%" }, children: g.map((C) => /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", columnGap: 8, alignItems: "baseline" }, children: [
    /* @__PURE__ */ e.jsx(z, { type: "link", size: "small", style: Pt, onClick: () => d(C.token), children: C.token }),
    /* @__PURE__ */ e.jsx(Ie.Text, { type: "secondary", children: n(C.descriptionKey, { defaultValue: C.description }) })
  ] }, C.name)) }), u = i.others.map((g) => ({
    key: g.key,
    label: n(g.labelKey, { defaultValue: g.key }),
    children: m(g.variables)
  })), r = /* @__PURE__ */ e.jsxs(X, { direction: "vertical", size: "middle", style: { width: "100%" }, children: [
    i.current ? /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx(Ie.Title, { level: 5, style: { marginTop: 0 }, children: n(i.current.labelKey, { defaultValue: i.current.key }) }),
      m(i.current.variables)
    ] }) : /* @__PURE__ */ e.jsx(Ie.Paragraph, { type: "secondary", style: { marginBottom: 0 }, children: n("settings.smtp.templateRef.focusHint", { defaultValue: "Focus a template editor to list its variables here." }) }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx(Ie.Text, { type: "secondary", children: i.current ? n("settings.smtp.templateRef.otherTemplates", { defaultValue: "Other templates" }) : n("settings.smtp.templateRef.allTemplates", { defaultValue: "All templates" }) }),
      /* @__PURE__ */ e.jsx(Zt, { items: u, style: { marginTop: 8 } }, ((j = i.current) == null ? void 0 : j.key) ?? "all")
    ] })
  ] }), p = /* @__PURE__ */ e.jsxs(X, { direction: "vertical", size: "middle", style: { width: "100%" }, children: [
    /* @__PURE__ */ e.jsx(Ie.Paragraph, { type: "secondary", style: { marginBottom: 0 }, children: n("settings.smtp.templateRef.syntaxIntro", {
      defaultValue: "Templates use Go html/template. HTML in field values is escaped automatically. Custom functions such as upper or trim are not available."
    }) }),
    vl.map((g) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx(Ie.Text, { strong: !0, children: n(`settings.smtp.templateRef.groups.${g}`, { defaultValue: _l[g] }) }),
      /* @__PURE__ */ e.jsx(X, { direction: "vertical", size: 8, style: { width: "100%", marginTop: 8 }, children: kl.filter((C) => C.group === g).map((C) => /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(z, { type: "link", size: "small", style: Pt, onClick: () => d(C.example), children: C.example }),
        /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx(Ie.Text, { type: "secondary", children: n(C.descriptionKey, { defaultValue: C.description }) }) })
      ] }, C.id)) })
    ] }, g))
  ] });
  return /* @__PURE__ */ e.jsx(
    Xt,
    {
      title: n("settings.smtp.templateRef.title", { defaultValue: "Template reference" }),
      open: s,
      onClose: a,
      mask: !1,
      width: 440,
      destroyOnHidden: !0,
      getContainer: ".site-layout",
      children: /* @__PURE__ */ e.jsx(
        vt,
        {
          items: [
            {
              key: "variables",
              label: n("settings.smtp.templateRef.variables", { defaultValue: "Variables" }),
              children: r
            },
            {
              key: "syntax",
              label: n("settings.smtp.templateRef.syntaxTab", { defaultValue: "Syntax" }),
              children: p
            }
          ]
        }
      )
    }
  );
}, wl = ({ onActivate: s, ...t }) => /* @__PURE__ */ e.jsx("div", { onFocusCapture: s, children: /* @__PURE__ */ e.jsx(us, { theme: "snow", ...t }) }), Cl = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), [l] = o.useForm(), [n, i] = x(null), [d, m] = x(!1), [u] = o.useForm(), [r, p] = x(!1), [j, g] = x(!1), [C, A] = x(null), { data: $ } = w(V.system.getSmtpSettingFields), { loading: _ } = w(V.system.getSmtpSettings, {
    onSuccess: (E) => {
      l.setFieldsValue(E), p(E.enabled);
    },
    onError: (E) => {
      s.error(t("settings.smtp.loadError", { defaultValue: "Failed to load SMTP settings: {{error}}", error: `${E.message}` }));
    }
  });
  De(() => {
    i(null);
  }, [d]);
  const { run: q, loading: Q } = w(({ port: E, ...W }) => V.system.updateSmtpSettings({ ...W, port: Number(E) }), {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.smtp.saveSuccess", { defaultValue: "SMTP settings saved successfully." }));
    },
    onError: (E) => {
      s.error(t("settings.smtp.saveError", { defaultValue: "Failed to save SMTP settings: {{error}}", error: `${E.message}` }));
    }
  }), { run: U, loading: f } = w(async (E) => {
    const { port: W, ...ne } = await l.validateFields();
    return await V.system.testSmtpConnection({
      ...E,
      ...ne,
      port: Number(W)
    });
  }, {
    onSuccess: (E) => {
      i(E);
    },
    onError: (E) => {
      s.error(t("settings.smtp.testError", { defaultValue: "SMTP connection test failed: {{error}}", error: `${E.message}` }));
    },
    manual: !0
  }), B = (E) => {
    switch (E.value_type) {
      case "number":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, disabled: !r, min: E.min, max: E.max, step: E.step });
      case "percentage":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, disabled: !r, min: 0, max: 100, step: E.step || 0.01, addonAfter: "%" });
      case "string_list":
        return /* @__PURE__ */ e.jsx(G, { mode: "tags", tokenSeparators: [","], disabled: !r });
      case "enum":
        return /* @__PURE__ */ e.jsx(G, { disabled: !r, options: E.enum_options || [] });
      case "rich_text":
        return /* @__PURE__ */ e.jsx(wl, { readOnly: !r, onActivate: () => A(E.key) });
      case "string":
      default:
        return /* @__PURE__ */ e.jsx(S, { disabled: !r });
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(ve, { spinning: _, children: /* @__PURE__ */ e.jsxs(
      o,
      {
        form: l,
        layout: "vertical",
        onFinish: q,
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
              children: /* @__PURE__ */ e.jsx(pe, { onChange: (E) => p(E) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.host", { defaultValue: "SMTP Host" }),
              name: "host",
              rules: [{ required: r, message: t("settings.smtp.hostRequired", { defaultValue: "SMTP Host is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !r, placeholder: "smtp.example.com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.port", { defaultValue: "SMTP Port" }),
              name: "port",
              rules: [{ required: r, message: t("settings.smtp.portRequired", { defaultValue: "SMTP Port is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { type: "number", disabled: !r, placeholder: "587" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.username", { defaultValue: "Username" }),
              name: "username",
              rules: [{ required: r, message: t("settings.smtp.usernameRequired", { defaultValue: "Username is required." }) }],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !r, placeholder: "user@example.com", autoComplete: "off" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.password", { defaultValue: "Password" }),
              name: "password",
              children: /* @__PURE__ */ e.jsx(dt, { disabled: !r, hasSavedSecret: !0 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.encryption", { defaultValue: "Encryption" }),
              name: "encryption",
              rules: [{ required: r, message: t("settings.smtp.encryptionRequired", { defaultValue: "Encryption is required." }) }],
              children: /* @__PURE__ */ e.jsxs(Ge.Group, { disabled: !r, children: [
                /* @__PURE__ */ e.jsx(Ge.Button, { value: "None", children: t("settings.smtp.encryptionNone", { defaultValue: "None" }) }),
                /* @__PURE__ */ e.jsx(Ge.Button, { value: "SSL/TLS", children: t("settings.smtp.encryptionSslTls", { defaultValue: "SSL/TLS" }) }),
                /* @__PURE__ */ e.jsx(Ge.Button, { value: "STARTTLS", children: t("settings.smtp.encryptionStartTls", { defaultValue: "STARTTLS" }) })
              ] })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.fromAddress", { defaultValue: "From Address" }),
              name: "from_address",
              rules: [
                { required: r, message: t("settings.smtp.fromAddressRequired", { defaultValue: "From Address is required." }) },
                { type: "email", message: t("settings.smtp.fromAddressInvalid", { defaultValue: "Invalid email address." }) }
              ],
              children: /* @__PURE__ */ e.jsx(S, { disabled: !r, placeholder: "noreply@example.com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.fromName", { defaultValue: "From Name" }),
              name: "from_name",
              children: /* @__PURE__ */ e.jsx(S, { disabled: !r, placeholder: t("settings.smtp.fromNamePlaceholder", { defaultValue: "System Notifications" }) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.adminEmails", { defaultValue: "Admin Emails" }),
              name: "admin_emails",
              tooltip: t("settings.smtp.adminEmailsTooltip", { defaultValue: "Email addresses that receive admin notifications." }),
              children: /* @__PURE__ */ e.jsx(
                G,
                {
                  mode: "tags",
                  tokenSeparators: [","],
                  disabled: !r,
                  placeholder: t("settings.smtp.adminEmailsPlaceholder", { defaultValue: "Enter email addresses" })
                }
              )
            }
          ),
          /* @__PURE__ */ e.jsx(et, { children: /* @__PURE__ */ e.jsxs(X, { size: "small", children: [
            /* @__PURE__ */ e.jsx("span", { children: t("settings.smtp.templateDivider", { defaultValue: "Template Configuration" }) }),
            /* @__PURE__ */ e.jsx(
              Ie.Link,
              {
                onClick: (E) => {
                  E.preventDefault(), g(!0);
                },
                children: t("settings.smtp.templateReference", { defaultValue: "Template reference" })
              }
            )
          ] }) }),
          ($ || []).map((E) => /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t(E.label_key || `settings.smtp.${E.key}`, { defaultValue: E.key }),
              name: E.key,
              tooltip: E.tooltip_key ? t(E.tooltip_key, { defaultValue: "" }) : void 0,
              children: B(E)
            },
            E.key
          )),
          /* @__PURE__ */ e.jsxs(o.Item, { children: [
            /* @__PURE__ */ e.jsx(je, { permission: "system:settings:update", children: /* @__PURE__ */ e.jsx(z, { type: "primary", htmlType: "submit", loading: Q, style: { marginRight: 8 }, children: a("save", { defaultValue: "Save" }) }) }),
            /* @__PURE__ */ e.jsx(
              z,
              {
                onClick: () => m(!0),
                disabled: !r || f,
                loading: f,
                children: t("settings.smtp.testConnection", { defaultValue: "Test Connection" })
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: t("settings.smtp.testConnectionTitle", { defaultValue: "Test SMTP Connection" }),
        open: d,
        onCancel: () => m(!1),
        footer: [
          /* @__PURE__ */ e.jsx(z, { onClick: () => m(!1), children: a("cancel", { defaultValue: "Cancel" }) }, "back"),
          /* @__PURE__ */ e.jsx(z, { type: "primary", loading: f, onClick: () => u.submit(), children: t("settings.smtp.sendTestEmail", { defaultValue: "Send Test Email" }) }, "submit")
        ],
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: u,
            layout: "vertical",
            onFinish: (E) => U(E),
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
    ),
    /* @__PURE__ */ e.jsx(
      Sl,
      {
        open: j,
        activeKey: C,
        onClose: () => g(!1)
      }
    )
  ] });
}, Tl = () => {
  const { message: s } = ye.useApp(), { t, i18n: a } = te("system"), { t: l } = te("common"), [n] = o.useForm(), { fetchSiteConfig: i, currentOrgId: d } = Tt(), { user: m } = Xs(), u = o.useWatch("enable_multi_org", n), r = o.useWatch("default_organization_id", n), p = ge(() => {
    var B;
    const f = (B = m == null ? void 0 : m.organizations) == null ? void 0 : B.find((E) => E.id === d);
    return f != null && f.name ? `${f.name} (${d})` : d || "";
  }, [m == null ? void 0 : m.organizations, d]), j = ge(() => {
    var B;
    const f = (B = m == null ? void 0 : m.organizations) == null ? void 0 : B.find((E) => E.id === r);
    return f != null && f.name ? `${f.name} (${r})` : r || "";
  }, [m == null ? void 0 : m.organizations, r]), { loading: g, data: C, refresh: A } = w(V.system.getSystemBaseSettings, {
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
  }), { loading: q, run: Q } = w(V.system.clearSiteCache, {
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
  return /* @__PURE__ */ e.jsx(ve, { spinning: g, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: n,
      layout: "vertical",
      onFinish: U,
      initialValues: C,
      children: [
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.name", { defaultValue: "Name" }), children: /* @__PURE__ */ e.jsx(vt, { items: [{
          key: "default",
          label: l("language.default", { defaultValue: "Default" }),
          forceRender: !0,
          children: /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", children: /* @__PURE__ */ e.jsx(S, {}) }) })
        }, ...Js.map((f) => ({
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
            children: /* @__PURE__ */ e.jsx(S, { value: j, disabled: !0 })
          }
        ),
        u && p && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.currentOrganization", { defaultValue: "Current Organization" }),
            tooltip: t("settings.base.currentOrganizationTooltip", {
              defaultValue: "If you disable multi-organization, this organization will become the default organization."
            }),
            children: /* @__PURE__ */ e.jsx(S, { value: p, disabled: !0 })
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
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(X, { children: [
          /* @__PURE__ */ e.jsx(
            z,
            {
              type: "primary",
              htmlType: "submit",
              loading: $,
              icon: /* @__PURE__ */ e.jsx(Ye, {}),
              children: l("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            z,
            {
              onClick: () => A(),
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: l("refresh", { defaultValue: "Refresh" })
            }
          ),
          /* @__PURE__ */ e.jsx(je, { permission: "system:settings:update", children: /* @__PURE__ */ e.jsx(
            Qt,
            {
              title: t("settings.base.clearSiteCacheConfirm", {
                defaultValue: "Clear all server-side application caches? Active sessions may need to sign in again."
              }),
              okText: l("ok", { defaultValue: "OK" }),
              cancelText: l("cancel", { defaultValue: "Cancel" }),
              onConfirm: () => Q(),
              children: /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Es, {}), loading: q, children: t("settings.base.clearSiteCache", { defaultValue: "Clear site cache" }) })
            }
          ) })
        ] }) })
      ]
    }
  ) });
}, { TextArea: Nt } = S, Fl = ({ schema: s, uiSchema: t, name: a, provider: l, secretEditMode: n }) => {
  const { t: i } = te("ai", { keyPrefix: `models.${l}.form` });
  return /* @__PURE__ */ e.jsx(
    rs,
    {
      name: a,
      schema: s,
      uiSchema: t,
      secretEditMode: n,
      t: i
    }
  );
}, Il = () => {
  var lt;
  const { message: s, modal: t } = ye.useApp(), { t: a } = te("ai"), { t: l } = te("common"), n = Me(), { hasPermission: i } = Ft(), d = i("ai:models:update"), [m] = o.useForm(), [u, r] = x(!1), [p, j] = x(!1), [g, C] = x(null), [A, $] = x(""), [_, q] = x(""), [Q, U] = x(!1), [f, B] = x(!1), [E, W] = x(!1), [ne, se] = x([]), [H, O] = x({}), [P, Y] = x({}), [ee, k] = x([]), { loading: b, data: v } = w(
    () => V.ai.getAiTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (h) => {
        s.error(a("models.fetchTypeDefinitionsFailed", { defaultValue: "Failed to fetch AI type definitions" })), console.error("Failed to fetch AI type definitions:", h);
      }
    }
  ), M = ge(() => v == null ? void 0 : v.find((h) => h.provider === _), [v, _]), { loading: J, data: K, refresh: oe } = w(
    () => V.ai.listAiModels({ current: 1, page_size: 100, search: A }),
    {
      refreshDeps: [A],
      onError: (h) => {
        s.error(a("models.fetchFailed", { defaultValue: "Failed to fetch AI models" })), console.error("Failed to fetch AI models:", h);
      }
    }
  ), { loading: he, run: Ae } = w(
    ({ config: h, ...N }) => V.ai.createAiModel({ config: h ?? {}, ...N }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.createSuccess", { defaultValue: "AI model created successfully" })), r(!1), oe();
      },
      onError: (h) => {
        s.error(a("models.createFailed", { defaultValue: "Failed to create AI model" })), console.error("Failed to create AI model:", h);
      }
    }
  ), { loading: Ee, run: Ce } = w(
    ({ id: h, data: N }) => V.ai.updateAiModel({ id: h }, N),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.updateSuccess", { defaultValue: "AI model updated successfully" })), r(!1), oe();
      },
      onError: (h) => {
        s.error(a("models.updateFailed", { defaultValue: "Failed to update AI model" })), console.error("Failed to update AI model:", h);
      }
    }
  ), { runAsync: _e } = w(
    (h) => V.ai.deleteAiModel({ id: h }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.deleteSuccess", { defaultValue: "AI model deleted successfully" })), oe();
      },
      onError: (h) => {
        s.error(a("models.deleteFailed", { defaultValue: "Failed to delete AI model" })), console.error("Failed to delete AI model:", h);
      }
    }
  ), { runAsync: Se } = w(
    (h) => V.ai.testAiModel({ id: h }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.testSuccess", { defaultValue: "AI model connection test successful" }));
      },
      onError: (h) => {
        s.error(a("models.testFailedDetail", {
          defaultValue: "AI model connection test failed: {{error}}",
          error: h.message
        })), console.error("Failed to test AI model:", h);
      }
    }
  ), { loading: Le, runAsync: T } = w(
    (h) => V.ai.testAiModelConfig({
      id: (g == null ? void 0 : g.id) || "",
      provider: h.provider,
      config: h.config ?? {}
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.testSuccess", { defaultValue: "AI model connection test successful" }));
      },
      onError: (h) => {
        s.error(a("models.testFailedDetail", {
          defaultValue: "AI model connection test failed: {{error}}",
          error: h.message
        })), console.error("Failed to test AI model config:", h);
      }
    }
  ), re = async () => {
    try {
      const h = await m.validateFields();
      await T(h);
    } catch (h) {
      if (h && typeof h == "object" && "errorFields" in h)
        return;
    }
  }, { runAsync: xe } = w(
    (h) => V.ai.setDefaultAiModel({ id: h }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.setDefaultSuccess", { defaultValue: "Default AI model set successfully" })), oe();
      },
      onError: (h) => {
        s.error(a("models.setDefaultFailed", { defaultValue: "Failed to set default AI model" })), console.error("Failed to set default AI model:", h);
      }
    }
  ), Te = ne.some(
    (h) => (H[h.key] ?? "") !== (P[h.key] ?? "")
  ), Ne = (h, N) => a(`models.purposes.${h}.label`, { defaultValue: N || h }), R = async () => {
    U(!0), B(!0);
    try {
      const [h, N] = await Promise.all([
        V.ai.listAiModelPurposes(),
        V.ai.listAiModels({ current: 1, page_size: 100, search: "" })
      ]), ce = {};
      for (const at of h)
        ce[at.key] = at.model_id ?? "";
      se(h), Y(ce), O(ce), k(N.data ?? []);
    } catch (h) {
      s.error(a("models.purposeFetchFailed", { defaultValue: "Failed to load purpose assignments" })), console.error("Failed to load purpose assignments:", h), U(!1);
    } finally {
      B(!1);
    }
  }, D = () => {
    E || U(!1);
  }, de = async () => {
    const h = ne.filter(
      (N) => (H[N.key] ?? "") !== (P[N.key] ?? "")
    );
    if (h.length === 0) {
      U(!1);
      return;
    }
    W(!0);
    try {
      for (const N of h)
        await V.ai.setAiModelPurpose({ purpose: N.key }, { model_id: H[N.key] ?? "" });
      s.success(a("models.purposeSaveSuccess", { defaultValue: "Purpose assignments saved" })), U(!1), oe();
    } catch (N) {
      s.error(a("models.purposeSaveFailed", { defaultValue: "Failed to save purpose assignments" })), console.error("Failed to save purpose assignments:", N), oe();
    } finally {
      W(!1);
    }
  }, L = (h) => {
    const N = h.purposes ?? [];
    if (N.length > 0) {
      t.warning({
        title: a("models.deleteBlockedTitle", { defaultValue: "This model cannot be deleted" }),
        content: a("models.deletePurposeConfirm", {
          defaultValue: "This model is used for: {{purposes}}. Unassign those purposes before deleting it.",
          purposes: N.map((ce) => Ne(ce)).join(", ")
        })
      });
      return;
    }
    _e(h.id);
  }, I = () => {
    r(!1);
  }, Z = () => {
    j(!1), window.setTimeout(() => {
      m.resetFields(), C(null), q("");
    }, 0);
  };
  De(() => {
    if (!u)
      return;
    const h = window.setTimeout(() => j(!0), 0);
    return () => window.clearTimeout(h);
  }, [u]);
  const Fe = () => {
    C(null), q(""), j(!1), m.resetFields(), r(!0);
  }, y = (h) => {
    C(h), q(h.provider), j(!1);
    const N = h.config || {}, ce = {
      name: h.name,
      description: h.description,
      provider: h.provider,
      is_default: h.is_default,
      config: N,
      // Spread config fields to form
      status: h.status,
      system_prompt: h.system_prompt ?? "",
      auto_cache_breakpoint: h.auto_cache_breakpoint ?? !0,
      max_chat_tokens: h.max_chat_tokens ?? 0,
      max_chat_iterations: h.max_chat_iterations ?? 0
    };
    m.setFieldsValue(ce), r(!0);
  }, c = async (h) => {
    C(null), q(h.provider), j(!1), m.resetFields();
    try {
      const N = await V.ai.getAiModel({ id: h.id }), ce = { ...N.config || {} };
      "api_key" in ce && (ce.api_key = ""), m.setFieldsValue({
        name: `${N.name} (copy)`,
        description: N.description,
        provider: N.provider,
        config: ce,
        is_default: !1,
        status: "enabled",
        system_prompt: N.system_prompt ?? "",
        auto_cache_breakpoint: N.auto_cache_breakpoint ?? !0,
        max_chat_tokens: N.max_chat_tokens ?? 0,
        max_chat_iterations: N.max_chat_iterations ?? 0
      }), r(!0);
    } catch {
      s.error(a("models.cloneLoadFailed", { defaultValue: "Failed to load model for clone" }));
    }
  }, F = (h) => {
    q(h), m.setFieldValue("config", void 0);
  }, ae = (h) => {
    const N = h.config ?? {}, ce = {
      name: h.name,
      description: h.description,
      provider: h.provider,
      config: N,
      is_default: h.is_default,
      status: h.status,
      system_prompt: h.system_prompt ?? "",
      auto_cache_breakpoint: h.auto_cache_breakpoint ?? !0,
      max_chat_tokens: h.max_chat_tokens ?? 0,
      max_chat_iterations: h.max_chat_iterations ?? 0
    };
    g ? Ce({ id: g.id, data: ce }) : Ae(ce);
  }, le = [
    {
      title: a("models.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      render: (h, N) => /* @__PURE__ */ e.jsxs(X, { children: [
        /* @__PURE__ */ e.jsx("span", { children: h }),
        N.is_default && /* @__PURE__ */ e.jsx(Xe, { title: a("models.defaultModel", { defaultValue: "Default Model" }), children: /* @__PURE__ */ e.jsx(Ls, { style: { color: "#faad14" } }) })
      ] })
    },
    {
      title: a("models.provider", { defaultValue: "Provider" }),
      dataIndex: "provider",
      key: "provider",
      render: (h) => /* @__PURE__ */ e.jsx(me, { color: "blue", children: h.toUpperCase() })
    },
    {
      title: a("models.purposesColumn", { defaultValue: "Purposes" }),
      dataIndex: "purposes",
      key: "purposes",
      render: (h) => /* @__PURE__ */ e.jsx(X, { size: [4, 4], wrap: !0, children: (h ?? []).map((N) => /* @__PURE__ */ e.jsx(me, { children: Ne(N) }, N)) })
    },
    {
      title: a("models.status", { defaultValue: "Status" }),
      dataIndex: "status",
      key: "status",
      render: (h) => /* @__PURE__ */ e.jsx(me, { color: h === "enabled" ? "green" : "red", children: h === "enabled" ? l("enabled", { defaultValue: "Enabled" }) : l("disabled", { defaultValue: "Disabled" }) })
    },
    {
      title: l("actions", { defaultValue: "Actions" }),
      key: "actions",
      width: 200,
      render: (h, N) => /* @__PURE__ */ e.jsx(Ke, { actions: [
        {
          key: "test",
          permission: "ai:models:test",
          icon: /* @__PURE__ */ e.jsx(Lt, {}),
          tooltip: a("models.test", { defaultValue: "Test Connection" }),
          onClick: async () => Se(N.id)
        },
        {
          key: "setDefault",
          permission: "ai:models:update",
          icon: /* @__PURE__ */ e.jsx(zs, {}),
          disabled: N.is_default,
          tooltip: a("models.setDefault", { defaultValue: "Set as Default" }),
          onClick: async () => xe(N.id)
        },
        {
          key: "update",
          permission: "ai:models:update",
          icon: /* @__PURE__ */ e.jsx(Be, {}),
          tooltip: a("models.editTooltip", { defaultValue: "Edit model" }),
          onClick: async () => y(N)
        },
        {
          key: "clone",
          permission: "ai:models:create",
          icon: /* @__PURE__ */ e.jsx(Yt, {}),
          tooltip: a("models.cloneTooltip", { defaultValue: "Clone as new model (re-enter API key if needed)" }),
          onClick: async () => c(N)
        },
        {
          key: "delete",
          permission: "ai:models:delete",
          icon: /* @__PURE__ */ e.jsx(qe, {}),
          tooltip: a("models.deleteTooltip", { defaultValue: "Delete model" }),
          onClick: async () => L(N),
          danger: !0
        }
      ] }, "actions")
    }
  ], ie = ee.find((h) => h.is_default && h.status === "enabled"), $e = [
    {
      title: a("models.purpose", { defaultValue: "Purpose" }),
      dataIndex: "key",
      width: 140,
      render: (h, N) => Ne(h, N.name)
    },
    {
      title: a("models.purposeDescription", { defaultValue: "Description" }),
      dataIndex: "description",
      render: (h, N) => a(`models.purposes.${N.key}.description`, { defaultValue: h })
    },
    {
      title: a("models.purposeModel", { defaultValue: "Model" }),
      key: "model",
      width: 280,
      render: (h, N) => {
        const ce = H[N.key] ?? "", at = ee.some((ze) => ze.id === ce), At = ee.filter((ze) => ze.status === "enabled" || ze.id === ce).map((ze) => ({
          label: ze.name,
          value: ze.id,
          disabled: ze.status !== "enabled"
        }));
        ce && !at && At.push({
          label: N.model_name || ce,
          value: ce,
          disabled: !0
        });
        const it = ee.find((ze) => ze.id === ce), js = !!ce && ((it == null ? void 0 : it.status) === "disabled" || !it && N.model_status === "disabled" && ce === N.model_id);
        return /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(
            G,
            {
              allowClear: !0,
              style: { width: "100%" },
              disabled: !d,
              placeholder: ie ? a("models.purposePlaceholder", { defaultValue: "Default: {{name}}", name: ie.name }) : a("models.purposeNoDefault", { defaultValue: "Use the default model" }),
              value: ce || void 0,
              options: At,
              onChange: (ze) => {
                O((bs) => ({ ...bs, [N.key]: ze ?? "" }));
              }
            }
          ),
          js && /* @__PURE__ */ e.jsx(Ie.Text, { type: "warning", children: a("models.purposeDisabledFallback", {
            defaultValue: "This model is disabled. The purpose is using the default model."
          }) })
        ] });
      }
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Qe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsx(
        S.Search,
        {
          placeholder: a("models.searchPlaceholder", { defaultValue: "Search AI models..." }),
          style: { width: 300 },
          onSearch: (h) => $(h),
          allowClear: !0
        }
      ) }),
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(X, { children: [
        /* @__PURE__ */ e.jsx(je, { permission: "ai:trace:manage", children: /* @__PURE__ */ e.jsx(
          z,
          {
            icon: /* @__PURE__ */ e.jsx(es, {}),
            onClick: () => n("/system/settings/ai-trace"),
            children: a("trace.debug", { defaultValue: "Debug" })
          }
        ) }),
        /* @__PURE__ */ e.jsx(
          z,
          {
            icon: /* @__PURE__ */ e.jsx(Os, {}),
            onClick: R,
            children: a("models.assignPurposes", { defaultValue: "Assign purposes" })
          }
        ),
        /* @__PURE__ */ e.jsx(
          z,
          {
            icon: /* @__PURE__ */ e.jsx(Pe, {}),
            onClick: oe,
            loading: J,
            children: l("refresh", { defaultValue: "Refresh" })
          }
        ),
        /* @__PURE__ */ e.jsx(je, { permission: "ai:models:create", children: /* @__PURE__ */ e.jsx(
          z,
          {
            type: "primary",
            icon: /* @__PURE__ */ e.jsx(He, {}),
            onClick: Fe,
            children: a("models.create", { defaultValue: "Create AI Model" })
          }
        ) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      Ue,
      {
        columns: le,
        dataSource: (K == null ? void 0 : K.data) || [],
        loading: J,
        rowKey: "id",
        pagination: {
          total: (K == null ? void 0 : K.total) || 0,
          current: (K == null ? void 0 : K.current) || 1,
          pageSize: (K == null ? void 0 : K.page_size) || 10,
          showSizeChanger: !0,
          showQuickJumper: !0,
          showTotal: (h, N) => l("pagination.total", {
            defaultValue: `${N[0]}-${N[1]} of ${h} items`,
            start: N[0],
            end: N[1],
            total: h
          })
        }
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: g ? a("models.edit", { defaultValue: "Edit AI Model" }) : a("models.create", { defaultValue: "Create AI Model" }),
        open: u,
        loading: !p,
        destroyOnHidden: !0,
        afterClose: Z,
        onCancel: I,
        footer: null,
        width: ((lt = M == null ? void 0 : M.ui_schema) == null ? void 0 : lt["ui:width"]) || 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: m,
            layout: "vertical",
            onFinish: ae,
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
                      Nt,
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
                      G,
                      {
                        loading: b,
                        placeholder: a("models.providerPlaceholder", { defaultValue: "Select provider" }),
                        onChange: F,
                        value: _,
                        options: v == null ? void 0 : v.map((h) => ({
                          label: h.name,
                          value: h.provider
                        }))
                      }
                    )
                  }
                ),
                M && /* @__PURE__ */ e.jsx(
                  Fl,
                  {
                    name: "config",
                    schema: M.config_schema,
                    uiSchema: M.ui_schema,
                    provider: _,
                    secretEditMode: !!g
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
                      Nt,
                      {
                        rows: 4,
                        placeholder: a("models.systemPromptPlaceholder", {
                          defaultValue: "Enter system prompt (optional)"
                        })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ e.jsxs(Qe, { gutter: 16, children: [
                  /* @__PURE__ */ e.jsx(Oe, { span: 12, children: /* @__PURE__ */ e.jsx(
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
                  /* @__PURE__ */ e.jsx(Oe, { span: 12, children: /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(X, { children: [
                /* @__PURE__ */ e.jsx(
                  z,
                  {
                    type: "primary",
                    htmlType: "submit",
                    loading: he || Ee,
                    children: g ? l("update", { defaultValue: "Update" }) : l("create", { defaultValue: "Create" })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  z,
                  {
                    htmlType: "button",
                    icon: /* @__PURE__ */ e.jsx(Lt, {}),
                    loading: Le,
                    onClick: re,
                    children: a("models.test", { defaultValue: "Test Connection" })
                  }
                ),
                /* @__PURE__ */ e.jsx(z, { onClick: I, children: l("cancel", { defaultValue: "Cancel" }) })
              ] }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ e.jsxs(
      be,
      {
        getContainer: ".site-layout",
        title: a("models.assignPurposesTitle", { defaultValue: "Assign purposes" }),
        open: Q,
        onCancel: D,
        width: 760,
        destroyOnHidden: !0,
        footer: [
          /* @__PURE__ */ e.jsx(z, { onClick: D, disabled: E, children: l("cancel", { defaultValue: "Cancel" }) }, "cancel"),
          d ? /* @__PURE__ */ e.jsx(
            z,
            {
              type: "primary",
              loading: E,
              disabled: !Te || f,
              onClick: de,
              children: l("ok", { defaultValue: "OK" })
            },
            "ok"
          ) : null
        ],
        children: [
          /* @__PURE__ */ e.jsx(Ie.Paragraph, { type: "secondary", children: a("models.assignPurposesHelp", {
            defaultValue: "Leave a purpose empty to use the default model. Only changed rows are saved."
          }) }),
          /* @__PURE__ */ e.jsx(
            Ue,
            {
              columns: $e,
              dataSource: ne,
              loading: f,
              rowKey: "key",
              pagination: !1
            }
          )
        ]
      }
    )
  ] });
}, { TextArea: Al } = S, El = ({ schema: s, uiSchema: t, name: a, type: l, secretEditMode: n, recordId: i }) => {
  const { t: d } = te("system", { keyPrefix: `settings.toolsets.${l}.form` });
  return /* @__PURE__ */ e.jsx(
    rs,
    {
      name: a,
      schema: s,
      uiSchema: t,
      secretEditMode: n,
      recordId: i,
      t: d
    }
  );
}, Ll = () => {
  var y;
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), l = Me(), [n] = o.useForm(), [i, d] = x(!1), [m, u] = x(!1), [r, p] = x(null), [j, g] = x(""), [C, A] = x(!1), [$, _] = x(null), [q, Q] = x(""), [U, f] = x(!1), [B, E] = x([]), [W, ne] = x(), [se, H] = x("user"), [O, P] = x(null), { loading: Y, data: ee, refresh: k } = w(
    () => V.system.listToolSets({
      current: 1,
      page_size: 100,
      search: j,
      type: W,
      is_preset: se === "user" ? !1 : void 0
    }),
    {
      refreshDeps: [j, W, se],
      onError: (c) => {
        s.error(t("settings.toolsets.fetchFailed", { defaultValue: "Failed to fetch toolsets" })), console.error("Failed to fetch toolsets:", c);
      }
    }
  ), { loading: b, data: v } = w(
    () => V.system.getToolSetTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (c) => {
        s.error(t("settings.toolsets.fetchTypeDefinitionsFailed", { defaultValue: "Failed to fetch toolset type definitions" })), console.error("Failed to fetch toolset type definitions:", c);
      }
    }
  ), M = ge(() => v == null ? void 0 : v.find((c) => c.tool_set_type === q), [v, q]), J = ge(() => (v ?? []).filter(
    (c) => c.allow_manual_create || c.tool_set_type === (r == null ? void 0 : r.type)
  ), [v, r]), { loading: K, run: oe } = w(
    (c) => V.system.createToolSet({
      ...c,
      type: c.type
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.createSuccess", { defaultValue: "toolset created successfully" })), d(!1), k();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.createFailed", { defaultValue: "Failed to create toolset" })), console.error("Failed to create toolset:", c);
      }
    }
  ), { loading: he, run: Ae } = w(
    ({ id: c, data: F }) => V.system.updateToolSet({ id: c }, {
      ...F,
      type: F.type
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.updateSuccess", { defaultValue: "toolset updated successfully" })), d(!1), k();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.updateFailed", { defaultValue: "Failed to update toolset" })), console.error("Failed to update toolset:", c);
      }
    }
  ), { run: Ee } = w(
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
      id: (r == null ? void 0 : r.id) || "",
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
  ), Le = async () => {
    try {
      const c = await n.validateFields();
      await Se(c);
    } catch (c) {
      if (c && typeof c == "object" && "errorFields" in c)
        return;
    }
  }, { loading: T, runAsync: re } = w(
    (c) => V.system.getToolSetTools({ id: c }),
    {
      manual: !0,
      onSuccess: (c) => {
        E(c || []), f(!0);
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
      } catch (ae) {
        s.error(t("settings.toolsets.statusUpdateFailed", { defaultValue: "Failed to update status" })), console.error("Failed to update status:", ae);
      } finally {
        P(null);
      }
    },
    [t, k]
  ), Te = () => {
    d(!1);
  }, Ne = () => {
    u(!1), window.setTimeout(() => {
      n.resetFields(), p(null), Q("");
    }, 0);
  };
  De(() => {
    if (!i)
      return;
    const c = window.setTimeout(() => u(!0), 0);
    return () => window.clearTimeout(c);
  }, [i]);
  const R = () => {
    p(null), Q(""), u(!1), n.resetFields(), d(!0);
  }, D = (c) => {
    p(c), Q(c.type), u(!1), n.setFieldsValue({ ...c }), d(!0);
  }, de = (c) => {
    Q(c), n.setFieldValue("config", {});
  }, L = (c) => {
    r ? Ae({ id: r.id, data: c }) : oe(c);
  }, I = (c) => {
    Ee(c);
  }, Z = (c) => {
    _(c), A(!0);
  }, Fe = [
    {
      title: t("settings.toolsets.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      ellipsis: !0,
      render: (c, F) => /* @__PURE__ */ e.jsxs(X, { size: 8, wrap: !0, children: [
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
        const ae = F.status === "enabled";
        return /* @__PURE__ */ e.jsx(
          je,
          {
            permission: "system:toolsets:update",
            fallback: /* @__PURE__ */ e.jsx(me, { color: ae ? "green" : "red", children: ae ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" }) }),
            children: /* @__PURE__ */ e.jsx(
              Xe,
              {
                title: ae ? t("settings.toolsets.tooltipDisableToolSet", { defaultValue: "Disable this toolset" }) : t("settings.toolsets.tooltipEnableToolSet", { defaultValue: "Enable this toolset" }),
                children: /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx(
                  pe,
                  {
                    size: "small",
                    checked: ae,
                    loading: O === F.id,
                    onChange: (le) => void xe(F, le)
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
      render: (c, F) => /* @__PURE__ */ e.jsx(Ke, { actions: [
        {
          key: "debug",
          permission: "system:toolsets:test",
          tooltip: t("settings.toolsets.debug", { defaultValue: "Debug Tool" }),
          icon: /* @__PURE__ */ e.jsx(es, {}),
          disabled: F.status !== "enabled",
          onClick: async () => l(`/system/settings/toolsets/${F.id}/debug`)
        },
        {
          key: "test",
          permission: "system:toolsets:test",
          tooltip: t("settings.toolsets.test", { defaultValue: "Test Connection" }),
          icon: /* @__PURE__ */ e.jsx(zt, {}),
          disabled: F.status !== "enabled",
          onClick: async () => Ce(F.id)
        },
        {
          key: "viewTools",
          icon: /* @__PURE__ */ e.jsx(bt, {}),
          permission: "system:toolsets:view",
          disabled: F.status !== "enabled",
          tooltip: t("settings.toolsets.viewTools", { defaultValue: "View Tools" }),
          onClick: async () => re(F.id)
        },
        {
          key: "viewConfig",
          icon: /* @__PURE__ */ e.jsx(Rs, {}),
          permission: "system:toolsets:view",
          tooltip: t("settings.toolsets.viewConfig", { defaultValue: "View Configuration" }),
          onClick: async () => Z(F.config),
          disabled: !F.config
        },
        {
          key: "edit",
          permission: "system:toolsets:update",
          tooltip: F.is_preset ? t("settings.toolsets.presetDisabledEdit", {
            defaultValue: "Built-in toolsets cannot be edited here."
          }) : t("settings.toolsets.edit", { defaultValue: "Edit" }),
          icon: /* @__PURE__ */ e.jsx(Be, {}),
          onClick: async () => D(F),
          disabled: !!F.is_preset
        },
        {
          key: "delete",
          icon: /* @__PURE__ */ e.jsx(qe, {}),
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
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Qe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(X, { children: [
        /* @__PURE__ */ e.jsx(
          S.Search,
          {
            placeholder: t("settings.toolsets.searchPlaceholder", { defaultValue: "Search toolsets..." }),
            style: { width: 300 },
            onSearch: (c) => g(c),
            allowClear: !0
          }
        ),
        /* @__PURE__ */ e.jsxs(
          G,
          {
            placeholder: t("settings.toolsets.typePlaceholder", { defaultValue: "Select type" }),
            value: W,
            onChange: (c) => ne(c),
            options: v == null ? void 0 : v.map((c) => ({
              label: c.name,
              value: c.tool_set_type
            })),
            style: { minWidth: 200 },
            allowClear: !0,
            showSearch: !0,
            children: [
              /* @__PURE__ */ e.jsx(G.Option, { value: "", children: "All" }),
              v == null ? void 0 : v.map((c) => /* @__PURE__ */ e.jsx(G.Option, { value: c.tool_set_type, children: c.name }, c.tool_set_type))
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ge.Group,
          {
            optionType: "button",
            value: se,
            onChange: (c) => H(c.target.value),
            options: [
              { value: "user", label: t("settings.toolsets.scopeUser", { defaultValue: "User toolsets" }) },
              { value: "all", label: t("settings.toolsets.scopeAll", { defaultValue: "All toolsets" }) }
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(X, { children: [
        /* @__PURE__ */ e.jsx(
          z,
          {
            icon: /* @__PURE__ */ e.jsx(Pe, {}),
            onClick: k,
            loading: Y,
            children: a("refresh", { defaultValue: "Refresh" })
          }
        ),
        /* @__PURE__ */ e.jsx(je, { permission: "system:toolsets:create", children: /* @__PURE__ */ e.jsx(
          z,
          {
            type: "primary",
            icon: /* @__PURE__ */ e.jsx(He, {}),
            onClick: R,
            children: t("settings.toolsets.create", { defaultValue: "Create Toolset" })
          }
        ) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      Ue,
      {
        columns: Fe,
        dataSource: (ee == null ? void 0 : ee.data) || [],
        loading: Y,
        rowKey: "id",
        pagination: {
          total: (ee == null ? void 0 : ee.total) || 0,
          current: (ee == null ? void 0 : ee.current) || 1,
          pageSize: (ee == null ? void 0 : ee.page_size) || 10,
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
      be,
      {
        title: r ? t("settings.toolsets.edit", { defaultValue: "Edit Toolset" }) : t("settings.toolsets.create", { defaultValue: "Create Toolset" }),
        open: i,
        loading: !m,
        destroyOnHidden: !0,
        afterClose: Ne,
        onCancel: Te,
        footer: null,
        width: ((y = M == null ? void 0 : M.ui_schema) == null ? void 0 : y["ui:width"]) || 600,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: n,
            layout: "vertical",
            onFinish: L,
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
                      Al,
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
                      G,
                      {
                        loading: b,
                        placeholder: t("settings.toolsets.typePlaceholder", { defaultValue: "Select type" }),
                        onChange: de,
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
                  El,
                  {
                    name: "config",
                    schema: M == null ? void 0 : M.config_schema,
                    uiSchema: M == null ? void 0 : M.ui_schema,
                    type: q,
                    secretEditMode: !!r,
                    recordId: r == null ? void 0 : r.id
                  }
                ),
                /* @__PURE__ */ e.jsx(o.Item, { hidden: !0, name: "status", label: t("settings.toolsets.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(S, {}) })
              ] }),
              /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(X, { children: [
                /* @__PURE__ */ e.jsx(
                  z,
                  {
                    type: "primary",
                    htmlType: "submit",
                    loading: K || he,
                    children: r ? a("update", { defaultValue: "Update" }) : a("create", { defaultValue: "Create" })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  z,
                  {
                    htmlType: "button",
                    icon: /* @__PURE__ */ e.jsx(zt, {}),
                    loading: _e,
                    onClick: Le,
                    children: t("settings.toolsets.test", { defaultValue: "Test Connection" })
                  }
                ),
                /* @__PURE__ */ e.jsx(z, { onClick: Te, children: a("cancel", { defaultValue: "Cancel" }) })
              ] }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: t("settings.toolsets.configuration", { defaultValue: "Configuration" }),
        open: C,
        onCancel: () => A(!1),
        footer: [
          /* @__PURE__ */ e.jsx(z, { onClick: () => A(!1), children: a("close", { defaultValue: "Close" }) }, "close")
        ],
        width: 600,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsx("pre", { style: { background: "#f5f5f5", padding: 16, borderRadius: 4, overflow: "auto" }, children: JSON.stringify($, null, 2) })
      }
    ),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: t("settings.toolsets.tools", { defaultValue: "Tools" }),
        open: U,
        onCancel: () => f(!1),
        footer: [
          /* @__PURE__ */ e.jsx(z, { onClick: () => f(!1), children: a("close", { defaultValue: "Close" }) }, "close")
        ],
        width: 800,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsx("div", { style: { maxHeight: "600px", overflow: "auto" }, children: T ? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40 }, children: /* @__PURE__ */ e.jsx(Pe, { style: { fontSize: 24 }, spin: !0 }) }) : B.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40, color: "#999" }, children: t("settings.toolsets.noTools", { defaultValue: "No tools available" }) }) : B.map((c, F) => {
          var ae, le, ie;
          return /* @__PURE__ */ e.jsx(
            ue,
            {
              style: { marginBottom: 16 },
              title: /* @__PURE__ */ e.jsxs(X, { children: [
                /* @__PURE__ */ e.jsx(bt, {}),
                /* @__PURE__ */ e.jsx("strong", { children: ((ae = c.function) == null ? void 0 : ae.name) || "Unknown" })
              ] }),
              children: /* @__PURE__ */ e.jsxs(Qe, { gutter: 16, children: [
                /* @__PURE__ */ e.jsxs(Oe, { span: 24, children: [
                  /* @__PURE__ */ e.jsx("p", { children: /* @__PURE__ */ e.jsxs("strong", { children: [
                    t("settings.toolsets.description", { defaultValue: "Description" }),
                    ":"
                  ] }) }),
                  /* @__PURE__ */ e.jsx("p", { style: { marginBottom: 16 }, children: ((le = c.function) == null ? void 0 : le.description) || "-" })
                ] }),
                ((ie = c.function) == null ? void 0 : ie.parameters) && /* @__PURE__ */ e.jsxs(Oe, { span: 24, children: [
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
}, { TextArea: Mt } = S;
function zl(s, t) {
  const a = {}, l = [], n = new Map(t.map((i) => [i.id, i]));
  for (const i of s) {
    if (i.toolset_id === "*") {
      l.push({ toolset_id: i.toolset_id, tool_name: i.tool_name });
      continue;
    }
    const d = n.get(i.toolset_id);
    if (!d) {
      l.push({ toolset_id: i.toolset_id, tool_name: i.tool_name });
      continue;
    }
    const m = (d.tools || []).map((u) => u.name);
    if (i.tool_name === "*") {
      a[i.toolset_id] = [...m];
      continue;
    }
    m.includes(i.tool_name) ? (a[i.toolset_id] || (a[i.toolset_id] = []), a[i.toolset_id].includes(i.tool_name) || a[i.toolset_id].push(i.tool_name)) : l.push({ toolset_id: i.toolset_id, tool_name: i.tool_name });
  }
  return { selections: a, extraPatterns: l };
}
function Ol(s, t) {
  const a = [], l = /* @__PURE__ */ new Set();
  for (const [n, i] of Object.entries(s))
    for (const d of i) {
      const m = `${n}|${d}`;
      l.has(m) || (l.add(m), a.push({ toolset_id: n, tool_name: d }));
    }
  for (const n of t) {
    const i = n.toolset_id.trim(), d = n.tool_name.trim();
    if (!i || !d)
      continue;
    const m = `${i}|${d}`;
    l.has(m) || (l.add(m), a.push({ toolset_id: i, tool_name: d }));
  }
  return a;
}
function ms(s, t) {
  const a = t.trim();
  return !a || s.some((l) => l.value === a) ? s : [...s, { value: a, label: a }];
}
function Rl(s, t, a, l) {
  const i = [{ value: "*", label: l }], d = /* @__PURE__ */ new Set(["*"]), m = (u, r) => {
    d.has(u) || (d.add(u), i.push({
      value: u,
      label: r ? `${u} — ${r}` : u
    }));
  };
  if (t && t !== "*") {
    const u = s.find((r) => r.id === t);
    for (const r of (u == null ? void 0 : u.tools) || [])
      m(r.name, r.description);
  } else
    for (const u of s)
      for (const r of u.tools || [])
        m(r.name, r.description);
  return ms(i, a);
}
const Pl = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), l = Me(), { enableSkillToolBinding: n } = Tt(), [i] = o.useForm(), [d, m] = x(""), [u, r] = x(), [p, j] = x("user"), [g, C] = x(!1), [A, $] = x(null), [_, q] = x(null), [Q, U] = x(!1), [f] = o.useForm(), [B, E] = x(!1), [W, ne] = x(null), [se, H] = x([]), [O, P] = x({}), [Y, ee] = x([]), [k, b] = x(!1), v = ge(() => [
    {
      value: "*",
      label: t("settings.skills.patternToolsetAll", { defaultValue: "* (all toolsets)" })
    },
    ...se.map((y) => ({
      value: y.id,
      label: `${y.name} (${y.id})`
    }))
  ], [se, t]), M = we(() => {
    H([]), P({}), ee([]);
  }, []), { loading: J, data: K, refresh: oe } = w(
    () => V.system.listSkills({
      current: 1,
      page_size: 100,
      search: d || void 0,
      domain: u,
      is_preset: p === "user" ? !1 : void 0
    }),
    {
      refreshDeps: [d, u, p],
      onError: () => {
        s.error(t("settings.skills.fetchFailed", { defaultValue: "Failed to fetch skills" }));
      }
    }
  ), { data: he = [] } = w(() => V.system.listSkillDomains()), Ae = (K == null ? void 0 : K.data) || [], Ee = (K == null ? void 0 : K.total) || 0, { run: Ce } = w(
    (y) => V.system.deleteSkill({ id: y }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.skills.deleteSuccess", { defaultValue: "Skill deleted" })), oe();
      },
      onError: () => {
        s.error(t("settings.skills.deleteFailed", { defaultValue: "Failed to delete skill" }));
      }
    }
  ), _e = we(
    async (y, c) => {
      ne(y.id);
      try {
        await V.system.updateSkillStatus({ id: y.id }, { status: c ? "enabled" : "disabled" }), s.success(t("settings.skills.statusUpdateSuccess", { defaultValue: "Skill status updated" })), oe();
      } catch {
        s.error(t("settings.skills.statusUpdateFailed", { defaultValue: "Failed to update skill status" }));
      } finally {
        ne(null);
      }
    },
    [t, oe]
  ), { loading: Se, run: Le } = w(
    (y) => V.system.uploadSkill(y.body, y.file),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.skills.uploadSuccess", { defaultValue: "Skill uploaded" })), U(!1), f.resetFields(), oe();
      },
      onError: () => {
        s.error(t("settings.skills.uploadFailed", { defaultValue: "Upload failed" }));
      }
    }
  ), T = we(
    async (y) => {
      var c;
      b(!0);
      try {
        const [F, ae] = await Promise.all([
          V.system.listToolSets(
            { page_size: 1e3, include_tools: !0 }
          ),
          V.system.listSkillAiToolBindings(
            { id: y, current: 1, page_size: 1e3 }
          )
        ]), le = ((c = F.data) == null ? void 0 : c.filter((lt) => lt.status === "enabled")) || [];
        H(le);
        const { selections: ie, extraPatterns: $e } = zl(ae.data || [], le);
        P(ie), ee($e);
      } catch {
        s.error(t("settings.skills.aiToolsLoadFailed", { defaultValue: "Failed to load AI tool bindings" })), M();
      } finally {
        b(!1);
      }
    },
    [M, t]
  );
  De(() => {
    !g || !(A != null && A.id) || !n || T(A.id);
  }, [g, A == null ? void 0 : A.id, n, T]);
  const re = (y, c) => {
    P((F) => ({ ...F, [y]: c }));
  }, xe = (y, c, F) => {
    P((ae) => ({
      ...ae,
      [y]: F ? [...c] : []
    }));
  }, Te = () => {
    $(null), q(null), i.resetFields(), M(), C(!0);
  }, Ne = (y) => {
    $(y), q(null), i.setFieldsValue({
      name: y.name,
      description: y.description,
      category: y.category,
      domain: y.domain
    }), M(), C(!0);
  }, R = (y) => {
    $(null), q(y), i.setFieldsValue({
      name: t("settings.skills.cloneNameDefault", { name: y.name, defaultValue: "{{name}} (copy)" }),
      description: y.description,
      category: y.category,
      domain: y.domain
    }), M(), C(!0);
  }, D = () => {
    i.validateFields().then(async (y) => {
      E(!0);
      try {
        if (A) {
          const c = {
            name: y.name,
            description: y.description ?? "",
            category: y.category ?? "",
            domain: y.domain ?? ""
          };
          if (await V.system.updateSkill({ id: A.id }, c), n) {
            const F = Ol(O, Y);
            await V.system.replaceSkillAiToolBindings(
              { id: A.id },
              { bindings: F }
            );
          }
          s.success(t("settings.skills.updateSuccess", { defaultValue: "Skill updated" }));
        } else if (_) {
          const c = {
            source_id: _.id,
            name: y.name,
            description: y.description ?? "",
            category: y.category ?? "",
            domain: y.domain ?? ""
          }, { id: F } = await V.system.cloneSkill(c);
          s.success(t("settings.skills.cloneSuccess", { defaultValue: "Skill cloned" })), C(!1), q(null), i.resetFields(), M(), oe(), F && l(`/system/settings/skills/${F}/edit`);
          return;
        } else {
          const c = {
            name: y.name,
            description: y.description ?? "",
            category: y.category ?? "",
            domain: y.domain ?? "",
            content: y.content ?? ""
          };
          await V.system.createSkill(c), s.success(t("settings.skills.createSuccess", { defaultValue: "Skill created" }));
        }
        C(!1), $(null), q(null), i.resetFields(), M(), oe();
      } catch {
        s.error(
          A ? t("settings.skills.updateFailed", { defaultValue: "Failed to update skill" }) : _ ? t("settings.skills.cloneFailed", { defaultValue: "Failed to clone skill" }) : t("settings.skills.createFailed", { defaultValue: "Failed to create skill" })
        );
      } finally {
        E(!1);
      }
    });
  }, de = () => {
    var le, ie;
    const y = (le = f.getFieldValue("file")) == null ? void 0 : le.fileList, c = ((ie = y == null ? void 0 : y[0]) == null ? void 0 : ie.originFileObj) ?? (y == null ? void 0 : y[0]);
    if (!c) {
      s.error(t("settings.skills.selectFile", { defaultValue: "Please select a file" }));
      return;
    }
    const F = f.getFieldValue("category"), ae = f.getFieldValue("domain");
    Le({ body: { category: F, domain: ae }, file: c });
  }, L = n && A, I = L ? 720 : 560, Z = !A && !_, Fe = [
    {
      title: t("settings.skills.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      ellipsis: !0,
      render: (y, c) => /* @__PURE__ */ e.jsxs(X, { size: 8, wrap: !0, children: [
        /* @__PURE__ */ e.jsx("span", { children: y }),
        c.is_preset ? /* @__PURE__ */ e.jsx(me, { color: "default", children: t("settings.skills.presetTag", { defaultValue: "Preset" }) }) : null
      ] })
    },
    { title: t("settings.skills.description", { defaultValue: "Description" }), dataIndex: "description", key: "description", ellipsis: !0 },
    { title: t("settings.skills.category", { defaultValue: "Category" }), dataIndex: "category", key: "category", render: (y) => y ? /* @__PURE__ */ e.jsx(me, { children: y }) : "-", width: 180 },
    { title: t("settings.skills.domain", { defaultValue: "Domain" }), dataIndex: "domain", key: "domain", render: (y) => y ? /* @__PURE__ */ e.jsx(me, { color: "blue", children: y }) : "-", width: 180 },
    {
      title: t("settings.skills.statusForAi", { defaultValue: "AI chat" }),
      key: "status",
      width: 120,
      render: (y, c) => {
        const F = c.status !== "disabled";
        return /* @__PURE__ */ e.jsx(
          je,
          {
            permission: "system:skills:update",
            fallback: /* @__PURE__ */ e.jsx(me, { color: F ? "green" : "red", children: F ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" }) }),
            children: /* @__PURE__ */ e.jsx(
              Xe,
              {
                title: F ? t("settings.skills.tooltipDisableSkillForAi", { defaultValue: "Disable this skill for AI chat" }) : t("settings.skills.tooltipEnableSkillForAi", { defaultValue: "Enable this skill for AI chat" }),
                children: /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx(
                  pe,
                  {
                    size: "small",
                    checked: F,
                    loading: W === c.id,
                    onChange: (ae) => void _e(c, ae)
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
      render: (y, c) => /* @__PURE__ */ e.jsx(
        Ke,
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
              icon: /* @__PURE__ */ e.jsx(ts, {}),
              tooltip: t("settings.skills.actionPreview", { defaultValue: "Preview" }),
              onClick: async () => l(`/system/settings/skills/${c.id}/preview`),
              permission: "system:skills:view"
            },
            {
              key: "update",
              icon: /* @__PURE__ */ e.jsx(Be, {}),
              tooltip: c.is_preset ? t("settings.skills.presetDisabledEditMetadata", {
                defaultValue: "Built-in skills cannot change metadata."
              }) : t("settings.skills.actionEditMetadata", { defaultValue: "Edit metadata" }),
              onClick: async () => Ne(c),
              permission: "system:skills:update",
              disabled: !!c.is_preset
            },
            {
              key: "clone",
              icon: /* @__PURE__ */ e.jsx(Yt, {}),
              tooltip: t("settings.skills.actionClone", { defaultValue: "Clone" }),
              onClick: async () => R(c),
              permission: "system:skills:create"
            },
            {
              key: "delete",
              icon: /* @__PURE__ */ e.jsx(qe, {}),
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
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Qe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(X, { children: [
        /* @__PURE__ */ e.jsx(
          S.Search,
          {
            placeholder: a("search", { defaultValue: "Search" }),
            allowClear: !0,
            onSearch: m,
            style: { width: 300 }
          }
        ),
        /* @__PURE__ */ e.jsx(
          G,
          {
            placeholder: t("settings.skills.domain", { defaultValue: "Domain" }),
            allowClear: !0,
            style: { width: 200 },
            value: u,
            onChange: r,
            options: he.map((y) => ({ value: y, label: y }))
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ge.Group,
          {
            optionType: "button",
            value: p,
            onChange: (y) => j(y.target.value),
            options: [
              { value: "user", label: t("settings.skills.scopeUser", { defaultValue: "User skills" }) },
              { value: "all", label: t("settings.skills.scopeAll", { defaultValue: "All skills" }) }
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(X, { children: [
        /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => oe(), children: a("refresh", { defaultValue: "Refresh" }) }),
        /* @__PURE__ */ e.jsx(je, { permission: "system:skills:create", children: /* @__PURE__ */ e.jsx(z, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: Te, children: t("settings.skills.create", { defaultValue: "Create skill" }) }) }),
        /* @__PURE__ */ e.jsx(je, { permission: "system:skills:create", children: /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Ot, {}), onClick: () => U(!0), children: t("settings.skills.upload", { defaultValue: "Upload skill" }) }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs(ue, { children: [
      /* @__PURE__ */ e.jsx(
        Ue,
        {
          rowKey: "id",
          loading: J,
          columns: Fe,
          dataSource: Ae,
          pagination: { total: Ee, pageSize: 10, showSizeChanger: !0 }
        }
      ),
      /* @__PURE__ */ e.jsx(
        be,
        {
          title: A ? t("settings.skills.editSkill", { defaultValue: "Edit skill" }) : _ ? t("settings.skills.cloneSkill", { defaultValue: "Clone skill" }) : t("settings.skills.createSkill", { defaultValue: "Create skill" }),
          open: g,
          onOk: D,
          onCancel: () => {
            C(!1), $(null), q(null), M();
          },
          confirmLoading: B,
          width: I,
          getContainer: ".site-layout",
          children: /* @__PURE__ */ e.jsxs(o, { form: i, layout: "vertical", autoComplete: "off", children: [
            /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: t("settings.skills.name", { defaultValue: "Name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(S, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "description", label: t("settings.skills.description", { defaultValue: "Description" }), children: /* @__PURE__ */ e.jsx(Mt, { rows: 2 }) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "category", label: t("settings.skills.category", { defaultValue: "Category" }), children: /* @__PURE__ */ e.jsx(S, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "domain", label: t("settings.skills.domain", { defaultValue: "Domain" }), children: /* @__PURE__ */ e.jsx(G, { allowClear: !0, placeholder: a("optional", { defaultValue: "Optional" }), options: he.map((y) => ({ value: y, label: y })) }) }),
            Z && /* @__PURE__ */ e.jsx(o.Item, { name: "content", label: t("settings.skills.initialContent", { defaultValue: "Initial SKILL.md content (optional)" }), children: /* @__PURE__ */ e.jsx(Mt, { rows: 6, placeholder: `---
name: my-skill
description: ...
---

# My Skill` }) }),
            L && /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(ve, { spinning: k, children: se.length > 0 ? /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx(X, { direction: "vertical", size: "middle", style: {
                width: "100%",
                overflow: "auto",
                maxHeight: "calc(100vh - 800px)",
                minHeight: "calc(300px)"
              }, children: se.map((y) => {
                const c = (y.tools || []).map((ie) => ie.name), F = O[y.id] || [], ae = c.length > 0 && F.length === c.length, le = F.length > 0 && F.length < c.length;
                return /* @__PURE__ */ e.jsx(
                  ue,
                  {
                    size: "small",
                    title: /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                      /* @__PURE__ */ e.jsx(
                        ft,
                        {
                          checked: ae,
                          indeterminate: le,
                          onChange: (ie) => xe(y.id, c, ie.target.checked)
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { children: y.name })
                    ] }),
                    extra: y.description ? /* @__PURE__ */ e.jsx("span", { children: y.description }) : void 0,
                    children: (y.tools || []).length > 0 ? /* @__PURE__ */ e.jsx(ft.Group, { style: { width: "100%" }, value: F, onChange: (ie) => re(y.id, ie), children: /* @__PURE__ */ e.jsx(X, { direction: "vertical", style: { width: "100%" }, children: (y.tools || []).map((ie) => /* @__PURE__ */ e.jsx(ft, { value: ie.name, children: /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("div", { children: ie.name }),
                      ie.description && /* @__PURE__ */ e.jsx("div", { style: { color: "rgba(0,0,0,0.45)", fontSize: 12 }, children: ie.description })
                    ] }) }, ie.name)) }) }) : /* @__PURE__ */ e.jsx(
                      Ze,
                      {
                        image: Ze.PRESENTED_IMAGE_SIMPLE,
                        description: t("settings.skills.aiToolsetNoTools", { defaultValue: "No tools available in this toolset." })
                      }
                    )
                  },
                  y.id
                );
              }) }),
              /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 12 }, children: [
                /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: t("settings.skills.wildcardPatterns", { defaultValue: "Wildcard patterns (optional)" }) }),
                /* @__PURE__ */ e.jsx("div", { style: { color: "rgba(0,0,0,0.45)", fontSize: 12, marginBottom: 8 }, children: t("settings.skills.wildcardPatternsHelp", {
                  defaultValue: "Use * for toolset_id or tool_name (e.g. *:sleep for all toolsets, uuid:* for all tools in one toolset)."
                }) }),
                /* @__PURE__ */ e.jsxs(X, { direction: "vertical", style: { width: "100%" }, children: [
                  Y.map((y, c) => /* @__PURE__ */ e.jsxs(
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
                          Et,
                          {
                            allowClear: !0,
                            style: { flex: 1, minWidth: 0 },
                            placeholder: t("settings.skills.patternToolsetPlaceholder", { defaultValue: "Toolset ID" }),
                            value: y.toolset_id,
                            options: ms(v, y.toolset_id),
                            filterOption: (F, ae) => {
                              const le = ae;
                              return `${(le == null ? void 0 : le.value) ?? ""} ${(le == null ? void 0 : le.label) ?? ""}`.toLowerCase().includes(F.toLowerCase());
                            },
                            onChange: (F) => {
                              const ae = typeof F == "string" ? F : "";
                              ee(
                                (le) => le.map((ie, $e) => $e === c ? { ...ie, toolset_id: ae } : ie)
                              );
                            }
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          Et,
                          {
                            allowClear: !0,
                            style: { flex: 1, minWidth: 0 },
                            placeholder: t("settings.skills.patternToolNamePlaceholder", { defaultValue: "Tool name" }),
                            value: y.tool_name,
                            options: Rl(
                              se,
                              y.toolset_id,
                              y.tool_name,
                              t("settings.skills.patternToolNameAll", { defaultValue: "* (all tools)" })
                            ),
                            filterOption: (F, ae) => {
                              const le = ae;
                              return `${(le == null ? void 0 : le.value) ?? ""} ${(le == null ? void 0 : le.label) ?? ""}`.toLowerCase().includes(F.toLowerCase());
                            },
                            onChange: (F) => {
                              const ae = typeof F == "string" ? F : "";
                              ee(
                                (le) => le.map((ie, $e) => $e === c ? { ...ie, tool_name: ae } : ie)
                              );
                            }
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          z,
                          {
                            type: "default",
                            danger: !0,
                            style: { flexShrink: 0 },
                            onClick: () => ee((F) => F.filter((ae, le) => le !== c)),
                            children: a("delete", { defaultValue: "Delete" })
                          }
                        )
                      ]
                    },
                    c
                  )),
                  /* @__PURE__ */ e.jsx(z, { type: "dashed", onClick: () => ee((y) => [...y, { toolset_id: "", tool_name: "" }]), block: !0, children: t("settings.skills.addWildcardRow", { defaultValue: "Add pattern row" }) })
                ] })
              ] })
            ] }) : /* @__PURE__ */ e.jsx(
              Ze,
              {
                image: Ze.PRESENTED_IMAGE_SIMPLE,
                description: t("settings.skills.aiToolsetsEmpty", { defaultValue: "No AI toolsets available for this organization." })
              }
            ) }) })
          ] })
        }
      ),
      /* @__PURE__ */ e.jsx(
        be,
        {
          title: t("settings.skills.upload", { defaultValue: "Upload skill" }),
          open: Q,
          onOk: de,
          onCancel: () => U(!1),
          confirmLoading: Se,
          getContainer: ".site-layout",
          children: /* @__PURE__ */ e.jsxs(o, { form: f, layout: "vertical", children: [
            /* @__PURE__ */ e.jsx(o.Item, { name: "file", label: t("settings.skills.file", { defaultValue: "File (.md or .zip)" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(vs, { maxCount: 1, beforeUpload: () => !1, accept: ".md,.zip", children: /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Ot, {}), children: a("selectFile", { defaultValue: "Select file" }) }) }) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "category", label: t("settings.skills.category", { defaultValue: "Category" }), children: /* @__PURE__ */ e.jsx(S, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "domain", label: t("settings.skills.domain", { defaultValue: "Domain" }), children: /* @__PURE__ */ e.jsx(G, { allowClear: !0, placeholder: a("optional", { defaultValue: "Optional" }), options: he.map((y) => ({ value: y, label: y })) }) })
          ] })
        }
      )
    ] })
  ] });
}, Nl = () => {
  const { message: s } = ye.useApp(), t = Me(), { t: a } = te("system"), { t: l } = te("task"), { t: n } = te("common"), [i] = o.useForm(), { data: d } = w(V.system.listLogStorageBackends), { data: m } = w(V.system.getTaskSettingFields), u = (d ?? []).map((_) => ({
    value: _.id,
    label: a(`settings.task.logStorage.${_.id}`, { defaultValue: _.name })
  })), { loading: r, refresh: p } = w(V.system.getTaskSettings, {
    onSuccess: (_) => {
      _ && i.setFieldsValue(_);
    },
    onError: () => {
      s.error(a("settings.fetchFailed", { defaultValue: "Failed to fetch settings" }));
    }
  }), { loading: j, run: g } = w(V.system.updateTaskSettings, {
    manual: !0,
    onSuccess: () => {
      s.success(a("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), p();
    },
    onError: () => {
      s.error(a("settings.updateFailed", { defaultValue: "Failed to update settings" }));
    }
  }), C = (_) => {
    g(_);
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
        return /* @__PURE__ */ e.jsx(G, { mode: "tags", tokenSeparators: [","] });
      case "enum":
        return /* @__PURE__ */ e.jsx(G, { options: _.enum_options || [] });
      case "rich_text":
        return /* @__PURE__ */ e.jsx(us, { theme: "snow" });
      default:
        return /* @__PURE__ */ e.jsx(S, {});
    }
  }, $ = (_) => _.value_type === "int" || _.value_type === "number" || _.value_type === "percentage" ? [{ type: "number" }] : [];
  return /* @__PURE__ */ e.jsx(ve, { spinning: r, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: i,
      layout: "vertical",
      onFinish: C,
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
              G,
              {
                options: u,
                placeholder: a("settings.task.logStoragePlaceholder", { defaultValue: "Select backend" }),
                loading: d === void 0
              }
            )
          }
        ),
        (m ?? []).map((_) => /* @__PURE__ */ e.jsx(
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
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(X, { children: [
          /* @__PURE__ */ e.jsx(z, { type: "primary", htmlType: "submit", loading: j, icon: /* @__PURE__ */ e.jsx(Ye, {}), children: n("save", { defaultValue: "Save" }) }),
          /* @__PURE__ */ e.jsx(z, { onClick: () => p(), icon: /* @__PURE__ */ e.jsx(Pe, {}), children: n("refresh", { defaultValue: "Refresh" }) }),
          /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(ss, {}), onClick: () => t("/tasks"), children: l("listTitle", { defaultValue: "Task List" }) }),
          /* @__PURE__ */ e.jsx(je, { permission: "task:schedule:list", children: /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Ps, {}), onClick: () => t("/tasks/schedules"), children: l("scheduledTasks", { defaultValue: "Scheduled Tasks" }) }) })
        ] }) })
      ]
    }
  ) });
}, { Text: Dt } = Ie;
function Ml(s, t) {
  return t === "anonymous" ? s("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) : t === "user" ? s("settings.rateLimit.user", { defaultValue: "User" }) : t === "service_account" ? s("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) : t || "";
}
function gt(s) {
  var l, n;
  const t = (l = s.full_name) == null ? void 0 : l.trim(), a = (n = s.username) == null ? void 0 : n.trim();
  return t && a && t !== a ? `${t} (${a})` : t || a || s.id;
}
function ht(s) {
  var t;
  return ((t = s.name) == null ? void 0 : t.trim()) || s.id;
}
const xt = { marginBottom: 0 }, Dl = ({ onResetSubject: s }) => {
  const { t } = te("system"), { t: a } = te("common"), l = [
    { key: "anonymous", label: t("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) },
    { key: "user", label: t("settings.rateLimit.user", { defaultValue: "User" }) },
    { key: "service_account", label: t("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) }
  ], n = [
    { title: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }), dataIndex: "label", width: 180 },
    {
      title: `${t("settings.rateLimit.rate", { defaultValue: "Rate" })} / ${t("settings.rateLimit.period", { defaultValue: "Period" })}`,
      render: (i, d) => /* @__PURE__ */ e.jsx(o.Item, { style: xt, children: /* @__PURE__ */ e.jsxs(X.Compact, { children: [
        /* @__PURE__ */ e.jsx(o.Item, { name: [d.key, "rate"], rules: [{ required: !0 }], noStyle: !0, children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: 88 } }) }),
        /* @__PURE__ */ e.jsx(o.Item, { name: [d.key, "period"], noStyle: !0, children: /* @__PURE__ */ e.jsx(S, { placeholder: "1m", style: { width: 72 } }) })
      ] }) })
    },
    {
      title: t("settings.rateLimit.burst", { defaultValue: "Burst" }),
      width: 120,
      render: (i, d) => /* @__PURE__ */ e.jsx(o.Item, { name: [d.key, "burst"], style: xt, children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: "100%" } }) })
    },
    {
      title: t("settings.rateLimit.quota", { defaultValue: "Quota" }),
      width: 120,
      render: (i, d) => /* @__PURE__ */ e.jsx(o.Item, { name: [d.key, "quota"], style: xt, children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, placeholder: "0" }) })
    },
    {
      title: a("actions", { defaultValue: "Actions" }),
      width: 64,
      render: (i, d) => /* @__PURE__ */ e.jsx(Ke, { actions: [
        {
          key: "reset",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx(Vt, {}),
          htmlType: "button",
          tooltip: t("settings.rateLimit.resetSubject", { defaultValue: "Reset counters" }),
          confirm: { title: t("settings.rateLimit.resetSubjectConfirm", { defaultValue: "Reset shared-bucket counters for this subject type?" }) },
          onClick: async () => {
            await (s == null ? void 0 : s(d.key));
          }
        }
      ] })
    }
  ];
  return /* @__PURE__ */ e.jsx(
    Ue,
    {
      size: "small",
      pagination: !1,
      rowKey: "key",
      columns: n,
      dataSource: l
    }
  );
}, Ul = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), { hasPermission: l } = Ft(), n = l("system:rate_limit:update"), [i] = o.useForm(), [d] = o.useForm(), [m, u] = x(!1), [r, p] = x(null), [j, g] = x({ current: 1, page_size: 10 }), [C, A] = x(""), [$, _] = x(""), [q, Q] = x(""), U = o.useWatch("subject_type", d), f = o.useWatch("subject_id", d), { data: B, loading: E, refresh: W } = w(V.system.getRateLimitSettings, {
    onSuccess: (L) => i.setFieldsValue(L),
    onError: () => s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" }))
  }), { loading: ne, run: se } = w(V.system.updateRateLimitSettings, {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), W();
    },
    onError: (L) => s.error(L.message || t("settings.updateFailed", { defaultValue: "Failed to update settings" }))
  }), { data: H, loading: O, refresh: P } = w(
    () => V.system.listRateLimitRules({ current: j.current, page_size: j.page_size, search: C || void 0 }),
    { refreshDeps: [j.current, j.page_size, C] }
  ), { data: Y, loading: ee } = w(
    () => V.authorization.listUsers({ current: 1, page_size: 100 })
  ), { data: k, loading: b } = w(
    () => V.authorization.listUsers({ current: 1, page_size: 100, keywords: $.trim() }),
    { debounceWait: 300, refreshDeps: [$], ready: $.trim().length > 0 }
  ), { data: v, loading: M } = w(
    () => V.authorization.getServiceAccounts({ current: 1, page_size: 100 })
  ), { data: J, loading: K } = w(
    () => V.authorization.getServiceAccounts({ current: 1, page_size: 100, search: q.trim() }),
    { debounceWait: 300, refreshDeps: [q], ready: q.trim().length > 0 }
  ), oe = ge(() => {
    const L = new Set(((Y == null ? void 0 : Y.data) ?? []).map((Z) => Z.id)), I = /* @__PURE__ */ new Set();
    for (const Z of (H == null ? void 0 : H.data) ?? [])
      Z.subject_type === "user" && Z.subject_id && !L.has(Z.subject_id) && I.add(Z.subject_id);
    return (r == null ? void 0 : r.subject_type) === "user" && r.subject_id && !L.has(r.subject_id) && I.add(r.subject_id), Array.from(I).sort();
  }, [Y, H, r]), he = ge(() => {
    const L = new Set(((v == null ? void 0 : v.data) ?? []).map((Z) => Z.id)), I = /* @__PURE__ */ new Set();
    for (const Z of (H == null ? void 0 : H.data) ?? [])
      Z.subject_type === "service_account" && Z.subject_id && !L.has(Z.subject_id) && I.add(Z.subject_id);
    return (r == null ? void 0 : r.subject_type) === "service_account" && r.subject_id && !L.has(r.subject_id) && I.add(r.subject_id), Array.from(I).sort();
  }, [v, H, r]), { data: Ae } = w(
    async () => (await Promise.all(oe.map(async (I) => {
      try {
        return await V.authorization.getUser({ id: I });
      } catch {
        return;
      }
    }))).filter((I) => !!I),
    { ready: oe.length > 0, refreshDeps: [oe.join(`
`)] }
  ), { data: Ee } = w(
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
    const L = /* @__PURE__ */ new Map();
    for (const I of [...(Y == null ? void 0 : Y.data) ?? [], ...(k == null ? void 0 : k.data) ?? [], ...Ae ?? []])
      L.set(I.id, I);
    return L;
  }, [Y, k, Ae]), _e = ge(() => {
    const L = /* @__PURE__ */ new Map();
    for (const I of [...(v == null ? void 0 : v.data) ?? [], ...(J == null ? void 0 : J.data) ?? [], ...Ee ?? []])
      L.set(I.id, I);
    return L;
  }, [v, J, Ee]), Se = ge(() => {
    const I = (($.trim() ? k == null ? void 0 : k.data : Y == null ? void 0 : Y.data) ?? []).map((Z) => ({ value: Z.id, label: gt(Z) }));
    if (U === "user" && f && !I.some((Z) => Z.value === f)) {
      const Z = Ce.get(f);
      I.unshift({ value: f, label: Z ? gt(Z) : f });
    }
    return I;
  }, [$, k, Y, U, f, Ce]), Le = ge(() => {
    const I = ((q.trim() ? J == null ? void 0 : J.data : v == null ? void 0 : v.data) ?? []).map((Z) => ({ value: Z.id, label: ht(Z) }));
    if (U === "service_account" && f && !I.some((Z) => Z.value === f)) {
      const Z = _e.get(f);
      I.unshift({ value: f, label: Z ? ht(Z) : f });
    }
    return I;
  }, [q, J, v, U, f, _e]), T = [
    { value: "anonymous", label: t("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) },
    { value: "user", label: t("settings.rateLimit.user", { defaultValue: "User" }) },
    { value: "service_account", label: t("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) }
  ], re = (L, I) => {
    if (!I)
      return /* @__PURE__ */ e.jsx(Dt, { type: "secondary", children: t("settings.rateLimit.subjectAll", { defaultValue: "All" }) });
    if (L === "user") {
      const Z = Ce.get(I), Fe = Z ? gt(Z) : I;
      return Fe === I ? Fe : /* @__PURE__ */ e.jsx(Xe, { title: I, children: Fe });
    }
    if (L === "service_account") {
      const Z = _e.get(I), Fe = Z ? ht(Z) : I;
      return Fe === I ? Fe : /* @__PURE__ */ e.jsx(Xe, { title: I, children: Fe });
    }
    return I;
  }, xe = () => {
    p(null), d.resetFields(), d.setFieldsValue({ subject_type: "user", period: "1m", enabled: !0, method: "GET", quota: 0 }), u(!0);
  }, Te = (L) => {
    p(L), d.setFieldsValue(L), u(!0);
  }, { run: Ne, loading: R } = w(
    async (L) => {
      const I = { ...L, subject_id: L.subject_id || "", enabled: L.enabled !== !1 };
      return r != null && r.id ? V.system.updateRateLimitRule({ id: r.id }, I) : V.system.createRateLimitRule(I);
    },
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("success", { defaultValue: "Operation successful" })), u(!1), P();
      },
      onError: (L) => s.error(L.message)
    }
  ), D = async (L) => {
    try {
      await V.system.resetRateLimitCounters(L), s.success(t("settings.rateLimit.resetSuccess", { defaultValue: "Counters reset" }));
    } catch (I) {
      throw s.error(I instanceof Error ? I.message : t("settings.rateLimit.resetFailed", { defaultValue: "Failed to reset counters" })), I;
    }
  }, de = [
    {
      title: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }),
      dataIndex: "subject_type",
      width: 160,
      render: (L) => Ml(t, L)
    },
    {
      title: t("settings.rateLimit.subjectName", { defaultValue: "Subject" }),
      dataIndex: "subject_id",
      ellipsis: !0,
      render: (L, I) => re(I.subject_type, L)
    },
    { title: t("settings.rateLimit.method", { defaultValue: "Method" }), dataIndex: "method", width: 90 },
    { title: t("settings.rateLimit.path", { defaultValue: "Path" }), dataIndex: "path", ellipsis: !0 },
    { title: t("settings.rateLimit.rate", { defaultValue: "Rate" }), dataIndex: "rate", width: 80 },
    { title: t("settings.rateLimit.period", { defaultValue: "Period" }), dataIndex: "period", width: 80 },
    { title: t("settings.rateLimit.burst", { defaultValue: "Burst" }), dataIndex: "burst", width: 80 },
    {
      title: a("actions", { defaultValue: "Actions" }),
      width: 150,
      render: (L, I) => /* @__PURE__ */ e.jsx(Ke, { actions: [
        {
          key: "edit",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx(Be, {}),
          tooltip: a("edit", { defaultValue: "Edit" }),
          onClick: async () => {
            Te(I);
          }
        },
        {
          key: "delete",
          permission: "system:rate_limit:update",
          icon: /* @__PURE__ */ e.jsx(qe, {}),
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
          icon: /* @__PURE__ */ e.jsx(Vt, {}),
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
  return /* @__PURE__ */ e.jsxs(ve, { spinning: E, children: [
    (B == null ? void 0 : B.memory_warn) && /* @__PURE__ */ e.jsx(
      ot,
      {
        type: "warning",
        showIcon: !0,
        style: { marginBottom: 16 },
        message: t("settings.rateLimit.memoryWarn", { defaultValue: "Cluster mode with in-memory store: limits are per node. Use rate_limit.store=redis for cluster-wide limits." })
      }
    ),
    /* @__PURE__ */ e.jsxs(o, { form: i, layout: "vertical", onFinish: se, disabled: !n, children: [
      /* @__PURE__ */ e.jsxs(X, { wrap: !0, align: "center", style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsx(o.Item, { name: "enabled", label: t("settings.rateLimit.enabled", { defaultValue: "Enable rate limiting" }), valuePropName: "checked", style: { marginBottom: 0 }, children: /* @__PURE__ */ e.jsx(pe, {}) }),
        /* @__PURE__ */ e.jsxs(Dt, { type: "secondary", children: [
          t("settings.rateLimit.storeLabel", { defaultValue: "Store" }),
          ": ",
          (B == null ? void 0 : B.store) || "memory",
          " · ",
          t("settings.rateLimit.failOpen", { defaultValue: "Fail open" }),
          ": ",
          String((B == null ? void 0 : B.fail_open) ?? !0)
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(et, { children: t("settings.rateLimit.defaults", { defaultValue: "Default shared buckets" }) }),
      /* @__PURE__ */ e.jsx(
        Dl,
        {
          onResetSubject: (L) => D({
            scope: "subject",
            subject_type: L,
            subject_id: "",
            rule_id: ""
          })
        }
      ),
      /* @__PURE__ */ e.jsx(je, { permission: "system:rate_limit:update", children: /* @__PURE__ */ e.jsxs(X, { style: { marginTop: 12 }, children: [
        /* @__PURE__ */ e.jsx(z, { type: "primary", htmlType: "submit", icon: /* @__PURE__ */ e.jsx(Ye, {}), loading: ne, children: a("save", { defaultValue: "Save" }) }),
        /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => W(), children: a("refresh", { defaultValue: "Refresh" }) }),
        /* @__PURE__ */ e.jsx(
          Qt,
          {
            title: t("settings.rateLimit.resetAllConfirm", { defaultValue: "Reset every rate-limit and quota counter? Currently blocked clients will be allowed immediately." }),
            onConfirm: () => D({
              scope: "global",
              subject_type: "anonymous",
              subject_id: "",
              rule_id: ""
            }),
            children: /* @__PURE__ */ e.jsx(z, { danger: !0, htmlType: "button", icon: /* @__PURE__ */ e.jsx(Vt, {}), children: t("settings.rateLimit.resetAll", { defaultValue: "Reset all counters" }) })
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ e.jsx(et, { children: t("settings.rateLimit.routeRules", { defaultValue: "Route rules" }) }),
    /* @__PURE__ */ e.jsxs(X, { style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ e.jsx(
        S.Search,
        {
          allowClear: !0,
          placeholder: a("search", { defaultValue: "Search" }),
          onSearch: (L) => {
            A(L), g((I) => ({ ...I, current: 1 }));
          },
          style: { width: 240 }
        }
      ),
      /* @__PURE__ */ e.jsx(je, { permission: "system:rate_limit:update", children: /* @__PURE__ */ e.jsx(z, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: xe, children: a("create", { defaultValue: "Create" }) }) }),
      /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => P(), children: a("refresh", { defaultValue: "Refresh" }) })
    ] }),
    /* @__PURE__ */ e.jsx(
      Ue,
      {
        rowKey: "id",
        loading: O,
        columns: de,
        dataSource: (H == null ? void 0 : H.data) || [],
        pagination: {
          current: (H == null ? void 0 : H.current) || j.current,
          pageSize: (H == null ? void 0 : H.page_size) || j.page_size,
          total: (H == null ? void 0 : H.total) || 0,
          onChange: (L, I) => g({ current: L, page_size: I })
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      be,
      {
        open: m,
        title: r ? t("settings.rateLimit.editRule", { defaultValue: "Edit rule" }) : t("settings.rateLimit.createRule", { defaultValue: "Create rule" }),
        onCancel: () => {
          u(!1), _(""), Q("");
        },
        onOk: () => d.submit(),
        confirmLoading: R,
        destroyOnHidden: !0,
        children: /* @__PURE__ */ e.jsxs(o, { form: d, layout: "vertical", onFinish: Ne, disabled: !n, children: [
          /* @__PURE__ */ e.jsx(o.Item, { name: "subject_type", label: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(
            G,
            {
              options: T,
              onChange: () => {
                d.setFieldValue("subject_id", void 0), _(""), Q("");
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
                G,
                {
                  allowClear: !0,
                  showSearch: !0,
                  filterOption: !1,
                  placeholder: t("settings.rateLimit.selectUser", { defaultValue: "Select a user" }),
                  loading: ee || b,
                  options: Se,
                  onSearch: _,
                  onOpenChange: (L) => {
                    L || _("");
                  }
                }
              ) : U === "service_account" ? /* @__PURE__ */ e.jsx(
                G,
                {
                  allowClear: !0,
                  showSearch: !0,
                  filterOption: !1,
                  placeholder: t("settings.rateLimit.selectServiceAccount", { defaultValue: "Select a service account" }),
                  loading: M || K,
                  options: Le,
                  onSearch: Q,
                  onOpenChange: (L) => {
                    L || Q("");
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
}, { TextArea: ql } = S, $l = /^[-_a-zA-Z0-9.]+$/, Bl = () => {
  const { message: s, modal: t } = ye.useApp(), a = Me(), { t: l, i18n: n } = te("system"), { t: i } = te("common"), d = (k) => {
    if (!k) return "-";
    const b = new Date(k);
    return Number.isNaN(b.getTime()) ? "-" : b.toLocaleString(n.language, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }, [m] = o.useForm(), [u, r] = x(!1), [p, j] = x(null), [g, C] = x(""), [A, $] = x(1), [_, q] = x(10), { loading: Q, data: U, refresh: f } = w(
    () => Ys({ current: A, page_size: _, search: g }),
    {
      refreshDeps: [A, _, g],
      onError: (k) => {
        s.error(l("settings.organizations.fetchFailed", { defaultValue: "Failed to fetch organizations" })), console.error("Failed to fetch organizations:", k);
      }
    }
  ), { loading: B, run: E } = w(
    (k) => el(k),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.createSuccess", { defaultValue: "Organization created successfully" })), r(!1), m.resetFields(), j(null), f();
      },
      onError: (k) => {
        s.error((k == null ? void 0 : k.err) || l("settings.organizations.createFailed", { defaultValue: "Failed to create organization" }));
      }
    }
  ), { loading: W, run: ne } = w(
    ({ id: k, ...b }) => tl({ id: k }, b),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.updateSuccess", { defaultValue: "Organization updated successfully" })), r(!1), m.resetFields(), j(null), f();
      },
      onError: (k) => {
        s.error((k == null ? void 0 : k.err) || l("settings.organizations.updateFailed", { defaultValue: "Failed to update organization" }));
      }
    }
  ), { run: se } = w(
    (k) => sl({ id: k }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.deleteSuccess", { defaultValue: "Organization deleted successfully" })), f();
      },
      onError: (k) => {
        s.error((k == null ? void 0 : k.err) || l("settings.organizations.deleteFailed", { defaultValue: "Failed to delete organization" }));
      }
    }
  ), H = () => {
    j(null), m.resetFields(), m.setFieldsValue({ status: "active" }), r(!0);
  }, O = (k) => {
    j(k), m.setFieldsValue({
      name: k.name,
      slug: k.slug,
      description: k.description,
      status: k.status
    }), r(!0);
  }, P = (k) => {
    t.confirm({
      title: l("settings.organizations.deleteConfirm", { defaultValue: "Delete Organization" }),
      content: l("settings.organizations.deleteConfirmContent", {
        defaultValue: `Are you sure you want to delete organization "${k.name}"? This action cannot be undone.`
      }),
      onOk: () => se(k.id)
    });
  }, Y = () => {
    m.validateFields().then((k) => {
      p ? ne({ id: p.id, ...k }) : E(k);
    });
  }, ee = [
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
      render: (k) => d(k)
    },
    {
      title: i("actions", { defaultValue: "Actions" }),
      key: "actions",
      render: (k, b) => /* @__PURE__ */ e.jsx(
        Ke,
        {
          actions: [
            {
              key: "view",
              icon: /* @__PURE__ */ e.jsx(ts, {}),
              onClick: async () => a(`/system/settings/organizations/${b.id}`),
              permission: "system:organization:view"
            },
            {
              key: "edit",
              icon: /* @__PURE__ */ e.jsx(Be, {}),
              onClick: async () => O(b),
              permission: "system:organization:update"
            },
            {
              key: "delete",
              icon: /* @__PURE__ */ e.jsx(qe, {}),
              danger: !0,
              onClick: async () => P(b),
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
        children: /* @__PURE__ */ e.jsxs(Qe, { justify: "space-between", align: "middle", children: [
          /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsx(
            S.Search,
            {
              placeholder: l("settings.organizations.searchPlaceholder", { defaultValue: "Search organizations..." }),
              allowClear: !0,
              onSearch: (k) => {
                C(k), $(1);
              },
              style: { width: 300 }
            }
          ) }),
          /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(X, { children: [
            /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: f, children: i("refresh", { defaultValue: "Refresh" }) }),
            /* @__PURE__ */ e.jsx(je, { permission: "system:organization:create", children: /* @__PURE__ */ e.jsx(z, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: H, children: l("settings.organizations.create", { defaultValue: "Create Organization" }) }) })
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      Ue,
      {
        columns: ee,
        dataSource: (U == null ? void 0 : U.data) || [],
        loading: Q,
        rowKey: "id",
        pagination: {
          current: A,
          pageSize: _,
          total: (U == null ? void 0 : U.total) || 0,
          showSizeChanger: !0,
          showTotal: (k, b) => i("pagination.total", {
            defaultValue: `${b[0]}-${b[1]} of ${k} items`,
            start: b[0],
            end: b[1],
            total: k
          }),
          onChange: (k, b) => {
            $(k), q(b);
          }
        }
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: p ? l("settings.organizations.edit", { defaultValue: "Edit Organization" }) : l("settings.organizations.create", { defaultValue: "Create Organization" }),
        open: u,
        onOk: Y,
        onCancel: () => {
          r(!1), m.resetFields(), j(null);
        },
        confirmLoading: B || W,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: m, layout: "vertical", children: [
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
                pattern: $l,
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
              children: /* @__PURE__ */ e.jsx(ql, { rows: 3 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "status",
              label: l("settings.organizations.status", { defaultValue: "Status" }),
              rules: [{ required: !0 }],
              children: /* @__PURE__ */ e.jsxs(G, { children: [
                /* @__PURE__ */ e.jsx(G.Option, { value: "active", children: l("settings.organizations.active", { defaultValue: "Active" }) }),
                /* @__PURE__ */ e.jsx(G.Option, { value: "disabled", children: l("settings.organizations.disabled", { defaultValue: "Disabled" }) })
              ] })
            }
          )
        ] })
      }
    )
  ] });
}, Hl = ({
  transformItems: s = (t) => t
}) => {
  const { t } = te("system"), a = Me(), l = Qs(), d = l.hash.replace("#", "") || "base", { enableMultiOrg: m } = Tt(), { hasPermission: u } = Ft(), r = [
    {
      key: "base",
      label: t("settings.tabs.base", { defaultValue: "Base Settings" }),
      children: /* @__PURE__ */ e.jsx(Tl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "security",
      label: t("settings.tabs.security", { defaultValue: "Security Settings" }),
      children: /* @__PURE__ */ e.jsx(pl, {}),
      hidden: !u("system:security:update")
    },
    {
      key: "oauth",
      label: t("settings.tabs.oauth", { defaultValue: "OAuth Settings" }),
      children: /* @__PURE__ */ e.jsx(ml, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "ldap",
      label: t("settings.tabs.ldap", { defaultValue: "LDAP Settings" }),
      children: /* @__PURE__ */ e.jsx(gl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "smtp",
      label: t("settings.tabs.smtp", { defaultValue: "SMTP Settings" }),
      children: /* @__PURE__ */ e.jsx(Cl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "ai-models",
      label: t("settings.tabs.aiModels", { defaultValue: "AI Models" }),
      children: /* @__PURE__ */ e.jsx(Il, {}),
      hidden: !u("ai:models:view")
    },
    {
      key: "ai-toolsets",
      label: t("settings.tabs.toolSets", { defaultValue: "Tool Sets" }),
      children: /* @__PURE__ */ e.jsx(Ll, {}),
      hidden: !u("system:toolsets:view")
    },
    {
      key: "skills",
      label: t("settings.tabs.skills", { defaultValue: "Skills" }),
      children: /* @__PURE__ */ e.jsx(Pl, {}),
      hidden: !u("system:skills:view")
    },
    {
      key: "task",
      label: t("settings.tabs.task", { defaultValue: "Task Settings" }),
      children: /* @__PURE__ */ e.jsx(Nl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "rate-limit",
      label: t("settings.tabs.rateLimit", { defaultValue: "Rate Limit" }),
      children: /* @__PURE__ */ e.jsx(Ul, {}),
      hidden: !u("system:rate_limit:view") && !u("system:rate_limit:update")
    },
    // Only show organization tab if multi-org is enabled
    ...m ? [{
      key: "organizations",
      label: t("settings.tabs.organizations", { defaultValue: "Organizations" }),
      children: /* @__PURE__ */ e.jsx(Bl, {}),
      hidden: !u("system:organization:view")
    }] : []
  ];
  return /* @__PURE__ */ e.jsx(ue, { title: t("settings.title", { defaultValue: "System Settings" }), children: /* @__PURE__ */ e.jsx(
    vt,
    {
      defaultActiveKey: d,
      onChange: (p) => {
        a(`${l.pathname}#${p}`);
      },
      items: s(r.filter((p) => !p.hidden), t)
    }
  ) });
}, Oa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hl
}, Symbol.toStringTag, { value: "Module" })), Kl = () => {
  var _e, Se, Le;
  const { message: s, modal: t } = ye.useApp(), a = Me(), { id: l } = pt(), { t: n } = te("system"), { t: i } = te("common"), [d] = o.useForm(), [m] = o.useForm(), [u, r] = x(!1), [p, j] = x(!1), [g, C] = x(null), [A, $] = x(""), [_, q] = x(1), [Q, U] = x(10), { data: f, loading: B, refresh: E } = w(
    () => ll({ id: l }),
    {
      ready: !!l,
      onError: (T) => {
        s.error(n("settings.organizations.fetchFailed", { defaultValue: "Failed to fetch organization" })), console.error("Failed to fetch organization:", T);
      }
    }
  ), { data: W, loading: ne, refresh: se } = w(
    () => al({ id: l, current: _, page_size: Q, search: A }),
    {
      ready: !!l,
      refreshDeps: [l, _, Q, A],
      onError: (T) => {
        s.error(n("settings.organizations.users.fetchFailed", { defaultValue: "Failed to fetch organization users" })), console.error("Failed to fetch organization users:", T);
      }
    }
  ), { data: H, loading: O } = w(
    () => rl({ current: 1, page_size: 1e3 }),
    {
      ready: u
    }
  ), { data: P, loading: Y } = w(
    () => dl({ organization_id: l, current: 1, page_size: 1e3 }),
    {
      ready: !!l
    }
  ), { loading: ee, run: k } = w(
    (T) => il({ id: l }, T),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.addSuccess", { defaultValue: "User added to organization successfully" })), r(!1), d.resetFields(), se();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.addFailed", { defaultValue: "Failed to add user to organization" }));
      }
    }
  ), { loading: b, run: v } = w(
    (T) => nl({ id: l, user_id: g.id }, T),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.updateRolesSuccess", { defaultValue: "User roles updated successfully" })), j(!1), m.resetFields(), C(null), se();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.updateRolesFailed", { defaultValue: "Failed to update user roles" }));
      }
    }
  ), { run: M } = w(
    (T) => ol({ id: l, user_id: T }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.removeSuccess", { defaultValue: "User removed from organization successfully" })), se();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.removeFailed", { defaultValue: "Failed to remove user from organization" }));
      }
    }
  ), J = () => {
    r(!0), d.resetFields();
  }, K = (T) => {
    var re;
    C(T), m.setFieldsValue({
      role_ids: ((re = T.organization_roles) == null ? void 0 : re.map((xe) => xe.id)) || []
    }), j(!0);
  }, oe = (T) => {
    t.confirm({
      title: n("settings.organizations.users.removeConfirm", { defaultValue: "Remove User" }),
      content: n("settings.organizations.users.removeConfirmContent", {
        defaultValue: `Are you sure you want to remove user "${T.full_name || T.username}" from this organization? This will also remove all their roles in this organization.`
      }),
      onOk: () => M(T.id)
    });
  }, he = () => {
    d.validateFields().then((T) => {
      k(T);
    });
  }, Ae = () => {
    m.validateFields().then((T) => {
      v(T);
    });
  }, Ee = ((_e = H == null ? void 0 : H.data) == null ? void 0 : _e.filter((T) => {
    var re;
    return !((re = W == null ? void 0 : W.data) != null && re.some((xe) => xe.id === T.id));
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
      render: (T, re) => {
        var xe;
        return /* @__PURE__ */ e.jsx(X, { wrap: !0, children: ((xe = re.organization_roles) == null ? void 0 : xe.map((Te) => /* @__PURE__ */ e.jsx(me, { children: Te.name }, Te.id))) || /* @__PURE__ */ e.jsx(me, { children: "No roles" }) });
      }
    },
    {
      title: i("actions", { defaultValue: "Actions" }),
      key: "actions",
      render: (T, re) => /* @__PURE__ */ e.jsx(
        Ke,
        {
          actions: [
            {
              key: "edit",
              label: n("settings.organizations.users.editRoles", { defaultValue: "Edit Roles" }),
              icon: /* @__PURE__ */ e.jsx(Be, {}),
              onClick: async () => K(re)
            },
            {
              key: "delete",
              label: n("settings.organizations.users.remove", { defaultValue: "Remove" }),
              icon: /* @__PURE__ */ e.jsx(qe, {}),
              danger: !0,
              onClick: async () => oe(re)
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
        title: /* @__PURE__ */ e.jsxs(X, { children: [
          /* @__PURE__ */ e.jsx(
            z,
            {
              icon: /* @__PURE__ */ e.jsx(wt, {}),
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
        extra: /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => {
          E(), se();
        }, children: i("refresh", { defaultValue: "Refresh" }) }),
        loading: B,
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
        extra: /* @__PURE__ */ e.jsx(z, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: J, children: n("settings.organizations.users.add", { defaultValue: "Add User" }) }),
        style: { marginTop: 16 },
        children: /* @__PURE__ */ e.jsxs(X, { direction: "vertical", style: { width: "100%" }, size: "middle", children: [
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
            Ue,
            {
              columns: Ce,
              dataSource: (W == null ? void 0 : W.data) || [],
              loading: ne,
              rowKey: "id",
              pagination: {
                current: _,
                pageSize: Q,
                total: (W == null ? void 0 : W.total) || 0,
                showSizeChanger: !0,
                showTotal: (T, [re, xe]) => i("pagination.total", {
                  defaultValue: "{{start}}-{{end}} of {{total}} items",
                  start: re,
                  end: xe,
                  total: T
                }),
                onChange: (T, re) => {
                  q(T), U(re);
                }
              }
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: n("settings.organizations.users.add", { defaultValue: "Add User" }),
        open: u,
        onOk: he,
        onCancel: () => {
          r(!1), d.resetFields();
        },
        confirmLoading: ee,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: d, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "user_id",
              label: n("settings.organizations.users.user", { defaultValue: "User" }),
              rules: [{ required: !0, message: n("settings.organizations.users.userRequired", { defaultValue: "Please select a user" }) }],
              children: /* @__PURE__ */ e.jsx(
                G,
                {
                  showSearch: !0,
                  placeholder: n("settings.organizations.users.selectUser", { defaultValue: "Select a user" }),
                  loading: O,
                  filterOption: (T, re) => ((re == null ? void 0 : re.label) ?? "").toLowerCase().includes(T.toLowerCase()),
                  options: Ee.map((T) => ({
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
                G,
                {
                  mode: "multiple",
                  placeholder: n("settings.organizations.users.selectRoles", { defaultValue: "Select roles (optional)" }),
                  loading: Y,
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
      be,
      {
        title: n("settings.organizations.users.editRoles", { defaultValue: "Edit Roles" }),
        open: p,
        onOk: Ae,
        onCancel: () => {
          j(!1), m.resetFields(), C(null);
        },
        confirmLoading: b,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: m, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: n("settings.organizations.users.user", { defaultValue: "User" }),
              children: /* @__PURE__ */ e.jsx(
                S,
                {
                  value: (g == null ? void 0 : g.full_name) || (g == null ? void 0 : g.username),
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
                G,
                {
                  mode: "multiple",
                  placeholder: n("settings.organizations.users.selectRoles", { defaultValue: "Select roles" }),
                  loading: Y,
                  options: ((Le = P == null ? void 0 : P.data) == null ? void 0 : Le.map((T) => ({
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
}, Ra = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kl
}, Symbol.toStringTag, { value: "Module" })), Wl = St(() => import("./markdown-viewer.js")), Jl = It(({ css: s }) => ({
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
})), { TextArea: Ut } = S, Gl = (s) => s.toLowerCase().endsWith(".md");
function ps(s) {
  return s.map((t) => {
    var a;
    return {
      key: t.path,
      title: t.name,
      isLeaf: !t.is_dir,
      icon: t.is_dir ? /* @__PURE__ */ e.jsx(ls, {}) : /* @__PURE__ */ e.jsx(as, {}),
      children: (a = t.children) != null && a.length ? ps(t.children) : void 0
    };
  });
}
function yt(s) {
  return s.includes("/") ? s.replace(/\/[^/]+$/, "") : "";
}
const Zl = () => {
  const { message: s, modal: t } = ye.useApp(), { styles: a } = Jl(), { id: l } = pt(), n = Me(), { t: i } = te("system"), [d, m] = x(null), [u, r] = x(null), [p, j] = x(!1), [g, C] = x(""), [A, $] = x(!1), [_, q] = x([]), [Q, U] = x(!1), [f, B] = x(!1), [E, W] = x(""), [ne] = o.useForm(), [se, H] = x(null), [O, P] = x(null), [Y, ee] = x(""), [k] = o.useForm(), { data: b } = w(
    () => l ? V.system.getSkill({ id: l }) : Promise.reject(new Error("No id")),
    { refreshDeps: [l], ready: !!l }
  ), { data: v, loading: M, refresh: J } = w(
    () => l ? V.system.listSkillFilesTree({ id: l }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [l],
      ready: !!l,
      onSuccess: (R) => {
        if (!d) {
          for (const D of R)
            if (!D.is_dir && D.name === "SKILL.md") {
              r(D.path), m(D.path), j(!1);
              return;
            }
          for (const D of R)
            if (!D.is_dir && D.name === "SKILLS.md") {
              r(D.path), m(D.path), j(!1);
              return;
            }
        }
      }
    }
  ), K = !!(b != null && b.is_preset), oe = ge(() => ps(v || []), [v]), he = p && u ? u : d ? yt(d) : "", { loading: Ae } = w(() => !l || !d ? Promise.reject(new Error("No id or selected file")) : V.system.getSkillFile({ id: l, path: d || "" }), {
    refreshDeps: [l, d],
    ready: !!l && !!d,
    onSuccess: (R) => {
      C(R.data);
    },
    onBefore: () => {
      C("");
    },
    onError: () => s.error(i("settings.skills.editor.failedToLoadFile", { defaultValue: "Failed to load file" }))
  }), Ee = () => {
    !l || !d || K || V.system.putSkillFile({ id: l, path: d }, g).then(() => {
      s.success(i("settings.skills.editor.saved", { defaultValue: "Saved" })), $(!1);
    }).catch(() => s.error(i("settings.skills.editor.failedToSave", { defaultValue: "Failed to save" })));
  }, Ce = (R, D) => {
    const de = String(D.node.key), L = !D.node.isLeaf;
    r(de), j(L), D.node.isLeaf ? m(de) : m(null);
  }, _e = (R) => {
    R.event.preventDefault(), H({
      path: String(R.node.key),
      isDir: !R.node.isLeaf,
      x: R.event.clientX,
      y: R.event.clientY
    });
  }, Se = we(() => H(null), []), Le = we(
    (R) => {
      if (!l || !se || K) return;
      const { path: D, isDir: de } = se;
      switch (Se(), R) {
        case "open":
          m(D), r(D), j(!1);
          break;
        case "rename": {
          const L = D.includes("/") ? D.split("/").pop() : D;
          P({ path: D, isDir: de }), ee(L), setTimeout(() => k.setFieldsValue({ name: L }), 0);
          break;
        }
        case "delete":
          t.confirm({
            title: i("settings.skills.editor.deleteConfirm", { defaultValue: "Delete?" }),
            content: de ? i("settings.skills.editor.deleteConfirmContentDir", { path: D, defaultValue: `Delete ${D}? This will remove the folder and all its contents.` }) : i("settings.skills.editor.deleteConfirmContent", { path: D, defaultValue: `Delete ${D}?` }),
            onOk: () => V.system.deleteSkillPath({ id: l, path: D }).then(() => {
              s.success(i("settings.skills.editor.deleted", { defaultValue: "Deleted" })), d === D && (m(null), C("")), u === D && (r(null), j(!1)), J();
            }).catch(() => s.error(i("settings.skills.editor.failedToDelete", { defaultValue: "Failed to delete" })))
          });
          break;
        case "newFile":
          r(D), j(de), U(!0);
          break;
        case "newDir":
          r(D), j(de), B(!0);
          break;
      }
    },
    [l, se, Se, J, d, u, k, i, K]
  ), T = () => {
    if (!l || !O || K) return;
    const R = (k.getFieldValue("name") ?? Y).trim();
    if (!R) {
      s.error(i("settings.skills.editor.nameRequired", { defaultValue: "Name is required" }));
      return;
    }
    if (!O.isDir && !/\.(md|txt)$/i.test(R)) {
      s.error(i("settings.skills.editor.fileNameExtension", { defaultValue: "File name must end with .md or .txt" }));
      return;
    }
    const D = yt(O.path), de = D ? `${D}/${R}` : R;
    if (de === O.path) {
      P(null);
      return;
    }
    V.system.moveSkillPath({ id: l }, { from_path: O.path, to_path: de }).then(() => {
      s.success(i("settings.skills.editor.renamed", { defaultValue: "Renamed" })), d === O.path && m(de), u === O.path && r(de), P(null), J();
    }).catch(() => s.error(i("settings.skills.editor.failedToRename", { defaultValue: "Failed to rename" })));
  }, re = (R) => {
    if (!l || K) return;
    const D = String(R.dragNode.key), de = String(R.dragNode.title);
    let L;
    if (R.dropToGap) {
      const I = yt(String(R.node.key));
      L = I ? `${I}/${de}` : de;
    } else
      L = `${R.node.key}/${de}`;
    L !== D && V.system.moveSkillPath({ id: l }, { from_path: D, to_path: L }).then(() => {
      s.success(i("settings.skills.editor.moved", { defaultValue: "Moved" })), d === D && m(L), u === D && r(L), J();
    }).catch(() => s.error(i("settings.skills.editor.failedToMove", { defaultValue: "Failed to move" })));
  }, xe = () => {
    const R = E.trim();
    if (!R || !l || K) return;
    const D = he ? `${he}/${R}` : R;
    if (!/\.(md|txt)$/i.test(R)) {
      s.error(i("settings.skills.editor.onlyMdTxtAllowed", { defaultValue: "Only .md and .txt files are allowed" }));
      return;
    }
    V.system.putSkillFile({ id: l, path: D }, "").then(() => {
      s.success(i("settings.skills.editor.fileCreated", { defaultValue: "File created" })), U(!1), W(""), J(), m(D), C("");
    }).catch(() => s.error(i("settings.skills.editor.failedToCreateFile", { defaultValue: "Failed to create file" })));
  }, Te = () => {
    var de;
    const R = (de = ne.getFieldValue("name")) == null ? void 0 : de.trim();
    if (!R || !l || K) return;
    const D = he ? `${he}/${R}` : R;
    V.system.createSkillDir({ id: l }, { path: D }).then(() => {
      s.success(i("settings.skills.editor.folderCreated", { defaultValue: "Folder created" })), B(!1), ne.resetFields(), J();
    }).catch(() => s.error(i("settings.skills.editor.failedToCreateFolder", { defaultValue: "Failed to create folder" })));
  }, Ne = () => {
    const R = u || d;
    !l || !R || K || t.confirm({
      title: i("settings.skills.editor.deleteConfirm", { defaultValue: "Delete?" }),
      content: i("settings.skills.editor.deleteConfirmContent", { path: R, defaultValue: `Delete ${R}?` }),
      onOk: () => V.system.deleteSkillPath({ id: l, path: R }).then(() => {
        s.success(i("settings.skills.editor.deleted", { defaultValue: "Deleted" })), d === R && (m(null), C("")), u === R && (r(null), j(!1)), J();
      }).catch(() => s.error(i("settings.skills.editor.failedToDelete", { defaultValue: "Failed to delete" })))
    });
  };
  return l ? /* @__PURE__ */ e.jsxs(
    ue,
    {
      title: (b == null ? void 0 : b.name) ?? i("settings.skills.editor.skill", { defaultValue: "Skill" }),
      extra: /* @__PURE__ */ e.jsx(z, { type: "link", onClick: () => n("/system/settings#skills"), children: i("settings.skills.editor.backToSkills", { defaultValue: "Back to Skills" }) }),
      style: { height: "100%", display: "flex", flexDirection: "column", minHeight: "calc(100vh - 160px)" },
      styles: {
        body: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }
      },
      children: [
        K ? /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsxs(X, { style: { marginBottom: 8, flexShrink: 0 }, children: [
              /* @__PURE__ */ e.jsx(z, { size: "small", icon: /* @__PURE__ */ e.jsx(He, {}), disabled: K, onClick: () => U(!0), children: i("settings.skills.editor.file", { defaultValue: "File" }) }),
              /* @__PURE__ */ e.jsx(z, { size: "small", icon: /* @__PURE__ */ e.jsx(ls, {}), disabled: K, onClick: () => B(!0), children: i("settings.skills.editor.folder", { defaultValue: "Folder" }) })
            ] }),
            M ? /* @__PURE__ */ e.jsx("div", { children: i("settings.skills.editor.loading", { defaultValue: "Loading..." }) }) : /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, overflow: "auto" }, children: /* @__PURE__ */ e.jsx(
              _s,
              {
                showIcon: !0,
                blockNode: !0,
                draggable: !K,
                expandedKeys: _,
                onExpand: (R) => q(R),
                selectedKeys: u ? [u] : [],
                onSelect: Ce,
                onRightClick: K ? void 0 : _e,
                onDrop: re,
                className: a.fileTree,
                treeData: oe
              }
            ) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
            d && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs(X, { style: { marginBottom: 8, flexShrink: 0 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: d }),
                /* @__PURE__ */ e.jsx(z, { type: "primary", icon: /* @__PURE__ */ e.jsx(Ye, {}), disabled: K || !A, onClick: Ee, children: i("settings.skills.editor.save", { defaultValue: "Save" }) }),
                /* @__PURE__ */ e.jsx(z, { danger: !0, icon: /* @__PURE__ */ e.jsx(qe, {}), disabled: K, onClick: Ne, children: i("settings.skills.editor.delete", { defaultValue: "Delete" }) })
              ] }),
              /* @__PURE__ */ e.jsx(ve, { spinning: Ae, wrapperClassName: ul(a.editorSpin, "ez-editor-spin"), children: Gl(d) ? /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minHeight: 0, minWidth: 0, display: "flex", gap: 16 }, children: [
                /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, minWidth: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ e.jsx(
                  Ut,
                  {
                    value: g,
                    readOnly: K,
                    onChange: (R) => {
                      C(R.target.value), $(!0);
                    },
                    style: { flex: 1, minHeight: 0, fontFamily: "monospace", resize: "none" },
                    spellCheck: !1
                  }
                ) }),
                /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, minWidth: 0, overflow: "auto", border: "1px solid #d9d9d9", borderRadius: 8, padding: 12 }, children: /* @__PURE__ */ e.jsx(_t, { fallback: /* @__PURE__ */ e.jsx(Ct, {}), children: /* @__PURE__ */ e.jsx(Wl, { content: ds(g) }) }) })
              ] }) : /* @__PURE__ */ e.jsx(
                Ut,
                {
                  value: g,
                  readOnly: K,
                  onChange: (R) => {
                    C(R.target.value), $(!0);
                  },
                  style: { flex: 1, minHeight: 0, fontFamily: "monospace", resize: "none" },
                  spellCheck: !1
                }
              ) })
            ] }),
            !d && /* @__PURE__ */ e.jsx("div", { style: { color: "#999" }, children: i("settings.skills.editor.selectFileToEdit", { defaultValue: "Select a file to edit" }) })
          ] })
        ] }),
        se && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              style: { position: "fixed", inset: 0, zIndex: 999 },
              onClick: Se,
              onContextMenu: (R) => R.preventDefault(),
              "aria-hidden": !0
            }
          ),
          /* @__PURE__ */ e.jsx("div", { style: { position: "fixed", left: se.x, top: se.y, zIndex: 1e3 }, children: /* @__PURE__ */ e.jsx(
            Ss,
            {
              selectable: !1,
              items: [
                ...se.isDir ? [] : [{ key: "open", icon: /* @__PURE__ */ e.jsx(as, {}), label: i("settings.skills.editor.open", { defaultValue: "Open" }) }],
                { key: "rename", icon: /* @__PURE__ */ e.jsx(Be, {}), label: i("settings.skills.editor.rename", { defaultValue: "Rename" }) },
                { key: "delete", icon: /* @__PURE__ */ e.jsx(qe, {}), label: i("settings.skills.editor.delete", { defaultValue: "Delete" }), danger: !0 },
                { key: "newFile", icon: /* @__PURE__ */ e.jsx(Ns, {}), label: i("settings.skills.editor.newFile", { defaultValue: "New file" }) },
                { key: "newDir", icon: /* @__PURE__ */ e.jsx(Ms, {}), label: i("settings.skills.editor.newFolder", { defaultValue: "New folder" }) }
              ],
              onClick: ({ key: R }) => Le(R)
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsx(be, { getContainer: ".site-layout", title: i("settings.skills.editor.newFileTitle", { defaultValue: "New file" }), open: Q, onOk: xe, onCancel: () => {
          U(!1), W("");
        }, okText: i("settings.skills.editor.create", { defaultValue: "Create" }), children: /* @__PURE__ */ e.jsx(S, { placeholder: i("settings.skills.editor.placeholderNewFile", { defaultValue: "filename.md or filename.txt" }), value: E, onChange: (R) => W(R.target.value) }) }),
        /* @__PURE__ */ e.jsx(be, { getContainer: ".site-layout", title: i("settings.skills.editor.newFolderTitle", { defaultValue: "New folder" }), open: f, onOk: () => ne.validateFields().then(Te), onCancel: () => B(!1), okText: i("settings.skills.editor.create", { defaultValue: "Create" }), children: /* @__PURE__ */ e.jsx(o, { form: ne, layout: "vertical", children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: i("settings.skills.editor.folderName", { defaultValue: "Folder name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(S, { placeholder: i("settings.skills.editor.placeholderFolder", { defaultValue: "folder-name" }) }) }) }) }),
        /* @__PURE__ */ e.jsx(
          be,
          {
            title: i("settings.skills.editor.renameTitle", { defaultValue: "Rename" }),
            open: !!O,
            onOk: T,
            onCancel: () => P(null),
            okText: i("settings.skills.editor.rename", { defaultValue: "Rename" }),
            destroyOnHidden: !0,
            getContainer: ".site-layout",
            children: /* @__PURE__ */ e.jsx(o, { form: k, layout: "vertical", onValuesChange: (R, D) => ee(D.name ?? ""), children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: O != null && O.isDir ? i("settings.skills.editor.folderName", { defaultValue: "Folder name" }) : i("settings.skills.editor.fileName", { defaultValue: "File name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(
              S,
              {
                placeholder: O != null && O.isDir ? i("settings.skills.editor.placeholderFolder", { defaultValue: "folder-name" }) : i("settings.skills.editor.placeholderFileName", { defaultValue: "name.md" }),
                onPressEnter: () => T()
              }
            ) }) })
          }
        )
      ]
    }
  ) : null;
}, Pa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zl
}, Symbol.toStringTag, { value: "Module" })), Xl = St(() => import("./markdown-viewer.js")), Ql = () => {
  const { message: s } = ye.useApp(), { id: t } = pt(), a = Me(), { t: l } = te("system"), { data: n, loading: i } = w(
    () => t ? V.system.getSkill({ id: t }) : Promise.reject(new Error("No id")),
    { refreshDeps: [t], ready: !!t }
  ), { data: d, loading: m, mutate: u } = w(
    () => t ? V.system.previewSkill({ id: t }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [t],
      ready: !!t,
      onError: () => s.error(l("settings.skills.previewFailed", { defaultValue: "Failed to load preview" })),
      onBefore: () => u()
    }
  ), r = ge(() => d == null ? void 0 : d.map((j) => ({
    key: j.file_name,
    label: j.file_name,
    children: /* @__PURE__ */ e.jsx(_t, { fallback: /* @__PURE__ */ e.jsx(Ct, {}), children: /* @__PURE__ */ e.jsx(Xl, { content: ds(j.content) }) })
  })), [d]);
  if (!t) return null;
  const p = i || m;
  return /* @__PURE__ */ e.jsx(ve, { spinning: p, children: /* @__PURE__ */ e.jsx(
    ue,
    {
      title: (n == null ? void 0 : n.name) ?? l("settings.skills.editor.previewTitle", { defaultValue: "Skill Preview" }),
      extra: /* @__PURE__ */ e.jsx(z, { type: "link", onClick: () => a("/system/settings#skills"), children: l("settings.skills.editor.backToSkills", { defaultValue: "Back to Skills" }) }),
      tabList: r
    }
  ) });
}, Na = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ql
}, Symbol.toStringTag, { value: "Module" })), { Text: ke, Title: Yl } = Ie, kt = ["agent", "llm", "tool"], qt = {
  llm_request: { color: "blue", icon: /* @__PURE__ */ e.jsx(Ks, {}) },
  llm_response: { color: "green", icon: /* @__PURE__ */ e.jsx(Hs, {}) },
  token_usage: { color: "purple", icon: /* @__PURE__ */ e.jsx(Bs, {}) },
  tool_call: { color: "orange", icon: /* @__PURE__ */ e.jsx(bt, {}) },
  tool_result: { color: "cyan", icon: /* @__PURE__ */ e.jsx(rt, {}) },
  error: { color: "red", icon: /* @__PURE__ */ e.jsx($s, {}) },
  summary: { color: "geekblue", icon: /* @__PURE__ */ e.jsx(rt, {}) }
}, $t = {
  agent: "#1677ff",
  llm: "#52c41a",
  tool: "#fa8c16"
}, ea = {
  llm_request: "#1677ff",
  llm_response: "#52c41a",
  tool_call: "#fa8c16",
  tool_result: "#13c2c2",
  token_usage: "#722ed1",
  error: "#ff4d4f",
  summary: "#2f54eb"
}, fs = It(({ css: s }) => ({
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
})), gs = It(({ token: s, css: t }) => ({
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
function hs(s) {
  const { parsed: t, isJSON: a } = tt(s);
  return a && typeof t == "object" && t !== null ? { text: s, value: t } : { text: s };
}
function Bt(s) {
  if (typeof s == "string") return { text: s };
  const t = JSON.stringify(s, null, 2);
  return typeof s == "object" && s !== null ? { text: t, value: s } : { text: t };
}
function ta(s) {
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
      const { raw_request: d, raw_response: m, ...u } = i;
      l.display = { text: JSON.stringify(u, null, 2), value: u }, d !== void 0 && a && (a.rawRequest = Bt(d)), m !== void 0 && (l.rawResponse = Bt(m));
    }
    a = null;
  }
  return t;
}
const st = ({ children: s, fallback: t }) => {
  const [a, l] = x(!1);
  return De(() => {
    let n = 0;
    const i = window.requestAnimationFrame(() => {
      n = window.requestAnimationFrame(() => l(!0));
    });
    return () => {
      window.cancelAnimationFrame(i), window.cancelAnimationFrame(n);
    };
  }, []), a ? /* @__PURE__ */ e.jsx(e.Fragment, { children: s }) : /* @__PURE__ */ e.jsx(e.Fragment, { children: t ?? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: "16px 0" }, children: /* @__PURE__ */ e.jsx(ve, { size: "small" }) }) });
}, Re = ({
  payload: s,
  maxHeight: t
}) => {
  const [a, l] = x("raw"), n = /* @__PURE__ */ e.jsx(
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
      mt,
      {
        size: "small",
        value: a,
        onChange: (i) => l(i),
        options: [
          { value: "raw", icon: /* @__PURE__ */ e.jsx(ns, {}), title: "Raw" },
          { value: "json", icon: /* @__PURE__ */ e.jsx(os, {}), title: "JSON" }
        ]
      }
    ) }),
    a === "json" ? /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(
      ut,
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
function sa(s) {
  return s.cache_read_tokens != null || s.cache_write_tokens != null;
}
function xs(s, t) {
  return s <= 0 || t <= 0 ? 0 : Math.min(100, Math.round(t / s * 1e3) / 10);
}
function la(s) {
  if (!s || s.total_tokens == null) return "";
  const t = s.total_tokens.toLocaleString();
  return s.cache_read_tokens == null || s.prompt_tokens <= 0 || s.cache_read_tokens <= 0 ? ` · ${t}` : ` · ${t} · cache ${xs(s.prompt_tokens, s.cache_read_tokens)}%`;
}
const jt = "#ff4d4f";
function ys(s, t) {
  if (!t || !s) return !1;
  if (typeof s.ok == "boolean") return !s.ok;
  const a = (s.result || "").trim();
  return a ? !!(a === "tool call failed" || /^unknown tool:/i.test(a) || /^tool .+ failed:/i.test(a)) : !1;
}
const aa = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const { styles: l } = gs();
  if (!s.isJSON)
    return /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
  const n = s.parsed, i = sa(n), d = n.cache_read_tokens ?? 0, m = n.cache_write_tokens ?? 0, u = xs(n.prompt_tokens, d), r = [
    { key: "prompt", label: t("trace.promptTokens", { defaultValue: "Prompt Tokens" }), value: n.prompt_tokens },
    { key: "completion", label: t("trace.completionTokens", { defaultValue: "Completion Tokens" }), value: n.completion_tokens },
    { key: "total", label: t("trace.totalTokens", { defaultValue: "Total Tokens" }), value: n.total_tokens },
    { key: "active", label: t("trace.activeTokens", { defaultValue: "Active Tokens" }), value: n.active_tokens }
  ];
  return /* @__PURE__ */ e.jsxs("div", { className: l.tokenPanel, style: { maxHeight: a }, children: [
    /* @__PURE__ */ e.jsx("div", { className: l.tokenGrid, children: r.map((p) => p.value !== void 0 ? /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(nt, { title: p.label, value: p.value, groupSeparator: "," }) }, p.key) : null) }),
    i && /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsxs("div", { className: l.tokenGrid, children: [
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          nt,
          {
            title: t("trace.cacheReadTokens", { defaultValue: "Cache read" }),
            value: d,
            groupSeparator: ","
          }
        ) }),
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          nt,
          {
            title: t("trace.cacheWriteTokens", { defaultValue: "Cache write" }),
            value: m,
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
        Cs,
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
}, ia = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const l = s.isJSON ? s.parsed : null, n = ge(
    () => l != null && l.arguments ? hs(l.arguments) : null,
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
      /* @__PURE__ */ e.jsx(Re, { payload: n, maxHeight: a })
    ] })
  ] }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
}, na = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const l = s.isJSON ? s.parsed : null, n = ge(
    () => l != null && l.result ? hs(l.result) : null,
    [l]
  );
  if (!l)
    return /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
  const i = ys(l, !0);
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
      /* @__PURE__ */ e.jsx(Re, { payload: n, maxHeight: a })
    ] })
  ] });
}, ct = { verticalAlign: "-2px" }, oa = ({ entry: s, t, maxHeight: a }) => {
  const [l, n] = x("request"), { styles: i } = fs({ isRaw: l === "raw" });
  return s.rawRequest ? /* @__PURE__ */ e.jsxs("div", { className: i.rawToggleWrap, children: [
    /* @__PURE__ */ e.jsx("div", { className: i.rawToggleHeader, children: /* @__PURE__ */ e.jsx(
      mt,
      {
        size: "small",
        value: l,
        onChange: (d) => n(d),
        options: [
          {
            value: "request",
            icon: /* @__PURE__ */ e.jsx(Jt, { style: ct }),
            title: t("trace.request", { defaultValue: "Request" })
          },
          {
            value: "raw",
            icon: /* @__PURE__ */ e.jsx(Gt, { style: ct }),
            title: t("trace.rawRequest", { defaultValue: "Raw Request" })
          }
        ]
      }
    ) }),
    l === "raw" ? /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(Re, { payload: s.rawRequest, maxHeight: a }) }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a })
  ] }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
}, ra = ({ entry: s, t, maxHeight: a }) => {
  const [l, n] = x("response"), { styles: i } = fs({ isRaw: l === "raw" });
  return s.rawResponse ? /* @__PURE__ */ e.jsxs("div", { className: i.rawToggleWrap, children: [
    /* @__PURE__ */ e.jsx("div", { className: i.rawToggleHeader, children: /* @__PURE__ */ e.jsx(
      mt,
      {
        size: "small",
        value: l,
        onChange: (d) => n(d),
        options: [
          {
            value: "response",
            icon: /* @__PURE__ */ e.jsx(Jt, { style: ct }),
            title: t("trace.response", { defaultValue: "Response" })
          },
          {
            value: "raw",
            icon: /* @__PURE__ */ e.jsx(Gt, { style: ct }),
            title: t("trace.rawResponse", { defaultValue: "Raw Response" })
          }
        ]
      }
    ) }),
    l === "raw" ? /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(Re, { payload: s.rawResponse, maxHeight: a }) }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a })
  ] }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
}, Ht = ({ entry: s, t, maxHeight: a }) => {
  const { event: l } = s;
  switch (l.event_type) {
    case "llm_request":
      return /* @__PURE__ */ e.jsx(oa, { entry: s, t, maxHeight: a });
    case "llm_response":
      return /* @__PURE__ */ e.jsx(ra, { entry: s, t, maxHeight: a });
    case "token_usage":
      return /* @__PURE__ */ e.jsx(aa, { entry: s, t, maxHeight: a });
    case "tool_call":
      return /* @__PURE__ */ e.jsx(ia, { entry: s, t, maxHeight: a });
    case "tool_result":
      return /* @__PURE__ */ e.jsx(na, { entry: s, t, maxHeight: a });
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
      return /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
  }
};
function Kt(s) {
  return kt.indexOf(s);
}
function Wt(s, t) {
  return s > 0 ? ` (${t("trace.durationMs", {
    ms: s,
    defaultValue: `${s}ms`
  })})` : "";
}
function da(s, t) {
  const a = /* @__PURE__ */ new Map();
  for (const n of s) {
    if (n.event.event_type !== "tool_call" || !n.isJSON) continue;
    const i = n.parsed;
    i.tool_call_id && i.tool && a.set(i.tool_call_id, i.tool);
  }
  const l = t("trace.failed", { defaultValue: "Failed" });
  return s.map((n, i) => {
    const { event: d } = n, m = t(`trace.eventTypes.${d.event_type}`, {
      defaultValue: d.event_type
    }), u = ea[d.event_type] || "#8c8c8c";
    switch (d.event_type) {
      case "llm_request":
        return {
          id: d.id,
          entry: n,
          from: "agent",
          to: "llm",
          label: m,
          kind: "call",
          color: u
        };
      case "llm_response":
        return {
          id: d.id,
          entry: n,
          from: "llm",
          to: "agent",
          label: `${m}${Wt(d.duration_ms, t)}`,
          kind: "return",
          color: u
        };
      case "tool_call": {
        const r = n.isJSON ? n.parsed : null, p = (r == null ? void 0 : r.tool) || m;
        return {
          id: d.id,
          entry: n,
          from: "agent",
          to: "tool",
          label: p,
          kind: "call",
          color: u
        };
      }
      case "tool_result": {
        const r = n.isJSON ? n.parsed : null, p = ys(r, n.isJSON), j = (r == null ? void 0 : r.tool_call_id) && a.get(r.tool_call_id) || "", g = j ? `${m}: ${j}` : m;
        return {
          id: d.id,
          entry: n,
          from: "tool",
          to: "agent",
          label: p ? `${g} · ${l}` : g,
          kind: "return",
          color: p ? jt : u,
          failed: p
        };
      }
      case "summary":
        return {
          id: d.id,
          entry: n,
          from: "agent",
          to: "llm",
          label: m,
          kind: "call",
          color: u
        };
      case "token_usage": {
        const r = n.isJSON ? n.parsed : null, p = la(r);
        return {
          id: d.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: `${m}${p}`,
          kind: "note",
          color: u
        };
      }
      case "error": {
        const r = i > 0 ? s[i - 1].event : void 0, p = (r == null ? void 0 : r.event_type) === "llm_request", j = `${m}${Wt(d.duration_ms, t)} · ${l}`;
        return p ? {
          id: d.id,
          entry: n,
          from: "llm",
          to: "agent",
          label: j,
          kind: "return",
          color: jt,
          failed: !0
        } : {
          id: d.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: j,
          kind: "note",
          color: jt,
          failed: !0
        };
      }
      default:
        return {
          id: d.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: m,
          kind: "note",
          color: u
        };
    }
  });
}
const ua = ({ from: s, to: t, label: a, color: l, kind: n, failed: i, styles: d, cx: m }) => {
  const u = Kt(s), r = Kt(t), p = (Math.min(u, r) + 0.5) * (100 / 3), j = (Math.max(u, r) + 0.5) * (100 / 3), g = j - p, C = r > u, A = n === "return";
  return /* @__PURE__ */ e.jsxs("div", { className: d.arrowTrack, children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: d.arrowLine,
        style: {
          left: `${p}%`,
          width: `${g}%`,
          borderTopColor: l,
          borderTopStyle: A ? "dashed" : "solid"
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: d.arrowHead,
        style: C ? {
          left: `calc(${j}% - 2px)`,
          borderLeft: `8px solid ${l}`
        } : {
          left: `calc(${p}% - 6px)`,
          borderRight: `8px solid ${l}`
        }
      }
    ),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: m(d.arrowLabel, i && d.arrowLabelFailed),
        style: { color: l, borderColor: l },
        title: a,
        children: [
          i && /* @__PURE__ */ e.jsx(is, { className: d.failIcon }),
          /* @__PURE__ */ e.jsx("span", { children: a })
        ]
      }
    )
  ] });
}, ca = ({ entries: s, t, selectedId: a, onSelect: l }) => {
  const { styles: n, cx: i } = gs(), d = ge(
    () => da(s, t),
    [s, t]
  ), m = (u) => t(`trace.actors.${u}`, {
    defaultValue: u === "agent" ? "Agent" : u === "llm" ? "LLM" : "Tool"
  });
  return d.length === 0 ? /* @__PURE__ */ e.jsx(
    Ze,
    {
      description: t("trace.noEvents", {
        defaultValue: "No trace events found for this trace ID"
      })
    }
  ) : /* @__PURE__ */ e.jsx("div", { className: n.sequenceWrap, children: /* @__PURE__ */ e.jsxs("div", { className: n.sequenceInner, children: [
    /* @__PURE__ */ e.jsx("div", { className: n.actorHeader, children: kt.map((u) => /* @__PURE__ */ e.jsx(
      "div",
      {
        className: n.actorBox,
        style: { borderColor: $t[u], color: $t[u] },
        children: m(u)
      },
      u
    )) }),
    /* @__PURE__ */ e.jsxs("div", { className: n.messageList, children: [
      /* @__PURE__ */ e.jsx("div", { className: n.lifelineBg, children: kt.map((u) => /* @__PURE__ */ e.jsx("div", { className: n.lifeline }, u)) }),
      d.map((u) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          role: "button",
          tabIndex: 0,
          className: i(
            n.messageRow,
            a === u.id && n.messageRowActive
          ),
          onClick: () => l(u.entry),
          onKeyDown: (r) => {
            (r.key === "Enter" || r.key === " ") && (r.preventDefault(), l(u.entry));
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
                  u.failed && /* @__PURE__ */ e.jsx(is, { className: n.failIcon }),
                  /* @__PURE__ */ e.jsx("span", { children: u.label })
                ]
              }
            ) : /* @__PURE__ */ e.jsx(
              ua,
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
}, ma = () => {
  const { message: s, modal: t } = ye.useApp(), { t: a } = te("ai"), l = Me(), [n, i] = cs(), [d, m] = x(""), [u, r] = x(""), [p, j] = x("sequence"), [g, C] = x(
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
  }), q = (A == null ? void 0 : A.enabled) ?? !1, { loading: Q, run: U } = w(
    (b) => V.ai.toggleAiTrace({ enabled: b }),
    {
      manual: !0,
      onSuccess: (b, [v]) => {
        s.success(
          v ? a("trace.enableSuccess", {
            defaultValue: "AI debug tracing enabled"
          }) : a("trace.disableSuccess", {
            defaultValue: "AI debug tracing disabled"
          })
        ), _(), v || r("");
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
    loading: B,
    run: E
  } = w(
    (b) => V.ai.getAiTraceEvents({ trace_id: b }),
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
  ), W = we(
    (b) => {
      r(b), C(null), E(b);
    },
    [E]
  ), ne = Fs(!1);
  De(() => {
    var M, J;
    if (ne.current) return;
    ne.current = !0;
    const b = (M = n.get("trace_id")) == null ? void 0 : M.trim();
    b && (m(b), W(b));
    const v = (J = n.get("view")) == null ? void 0 : J.trim();
    v && j(v);
  }, [n, W, j]);
  const se = we(() => {
    const b = d.trim();
    b && (i(
      (v) => {
        const M = new URLSearchParams(v);
        return M.set("trace_id", b), M;
      },
      { replace: !0 }
    ), W(b));
  }, [d, W, i]), H = we(
    (b) => {
      const v = b ? a("trace.enableConfirm", {
        defaultValue: "Enable AI debug tracing? This will record detailed AI interaction data."
      }) : a("trace.disableConfirm", {
        defaultValue: "Disable AI debug tracing? All stored trace data will be deleted."
      });
      t.confirm({
        title: b ? a("trace.debugEnabled", { defaultValue: "AI Debug Enabled" }) : a("trace.debugDisabled", { defaultValue: "AI Debug Disabled" }),
        content: v,
        onOk: () => U(b)
      });
    },
    [a, U, t]
  ), O = we(async () => {
    if (u)
      try {
        const b = await fetch(
          `/api/ai/trace/events/download?trace_id=${encodeURIComponent(u)}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
          }
        );
        if (!b.ok) throw new Error("download failed");
        const v = await b.blob(), M = window.URL.createObjectURL(v), J = document.createElement("a");
        J.href = M, J.download = `ai-trace-${u}.json`, document.body.appendChild(J), J.click(), window.URL.revokeObjectURL(M), document.body.removeChild(J);
      } catch {
        s.error(
          a("trace.downloadFailed", {
            defaultValue: "Failed to download trace data"
          })
        );
      }
  }, [u, a]), P = ge(() => f ?? [], [f]), Y = ge(() => ta(P), [P]);
  De(() => {
    C(null);
  }, [u, p]);
  const ee = ge(
    () => Y.map((b) => {
      const { event: v } = b, M = qt[v.event_type] || {
        color: "gray",
        icon: /* @__PURE__ */ e.jsx(rt, {})
      }, J = a(`trace.eventTypes.${v.event_type}`, {
        defaultValue: v.event_type
      });
      return {
        key: v.id,
        dot: M.icon,
        color: M.color,
        children: /* @__PURE__ */ e.jsx(
          Zt,
          {
            size: "small",
            defaultActiveKey: [v.id],
            items: [
              {
                key: v.id,
                label: /* @__PURE__ */ e.jsxs(X, { size: "middle", children: [
                  /* @__PURE__ */ e.jsx(me, { color: M.color, children: J }),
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
                children: /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(Ht, { entry: b, t: a, maxHeight: 400 }) })
              }
            ]
          }
        )
      };
    }),
    [Y, a]
  ), k = g ? qt[g.event.event_type] : null;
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
          /* @__PURE__ */ e.jsxs(X, { children: [
            /* @__PURE__ */ e.jsx(
              z,
              {
                icon: /* @__PURE__ */ e.jsx(wt, {}),
                onClick: () => l("/system/settings#ai-models"),
                children: a("trace.back", { defaultValue: "Back" })
              }
            ),
            /* @__PURE__ */ e.jsx(Yl, { level: 4, style: { margin: 0 }, children: a("trace.title", { defaultValue: "AI Trace Viewer" }) })
          ] }),
          /* @__PURE__ */ e.jsxs(X, { children: [
            /* @__PURE__ */ e.jsx(ke, { children: q ? a("trace.debugEnabled", {
              defaultValue: "AI Debug Enabled"
            }) : a("trace.debugDisabled", {
              defaultValue: "AI Debug Disabled"
            }) }),
            /* @__PURE__ */ e.jsx(
              pe,
              {
                checked: q,
                loading: $ || Q,
                onChange: H
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(X.Compact, { style: { width: "100%" }, children: [
      /* @__PURE__ */ e.jsx(
        S,
        {
          placeholder: a("trace.traceIdPlaceholder", {
            defaultValue: "Enter trace ID to search"
          }),
          value: d,
          onChange: (b) => m(b.target.value),
          onPressEnter: se,
          prefix: /* @__PURE__ */ e.jsx(Ds, {}),
          allowClear: !0
        }
      ),
      /* @__PURE__ */ e.jsx(z, { type: "primary", onClick: se, loading: B, children: a("trace.search", { defaultValue: "Search" }) }),
      u && P.length > 0 && /* @__PURE__ */ e.jsx(z, { icon: /* @__PURE__ */ e.jsx(Us, {}), onClick: O, children: a("trace.download", { defaultValue: "Download" }) })
    ] }) }),
    B ? /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40 }, children: /* @__PURE__ */ e.jsx(ve, { size: "large" }) }) }) : u && P.length === 0 ? /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      Ze,
      {
        description: a("trace.noEvents", {
          defaultValue: "No trace events found for this trace ID"
        })
      }
    ) }) : P.length > 0 ? /* @__PURE__ */ e.jsx(
      ue,
      {
        title: /* @__PURE__ */ e.jsx(
          mt,
          {
            value: p,
            onChange: (b) => {
              j(b), i(
                (v) => {
                  const M = new URLSearchParams(v);
                  return M.set("view", b), M;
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
                icon: /* @__PURE__ */ e.jsx(qs, {})
              },
              {
                label: a("trace.viewTimeline", {
                  defaultValue: "Timeline"
                }),
                value: "timeline",
                icon: /* @__PURE__ */ e.jsx(ss, {})
              }
            ]
          }
        ),
        children: p === "sequence" ? /* @__PURE__ */ e.jsx(
          ca,
          {
            entries: Y,
            t: a,
            selectedId: g == null ? void 0 : g.event.id,
            onSelect: C
          }
        ) : /* @__PURE__ */ e.jsx(ws, { items: ee })
      }
    ) : null,
    /* @__PURE__ */ e.jsx(
      Xt,
      {
        title: g ? /* @__PURE__ */ e.jsxs(X, { children: [
          /* @__PURE__ */ e.jsx(me, { color: (k == null ? void 0 : k.color) || "default", children: a(`trace.eventTypes.${g.event.event_type}`, {
            defaultValue: g.event.event_type
          }) }),
          /* @__PURE__ */ e.jsxs(ke, { type: "secondary", children: [
            "#",
            g.event.step_order
          ] }),
          g.event.duration_ms > 0 && /* @__PURE__ */ e.jsxs(ke, { type: "secondary", children: [
            a("trace.duration", { defaultValue: "Duration" }),
            ":",
            " ",
            g.event.duration_ms,
            "ms"
          ] })
        ] }) : null,
        open: p === "sequence" && !!g,
        onClose: () => C(null),
        width: 800,
        getContainer: ".site-layout",
        styles: {
          body: { paddingRight: 0 },
          wrapper: { maxWidth: "100%" }
        },
        children: g && /* @__PURE__ */ e.jsx(st, { children: /* @__PURE__ */ e.jsx(Ht, { entry: g, t: a }) }, g.event.id)
      }
    )
  ] });
}, Ma = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ma
}, Symbol.toStringTag, { value: "Module" })), { Text: Je, Title: pa } = Ie, fa = St(
  () => Promise.all([
    import("@uiw/react-codemirror"),
    import("@codemirror/lang-json")
  ]).then(([{ default: s }, { json: t }]) => {
    const a = [t()];
    return { default: (n) => /* @__PURE__ */ e.jsx(s, { ...n, extensions: a }) };
  })
), ga = ({
  content: s,
  maxHeight: t = 400
}) => {
  const { parsed: a, isJSON: l } = tt(s);
  return l ? /* @__PURE__ */ e.jsx(
    ut,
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
}, ha = () => {
  var k;
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), l = Me(), { id: n } = pt(), [i, d] = x(void 0), [m, u] = x("schema"), [r, p] = x({}), [j, g] = x("{}"), [C, A] = x(null), [$, _] = x(null), { loading: q, data: Q } = w(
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
  ), B = f == null ? void 0 : f.find(
    (b) => {
      var v;
      return ((v = b.function) == null ? void 0 : v.name) === i;
    }
  ), { loading: E, run: W } = w(
    (b, v) => V.system.callTool({ id: n }, { name: b, parameters: v }),
    {
      manual: !0,
      onSuccess: (b) => {
        A((b == null ? void 0 : b.result) ?? "");
      },
      onError: (b) => {
        var M, J;
        const v = ((J = (M = b.response) == null ? void 0 : M.data) == null ? void 0 : J.message) || b.message || t("settings.toolsets.callToolFailed", { defaultValue: "Tool call failed" });
        s.error(v), A(null);
      }
    }
  ), ne = we((b) => {
    d(b), p({}), g("{}"), A(null), _(null);
  }, []), se = we(() => {
    if (m === "schema")
      g(JSON.stringify(r, null, 2)), u("code");
    else {
      const { parsed: b, isJSON: v } = tt(j);
      v && (p(b), _(null)), u("schema");
    }
  }, [m, r, j]), H = we((b) => {
    g(b);
    const { parsed: v, isJSON: M } = tt(b);
    M ? (p(v), _(null)) : _(t("settings.toolsets.invalidJSON", { defaultValue: "Invalid JSON" }));
  }, [t]), O = we(() => {
    if (!i) {
      s.warning(t("settings.toolsets.selectToolFirst", { defaultValue: "Please select a tool first" }));
      return;
    }
    let b;
    if (m === "code") {
      if ($) {
        s.error(t("settings.toolsets.invalidJSON", { defaultValue: "Invalid JSON" }));
        return;
      }
      b = j;
    } else
      b = JSON.stringify(r);
    A(null), W(i, b);
  }, [i, m, r, j, $, W, t]), P = Q, Y = (P == null ? void 0 : P.status) === "enabled" ? "green" : "red", ee = (P == null ? void 0 : P.status) === "enabled" ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" });
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsx("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: /* @__PURE__ */ e.jsxs(X, { children: [
      /* @__PURE__ */ e.jsx(
        z,
        {
          icon: /* @__PURE__ */ e.jsx(wt, {}),
          onClick: () => l("/system/settings#ai-toolsets"),
          children: t("settings.toolsets.backToList", { defaultValue: "Back" })
        }
      ),
      /* @__PURE__ */ e.jsx(pa, { level: 4, style: { margin: 0 }, children: t("settings.toolsets.debugTitle", { defaultValue: "Tool Debug" }) })
    ] }) }) }),
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, loading: q, children: P && /* @__PURE__ */ e.jsxs(Ve, { column: 2, size: "small", children: [
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.name", { defaultValue: "Name" }), children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: P.name }) }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.type", { defaultValue: "Type" }), children: /* @__PURE__ */ e.jsx(me, { color: "blue", children: String(P.type).toUpperCase() }) }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.description", { defaultValue: "Description" }), span: 2, children: P.description || "-" }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(me, { color: Y, children: ee }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs(ue, { children: [
      /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.selectTool", { defaultValue: "Select Tool" }) }) }),
        U ? /* @__PURE__ */ e.jsx(ve, { size: "small" }) : /* @__PURE__ */ e.jsx(
          G,
          {
            style: { width: "100%" },
            placeholder: t("settings.toolsets.selectToolPlaceholder", { defaultValue: "Select a tool to debug" }),
            value: i,
            onChange: ne,
            optionLabelProp: "label",
            children: (f ?? []).map((b) => {
              var K, oe;
              const v = ((K = b.function) == null ? void 0 : K.name) ?? "", M = ((oe = b.function) == null ? void 0 : oe.description) ?? "", J = M ? `${v} - ${M}` : v;
              return /* @__PURE__ */ e.jsx(G.Option, { value: v, label: J, children: /* @__PURE__ */ e.jsx(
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
      B && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }, children: [
          /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.parameters", { defaultValue: "Parameters" }) }),
          /* @__PURE__ */ e.jsx(
            Xe,
            {
              title: m === "schema" ? t("settings.toolsets.switchToCodeEditor", { defaultValue: "Switch to JSON editor" }) : t("settings.toolsets.switchToFormEditor", { defaultValue: "Switch to form editor" }),
              children: /* @__PURE__ */ e.jsx(
                z,
                {
                  size: "small",
                  icon: m === "schema" ? /* @__PURE__ */ e.jsx(os, {}) : /* @__PURE__ */ e.jsx(ns, {}),
                  onClick: se
                }
              )
            }
          )
        ] }),
        m === "schema" ? (k = B.function) != null && k.parameters ? /* @__PURE__ */ e.jsx(
          Gs,
          {
            schema: B.function.parameters,
            value: r,
            onChange: p
          }
        ) : /* @__PURE__ */ e.jsx(Je, { type: "secondary", children: t("settings.toolsets.noParameters", { defaultValue: "This tool has no parameters" }) }) : /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(
            _t,
            {
              fallback: /* @__PURE__ */ e.jsx("div", { style: { height: 200, display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ e.jsx(ve, {}) }),
              children: /* @__PURE__ */ e.jsx(
                fa,
                {
                  value: j,
                  height: "200px",
                  onChange: H,
                  basicSetup: { lineNumbers: !0, foldGutter: !0 }
                }
              )
            }
          ),
          $ && /* @__PURE__ */ e.jsx(Je, { type: "danger", style: { fontSize: 12, marginTop: 4, display: "block" }, children: $ })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("div", { style: { marginBottom: C !== null ? 16 : 0 }, children: /* @__PURE__ */ e.jsx(
        z,
        {
          type: "primary",
          icon: /* @__PURE__ */ e.jsx(Ws, {}),
          loading: E,
          disabled: !i,
          onClick: O,
          children: t("settings.toolsets.callTool", { defaultValue: "Run" })
        }
      ) }),
      C !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.result", { defaultValue: "Result" }) }) }),
        /* @__PURE__ */ e.jsx(ga, { content: C, maxHeight: 300 })
      ] })
    ] })
  ] });
}, Da = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ha
}, Symbol.toStringTag, { value: "Module" })), xa = () => {
  const { t: s } = te("system"), [t] = cs(), a = t.get("provider"), l = t.get("code"), n = t.get("state"), [i, d] = x(null), [m, u] = x(null), [r, p] = x(null);
  return w(async () => {
    if (!l || !n || !a)
      throw new Error(s("settings.oauth.testConnection.missingRequiredParameters", { defaultValue: "Missing required parameters" }));
    const j = await V.system.testOauthCallback({ code: l, state: n, provider: a });
    if (!j.user_info)
      throw new Error(s("settings.oauth.testConnection.responseUserInfoIsNull", { defaultValue: "response user_info is null" }));
    if (!j.user)
      throw new Error(s("settings.oauth.testConnection.responseUserIsNull", { defaultValue: "response user is null" }));
    d(j.user), u(j.user_info);
  }, {
    onSuccess: () => {
      p({
        status: "success",
        message: s("settings.oauth.testConnection.success", { defaultValue: "Successfully tested connection" })
      });
    },
    onError: (j) => {
      p({
        status: "error",
        message: s("settings.oauth.testConnection.callbackFailed", { defaultValue: "Failed to test connection" }),
        error: j.message
      });
    }
  }), r ? /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx(
    Ts,
    {
      status: r.status,
      title: r.message,
      subTitle: r.error,
      extra: /* @__PURE__ */ e.jsxs(X, { style: { display: !m || !i ? "none" : "inline-block", textAlign: "left" }, direction: "vertical", children: [
        /* @__PURE__ */ e.jsx(ue, { title: s("settings.oauth.testConnection.oauthUserInfo", { defaultValue: "OAuth User Info" }), children: /* @__PURE__ */ e.jsx(ut, { value: m || {} }) }),
        /* @__PURE__ */ e.jsx(ue, { title: s("settings.oauth.testConnection.loginUserInfo", { defaultValue: "Login User Info" }), style: { marginTop: 16 }, children: /* @__PURE__ */ e.jsx(ut, { value: i || {} }) })
      ] })
    }
  ) }) : /* @__PURE__ */ e.jsx(Ct, {});
}, Ua = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xa
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ma as A,
  Ra as O,
  Pa as S,
  Da as T,
  Na as a,
  Ua as b,
  Oa as i
};
