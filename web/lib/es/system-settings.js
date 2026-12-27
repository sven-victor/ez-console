import { j as e, h as Gt, k as Zt } from "./vendor.js";
import { App as ye, Form as o, Spin as we, Switch as pe, Select as X, Input as w, Alert as it, Divider as et, Space as Y, Button as L, InputNumber as fe, Modal as be, Skeleton as bs, Descriptions as Ve, Steps as Vs, Tag as me, Table as De, Typography as Ie, Collapse as Xt, Drawer as Qt, Tabs as vt, Radio as Ge, Popconfirm as Yt, Tooltip as Xe, Card as ue, Row as Qe, Col as Oe, Checkbox as pt, Empty as Ze, AutoComplete as Lt, Upload as ks, Tree as vs, Menu as _s, Timeline as Ss, Segmented as _t, Statistic as at, Progress as ws, Result as Cs } from "antd";
import { useTranslation as te } from "react-i18next";
import { useState as x, useEffect as Ue, useMemo as he, useCallback as Se, Suspense as St, lazy as wt, useRef as Ts } from "react";
import { useRequest as C } from "ahooks";
import { SaveOutlined as Ye, ReloadOutlined as Pe, LoadingOutlined as Fs, CheckCircleTwoTone as Is, ClearOutlined as As, StarFilled as Es, CheckCircleOutlined as zt, StarOutlined as Ls, EditOutlined as Be, CopyOutlined as es, DeleteOutlined as qe, BugOutlined as ts, TagsOutlined as zs, PlusOutlined as He, ThunderboltOutlined as Ot, ToolOutlined as jt, SettingOutlined as Os, FileTextOutlined as nt, EyeOutlined as ss, UploadOutlined as Rt, UnorderedListOutlined as ls, CalendarOutlined as Rs, UndoOutlined as bt, ArrowLeftOutlined as Ct, FolderOutlined as as, FileOutlined as is, FileAddOutlined as Ps, FolderAddOutlined as Ns, SearchOutlined as Ms, DownloadOutlined as Ds, ApartmentOutlined as Us, WarningOutlined as qs, DashboardOutlined as $s, MessageOutlined as Bs, SendOutlined as Hs, CloseCircleOutlined as ns, CodeOutlined as Ks, AlignLeftOutlined as Ws, PlayCircleOutlined as Js } from "@ant-design/icons";
import { a as V } from "./index.js";
import { S as ot, o as je, k as Gs, i as Ke, m as os, L as Tt, y as rt, z as Pt, B as Re, E as rs, J as Zs } from "./components.js";
import { g as Nt, f as dt, k as Xs, G as ds, t as ut } from "./base.js";
import us from "react-quill-new";
import { b as Ft, u as Qs, a as It } from "./contexts.js";
import { useNavigate as Me, useLocation as Ys, useParams as mt, useSearchParams as cs } from "react-router-dom";
import { l as el, c as tl, u as sl, d as ll, g as al, b as il, e as nl, f as ol, r as rl } from "./system.js";
import { l as dl, b as ul } from "./authorization.js";
import { createStyles as At } from "antd-style";
import cl from "classnames";
import Vt from "@uiw/react-json-view";
const We = /^(https?:\/\/)(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9-]*[A-Za-z0-9])(:[0-9]+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)*$/, ml = {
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
}, pl = ({ initialData: s, onRefresh: t }) => {
  const { message: a } = ye.useApp(), { t: l } = te("system"), { t: n } = te("common"), [i] = o.useForm(), [r, p] = x((s == null ? void 0 : s.provider) || "custom"), [u, d] = x((s == null ? void 0 : s.provider) === "custom" || (s == null ? void 0 : s.provider) === "autoDiscover"), [m, j] = x((s == null ? void 0 : s.enabled) || !1), [g, _] = x((s == null ? void 0 : s.auto_create_user) || !1), { loading: z, data: $, refresh: v } = C(V.system.getOauthSettings, {
    manual: !!s,
    onSuccess: (O) => {
      i.setFieldsValue(O), p(O.provider), d(O.provider === "custom" || O.provider === "autoDiscover"), j(O.enabled), _(O.auto_create_user);
    },
    onError: (O) => {
      a.error(l("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get OAuth settings", O);
    }
  });
  Ue(() => {
    s && (i.setFieldsValue(s), p(s.provider), d(s.provider === "custom" || s.provider === "autoDiscover"), j(s.enabled), _(s.auto_create_user));
  }, [s, i]);
  const U = (O) => {
    p(O), d(O === "custom" || O === "autoDiscover");
    const P = ml[O];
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
  }, J = (O) => {
    j(O);
  }, q = (O) => {
    _(O);
  }, { loading: f, run: H } = C(V.system.updateOauthSettings, {
    manual: !0,
    onSuccess: () => {
      a.success(l("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), t ? t() : v();
    },
    onError: (O) => {
      a.error(l("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update OAuth settings", O);
    }
  }), A = (O) => {
    H(O);
  }, G = () => {
    t ? t() : v();
  }, { loading: ne, run: se } = C(async ({ redirect_uri: O, ...P }) => {
    let ee;
    return O ? ee = new URL(O) : ee = new URL(window.location.origin), ee.pathname = Nt("/system/settings/oauth/test-callback"), ee.searchParams.set("provider", r), V.system.testOauthConnection({ redirect_uri: ee.toString(), ...P });
  }, {
    manual: !0,
    onSuccess: ({ url: O }) => {
      window.open(O, "_blank");
    },
    onError: (O) => {
      a.error(l("settings.oauth.testConnection.failed", { defaultValue: "Failed to test connection: {{error}}", error: O.message })), console.error("Failed to test OAuth connection", O);
    }
  }), K = () => r === "custom";
  return /* @__PURE__ */ e.jsx(we, { spinning: z, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: i,
      layout: "vertical",
      onFinish: A,
      initialValues: s || $,
      children: [
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "enabled",
            label: l("settings.oauth.enabled.label", { defaultValue: "Enable OAuth" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.enabled.tooltip", { defaultValue: "Enable or disable OAuth login for the system." }),
            children: /* @__PURE__ */ e.jsx(pe, { onChange: J })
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
            children: /* @__PURE__ */ e.jsxs(X, { onChange: U, disabled: !m, children: [
              /* @__PURE__ */ e.jsx(X.Option, { value: "github", children: l("settings.oauth.provider.options.github", { defaultValue: "GitHub" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "google", children: l("settings.oauth.provider.options.google", { defaultValue: "Google" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "dingtalk", children: l("settings.oauth.provider.options.dingtalk", { defaultValue: "DingTalk" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "wechat", children: l("settings.oauth.provider.options.wechat", { defaultValue: "WeChat" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "autoDiscover", children: l("settings.oauth.provider.options.autoDiscover", { defaultValue: "Auto Discover" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "custom", children: l("settings.oauth.provider.options.custom", { defaultValue: "Custom" }) })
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
              w,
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m, placeholder: "https://example.com/icon.png" })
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "client_secret",
            label: l("settings.oauth.clientSecret.label", { defaultValue: "Client Secret" }),
            tooltip: l("settings.oauth.clientSecret.tooltip", { defaultValue: "The Client Secret provided by the OAuth provider. This will be stored encrypted." }),
            children: /* @__PURE__ */ e.jsx(ot, { disabled: !m, hasSavedSecret: !0 })
          }
        ),
        K() && /* @__PURE__ */ e.jsx(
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m })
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m })
          }
        ),
        K() && /* @__PURE__ */ e.jsx(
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m })
          }
        ),
        K() && /* @__PURE__ */ e.jsx(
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m })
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m })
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
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m, placeholder: `http://${window.location.host}${Nt(`/login?provider=settings.${r}`)}` })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "auto_create_user",
            label: l("settings.oauth.autoCreateUser.label", { defaultValue: "Auto Create User" }),
            valuePropName: "checked",
            tooltip: l("settings.oauth.autoCreateUser.tooltip", { defaultValue: "Automatically create a new user if one does not exist with the OAuth email." }),
            children: /* @__PURE__ */ e.jsx(pe, { onChange: q, disabled: !m })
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
                required: m && g,
                message: l("settings.oauth.defaultRole.required", { defaultValue: "Default Role is required when auto create user is enabled." })
              }
            ],
            children: /* @__PURE__ */ e.jsx(w, { disabled: !m || !g })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "role_mapping_mode",
            label: l("settings.oauth.roleMappingMode.label", { defaultValue: "Role Mapping Mode" }),
            tooltip: l("settings.oauth.roleMappingMode.tooltip", { defaultValue: "Controls how user roles are synchronized from OAuth2 provider." }),
            initialValue: "new_user_only",
            children: /* @__PURE__ */ e.jsxs(X, { disabled: !m, children: [
              /* @__PURE__ */ e.jsx(X.Option, { value: "disabled", children: l("settings.oauth.roleMappingMode.options.disabled.label", { defaultValue: "Disabled" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "new_user_only", children: l("settings.oauth.roleMappingMode.options.new_user_only.label", { defaultValue: "New User Only" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "temporary", children: l("settings.oauth.roleMappingMode.options.temporary.label", { defaultValue: "Temporary" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "enforce", children: l("settings.oauth.roleMappingMode.options.enforce.label", { defaultValue: "Enforce" }) })
            ] })
          }
        ),
        /* @__PURE__ */ e.jsx(
          it,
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
        /* @__PURE__ */ e.jsx(et, { children: l("settings.oauth.fieldMapping.title", { defaultValue: "Field Mapping" }) }),
        /* @__PURE__ */ e.jsx(
          it,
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
            children: /* @__PURE__ */ e.jsx(w, { placeholder: "email", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "username_field",
            label: l("settings.oauth.fieldMapping.usernameField.label", { defaultValue: "Username Field" }),
            tooltip: l("settings.oauth.fieldMapping.usernameField.tooltip", { defaultValue: "The field name in the user info response that contains the username. (e.g., login, sub)" }),
            children: /* @__PURE__ */ e.jsx(w, { placeholder: "login", autoComplete: "off", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "full_name_field",
            label: l("settings.oauth.fieldMapping.fullNameField.label", { defaultValue: "Full Name Field" }),
            tooltip: l("settings.oauth.fieldMapping.fullNameField.tooltip", { defaultValue: "The field name in the user info response that contains the user's full name. (e.g., name)" }),
            children: /* @__PURE__ */ e.jsx(w, { placeholder: "name", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "avatar_field",
            label: l("settings.oauth.fieldMapping.avatarField.label", { defaultValue: "Avatar URL Field" }),
            tooltip: l("settings.oauth.fieldMapping.avatarField.tooltip", { defaultValue: "The field name in the user info response that contains the URL to the user's avatar. (e.g., picture, avatar_url)" }),
            children: /* @__PURE__ */ e.jsx(w, { placeholder: "avatar_url", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: "role_field",
            label: l("settings.oauth.fieldMapping.roleField.label", { defaultValue: "Role Field" }),
            tooltip: l("settings.oauth.fieldMapping.roleField.tooltip", { defaultValue: "The field name in the user info response that contains the user's role. (Optional)" }),
            children: /* @__PURE__ */ e.jsx(w, { placeholder: "role", disabled: !m || !u })
          }
        ),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(
            L,
            {
              type: "primary",
              htmlType: "submit",
              loading: f,
              icon: /* @__PURE__ */ e.jsx(Ye, {}),
              children: n("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            L,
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
            L,
            {
              onClick: G,
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: n("refresh", { defaultValue: "Refresh" })
            }
          )
        ] }) })
      ]
    }
  ) });
}, fl = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), [l] = o.useForm(), { loading: n, data: i, refresh: r } = C(V.system.getSecuritySettings, {
    onSuccess: (m) => {
      l.setFieldsValue(m);
    },
    onError: (m) => {
      s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get system settings", m);
    }
  }), { loading: p, run: u } = C(V.system.updateSecuritySettings, {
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
  return /* @__PURE__ */ e.jsx(we, { spinning: n, children: /* @__PURE__ */ e.jsxs(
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
            children: /* @__PURE__ */ e.jsxs(X, { children: [
              /* @__PURE__ */ e.jsx(X.Option, { value: "low", children: t("settings.security.passwordComplexity.options.low", { defaultValue: "Low" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "medium", children: t("settings.security.passwordComplexity.options.medium", { defaultValue: "Medium" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "high", children: t("settings.security.passwordComplexity.options.high", { defaultValue: "High" }) }),
              /* @__PURE__ */ e.jsx(X.Option, { value: "very_high", children: t("settings.security.passwordComplexity.options.veryHigh", { defaultValue: "Very High" }) })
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
            shouldUpdate: (m, j) => m.login_failure_lock !== j.login_failure_lock,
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
            shouldUpdate: (m, j) => m.login_failure_lock !== j.login_failure_lock,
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
            shouldUpdate: (m, j) => m.history_password_check !== j.history_password_check,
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
              icon: /* @__PURE__ */ e.jsx(Ye, {}),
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
}, hl = ({ fetchItems: s, importItems: t, columns: a, ...l }) => {
  const { message: n } = ye.useApp(), { t: i } = te("system"), [r, p] = x([]), [u, d] = x([]), { run: m, loading: j } = C(s, {
    onError: (z) => {
      n.error(i("settings.ldap.importError", { error: `${z.message}` }));
    },
    onSuccess: (z) => {
      p(z);
    },
    manual: !0
  }), { run: g, loading: _ } = C(async () => {
    for (const z of u.filter(($) => {
      const v = r.find((U) => U.ldap_dn === $);
      return !(!v || v.status === "imported");
    })) {
      const $ = await t([z]);
      p((v) => [...v].map((J) => {
        for (const q of $)
          if (J.ldap_dn === q.ldap_dn)
            return { ...q, status: "imported" };
        return J;
      }));
    }
  }, {
    manual: !0
  });
  return Ue(() => {
    l.visible && (p([]), m(), d([]));
  }, [l.visible]), /* @__PURE__ */ e.jsx(
    be,
    {
      title: i("settings.ldap.importTitle"),
      ...l,
      onOk: () => {
        g();
      },
      width: 900,
      confirmLoading: _,
      loading: j,
      children: /* @__PURE__ */ e.jsx(
        De,
        {
          rowKey: "ldap_dn",
          rowSelection: {
            onChange: (z) => {
              d(z);
            },
            getCheckboxProps: (z) => ({
              disabled: z.status === "imported"
            })
          },
          columns: a.map(({ render: z, ...$ }) => z ? {
            ...$,
            render: (v, U, J) => {
              const q = u.includes(U.ldap_dn) && _ && U.status !== "imported";
              return z(v, U, J, q);
            }
          } : $),
          dataSource: r,
          pagination: !1,
          scroll: { y: 400, x: "max-content" }
        }
      )
    }
  );
}, gl = () => {
  var U, J, q;
  const { message: s } = ye.useApp(), { t } = te("system"), [a] = o.useForm(), [l, n] = x(!1), [i, r] = x(null), [p, u] = x(!1), [d, m] = x(!1), [j] = o.useForm(), [g, _] = x(!1);
  C(V.system.getLdapSettings, {
    onSuccess: (f) => {
      a.setFieldsValue(f), _(f.enabled);
    },
    onError: (f) => {
      s.error(t("settings.ldap.loadError", { defaultValue: "Failed to load LDAP settings: {{error}}", error: `${f.message}` }));
    }
  }), Ue(() => {
    r(null);
  }, [p]);
  const z = async (f) => {
    n(!0);
    try {
      await V.system.updateLdapSettings(f), s.success(t("settings.ldap.saveSuccess", { defaultValue: "LDAP settings saved successfully." }));
    } catch {
      s.error(t("settings.ldap.saveError", { defaultValue: "Failed to save LDAP settings." }));
    } finally {
      n(!1);
    }
  }, { run: $, loading: v } = C(async (f) => {
    const H = await a.validateFields();
    return await V.system.testLdapConnection({
      ...f,
      ...H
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
        onFinish: z,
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
              children: /* @__PURE__ */ e.jsx(pe, { onChange: (f) => _(f) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.serverUrl", { defaultValue: "LDAP Server URL" }),
              name: "server_url",
              rules: [{ required: g, message: t("settings.ldap.serverUrlRequired", { defaultValue: "LDAP Server URL is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g, placeholder: "ldap://ldap.example.com:389" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.bindDn", { defaultValue: "Bind DN" }),
              name: "bind_dn",
              rules: [{ required: g, message: t("settings.ldap.bindDnRequired", { defaultValue: "Bind DN is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g, placeholder: "cn=admin,dc=example,dc=com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.bindPassword", { defaultValue: "Bind Password" }),
              name: "bind_password",
              children: /* @__PURE__ */ e.jsx(ot, { disabled: !g, hasSavedSecret: !0 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.baseDn", { defaultValue: "Base DN" }),
              name: "base_dn",
              rules: [{ required: g, message: t("settings.ldap.baseDnRequired", { defaultValue: "Base DN is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g, placeholder: "dc=example,dc=com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.userFilter", { defaultValue: "User Filter" }),
              name: "user_filter",
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g, hidden: !0, autoComplete: "off", placeholder: "(objectClass=person)" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.userAttr", { defaultValue: "User Attribute" }),
              name: "user_attr",
              rules: [{ required: g, message: t("settings.ldap.userAttrRequired", { defaultValue: "User Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.emailAttr", { defaultValue: "Email Attribute" }),
              name: "email_attr",
              rules: [{ required: g, message: t("settings.ldap.emailAttrRequired", { defaultValue: "Email Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.displayNameAttr", { defaultValue: "Display Name Attribute" }),
              name: "display_name_attr",
              rules: [{ required: g, message: t("settings.ldap.displayNameAttrRequired", { defaultValue: "Display Name Attribute is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.defaultRole", { defaultValue: "Default Role" }),
              name: "default_role",
              rules: [{ required: g, message: t("settings.ldap.defaultRoleRequired", { defaultValue: "Default Role is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "timeout",
              label: t("settings.ldap.timeout", { defaultValue: "Timeout" }),
              tooltip: t("settings.ldap.timeoutTooltip", { defaultValue: "Timeout for LDAP connection in seconds" }),
              children: /* @__PURE__ */ e.jsx(w, { type: "number", defaultValue: 15, disabled: !g })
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
              children: /* @__PURE__ */ e.jsx(w.TextArea, { placeholder: t("settings.ldap.caCertPlaceholder", { defaultValue: `-----BEGIN CERTIFICATE-----
...` }), disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.clientCert", { defaultValue: "Client Certificate" }),
              name: "client_cert",
              children: /* @__PURE__ */ e.jsx(w.TextArea, { placeholder: t("settings.ldap.clientCertPlaceholder", { defaultValue: `-----BEGIN CERTIFICATE-----
...` }), disabled: !g })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.ldap.clientKey", { defaultValue: "Client Key" }),
              name: "client_key",
              children: /* @__PURE__ */ e.jsx(ot, { disabled: !g, hasSavedSecret: !0, placeholder: t("settings.ldap.clientKeyPlaceholder", { defaultValue: `-----BEGIN PRIVATE KEY-----
...` }) })
            }
          ),
          /* @__PURE__ */ e.jsxs(o.Item, { children: [
            /* @__PURE__ */ e.jsx(je, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", loading: l, children: t("settings.ldap.save", { defaultValue: "Save Settings" }) }) }),
            /* @__PURE__ */ e.jsx(je, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(
              L,
              {
                disabled: !g,
                style: { marginLeft: 8 },
                onClick: () => u(!0),
                children: t("settings.ldap.testConnection", { defaultValue: "Test Connection" })
              }
            ) }),
            /* @__PURE__ */ e.jsx(je, { permissions: ["authorization:user:create"], children: /* @__PURE__ */ e.jsx(
              L,
              {
                disabled: !g,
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
      be,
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
                    children: /* @__PURE__ */ e.jsx(w, { disabled: !g })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    label: t("settings.ldap.test.password", { defaultValue: "LDAP Password" }),
                    name: "password",
                    rules: [{ required: !0, message: t("settings.ldap.test.passwordRequired", { defaultValue: "Please enter LDAP password for testing." }) }],
                    children: /* @__PURE__ */ e.jsx(w.Password, { disabled: !g })
                  }
                ),
                /* @__PURE__ */ e.jsxs(o.Item, { children: [
                  /* @__PURE__ */ e.jsx(je, { permissions: ["system:settings:update"], children: /* @__PURE__ */ e.jsx(L, { disabled: !g, type: "primary", htmlType: "submit", children: t("settings.ldap.test.test", { defaultValue: "Test" }) }) }),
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
          /* @__PURE__ */ e.jsx(we, { spinning: v, children: /* @__PURE__ */ e.jsx(bs, { active: v, loading: v, children: i && (i.user ? /* @__PURE__ */ e.jsxs(Ve, { bordered: !0, children: [
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "Username", span: 3, children: i.user.username }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "Email", span: 3, children: i.user.email }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "FullName", span: 3, children: i.user.full_name }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "CreatedAt", span: 3, children: i.user.created_at ? dt(i.user.created_at) : "-" }),
            /* @__PURE__ */ e.jsx(Ve.Item, { label: "UpdatedAt", span: 3, children: i.user.updated_at ? dt(i.user.updated_at) : "-" })
          ] }) : /* @__PURE__ */ e.jsx(
            Vs,
            {
              direction: "vertical",
              current: (U = i.message) == null ? void 0 : U.findIndex((f) => !f.success),
              status: (J = i.message) != null && J.find((f) => !f.success) ? "error" : "finish",
              items: (q = i.message) == null ? void 0 : q.map((f) => ({
                status: f.success ? "finish" : "error",
                title: f.message
              }))
            }
          )) }) })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(
      hl,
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
          render: (f, H, A, G) => G ? /* @__PURE__ */ e.jsx(we, { indicator: /* @__PURE__ */ e.jsx(Fs, { spin: !0 }) }) : f ? /* @__PURE__ */ e.jsx(Is, { twoToneColor: "#52c41a" }) : H.id ? /* @__PURE__ */ e.jsx(me, { color: "blue", children: t("settings.ldap.importTypeBound", { defaultValue: "Bound" }) }) : /* @__PURE__ */ e.jsx(me, { color: "green", children: t("settings.ldap.importTypeNew", { defaultValue: "New" }) })
        }]
      }
    )
  ] });
}, xl = {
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
}, yl = [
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
function jl(s) {
  return {
    key: s.key,
    labelKey: s.labelKey,
    variables: s.fields.map((t) => ({
      name: t,
      token: `{{.${t}}}`,
      descriptionKey: `settings.smtp.templateRef.vars.${t}`,
      description: xl[t]
    }))
  };
}
function bl(s) {
  const t = yl.map(jl), a = s ? t.find((l) => l.key === s) ?? null : null;
  return {
    current: a,
    others: a ? t.filter((l) => l.key !== a.key) : t
  };
}
const Vl = {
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
}, kl = [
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
], vl = kl.map((s) => ({
  ...s,
  descriptionKey: `settings.smtp.templateRef.syntax.${s.id}`,
  description: Vl[s.id]
})), _l = ["action", "comparison", "logic", "function"], Sl = {
  action: "Actions",
  comparison: "Comparisons",
  logic: "Logic",
  function: "Functions"
}, Mt = {
  padding: 0,
  height: "auto",
  whiteSpace: "normal",
  textAlign: "left",
  fontFamily: "monospace"
}, wl = ({ open: s, activeKey: t, onClose: a }) => {
  var j;
  const { message: l } = ye.useApp(), { t: n } = te("system"), i = he(() => bl(t), [t]), r = async (g) => {
    try {
      await Xs(g), l.success(n("settings.smtp.templateRef.copied", { defaultValue: "Copied." }));
    } catch {
      l.error(n("settings.smtp.templateRef.copyFailed", { defaultValue: "Failed to copy." }));
    }
  }, p = (g) => /* @__PURE__ */ e.jsx(Y, { direction: "vertical", size: 4, style: { width: "100%" }, children: g.map((_) => /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", columnGap: 8, alignItems: "baseline" }, children: [
    /* @__PURE__ */ e.jsx(L, { type: "link", size: "small", style: Mt, onClick: () => r(_.token), children: _.token }),
    /* @__PURE__ */ e.jsx(Ie.Text, { type: "secondary", children: n(_.descriptionKey, { defaultValue: _.description }) })
  ] }, _.name)) }), u = i.others.map((g) => ({
    key: g.key,
    label: n(g.labelKey, { defaultValue: g.key }),
    children: p(g.variables)
  })), d = /* @__PURE__ */ e.jsxs(Y, { direction: "vertical", size: "middle", style: { width: "100%" }, children: [
    i.current ? /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx(Ie.Title, { level: 5, style: { marginTop: 0 }, children: n(i.current.labelKey, { defaultValue: i.current.key }) }),
      p(i.current.variables)
    ] }) : /* @__PURE__ */ e.jsx(Ie.Paragraph, { type: "secondary", style: { marginBottom: 0 }, children: n("settings.smtp.templateRef.focusHint", { defaultValue: "Focus a template editor to list its variables here." }) }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx(Ie.Text, { type: "secondary", children: i.current ? n("settings.smtp.templateRef.otherTemplates", { defaultValue: "Other templates" }) : n("settings.smtp.templateRef.allTemplates", { defaultValue: "All templates" }) }),
      /* @__PURE__ */ e.jsx(Xt, { items: u, style: { marginTop: 8 } }, ((j = i.current) == null ? void 0 : j.key) ?? "all")
    ] })
  ] }), m = /* @__PURE__ */ e.jsxs(Y, { direction: "vertical", size: "middle", style: { width: "100%" }, children: [
    /* @__PURE__ */ e.jsx(Ie.Paragraph, { type: "secondary", style: { marginBottom: 0 }, children: n("settings.smtp.templateRef.syntaxIntro", {
      defaultValue: "Templates use Go html/template. HTML in field values is escaped automatically. Custom functions such as upper or trim are not available."
    }) }),
    _l.map((g) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx(Ie.Text, { strong: !0, children: n(`settings.smtp.templateRef.groups.${g}`, { defaultValue: Sl[g] }) }),
      /* @__PURE__ */ e.jsx(Y, { direction: "vertical", size: 8, style: { width: "100%", marginTop: 8 }, children: vl.filter((_) => _.group === g).map((_) => /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(L, { type: "link", size: "small", style: Mt, onClick: () => r(_.example), children: _.example }),
        /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx(Ie.Text, { type: "secondary", children: n(_.descriptionKey, { defaultValue: _.description }) }) })
      ] }, _.id)) })
    ] }, g))
  ] });
  return /* @__PURE__ */ e.jsx(
    Qt,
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
              children: d
            },
            {
              key: "syntax",
              label: n("settings.smtp.templateRef.syntaxTab", { defaultValue: "Syntax" }),
              children: m
            }
          ]
        }
      )
    }
  );
}, Cl = ({ onActivate: s, ...t }) => /* @__PURE__ */ e.jsx("div", { onFocusCapture: s, children: /* @__PURE__ */ e.jsx(us, { theme: "snow", ...t }) }), Tl = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), [l] = o.useForm(), [n, i] = x(null), [r, p] = x(!1), [u] = o.useForm(), [d, m] = x(!1), [j, g] = x(!1), [_, z] = x(null), { data: $ } = C(V.system.getSmtpSettingFields), { loading: v } = C(V.system.getSmtpSettings, {
    onSuccess: (A) => {
      l.setFieldsValue(A), m(A.enabled);
    },
    onError: (A) => {
      s.error(t("settings.smtp.loadError", { defaultValue: "Failed to load SMTP settings: {{error}}", error: `${A.message}` }));
    }
  });
  Ue(() => {
    i(null);
  }, [r]);
  const { run: U, loading: J } = C(({ port: A, ...G }) => V.system.updateSmtpSettings({ ...G, port: Number(A) }), {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.smtp.saveSuccess", { defaultValue: "SMTP settings saved successfully." }));
    },
    onError: (A) => {
      s.error(t("settings.smtp.saveError", { defaultValue: "Failed to save SMTP settings: {{error}}", error: `${A.message}` }));
    }
  }), { run: q, loading: f } = C(async (A) => {
    const { port: G, ...ne } = await l.validateFields();
    return await V.system.testSmtpConnection({
      ...A,
      ...ne,
      port: Number(G)
    });
  }, {
    onSuccess: (A) => {
      i(A);
    },
    onError: (A) => {
      s.error(t("settings.smtp.testError", { defaultValue: "SMTP connection test failed: {{error}}", error: `${A.message}` }));
    },
    manual: !0
  }), H = (A) => {
    switch (A.value_type) {
      case "number":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, disabled: !d, min: A.min, max: A.max, step: A.step });
      case "percentage":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, disabled: !d, min: 0, max: 100, step: A.step || 0.01, addonAfter: "%" });
      case "string_list":
        return /* @__PURE__ */ e.jsx(X, { mode: "tags", tokenSeparators: [","], disabled: !d });
      case "enum":
        return /* @__PURE__ */ e.jsx(X, { disabled: !d, options: A.enum_options || [] });
      case "rich_text":
        return /* @__PURE__ */ e.jsx(Cl, { readOnly: !d, onActivate: () => z(A.key) });
      case "string":
      default:
        return /* @__PURE__ */ e.jsx(w, { disabled: !d });
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(we, { spinning: v, children: /* @__PURE__ */ e.jsxs(
      o,
      {
        form: l,
        layout: "vertical",
        onFinish: U,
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
              children: /* @__PURE__ */ e.jsx(pe, { onChange: (A) => m(A) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.host", { defaultValue: "SMTP Host" }),
              name: "host",
              rules: [{ required: d, message: t("settings.smtp.hostRequired", { defaultValue: "SMTP Host is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !d, placeholder: "smtp.example.com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.port", { defaultValue: "SMTP Port" }),
              name: "port",
              rules: [{ required: d, message: t("settings.smtp.portRequired", { defaultValue: "SMTP Port is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { type: "number", disabled: !d, placeholder: "587" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.username", { defaultValue: "Username" }),
              name: "username",
              rules: [{ required: d, message: t("settings.smtp.usernameRequired", { defaultValue: "Username is required." }) }],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !d, placeholder: "user@example.com", autoComplete: "off" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.password", { defaultValue: "Password" }),
              name: "password",
              children: /* @__PURE__ */ e.jsx(ot, { disabled: !d, hasSavedSecret: !0 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.encryption", { defaultValue: "Encryption" }),
              name: "encryption",
              rules: [{ required: d, message: t("settings.smtp.encryptionRequired", { defaultValue: "Encryption is required." }) }],
              children: /* @__PURE__ */ e.jsxs(Ge.Group, { disabled: !d, children: [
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
                { required: d, message: t("settings.smtp.fromAddressRequired", { defaultValue: "From Address is required." }) },
                { type: "email", message: t("settings.smtp.fromAddressInvalid", { defaultValue: "Invalid email address." }) }
              ],
              children: /* @__PURE__ */ e.jsx(w, { disabled: !d, placeholder: "noreply@example.com" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.fromName", { defaultValue: "From Name" }),
              name: "from_name",
              children: /* @__PURE__ */ e.jsx(w, { disabled: !d, placeholder: t("settings.smtp.fromNamePlaceholder", { defaultValue: "System Notifications" }) })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t("settings.smtp.adminEmails", { defaultValue: "Admin Emails" }),
              name: "admin_emails",
              tooltip: t("settings.smtp.adminEmailsTooltip", { defaultValue: "Email addresses that receive admin notifications." }),
              children: /* @__PURE__ */ e.jsx(
                X,
                {
                  mode: "tags",
                  tokenSeparators: [","],
                  disabled: !d,
                  placeholder: t("settings.smtp.adminEmailsPlaceholder", { defaultValue: "Enter email addresses" })
                }
              )
            }
          ),
          /* @__PURE__ */ e.jsx(et, { children: /* @__PURE__ */ e.jsxs(Y, { size: "small", children: [
            /* @__PURE__ */ e.jsx("span", { children: t("settings.smtp.templateDivider", { defaultValue: "Template Configuration" }) }),
            /* @__PURE__ */ e.jsx(
              Ie.Link,
              {
                onClick: (A) => {
                  A.preventDefault(), g(!0);
                },
                children: t("settings.smtp.templateReference", { defaultValue: "Template reference" })
              }
            )
          ] }) }),
          ($ || []).map((A) => /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: t(A.label_key || `settings.smtp.${A.key}`, { defaultValue: A.key }),
              name: A.key,
              tooltip: A.tooltip_key ? t(A.tooltip_key, { defaultValue: "" }) : void 0,
              children: H(A)
            },
            A.key
          )),
          /* @__PURE__ */ e.jsxs(o.Item, { children: [
            /* @__PURE__ */ e.jsx(je, { permission: "system:settings:update", children: /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", loading: J, style: { marginRight: 8 }, children: a("save", { defaultValue: "Save" }) }) }),
            /* @__PURE__ */ e.jsx(
              L,
              {
                onClick: () => p(!0),
                disabled: !d || f,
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
        open: r,
        onCancel: () => p(!1),
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: () => p(!1), children: a("cancel", { defaultValue: "Cancel" }) }, "back"),
          /* @__PURE__ */ e.jsx(L, { type: "primary", loading: f, onClick: () => u.submit(), children: t("settings.smtp.sendTestEmail", { defaultValue: "Send Test Email" }) }, "submit")
        ],
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: u,
            layout: "vertical",
            onFinish: (A) => q(A),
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
                  children: /* @__PURE__ */ e.jsx(w, { placeholder: "test@example.com" })
                }
              ),
              n && /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.smtp.testResult", { defaultValue: "Test Result" }), children: n.success ? /* @__PURE__ */ e.jsx("span", { style: { color: "green" }, children: t("settings.smtp.testSuccess", { defaultValue: "Connection successful!" }) }) : /* @__PURE__ */ e.jsx("span", { style: { color: "red" }, children: t("settings.smtp.testFailed", { defaultValue: "Connection failed: {{error}}", error: n.message }) }) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ e.jsx(
      wl,
      {
        open: j,
        activeKey: _,
        onClose: () => g(!1)
      }
    )
  ] });
}, Fl = () => {
  const { message: s } = ye.useApp(), { t, i18n: a } = te("system"), { t: l } = te("common"), [n] = o.useForm(), { fetchSiteConfig: i, currentOrgId: r } = Ft(), { user: p } = Qs(), u = o.useWatch("enable_multi_org", n), d = o.useWatch("default_organization_id", n), m = he(() => {
    var H;
    const f = (H = p == null ? void 0 : p.organizations) == null ? void 0 : H.find((A) => A.id === r);
    return f != null && f.name ? `${f.name} (${r})` : r || "";
  }, [p == null ? void 0 : p.organizations, r]), j = he(() => {
    var H;
    const f = (H = p == null ? void 0 : p.organizations) == null ? void 0 : H.find((A) => A.id === d);
    return f != null && f.name ? `${f.name} (${d})` : d || "";
  }, [p == null ? void 0 : p.organizations, d]), { loading: g, data: _, refresh: z } = C(V.system.getSystemBaseSettings, {
    onSuccess: (f) => {
      n.setFieldsValue(f);
    },
    onError: (f) => {
      s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" })), console.error("Failed to get system settings", f);
    }
  }), { loading: $, run: v } = C(V.system.updateSystemBaseSettings, {
    manual: !0,
    onSuccess: async () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), z(), await i();
    },
    onError: (f) => {
      s.error(t("settings.updateFailed", { defaultValue: "Failed to update settings" })), console.error("Failed to update system settings", f);
    }
  }), { loading: U, run: J } = C(V.system.clearSiteCache, {
    manual: !0,
    onSuccess: () => {
      s.success(
        t("settings.base.clearSiteCacheSuccess", { defaultValue: "Site cache cleared successfully" })
      );
    },
    onError: (f) => {
      s.error(t("settings.base.clearSiteCacheFailed", { defaultValue: "Failed to clear site cache" })), console.error("Failed to clear site cache", f);
    }
  }), q = (f) => {
    v(f);
  };
  return /* @__PURE__ */ e.jsx(we, { spinning: g, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: n,
      layout: "vertical",
      onFinish: q,
      initialValues: _,
      children: [
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.name", { defaultValue: "Name" }), children: /* @__PURE__ */ e.jsx(vt, { items: [{
          key: "default",
          label: l("language.default", { defaultValue: "Default" }),
          forceRender: !0,
          children: /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", children: /* @__PURE__ */ e.jsx(w, {}) }) })
        }, ...Gs.map((f) => ({
          key: f.lang,
          label: a.language !== f.lang ? l(`language.${f.lang}`, { defaultValue: f.label, lang: f.label }) : f.label,
          forceRender: !0,
          children: /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(o.Item, { name: ["name_i18n", f.lang], children: /* @__PURE__ */ e.jsx(w, {}) }) })
        }))] }) }),
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.logo", { defaultValue: "Logo" }), name: "logo", children: /* @__PURE__ */ e.jsx(w, {}) }),
        /* @__PURE__ */ e.jsx(o.Item, { label: t("settings.base.homePage", { defaultValue: "Home Page" }), name: "home_page", children: /* @__PURE__ */ e.jsx(w, {}) }),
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
        /* @__PURE__ */ e.jsx(o.Item, { name: "default_organization_id", hidden: !0, children: /* @__PURE__ */ e.jsx(w, {}) }),
        !u && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.defaultOrganization", { defaultValue: "Default Organization" }),
            tooltip: t("settings.base.defaultOrganizationTooltip", {
              defaultValue: "Used when multi-organization is disabled. Switching multi-organization off sets this to the currently selected organization."
            }),
            children: /* @__PURE__ */ e.jsx(w, { value: j, disabled: !0 })
          }
        ),
        u && m && /* @__PURE__ */ e.jsx(
          o.Item,
          {
            label: t("settings.base.currentOrganization", { defaultValue: "Current Organization" }),
            tooltip: t("settings.base.currentOrganizationTooltip", {
              defaultValue: "If you disable multi-organization, this organization will become the default organization."
            }),
            children: /* @__PURE__ */ e.jsx(w, { value: m, disabled: !0 })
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
              icon: /* @__PURE__ */ e.jsx(Ye, {}),
              children: l("save", { defaultValue: "Save" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            L,
            {
              onClick: () => z(),
              icon: /* @__PURE__ */ e.jsx(Pe, {}),
              children: l("refresh", { defaultValue: "Refresh" })
            }
          ),
          /* @__PURE__ */ e.jsx(je, { permission: "system:settings:update", children: /* @__PURE__ */ e.jsx(
            Yt,
            {
              title: t("settings.base.clearSiteCacheConfirm", {
                defaultValue: "Clear all server-side application caches? Active sessions may need to sign in again."
              }),
              okText: l("ok", { defaultValue: "OK" }),
              cancelText: l("cancel", { defaultValue: "Cancel" }),
              onConfirm: () => J(),
              children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(As, {}), loading: U, children: t("settings.base.clearSiteCache", { defaultValue: "Clear site cache" }) })
            }
          ) })
        ] }) })
      ]
    }
  ) });
}, { TextArea: Dt } = w, Il = ({ schema: s, uiSchema: t, name: a, provider: l, secretEditMode: n }) => {
  const { t: i } = te("ai", { keyPrefix: `models.${l}.form` });
  return /* @__PURE__ */ e.jsx(
    os,
    {
      name: a,
      schema: s,
      uiSchema: t,
      secretEditMode: n,
      t: i
    }
  );
}, Al = () => {
  var tt;
  const { message: s, modal: t } = ye.useApp(), { t: a } = te("ai"), { t: l } = te("common"), n = Me(), { hasPermission: i } = It(), r = i("ai:models:update"), [p] = o.useForm(), [u, d] = x(!1), [m, j] = x(!1), [g, _] = x(null), [z, $] = x(""), [v, U] = x(""), [J, q] = x(!1), [f, H] = x(!1), [A, G] = x(!1), [ne, se] = x([]), [K, O] = x({}), [P, ee] = x({}), [b, B] = x([]), { loading: S, data: k } = C(
    () => V.ai.getAiTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (h) => {
        s.error(a("models.fetchTypeDefinitionsFailed", { defaultValue: "Failed to fetch AI type definitions" })), console.error("Failed to fetch AI type definitions:", h);
      }
    }
  ), M = he(() => k == null ? void 0 : k.find((h) => h.provider === v), [k, v]), { loading: Z, data: W, refresh: oe } = C(
    () => V.ai.listAiModels({ current: 1, page_size: 100, search: z }),
    {
      refreshDeps: [z],
      onError: (h) => {
        s.error(a("models.fetchFailed", { defaultValue: "Failed to fetch AI models" })), console.error("Failed to fetch AI models:", h);
      }
    }
  ), { loading: ge, run: Ae } = C(
    ({ config: h, ...N }) => V.ai.createAiModel({ config: h ?? {}, ...N }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.createSuccess", { defaultValue: "AI model created successfully" })), d(!1), oe();
      },
      onError: (h) => {
        s.error(a("models.createFailed", { defaultValue: "Failed to create AI model" })), console.error("Failed to create AI model:", h);
      }
    }
  ), { loading: Ee, run: Ce } = C(
    ({ id: h, data: N }) => V.ai.updateAiModel({ id: h }, N),
    {
      manual: !0,
      onSuccess: () => {
        s.success(a("models.updateSuccess", { defaultValue: "AI model updated successfully" })), d(!1), oe();
      },
      onError: (h) => {
        s.error(a("models.updateFailed", { defaultValue: "Failed to update AI model" })), console.error("Failed to update AI model:", h);
      }
    }
  ), { runAsync: ve } = C(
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
  ), { runAsync: _e } = C(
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
  ), { loading: Le, runAsync: T } = C(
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
      const h = await p.validateFields();
      await T(h);
    } catch (h) {
      if (h && typeof h == "object" && "errorFields" in h)
        return;
    }
  }, { runAsync: xe } = C(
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
    (h) => (K[h.key] ?? "") !== (P[h.key] ?? "")
  ), Ne = (h, N) => a(`models.purposes.${h}.label`, { defaultValue: N || h }), R = async () => {
    q(!0), H(!0);
    try {
      const [h, N] = await Promise.all([
        V.ai.listAiModelPurposes(),
        V.ai.listAiModels({ current: 1, page_size: 100, search: "" })
      ]), ce = {};
      for (const st of h)
        ce[st.key] = st.model_id ?? "";
      se(h), ee(ce), O(ce), B(N.data ?? []);
    } catch (h) {
      s.error(a("models.purposeFetchFailed", { defaultValue: "Failed to load purpose assignments" })), console.error("Failed to load purpose assignments:", h), q(!1);
    } finally {
      H(!1);
    }
  }, D = () => {
    A || q(!1);
  }, de = async () => {
    const h = ne.filter(
      (N) => (K[N.key] ?? "") !== (P[N.key] ?? "")
    );
    if (h.length === 0) {
      q(!1);
      return;
    }
    G(!0);
    try {
      for (const N of h)
        await V.ai.setAiModelPurpose({ purpose: N.key }, { model_id: K[N.key] ?? "" });
      s.success(a("models.purposeSaveSuccess", { defaultValue: "Purpose assignments saved" })), q(!1), oe();
    } catch (N) {
      s.error(a("models.purposeSaveFailed", { defaultValue: "Failed to save purpose assignments" })), console.error("Failed to save purpose assignments:", N), oe();
    } finally {
      G(!1);
    }
  }, E = (h) => {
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
    ve(h.id);
  }, I = () => {
    d(!1);
  }, Q = () => {
    j(!1), window.setTimeout(() => {
      p.resetFields(), _(null), U("");
    }, 0);
  };
  Ue(() => {
    if (!u)
      return;
    const h = window.setTimeout(() => j(!0), 0);
    return () => window.clearTimeout(h);
  }, [u]);
  const Fe = () => {
    _(null), U(""), j(!1), p.resetFields(), d(!0);
  }, y = (h) => {
    _(h), U(h.provider), j(!1);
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
    p.setFieldsValue(ce), d(!0);
  }, c = async (h) => {
    _(null), U(h.provider), j(!1), p.resetFields();
    try {
      const N = await V.ai.getAiModel({ id: h.id }), ce = { ...N.config || {} };
      "api_key" in ce && (ce.api_key = ""), p.setFieldsValue({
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
      }), d(!0);
    } catch {
      s.error(a("models.cloneLoadFailed", { defaultValue: "Failed to load model for clone" }));
    }
  }, F = (h) => {
    U(h), p.setFieldValue("config", void 0);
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
      render: (h, N) => /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx("span", { children: h }),
        N.is_default && /* @__PURE__ */ e.jsx(Xe, { title: a("models.defaultModel", { defaultValue: "Default Model" }), children: /* @__PURE__ */ e.jsx(Es, { style: { color: "#faad14" } }) })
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
      render: (h) => /* @__PURE__ */ e.jsx(Y, { size: [4, 4], wrap: !0, children: (h ?? []).map((N) => /* @__PURE__ */ e.jsx(me, { children: Ne(N) }, N)) })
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
          icon: /* @__PURE__ */ e.jsx(zt, {}),
          tooltip: a("models.test", { defaultValue: "Test Connection" }),
          onClick: async () => _e(N.id)
        },
        {
          key: "setDefault",
          permission: "ai:models:update",
          icon: /* @__PURE__ */ e.jsx(Ls, {}),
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
          icon: /* @__PURE__ */ e.jsx(es, {}),
          tooltip: a("models.cloneTooltip", { defaultValue: "Clone as new model (re-enter API key if needed)" }),
          onClick: async () => c(N)
        },
        {
          key: "delete",
          permission: "ai:models:delete",
          icon: /* @__PURE__ */ e.jsx(qe, {}),
          tooltip: a("models.deleteTooltip", { defaultValue: "Delete model" }),
          onClick: async () => E(N),
          danger: !0
        }
      ] }, "actions")
    }
  ], ie = b.find((h) => h.is_default && h.status === "enabled"), $e = [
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
        const ce = K[N.key] ?? "", st = b.some((ze) => ze.id === ce), Et = b.filter((ze) => ze.status === "enabled" || ze.id === ce).map((ze) => ({
          label: ze.name,
          value: ze.id,
          disabled: ze.status !== "enabled"
        }));
        ce && !st && Et.push({
          label: N.model_name || ce,
          value: ce,
          disabled: !0
        });
        const lt = b.find((ze) => ze.id === ce), ys = !!ce && ((lt == null ? void 0 : lt.status) === "disabled" || !lt && N.model_status === "disabled" && ce === N.model_id);
        return /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(
            X,
            {
              allowClear: !0,
              style: { width: "100%" },
              disabled: !r,
              placeholder: ie ? a("models.purposePlaceholder", { defaultValue: "Default: {{name}}", name: ie.name }) : a("models.purposeNoDefault", { defaultValue: "Use the default model" }),
              value: ce || void 0,
              options: Et,
              onChange: (ze) => {
                O((js) => ({ ...js, [N.key]: ze ?? "" }));
              }
            }
          ),
          ys && /* @__PURE__ */ e.jsx(Ie.Text, { type: "warning", children: a("models.purposeDisabledFallback", {
            defaultValue: "This model is disabled. The purpose is using the default model."
          }) })
        ] });
      }
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Qe, { justify: "space-between", align: "middle", children: [
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsx(
        w.Search,
        {
          placeholder: a("models.searchPlaceholder", { defaultValue: "Search AI models..." }),
          style: { width: 300 },
          onSearch: (h) => $(h),
          allowClear: !0
        }
      ) }),
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(je, { permission: "ai:trace:manage", children: /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(ts, {}),
            onClick: () => n("/system/settings/ai-trace"),
            children: a("trace.debug", { defaultValue: "Debug" })
          }
        ) }),
        /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(zs, {}),
            onClick: R,
            children: a("models.assignPurposes", { defaultValue: "Assign purposes" })
          }
        ),
        /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(Pe, {}),
            onClick: oe,
            loading: Z,
            children: l("refresh", { defaultValue: "Refresh" })
          }
        ),
        /* @__PURE__ */ e.jsx(je, { permission: "ai:models:create", children: /* @__PURE__ */ e.jsx(
          L,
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
      De,
      {
        columns: le,
        dataSource: (W == null ? void 0 : W.data) || [],
        loading: Z,
        rowKey: "id",
        pagination: {
          total: (W == null ? void 0 : W.total) || 0,
          current: (W == null ? void 0 : W.current) || 1,
          pageSize: (W == null ? void 0 : W.page_size) || 10,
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
        loading: !m,
        destroyOnHidden: !0,
        afterClose: Q,
        onCancel: I,
        footer: null,
        width: ((tt = M == null ? void 0 : M.ui_schema) == null ? void 0 : tt["ui:width"]) || 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(
          o,
          {
            form: p,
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
                    children: /* @__PURE__ */ e.jsx(w, { placeholder: a("models.namePlaceholder", { defaultValue: "Enter model name" }) })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "description",
                    label: a("models.description", { defaultValue: "Description" }),
                    children: /* @__PURE__ */ e.jsx(
                      Dt,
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
                      X,
                      {
                        loading: S,
                        placeholder: a("models.providerPlaceholder", { defaultValue: "Select provider" }),
                        onChange: F,
                        value: v,
                        options: k == null ? void 0 : k.map((h) => ({
                          label: h.name,
                          value: h.provider
                        }))
                      }
                    )
                  }
                ),
                M && /* @__PURE__ */ e.jsx(
                  Il,
                  {
                    name: "config",
                    schema: M.config_schema,
                    uiSchema: M.ui_schema,
                    provider: v,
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
                      Dt,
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
                /* @__PURE__ */ e.jsx(o.Item, { hidden: !0, name: "status", label: a("models.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(w, {}) })
              ] }),
              /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    type: "primary",
                    htmlType: "submit",
                    loading: ge || Ee,
                    children: g ? l("update", { defaultValue: "Update" }) : l("create", { defaultValue: "Create" })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    htmlType: "button",
                    icon: /* @__PURE__ */ e.jsx(zt, {}),
                    loading: Le,
                    onClick: re,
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
      be,
      {
        getContainer: ".site-layout",
        title: a("models.assignPurposesTitle", { defaultValue: "Assign purposes" }),
        open: J,
        onCancel: D,
        width: 760,
        destroyOnHidden: !0,
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: D, disabled: A, children: l("cancel", { defaultValue: "Cancel" }) }, "cancel"),
          r ? /* @__PURE__ */ e.jsx(
            L,
            {
              type: "primary",
              loading: A,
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
            De,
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
}, { TextArea: El } = w, Ll = ({ schema: s, uiSchema: t, name: a, type: l, secretEditMode: n, recordId: i }) => {
  const { t: r } = te("system", { keyPrefix: `settings.toolsets.${l}.form` });
  return /* @__PURE__ */ e.jsx(
    os,
    {
      name: a,
      schema: s,
      uiSchema: t,
      secretEditMode: n,
      recordId: i,
      t: r
    }
  );
}, zl = () => {
  var y;
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), l = Me(), [n] = o.useForm(), [i, r] = x(!1), [p, u] = x(!1), [d, m] = x(null), [j, g] = x(""), [_, z] = x(!1), [$, v] = x(null), [U, J] = x(""), [q, f] = x(!1), [H, A] = x([]), [G, ne] = x(), [se, K] = x("user"), [O, P] = x(null), { loading: ee, data: b, refresh: B } = C(
    () => V.system.listToolSets({
      current: 1,
      page_size: 100,
      search: j,
      type: G,
      is_preset: se === "user" ? !1 : void 0
    }),
    {
      refreshDeps: [j, G, se],
      onError: (c) => {
        s.error(t("settings.toolsets.fetchFailed", { defaultValue: "Failed to fetch toolsets" })), console.error("Failed to fetch toolsets:", c);
      }
    }
  ), { loading: S, data: k } = C(
    () => V.system.getToolSetTypeDefinitions(),
    {
      refreshDeps: [],
      onError: (c) => {
        s.error(t("settings.toolsets.fetchTypeDefinitionsFailed", { defaultValue: "Failed to fetch toolset type definitions" })), console.error("Failed to fetch toolset type definitions:", c);
      }
    }
  ), M = he(() => k == null ? void 0 : k.find((c) => c.tool_set_type === U), [k, U]), Z = he(() => (k ?? []).filter(
    (c) => c.allow_manual_create || c.tool_set_type === (d == null ? void 0 : d.type)
  ), [k, d]), { loading: W, run: oe } = C(
    (c) => V.system.createToolSet({
      ...c,
      type: c.type
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.createSuccess", { defaultValue: "toolset created successfully" })), r(!1), B();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.createFailed", { defaultValue: "Failed to create toolset" })), console.error("Failed to create toolset:", c);
      }
    }
  ), { loading: ge, run: Ae } = C(
    ({ id: c, data: F }) => V.system.updateToolSet({ id: c }, {
      ...F,
      type: F.type
    }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.updateSuccess", { defaultValue: "toolset updated successfully" })), r(!1), B();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.updateFailed", { defaultValue: "Failed to update toolset" })), console.error("Failed to update toolset:", c);
      }
    }
  ), { run: Ee } = C(
    (c) => V.system.deleteToolSet({ id: c }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.toolsets.deleteSuccess", { defaultValue: "toolset deleted successfully" })), B();
      },
      onError: (c) => {
        s.error(t("settings.toolsets.deleteFailed", { defaultValue: "Failed to delete toolset" })), console.error("Failed to delete toolset:", c);
      }
    }
  ), { runAsync: Ce } = C(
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
  ), { loading: ve, runAsync: _e } = C(
    (c) => V.system.testToolSetConfig({
      id: (d == null ? void 0 : d.id) || "",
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
      await _e(c);
    } catch (c) {
      if (c && typeof c == "object" && "errorFields" in c)
        return;
    }
  }, { loading: T, runAsync: re } = C(
    (c) => V.system.getToolSetTools({ id: c }),
    {
      manual: !0,
      onSuccess: (c) => {
        A(c || []), f(!0);
      },
      onError: (c) => {
        s.error(t("settings.toolsets.fetchToolsFailed", { defaultValue: "Failed to fetch tools" })), console.error("Failed to fetch tools:", c);
      }
    }
  ), xe = Se(
    async (c, F) => {
      P(c.id);
      try {
        await V.system.updateToolSetStatus(
          { id: c.id },
          { status: F ? "enabled" : "disabled" }
        ), s.success(t("settings.toolsets.statusUpdateSuccess", { defaultValue: "Status updated successfully" })), B();
      } catch (ae) {
        s.error(t("settings.toolsets.statusUpdateFailed", { defaultValue: "Failed to update status" })), console.error("Failed to update status:", ae);
      } finally {
        P(null);
      }
    },
    [t, B]
  ), Te = () => {
    r(!1);
  }, Ne = () => {
    u(!1), window.setTimeout(() => {
      n.resetFields(), m(null), J("");
    }, 0);
  };
  Ue(() => {
    if (!i)
      return;
    const c = window.setTimeout(() => u(!0), 0);
    return () => window.clearTimeout(c);
  }, [i]);
  const R = () => {
    m(null), J(""), u(!1), n.resetFields(), r(!0);
  }, D = (c) => {
    m(c), J(c.type), u(!1), n.setFieldsValue({ ...c }), r(!0);
  }, de = (c) => {
    J(c), n.setFieldValue("config", {});
  }, E = (c) => {
    d ? Ae({ id: d.id, data: c }) : oe(c);
  }, I = (c) => {
    Ee(c);
  }, Q = (c) => {
    v(c), z(!0);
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
          icon: /* @__PURE__ */ e.jsx(ts, {}),
          disabled: F.status !== "enabled",
          onClick: async () => l(`/system/settings/toolsets/${F.id}/debug`)
        },
        {
          key: "test",
          permission: "system:toolsets:test",
          tooltip: t("settings.toolsets.test", { defaultValue: "Test Connection" }),
          icon: /* @__PURE__ */ e.jsx(Ot, {}),
          disabled: F.status !== "enabled",
          onClick: async () => Ce(F.id)
        },
        {
          key: "viewTools",
          icon: /* @__PURE__ */ e.jsx(jt, {}),
          permission: "system:toolsets:view",
          disabled: F.status !== "enabled",
          tooltip: t("settings.toolsets.viewTools", { defaultValue: "View Tools" }),
          onClick: async () => re(F.id)
        },
        {
          key: "viewConfig",
          icon: /* @__PURE__ */ e.jsx(Os, {}),
          permission: "system:toolsets:view",
          tooltip: t("settings.toolsets.viewConfig", { defaultValue: "View Configuration" }),
          onClick: async () => Q(F.config),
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
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(
          w.Search,
          {
            placeholder: t("settings.toolsets.searchPlaceholder", { defaultValue: "Search toolsets..." }),
            style: { width: 300 },
            onSearch: (c) => g(c),
            allowClear: !0
          }
        ),
        /* @__PURE__ */ e.jsxs(
          X,
          {
            placeholder: t("settings.toolsets.typePlaceholder", { defaultValue: "Select type" }),
            value: G,
            onChange: (c) => ne(c),
            options: k == null ? void 0 : k.map((c) => ({
              label: c.name,
              value: c.tool_set_type
            })),
            style: { minWidth: 200 },
            allowClear: !0,
            showSearch: !0,
            children: [
              /* @__PURE__ */ e.jsx(X.Option, { value: "", children: "All" }),
              k == null ? void 0 : k.map((c) => /* @__PURE__ */ e.jsx(X.Option, { value: c.tool_set_type, children: c.name }, c.tool_set_type))
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ge.Group,
          {
            optionType: "button",
            value: se,
            onChange: (c) => K(c.target.value),
            options: [
              { value: "user", label: t("settings.toolsets.scopeUser", { defaultValue: "User toolsets" }) },
              { value: "all", label: t("settings.toolsets.scopeAll", { defaultValue: "All toolsets" }) }
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(
          L,
          {
            icon: /* @__PURE__ */ e.jsx(Pe, {}),
            onClick: B,
            loading: ee,
            children: a("refresh", { defaultValue: "Refresh" })
          }
        ),
        /* @__PURE__ */ e.jsx(je, { permission: "system:toolsets:create", children: /* @__PURE__ */ e.jsx(
          L,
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
      De,
      {
        columns: Fe,
        dataSource: (b == null ? void 0 : b.data) || [],
        loading: ee,
        rowKey: "id",
        pagination: {
          total: (b == null ? void 0 : b.total) || 0,
          current: (b == null ? void 0 : b.current) || 1,
          pageSize: (b == null ? void 0 : b.page_size) || 10,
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
        title: d ? t("settings.toolsets.edit", { defaultValue: "Edit Toolset" }) : t("settings.toolsets.create", { defaultValue: "Create Toolset" }),
        open: i,
        loading: !p,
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
                    children: /* @__PURE__ */ e.jsx(w, { placeholder: t("settings.toolsets.namePlaceholder", { defaultValue: "Enter toolset name" }) })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  o.Item,
                  {
                    name: "description",
                    label: t("settings.toolsets.description", { defaultValue: "Description" }),
                    children: /* @__PURE__ */ e.jsx(
                      El,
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
                      X,
                      {
                        loading: S,
                        placeholder: t("settings.toolsets.typePlaceholder", { defaultValue: "Select type" }),
                        onChange: de,
                        value: U,
                        options: Z.map((c) => ({
                          label: c.name,
                          value: c.tool_set_type
                        })),
                        showSearch: !0
                      }
                    )
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  Ll,
                  {
                    name: "config",
                    schema: M == null ? void 0 : M.config_schema,
                    uiSchema: M == null ? void 0 : M.ui_schema,
                    type: U,
                    secretEditMode: !!d,
                    recordId: d == null ? void 0 : d.id
                  }
                ),
                /* @__PURE__ */ e.jsx(o.Item, { hidden: !0, name: "status", label: t("settings.toolsets.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(w, {}) })
              ] }),
              /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    type: "primary",
                    htmlType: "submit",
                    loading: W || ge,
                    children: d ? a("update", { defaultValue: "Update" }) : a("create", { defaultValue: "Create" })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  L,
                  {
                    htmlType: "button",
                    icon: /* @__PURE__ */ e.jsx(Ot, {}),
                    loading: ve,
                    onClick: Le,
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
      be,
      {
        title: t("settings.toolsets.configuration", { defaultValue: "Configuration" }),
        open: _,
        onCancel: () => z(!1),
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: () => z(!1), children: a("close", { defaultValue: "Close" }) }, "close")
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
        open: q,
        onCancel: () => f(!1),
        footer: [
          /* @__PURE__ */ e.jsx(L, { onClick: () => f(!1), children: a("close", { defaultValue: "Close" }) }, "close")
        ],
        width: 800,
        getContainer: ".site-layout",
        centered: !0,
        children: /* @__PURE__ */ e.jsx("div", { style: { maxHeight: "600px", overflow: "auto" }, children: T ? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40 }, children: /* @__PURE__ */ e.jsx(Pe, { style: { fontSize: 24 }, spin: !0 }) }) : H.length === 0 ? /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40, color: "#999" }, children: t("settings.toolsets.noTools", { defaultValue: "No tools available" }) }) : H.map((c, F) => {
          var ae, le, ie;
          return /* @__PURE__ */ e.jsx(
            ue,
            {
              style: { marginBottom: 16 },
              title: /* @__PURE__ */ e.jsxs(Y, { children: [
                /* @__PURE__ */ e.jsx(jt, {}),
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
}, { TextArea: Ut } = w;
function Ol(s, t) {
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
function Rl(s, t) {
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
function ms(s, t) {
  const a = t.trim();
  return !a || s.some((l) => l.value === a) ? s : [...s, { value: a, label: a }];
}
function Pl(s, t, a, l) {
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
  return ms(i, a);
}
const Nl = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), l = Me(), { enableSkillToolBinding: n } = Ft(), [i] = o.useForm(), [r, p] = x(""), [u, d] = x(), [m, j] = x("user"), [g, _] = x(!1), [z, $] = x(null), [v, U] = x(null), [J, q] = x(!1), [f] = o.useForm(), [H, A] = x(!1), [G, ne] = x(null), [se, K] = x([]), [O, P] = x({}), [ee, b] = x([]), [B, S] = x(!1), k = he(() => [
    {
      value: "*",
      label: t("settings.skills.patternToolsetAll", { defaultValue: "* (all toolsets)" })
    },
    ...se.map((y) => ({
      value: y.id,
      label: `${y.name} (${y.id})`
    }))
  ], [se, t]), M = Se(() => {
    K([]), P({}), b([]);
  }, []), { loading: Z, data: W, refresh: oe } = C(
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
  ), { data: ge = [] } = C(() => V.system.listSkillDomains()), Ae = (W == null ? void 0 : W.data) || [], Ee = (W == null ? void 0 : W.total) || 0, { run: Ce } = C(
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
  ), ve = Se(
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
  ), { loading: _e, run: Le } = C(
    (y) => V.system.uploadSkill(y.body, y.file),
    {
      manual: !0,
      onSuccess: () => {
        s.success(t("settings.skills.uploadSuccess", { defaultValue: "Skill uploaded" })), q(!1), f.resetFields(), oe();
      },
      onError: () => {
        s.error(t("settings.skills.uploadFailed", { defaultValue: "Upload failed" }));
      }
    }
  ), T = Se(
    async (y) => {
      var c;
      S(!0);
      try {
        const [F, ae] = await Promise.all([
          V.system.listToolSets(
            { page_size: 1e3, include_tools: !0 }
          ),
          V.system.listSkillAiToolBindings(
            { id: y, current: 1, page_size: 1e3 }
          )
        ]), le = ((c = F.data) == null ? void 0 : c.filter((tt) => tt.status === "enabled")) || [];
        K(le);
        const { selections: ie, extraPatterns: $e } = Ol(ae.data || [], le);
        P(ie), b($e);
      } catch {
        s.error(t("settings.skills.aiToolsLoadFailed", { defaultValue: "Failed to load AI tool bindings" })), M();
      } finally {
        S(!1);
      }
    },
    [M, t]
  );
  Ue(() => {
    !g || !(z != null && z.id) || !n || T(z.id);
  }, [g, z == null ? void 0 : z.id, n, T]);
  const re = (y, c) => {
    P((F) => ({ ...F, [y]: c }));
  }, xe = (y, c, F) => {
    P((ae) => ({
      ...ae,
      [y]: F ? [...c] : []
    }));
  }, Te = () => {
    $(null), U(null), i.resetFields(), M(), _(!0);
  }, Ne = (y) => {
    $(y), U(null), i.setFieldsValue({
      name: y.name,
      description: y.description,
      category: y.category,
      domain: y.domain
    }), M(), _(!0);
  }, R = (y) => {
    $(null), U(y), i.setFieldsValue({
      name: t("settings.skills.cloneNameDefault", { name: y.name, defaultValue: "{{name}} (copy)" }),
      description: y.description,
      category: y.category,
      domain: y.domain
    }), M(), _(!0);
  }, D = () => {
    i.validateFields().then(async (y) => {
      A(!0);
      try {
        if (z) {
          const c = {
            name: y.name,
            description: y.description ?? "",
            category: y.category ?? "",
            domain: y.domain ?? ""
          };
          if (await V.system.updateSkill({ id: z.id }, c), n) {
            const F = Rl(O, ee);
            await V.system.replaceSkillAiToolBindings(
              { id: z.id },
              { bindings: F }
            );
          }
          s.success(t("settings.skills.updateSuccess", { defaultValue: "Skill updated" }));
        } else if (v) {
          const c = {
            source_id: v.id,
            name: y.name,
            description: y.description ?? "",
            category: y.category ?? "",
            domain: y.domain ?? ""
          }, { id: F } = await V.system.cloneSkill(c);
          s.success(t("settings.skills.cloneSuccess", { defaultValue: "Skill cloned" })), _(!1), U(null), i.resetFields(), M(), oe(), F && l(`/system/settings/skills/${F}/edit`);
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
        _(!1), $(null), U(null), i.resetFields(), M(), oe();
      } catch {
        s.error(
          z ? t("settings.skills.updateFailed", { defaultValue: "Failed to update skill" }) : v ? t("settings.skills.cloneFailed", { defaultValue: "Failed to clone skill" }) : t("settings.skills.createFailed", { defaultValue: "Failed to create skill" })
        );
      } finally {
        A(!1);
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
  }, E = n && z, I = E ? 720 : 560, Q = !z && !v, Fe = [
    {
      title: t("settings.skills.name", { defaultValue: "Name" }),
      dataIndex: "name",
      key: "name",
      ellipsis: !0,
      render: (y, c) => /* @__PURE__ */ e.jsxs(Y, { size: 8, wrap: !0, children: [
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
                    loading: G === c.id,
                    onChange: (ae) => void ve(c, ae)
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
              icon: /* @__PURE__ */ e.jsx(nt, {}),
              tooltip: c.is_preset ? t("settings.skills.presetDisabledManageFiles", {
                defaultValue: "Built-in skills cannot edit files."
              }) : t("settings.skills.actionManageFiles", { defaultValue: "Manage files" }),
              onClick: async () => l(`/system/settings/skills/${c.id}/edit`),
              permission: "system:skills:edit_files",
              disabled: !!c.is_preset
            },
            {
              key: "view",
              icon: /* @__PURE__ */ e.jsx(ss, {}),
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
              icon: /* @__PURE__ */ e.jsx(es, {}),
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
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(
          w.Search,
          {
            placeholder: a("search", { defaultValue: "Search" }),
            allowClear: !0,
            onSearch: p,
            style: { width: 300 }
          }
        ),
        /* @__PURE__ */ e.jsx(
          X,
          {
            placeholder: t("settings.skills.domain", { defaultValue: "Domain" }),
            allowClear: !0,
            style: { width: 200 },
            value: u,
            onChange: d,
            options: ge.map((y) => ({ value: y, label: y }))
          }
        ),
        /* @__PURE__ */ e.jsx(
          Ge.Group,
          {
            optionType: "button",
            value: m,
            onChange: (y) => j(y.target.value),
            options: [
              { value: "user", label: t("settings.skills.scopeUser", { defaultValue: "User skills" }) },
              { value: "all", label: t("settings.skills.scopeAll", { defaultValue: "All skills" }) }
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
        /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => oe(), children: a("refresh", { defaultValue: "Refresh" }) }),
        /* @__PURE__ */ e.jsx(je, { permission: "system:skills:create", children: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: Te, children: t("settings.skills.create", { defaultValue: "Create skill" }) }) }),
        /* @__PURE__ */ e.jsx(je, { permission: "system:skills:create", children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Rt, {}), onClick: () => q(!0), children: t("settings.skills.upload", { defaultValue: "Upload skill" }) }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs(ue, { children: [
      /* @__PURE__ */ e.jsx(
        De,
        {
          rowKey: "id",
          loading: Z,
          columns: Fe,
          dataSource: Ae,
          pagination: { total: Ee, pageSize: 10, showSizeChanger: !0 }
        }
      ),
      /* @__PURE__ */ e.jsx(
        be,
        {
          title: z ? t("settings.skills.editSkill", { defaultValue: "Edit skill" }) : v ? t("settings.skills.cloneSkill", { defaultValue: "Clone skill" }) : t("settings.skills.createSkill", { defaultValue: "Create skill" }),
          open: g,
          onOk: D,
          onCancel: () => {
            _(!1), $(null), U(null), M();
          },
          confirmLoading: H,
          width: I,
          getContainer: ".site-layout",
          children: /* @__PURE__ */ e.jsxs(o, { form: i, layout: "vertical", autoComplete: "off", children: [
            /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: t("settings.skills.name", { defaultValue: "Name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(w, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "description", label: t("settings.skills.description", { defaultValue: "Description" }), children: /* @__PURE__ */ e.jsx(Ut, { rows: 2 }) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "category", label: t("settings.skills.category", { defaultValue: "Category" }), children: /* @__PURE__ */ e.jsx(w, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "domain", label: t("settings.skills.domain", { defaultValue: "Domain" }), children: /* @__PURE__ */ e.jsx(X, { allowClear: !0, placeholder: a("optional", { defaultValue: "Optional" }), options: ge.map((y) => ({ value: y, label: y })) }) }),
            Q && /* @__PURE__ */ e.jsx(o.Item, { name: "content", label: t("settings.skills.initialContent", { defaultValue: "Initial SKILL.md content (optional)" }), children: /* @__PURE__ */ e.jsx(Ut, { rows: 6, placeholder: `---
name: my-skill
description: ...
---

# My Skill` }) }),
            E && /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(we, { spinning: B, children: se.length > 0 ? /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx(Y, { direction: "vertical", size: "middle", style: {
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
                        pt,
                        {
                          checked: ae,
                          indeterminate: le,
                          onChange: (ie) => xe(y.id, c, ie.target.checked)
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { children: y.name })
                    ] }),
                    extra: y.description ? /* @__PURE__ */ e.jsx("span", { children: y.description }) : void 0,
                    children: (y.tools || []).length > 0 ? /* @__PURE__ */ e.jsx(pt.Group, { style: { width: "100%" }, value: F, onChange: (ie) => re(y.id, ie), children: /* @__PURE__ */ e.jsx(Y, { direction: "vertical", style: { width: "100%" }, children: (y.tools || []).map((ie) => /* @__PURE__ */ e.jsx(pt, { value: ie.name, children: /* @__PURE__ */ e.jsxs("div", { children: [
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
                /* @__PURE__ */ e.jsxs(Y, { direction: "vertical", style: { width: "100%" }, children: [
                  ee.map((y, c) => /* @__PURE__ */ e.jsxs(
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
                          Lt,
                          {
                            allowClear: !0,
                            style: { flex: 1, minWidth: 0 },
                            placeholder: t("settings.skills.patternToolsetPlaceholder", { defaultValue: "Toolset ID" }),
                            value: y.toolset_id,
                            options: ms(k, y.toolset_id),
                            filterOption: (F, ae) => {
                              const le = ae;
                              return `${(le == null ? void 0 : le.value) ?? ""} ${(le == null ? void 0 : le.label) ?? ""}`.toLowerCase().includes(F.toLowerCase());
                            },
                            onChange: (F) => {
                              const ae = typeof F == "string" ? F : "";
                              b(
                                (le) => le.map((ie, $e) => $e === c ? { ...ie, toolset_id: ae } : ie)
                              );
                            }
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          Lt,
                          {
                            allowClear: !0,
                            style: { flex: 1, minWidth: 0 },
                            placeholder: t("settings.skills.patternToolNamePlaceholder", { defaultValue: "Tool name" }),
                            value: y.tool_name,
                            options: Pl(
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
                              b(
                                (le) => le.map((ie, $e) => $e === c ? { ...ie, tool_name: ae } : ie)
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
                            onClick: () => b((F) => F.filter((ae, le) => le !== c)),
                            children: a("delete", { defaultValue: "Delete" })
                          }
                        )
                      ]
                    },
                    c
                  )),
                  /* @__PURE__ */ e.jsx(L, { type: "dashed", onClick: () => b((y) => [...y, { toolset_id: "", tool_name: "" }]), block: !0, children: t("settings.skills.addWildcardRow", { defaultValue: "Add pattern row" }) })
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
          open: J,
          onOk: de,
          onCancel: () => q(!1),
          confirmLoading: _e,
          getContainer: ".site-layout",
          children: /* @__PURE__ */ e.jsxs(o, { form: f, layout: "vertical", children: [
            /* @__PURE__ */ e.jsx(o.Item, { name: "file", label: t("settings.skills.file", { defaultValue: "File (.md or .zip)" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(ks, { maxCount: 1, beforeUpload: () => !1, accept: ".md,.zip", children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Rt, {}), children: a("selectFile", { defaultValue: "Select file" }) }) }) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "category", label: t("settings.skills.category", { defaultValue: "Category" }), children: /* @__PURE__ */ e.jsx(w, {}) }),
            /* @__PURE__ */ e.jsx(o.Item, { name: "domain", label: t("settings.skills.domain", { defaultValue: "Domain" }), children: /* @__PURE__ */ e.jsx(X, { allowClear: !0, placeholder: a("optional", { defaultValue: "Optional" }), options: ge.map((y) => ({ value: y, label: y })) }) })
          ] })
        }
      )
    ] })
  ] });
}, Ml = () => {
  const { message: s } = ye.useApp(), t = Me(), { t: a } = te("system"), { t: l } = te("task"), { t: n } = te("common"), [i] = o.useForm(), { data: r } = C(V.system.listLogStorageBackends), { data: p } = C(V.system.getTaskSettingFields), u = (r ?? []).map((v) => ({
    value: v.id,
    label: a(`settings.task.logStorage.${v.id}`, { defaultValue: v.name })
  })), { loading: d, refresh: m } = C(V.system.getTaskSettings, {
    onSuccess: (v) => {
      v && i.setFieldsValue(v);
    },
    onError: () => {
      s.error(a("settings.fetchFailed", { defaultValue: "Failed to fetch settings" }));
    }
  }), { loading: j, run: g } = C(V.system.updateTaskSettings, {
    manual: !0,
    onSuccess: () => {
      s.success(a("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), m();
    },
    onError: () => {
      s.error(a("settings.updateFailed", { defaultValue: "Failed to update settings" }));
    }
  }), _ = (v) => {
    g(v);
  }, z = (v) => {
    switch (v.value_type) {
      case "int":
      case "number":
        return /* @__PURE__ */ e.jsx(
          fe,
          {
            style: { width: "100%" },
            addonAfter: v.key.includes("retention_days") ? a("settings.days", { defaultValue: "Days" }) : void 0
          }
        );
      case "percentage":
        return /* @__PURE__ */ e.jsx(fe, { style: { width: "100%" }, min: 0, max: 100, step: 0.01, addonAfter: "%" });
      case "bool":
        return /* @__PURE__ */ e.jsx(pe, {});
      case "string_list":
        return /* @__PURE__ */ e.jsx(X, { mode: "tags", tokenSeparators: [","] });
      case "enum":
        return /* @__PURE__ */ e.jsx(X, { options: v.enum_options || [] });
      case "rich_text":
        return /* @__PURE__ */ e.jsx(us, { theme: "snow" });
      default:
        return /* @__PURE__ */ e.jsx(w, {});
    }
  }, $ = (v) => v.value_type === "int" || v.value_type === "number" || v.value_type === "percentage" ? [{ type: "number" }] : [];
  return /* @__PURE__ */ e.jsx(we, { spinning: d, children: /* @__PURE__ */ e.jsxs(
    o,
    {
      form: i,
      layout: "vertical",
      onFinish: _,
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
              X,
              {
                options: u,
                placeholder: a("settings.task.logStoragePlaceholder", { defaultValue: "Select backend" }),
                loading: r === void 0
              }
            )
          }
        ),
        (p ?? []).map((v) => /* @__PURE__ */ e.jsx(
          o.Item,
          {
            name: v.key,
            label: a(`settings.task.fields.${v.key}`, { defaultValue: v.key }),
            rules: $(v),
            valuePropName: v.value_type === "bool" ? "checked" : "value",
            children: z(v)
          },
          v.key
        )),
        /* @__PURE__ */ e.jsx(o.Item, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", loading: j, icon: /* @__PURE__ */ e.jsx(Ye, {}), children: n("save", { defaultValue: "Save" }) }),
          /* @__PURE__ */ e.jsx(L, { onClick: () => m(), icon: /* @__PURE__ */ e.jsx(Pe, {}), children: n("refresh", { defaultValue: "Refresh" }) }),
          /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(ls, {}), onClick: () => t("/tasks"), children: l("listTitle", { defaultValue: "Task List" }) }),
          /* @__PURE__ */ e.jsx(je, { permission: "task:schedule:list", children: /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Rs, {}), onClick: () => t("/tasks/schedules"), children: l("scheduledTasks", { defaultValue: "Scheduled Tasks" }) }) })
        ] }) })
      ]
    }
  ) });
}, { Text: qt } = Ie;
function Dl(s, t) {
  return t === "anonymous" ? s("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) : t === "user" ? s("settings.rateLimit.user", { defaultValue: "User" }) : t === "service_account" ? s("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) : t || "";
}
function ft(s) {
  var l, n;
  const t = (l = s.full_name) == null ? void 0 : l.trim(), a = (n = s.username) == null ? void 0 : n.trim();
  return t && a && t !== a ? `${t} (${a})` : t || a || s.id;
}
function ht(s) {
  var t;
  return ((t = s.name) == null ? void 0 : t.trim()) || s.id;
}
const gt = { marginBottom: 0 }, Ul = ({ onResetSubject: s }) => {
  const { t } = te("system"), { t: a } = te("common"), l = [
    { key: "anonymous", label: t("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) },
    { key: "user", label: t("settings.rateLimit.user", { defaultValue: "User" }) },
    { key: "service_account", label: t("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) }
  ], n = [
    { title: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }), dataIndex: "label", width: 180 },
    {
      title: `${t("settings.rateLimit.rate", { defaultValue: "Rate" })} / ${t("settings.rateLimit.period", { defaultValue: "Period" })}`,
      render: (i, r) => /* @__PURE__ */ e.jsx(o.Item, { style: gt, children: /* @__PURE__ */ e.jsxs(Y.Compact, { children: [
        /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "rate"], rules: [{ required: !0 }], noStyle: !0, children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: 88 } }) }),
        /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "period"], noStyle: !0, children: /* @__PURE__ */ e.jsx(w, { placeholder: "1m", style: { width: 72 } }) })
      ] }) })
    },
    {
      title: t("settings.rateLimit.burst", { defaultValue: "Burst" }),
      width: 120,
      render: (i, r) => /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "burst"], style: gt, children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: "100%" } }) })
    },
    {
      title: t("settings.rateLimit.quota", { defaultValue: "Quota" }),
      width: 120,
      render: (i, r) => /* @__PURE__ */ e.jsx(o.Item, { name: [r.key, "quota"], style: gt, children: /* @__PURE__ */ e.jsx(fe, { min: 0, style: { width: "100%" }, placeholder: "0" }) })
    },
    {
      title: a("actions", { defaultValue: "Actions" }),
      width: 64,
      render: (i, r) => /* @__PURE__ */ e.jsx(Ke, { actions: [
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
}, ql = () => {
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), { hasPermission: l } = It(), n = l("system:rate_limit:update"), [i] = o.useForm(), [r] = o.useForm(), [p, u] = x(!1), [d, m] = x(null), [j, g] = x({ current: 1, page_size: 10 }), [_, z] = x(""), [$, v] = x(""), [U, J] = x(""), q = o.useWatch("subject_type", r), f = o.useWatch("subject_id", r), { data: H, loading: A, refresh: G } = C(V.system.getRateLimitSettings, {
    onSuccess: (E) => i.setFieldsValue(E),
    onError: () => s.error(t("settings.fetchFailed", { defaultValue: "Failed to fetch settings" }))
  }), { loading: ne, run: se } = C(V.system.updateRateLimitSettings, {
    manual: !0,
    onSuccess: () => {
      s.success(t("settings.updateSuccess", { defaultValue: "Settings updated successfully" })), G();
    },
    onError: (E) => s.error(E.message || t("settings.updateFailed", { defaultValue: "Failed to update settings" }))
  }), { data: K, loading: O, refresh: P } = C(
    () => V.system.listRateLimitRules({ current: j.current, page_size: j.page_size, search: _ || void 0 }),
    { refreshDeps: [j.current, j.page_size, _] }
  ), { data: ee, loading: b } = C(
    () => V.authorization.listUsers({ current: 1, page_size: 100 })
  ), { data: B, loading: S } = C(
    () => V.authorization.listUsers({ current: 1, page_size: 100, keywords: $.trim() }),
    { debounceWait: 300, refreshDeps: [$], ready: $.trim().length > 0 }
  ), { data: k, loading: M } = C(
    () => V.authorization.getServiceAccounts({ current: 1, page_size: 100 })
  ), { data: Z, loading: W } = C(
    () => V.authorization.getServiceAccounts({ current: 1, page_size: 100, search: U.trim() }),
    { debounceWait: 300, refreshDeps: [U], ready: U.trim().length > 0 }
  ), oe = he(() => {
    const E = new Set(((ee == null ? void 0 : ee.data) ?? []).map((Q) => Q.id)), I = /* @__PURE__ */ new Set();
    for (const Q of (K == null ? void 0 : K.data) ?? [])
      Q.subject_type === "user" && Q.subject_id && !E.has(Q.subject_id) && I.add(Q.subject_id);
    return (d == null ? void 0 : d.subject_type) === "user" && d.subject_id && !E.has(d.subject_id) && I.add(d.subject_id), Array.from(I).sort();
  }, [ee, K, d]), ge = he(() => {
    const E = new Set(((k == null ? void 0 : k.data) ?? []).map((Q) => Q.id)), I = /* @__PURE__ */ new Set();
    for (const Q of (K == null ? void 0 : K.data) ?? [])
      Q.subject_type === "service_account" && Q.subject_id && !E.has(Q.subject_id) && I.add(Q.subject_id);
    return (d == null ? void 0 : d.subject_type) === "service_account" && d.subject_id && !E.has(d.subject_id) && I.add(d.subject_id), Array.from(I).sort();
  }, [k, K, d]), { data: Ae } = C(
    async () => (await Promise.all(oe.map(async (I) => {
      try {
        return await V.authorization.getUser({ id: I });
      } catch {
        return;
      }
    }))).filter((I) => !!I),
    { ready: oe.length > 0, refreshDeps: [oe.join(`
`)] }
  ), { data: Ee } = C(
    async () => (await Promise.all(ge.map(async (I) => {
      try {
        return await V.authorization.getServiceAccountById({ id: I });
      } catch {
        return;
      }
    }))).filter((I) => !!I),
    { ready: ge.length > 0, refreshDeps: [ge.join(`
`)] }
  ), Ce = he(() => {
    const E = /* @__PURE__ */ new Map();
    for (const I of [...(ee == null ? void 0 : ee.data) ?? [], ...(B == null ? void 0 : B.data) ?? [], ...Ae ?? []])
      E.set(I.id, I);
    return E;
  }, [ee, B, Ae]), ve = he(() => {
    const E = /* @__PURE__ */ new Map();
    for (const I of [...(k == null ? void 0 : k.data) ?? [], ...(Z == null ? void 0 : Z.data) ?? [], ...Ee ?? []])
      E.set(I.id, I);
    return E;
  }, [k, Z, Ee]), _e = he(() => {
    const I = (($.trim() ? B == null ? void 0 : B.data : ee == null ? void 0 : ee.data) ?? []).map((Q) => ({ value: Q.id, label: ft(Q) }));
    if (q === "user" && f && !I.some((Q) => Q.value === f)) {
      const Q = Ce.get(f);
      I.unshift({ value: f, label: Q ? ft(Q) : f });
    }
    return I;
  }, [$, B, ee, q, f, Ce]), Le = he(() => {
    const I = ((U.trim() ? Z == null ? void 0 : Z.data : k == null ? void 0 : k.data) ?? []).map((Q) => ({ value: Q.id, label: ht(Q) }));
    if (q === "service_account" && f && !I.some((Q) => Q.value === f)) {
      const Q = ve.get(f);
      I.unshift({ value: f, label: Q ? ht(Q) : f });
    }
    return I;
  }, [U, Z, k, q, f, ve]), T = [
    { value: "anonymous", label: t("settings.rateLimit.anonymous", { defaultValue: "Anonymous (IP)" }) },
    { value: "user", label: t("settings.rateLimit.user", { defaultValue: "User" }) },
    { value: "service_account", label: t("settings.rateLimit.serviceAccount", { defaultValue: "Service account" }) }
  ], re = (E, I) => {
    if (!I)
      return /* @__PURE__ */ e.jsx(qt, { type: "secondary", children: t("settings.rateLimit.subjectAll", { defaultValue: "All" }) });
    if (E === "user") {
      const Q = Ce.get(I), Fe = Q ? ft(Q) : I;
      return Fe === I ? Fe : /* @__PURE__ */ e.jsx(Xe, { title: I, children: Fe });
    }
    if (E === "service_account") {
      const Q = ve.get(I), Fe = Q ? ht(Q) : I;
      return Fe === I ? Fe : /* @__PURE__ */ e.jsx(Xe, { title: I, children: Fe });
    }
    return I;
  }, xe = () => {
    m(null), r.resetFields(), r.setFieldsValue({ subject_type: "user", period: "1m", enabled: !0, method: "GET", quota: 0 }), u(!0);
  }, Te = (E) => {
    m(E), r.setFieldsValue(E), u(!0);
  }, { run: Ne, loading: R } = C(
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
  }, de = [
    {
      title: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }),
      dataIndex: "subject_type",
      width: 160,
      render: (E) => Dl(t, E)
    },
    {
      title: t("settings.rateLimit.subjectName", { defaultValue: "Subject" }),
      dataIndex: "subject_id",
      ellipsis: !0,
      render: (E, I) => re(I.subject_type, E)
    },
    { title: t("settings.rateLimit.method", { defaultValue: "Method" }), dataIndex: "method", width: 90 },
    { title: t("settings.rateLimit.path", { defaultValue: "Path" }), dataIndex: "path", ellipsis: !0 },
    { title: t("settings.rateLimit.rate", { defaultValue: "Rate" }), dataIndex: "rate", width: 80 },
    { title: t("settings.rateLimit.period", { defaultValue: "Period" }), dataIndex: "period", width: 80 },
    { title: t("settings.rateLimit.burst", { defaultValue: "Burst" }), dataIndex: "burst", width: 80 },
    {
      title: a("actions", { defaultValue: "Actions" }),
      width: 150,
      render: (E, I) => /* @__PURE__ */ e.jsx(Ke, { actions: [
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
  return /* @__PURE__ */ e.jsxs(we, { spinning: A, children: [
    (H == null ? void 0 : H.memory_warn) && /* @__PURE__ */ e.jsx(
      it,
      {
        type: "warning",
        showIcon: !0,
        style: { marginBottom: 16 },
        message: t("settings.rateLimit.memoryWarn", { defaultValue: "Cluster mode with in-memory store: limits are per node. Use rate_limit.store=redis for cluster-wide limits." })
      }
    ),
    /* @__PURE__ */ e.jsxs(o, { form: i, layout: "vertical", onFinish: se, disabled: !n, children: [
      /* @__PURE__ */ e.jsxs(Y, { wrap: !0, align: "center", style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsx(o.Item, { name: "enabled", label: t("settings.rateLimit.enabled", { defaultValue: "Enable rate limiting" }), valuePropName: "checked", style: { marginBottom: 0 }, children: /* @__PURE__ */ e.jsx(pe, {}) }),
        /* @__PURE__ */ e.jsxs(qt, { type: "secondary", children: [
          t("settings.rateLimit.storeLabel", { defaultValue: "Store" }),
          ": ",
          (H == null ? void 0 : H.store) || "memory",
          " · ",
          t("settings.rateLimit.failOpen", { defaultValue: "Fail open" }),
          ": ",
          String((H == null ? void 0 : H.fail_open) ?? !0)
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(et, { children: t("settings.rateLimit.defaults", { defaultValue: "Default shared buckets" }) }),
      /* @__PURE__ */ e.jsx(
        Ul,
        {
          onResetSubject: (E) => D({
            scope: "subject",
            subject_type: E,
            subject_id: "",
            rule_id: ""
          })
        }
      ),
      /* @__PURE__ */ e.jsx(je, { permission: "system:rate_limit:update", children: /* @__PURE__ */ e.jsxs(Y, { style: { marginTop: 12 }, children: [
        /* @__PURE__ */ e.jsx(L, { type: "primary", htmlType: "submit", icon: /* @__PURE__ */ e.jsx(Ye, {}), loading: ne, children: a("save", { defaultValue: "Save" }) }),
        /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => G(), children: a("refresh", { defaultValue: "Refresh" }) }),
        /* @__PURE__ */ e.jsx(
          Yt,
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
    /* @__PURE__ */ e.jsx(et, { children: t("settings.rateLimit.routeRules", { defaultValue: "Route rules" }) }),
    /* @__PURE__ */ e.jsxs(Y, { style: { marginBottom: 12 }, children: [
      /* @__PURE__ */ e.jsx(
        w.Search,
        {
          allowClear: !0,
          placeholder: a("search", { defaultValue: "Search" }),
          onSearch: (E) => {
            z(E), g((I) => ({ ...I, current: 1 }));
          },
          style: { width: 240 }
        }
      ),
      /* @__PURE__ */ e.jsx(je, { permission: "system:rate_limit:update", children: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: xe, children: a("create", { defaultValue: "Create" }) }) }),
      /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: () => P(), children: a("refresh", { defaultValue: "Refresh" }) })
    ] }),
    /* @__PURE__ */ e.jsx(
      De,
      {
        rowKey: "id",
        loading: O,
        columns: de,
        dataSource: (K == null ? void 0 : K.data) || [],
        pagination: {
          current: (K == null ? void 0 : K.current) || j.current,
          pageSize: (K == null ? void 0 : K.page_size) || j.page_size,
          total: (K == null ? void 0 : K.total) || 0,
          onChange: (E, I) => g({ current: E, page_size: I })
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      be,
      {
        open: p,
        title: d ? t("settings.rateLimit.editRule", { defaultValue: "Edit rule" }) : t("settings.rateLimit.createRule", { defaultValue: "Create rule" }),
        onCancel: () => {
          u(!1), v(""), J("");
        },
        onOk: () => r.submit(),
        confirmLoading: R,
        destroyOnHidden: !0,
        children: /* @__PURE__ */ e.jsxs(o, { form: r, layout: "vertical", onFinish: Ne, disabled: !n, children: [
          /* @__PURE__ */ e.jsx(o.Item, { name: "subject_type", label: t("settings.rateLimit.subjectType", { defaultValue: "Subject" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(
            X,
            {
              options: T,
              onChange: () => {
                r.setFieldValue("subject_id", void 0), v(""), J("");
              }
            }
          ) }),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "subject_id",
              label: q === "anonymous" ? t("settings.rateLimit.subjectId", { defaultValue: "Subject ID" }) : t("settings.rateLimit.subjectName", { defaultValue: "Subject" }),
              extra: t("settings.rateLimit.subjectIdHint", { defaultValue: "Empty = all subjects of this type" }),
              children: q === "user" ? /* @__PURE__ */ e.jsx(
                X,
                {
                  allowClear: !0,
                  showSearch: !0,
                  filterOption: !1,
                  placeholder: t("settings.rateLimit.selectUser", { defaultValue: "Select a user" }),
                  loading: b || S,
                  options: _e,
                  onSearch: v,
                  onOpenChange: (E) => {
                    E || v("");
                  }
                }
              ) : q === "service_account" ? /* @__PURE__ */ e.jsx(
                X,
                {
                  allowClear: !0,
                  showSearch: !0,
                  filterOption: !1,
                  placeholder: t("settings.rateLimit.selectServiceAccount", { defaultValue: "Select a service account" }),
                  loading: M || W,
                  options: Le,
                  onSearch: J,
                  onOpenChange: (E) => {
                    E || J("");
                  }
                }
              ) : /* @__PURE__ */ e.jsx(w, { placeholder: t("settings.rateLimit.subjectIdHint", { defaultValue: "Empty = all subjects of this type" }) })
            }
          ),
          /* @__PURE__ */ e.jsx(o.Item, { name: "method", label: t("settings.rateLimit.method", { defaultValue: "Method" }), children: /* @__PURE__ */ e.jsx(w, { placeholder: "GET" }) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "path", label: t("settings.rateLimit.path", { defaultValue: "Path" }), extra: t("settings.rateLimit.pathHint", { defaultValue: "Gin full path, e.g. /api/ai/chat/sessions/:sessionId. Empty = shared bucket." }), children: /* @__PURE__ */ e.jsx(w, {}) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "rate", label: t("settings.rateLimit.rate", { defaultValue: "Rate" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(fe, { min: 1, style: { width: "100%" } }) }),
          /* @__PURE__ */ e.jsx(o.Item, { name: "period", label: t("settings.rateLimit.period", { defaultValue: "Period" }), children: /* @__PURE__ */ e.jsx(w, { placeholder: "1m" }) }),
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
}, { TextArea: $l } = w, Bl = /^[-_a-zA-Z0-9.]+$/, Hl = () => {
  const { message: s, modal: t } = ye.useApp(), a = Me(), { t: l } = te("system"), { t: n } = te("common"), i = (b) => {
    if (!b) return "-";
    const B = new Date(b);
    return Number.isNaN(B.getTime()) ? "-" : dt(B);
  }, [r] = o.useForm(), [p, u] = x(!1), [d, m] = x(null), [j, g] = x(""), [_, z] = x(1), [$, v] = x(10), { loading: U, data: J, refresh: q } = C(
    () => el({ current: _, page_size: $, search: j }),
    {
      refreshDeps: [_, $, j],
      onError: (b) => {
        s.error(l("settings.organizations.fetchFailed", { defaultValue: "Failed to fetch organizations" })), console.error("Failed to fetch organizations:", b);
      }
    }
  ), { loading: f, run: H } = C(
    (b) => tl(b),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.createSuccess", { defaultValue: "Organization created successfully" })), u(!1), r.resetFields(), m(null), q();
      },
      onError: (b) => {
        s.error((b == null ? void 0 : b.err) || l("settings.organizations.createFailed", { defaultValue: "Failed to create organization" }));
      }
    }
  ), { loading: A, run: G } = C(
    ({ id: b, ...B }) => sl({ id: b }, B),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.updateSuccess", { defaultValue: "Organization updated successfully" })), u(!1), r.resetFields(), m(null), q();
      },
      onError: (b) => {
        s.error((b == null ? void 0 : b.err) || l("settings.organizations.updateFailed", { defaultValue: "Failed to update organization" }));
      }
    }
  ), { run: ne } = C(
    (b) => ll({ id: b }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(l("settings.organizations.deleteSuccess", { defaultValue: "Organization deleted successfully" })), q();
      },
      onError: (b) => {
        s.error((b == null ? void 0 : b.err) || l("settings.organizations.deleteFailed", { defaultValue: "Failed to delete organization" }));
      }
    }
  ), se = () => {
    m(null), r.resetFields(), r.setFieldsValue({ status: "active" }), u(!0);
  }, K = (b) => {
    m(b), r.setFieldsValue({
      name: b.name,
      slug: b.slug,
      description: b.description,
      status: b.status
    }), u(!0);
  }, O = (b) => {
    t.confirm({
      title: l("settings.organizations.deleteConfirm", { defaultValue: "Delete Organization" }),
      content: l("settings.organizations.deleteConfirmContent", {
        defaultValue: `Are you sure you want to delete organization "${b.name}"? This action cannot be undone.`
      }),
      onOk: () => ne(b.id)
    });
  }, P = () => {
    r.validateFields().then((b) => {
      d ? G({ id: d.id, ...b }) : H(b);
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
      render: (b) => b || "-"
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
      render: (b) => /* @__PURE__ */ e.jsx(me, { color: b === "active" ? "green" : "default", children: b === "active" ? l("settings.organizations.active", { defaultValue: "Active" }) : l("settings.organizations.disabled", { defaultValue: "Disabled" }) })
    },
    {
      title: l("settings.organizations.createdAt", { defaultValue: "Created At" }),
      dataIndex: "created_at",
      key: "created_at",
      width: 200,
      render: (b) => i(b)
    },
    {
      title: n("actions", { defaultValue: "Actions" }),
      key: "actions",
      render: (b, B) => /* @__PURE__ */ e.jsx(
        Ke,
        {
          actions: [
            {
              key: "view",
              icon: /* @__PURE__ */ e.jsx(ss, {}),
              onClick: async () => a(`/system/settings/organizations/${B.id}`),
              permission: "system:organization:view"
            },
            {
              key: "edit",
              icon: /* @__PURE__ */ e.jsx(Be, {}),
              onClick: async () => K(B),
              permission: "system:organization:update"
            },
            {
              key: "delete",
              icon: /* @__PURE__ */ e.jsx(qe, {}),
              danger: !0,
              onClick: async () => O(B),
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
            w.Search,
            {
              placeholder: l("settings.organizations.searchPlaceholder", { defaultValue: "Search organizations..." }),
              allowClear: !0,
              onSearch: (b) => {
                g(b), z(1);
              },
              style: { width: 300 }
            }
          ) }),
          /* @__PURE__ */ e.jsx(Oe, { children: /* @__PURE__ */ e.jsxs(Y, { children: [
            /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Pe, {}), onClick: q, children: n("refresh", { defaultValue: "Refresh" }) }),
            /* @__PURE__ */ e.jsx(je, { permission: "system:organization:create", children: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: se, children: l("settings.organizations.create", { defaultValue: "Create Organization" }) }) })
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
      De,
      {
        columns: ee,
        dataSource: (J == null ? void 0 : J.data) || [],
        loading: U,
        rowKey: "id",
        pagination: {
          current: _,
          pageSize: $,
          total: (J == null ? void 0 : J.total) || 0,
          showSizeChanger: !0,
          showTotal: (b, B) => n("pagination.total", {
            defaultValue: `${B[0]}-${B[1]} of ${b} items`,
            start: B[0],
            end: B[1],
            total: b
          }),
          onChange: (b, B) => {
            z(b), v(B);
          }
        }
      }
    ) }),
    /* @__PURE__ */ e.jsx(
      be,
      {
        title: d ? l("settings.organizations.edit", { defaultValue: "Edit Organization" }) : l("settings.organizations.create", { defaultValue: "Create Organization" }),
        open: p,
        onOk: P,
        onCancel: () => {
          u(!1), r.resetFields(), m(null);
        },
        confirmLoading: f || A,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: r, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "name",
              label: l("settings.organizations.name", { defaultValue: "Name" }),
              rules: [{ required: !0, message: l("settings.organizations.nameRequired", { defaultValue: "Please enter organization name" }) }],
              children: /* @__PURE__ */ e.jsx(w, {})
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "slug",
              label: l("settings.organizations.slug", { defaultValue: "Slug" }),
              tooltip: l("settings.organizations.slugTooltip", { defaultValue: "Optional unique identifier. Only letters, digits, hyphens, underscores, and dots are allowed." }),
              rules: [{
                pattern: Bl,
                message: l("settings.organizations.slugInvalid", { defaultValue: "Slug may only contain letters, digits, hyphens, underscores, and dots" })
              }],
              children: /* @__PURE__ */ e.jsx(w, { placeholder: "my-org" })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "description",
              label: l("settings.organizations.description", { defaultValue: "Description" }),
              children: /* @__PURE__ */ e.jsx($l, { rows: 3 })
            }
          ),
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              name: "status",
              label: l("settings.organizations.status", { defaultValue: "Status" }),
              rules: [{ required: !0 }],
              children: /* @__PURE__ */ e.jsxs(X, { children: [
                /* @__PURE__ */ e.jsx(X.Option, { value: "active", children: l("settings.organizations.active", { defaultValue: "Active" }) }),
                /* @__PURE__ */ e.jsx(X.Option, { value: "disabled", children: l("settings.organizations.disabled", { defaultValue: "Disabled" }) })
              ] })
            }
          )
        ] })
      }
    )
  ] });
}, Kl = ({
  transformItems: s = (t) => t
}) => {
  const { t } = te("system"), a = Me(), l = Ys(), r = l.hash.replace("#", "") || "base", { enableMultiOrg: p } = Ft(), { hasPermission: u } = It(), d = [
    {
      key: "base",
      label: t("settings.tabs.base", { defaultValue: "Base Settings" }),
      children: /* @__PURE__ */ e.jsx(Fl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "security",
      label: t("settings.tabs.security", { defaultValue: "Security Settings" }),
      children: /* @__PURE__ */ e.jsx(fl, {}),
      hidden: !u("system:security:update")
    },
    {
      key: "oauth",
      label: t("settings.tabs.oauth", { defaultValue: "OAuth Settings" }),
      children: /* @__PURE__ */ e.jsx(pl, {}),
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
      children: /* @__PURE__ */ e.jsx(Tl, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "ai-models",
      label: t("settings.tabs.aiModels", { defaultValue: "AI Models" }),
      children: /* @__PURE__ */ e.jsx(Al, {}),
      hidden: !u("ai:models:view")
    },
    {
      key: "ai-toolsets",
      label: t("settings.tabs.toolSets", { defaultValue: "Tool Sets" }),
      children: /* @__PURE__ */ e.jsx(zl, {}),
      hidden: !u("system:toolsets:view")
    },
    {
      key: "skills",
      label: t("settings.tabs.skills", { defaultValue: "Skills" }),
      children: /* @__PURE__ */ e.jsx(Nl, {}),
      hidden: !u("system:skills:view")
    },
    {
      key: "task",
      label: t("settings.tabs.task", { defaultValue: "Task Settings" }),
      children: /* @__PURE__ */ e.jsx(Ml, {}),
      hidden: !u("system:settings:update")
    },
    {
      key: "rate-limit",
      label: t("settings.tabs.rateLimit", { defaultValue: "Rate Limit" }),
      children: /* @__PURE__ */ e.jsx(ql, {}),
      hidden: !u("system:rate_limit:view") && !u("system:rate_limit:update")
    },
    // Only show organization tab if multi-org is enabled
    ...p ? [{
      key: "organizations",
      label: t("settings.tabs.organizations", { defaultValue: "Organizations" }),
      children: /* @__PURE__ */ e.jsx(Hl, {}),
      hidden: !u("system:organization:view")
    }] : []
  ];
  return /* @__PURE__ */ e.jsx(ue, { title: t("settings.title", { defaultValue: "System Settings" }), children: /* @__PURE__ */ e.jsx(
    vt,
    {
      defaultActiveKey: r,
      onChange: (m) => {
        a(`${l.pathname}#${m}`);
      },
      items: s(d.filter((m) => !m.hidden), t)
    }
  ) });
}, Ra = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kl
}, Symbol.toStringTag, { value: "Module" })), Wl = () => {
  var ve, _e, Le;
  const { message: s, modal: t } = ye.useApp(), a = Me(), { id: l } = mt(), { t: n } = te("system"), { t: i } = te("common"), [r] = o.useForm(), [p] = o.useForm(), [u, d] = x(!1), [m, j] = x(!1), [g, _] = x(null), [z, $] = x(""), [v, U] = x(1), [J, q] = x(10), { data: f, loading: H, refresh: A } = C(
    () => al({ id: l }),
    {
      ready: !!l,
      onError: (T) => {
        s.error(n("settings.organizations.fetchFailed", { defaultValue: "Failed to fetch organization" })), console.error("Failed to fetch organization:", T);
      }
    }
  ), { data: G, loading: ne, refresh: se } = C(
    () => il({ id: l, current: v, page_size: J, search: z }),
    {
      ready: !!l,
      refreshDeps: [l, v, J, z],
      onError: (T) => {
        s.error(n("settings.organizations.users.fetchFailed", { defaultValue: "Failed to fetch organization users" })), console.error("Failed to fetch organization users:", T);
      }
    }
  ), { data: K, loading: O } = C(
    () => dl({ current: 1, page_size: 1e3 }),
    {
      ready: u
    }
  ), { data: P, loading: ee } = C(
    () => ul({ organization_id: l, current: 1, page_size: 1e3 }),
    {
      ready: !!l
    }
  ), { loading: b, run: B } = C(
    (T) => nl({ id: l }, T),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.addSuccess", { defaultValue: "User added to organization successfully" })), d(!1), r.resetFields(), se();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.addFailed", { defaultValue: "Failed to add user to organization" }));
      }
    }
  ), { loading: S, run: k } = C(
    (T) => ol({ id: l, user_id: g.id }, T),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.updateRolesSuccess", { defaultValue: "User roles updated successfully" })), j(!1), p.resetFields(), _(null), se();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.updateRolesFailed", { defaultValue: "Failed to update user roles" }));
      }
    }
  ), { run: M } = C(
    (T) => rl({ id: l, user_id: T }),
    {
      manual: !0,
      onSuccess: () => {
        s.success(n("settings.organizations.users.removeSuccess", { defaultValue: "User removed from organization successfully" })), se();
      },
      onError: (T) => {
        s.error((T == null ? void 0 : T.err) || n("settings.organizations.users.removeFailed", { defaultValue: "Failed to remove user from organization" }));
      }
    }
  ), Z = () => {
    d(!0), r.resetFields();
  }, W = (T) => {
    var re;
    _(T), p.setFieldsValue({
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
  }, ge = () => {
    r.validateFields().then((T) => {
      B(T);
    });
  }, Ae = () => {
    p.validateFields().then((T) => {
      k(T);
    });
  }, Ee = ((ve = K == null ? void 0 : K.data) == null ? void 0 : ve.filter((T) => {
    var re;
    return !((re = G == null ? void 0 : G.data) != null && re.some((xe) => xe.id === T.id));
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
        return /* @__PURE__ */ e.jsx(Y, { wrap: !0, children: ((xe = re.organization_roles) == null ? void 0 : xe.map((Te) => /* @__PURE__ */ e.jsx(me, { children: Te.name }, Te.id))) || /* @__PURE__ */ e.jsx(me, { children: "No roles" }) });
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
              onClick: async () => W(re)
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
        title: /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(
            L,
            {
              icon: /* @__PURE__ */ e.jsx(Ct, {}),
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
          A(), se();
        }, children: i("refresh", { defaultValue: "Refresh" }) }),
        loading: H,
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
        extra: /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(He, {}), onClick: Z, children: n("settings.organizations.users.add", { defaultValue: "Add User" }) }),
        style: { marginTop: 16 },
        children: /* @__PURE__ */ e.jsxs(Y, { direction: "vertical", style: { width: "100%" }, size: "middle", children: [
          /* @__PURE__ */ e.jsx(
            w.Search,
            {
              placeholder: n("settings.organizations.users.searchPlaceholder", { defaultValue: "Search users..." }),
              allowClear: !0,
              onSearch: (T) => {
                $(T), U(1);
              },
              style: { width: 300 }
            }
          ),
          /* @__PURE__ */ e.jsx(
            De,
            {
              columns: Ce,
              dataSource: (G == null ? void 0 : G.data) || [],
              loading: ne,
              rowKey: "id",
              pagination: {
                current: v,
                pageSize: J,
                total: (G == null ? void 0 : G.total) || 0,
                showSizeChanger: !0,
                showTotal: (T, [re, xe]) => i("pagination.total", {
                  defaultValue: "{{start}}-{{end}} of {{total}} items",
                  start: re,
                  end: xe,
                  total: T
                }),
                onChange: (T, re) => {
                  U(T), q(re);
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
        onOk: ge,
        onCancel: () => {
          d(!1), r.resetFields();
        },
        confirmLoading: b,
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
                X,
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
                X,
                {
                  mode: "multiple",
                  placeholder: n("settings.organizations.users.selectRoles", { defaultValue: "Select roles (optional)" }),
                  loading: ee,
                  options: ((_e = P == null ? void 0 : P.data) == null ? void 0 : _e.map((T) => ({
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
        open: m,
        onOk: Ae,
        onCancel: () => {
          j(!1), p.resetFields(), _(null);
        },
        confirmLoading: S,
        width: 600,
        getContainer: ".site-layout",
        children: /* @__PURE__ */ e.jsxs(o, { form: p, layout: "vertical", children: [
          /* @__PURE__ */ e.jsx(
            o.Item,
            {
              label: n("settings.organizations.users.user", { defaultValue: "User" }),
              children: /* @__PURE__ */ e.jsx(
                w,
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
                X,
                {
                  mode: "multiple",
                  placeholder: n("settings.organizations.users.selectRoles", { defaultValue: "Select roles" }),
                  loading: ee,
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
}, Pa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wl
}, Symbol.toStringTag, { value: "Module" })), Jl = wt(() => import("./markdown-viewer.js")), Gl = At(({ css: s }) => ({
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
})), { TextArea: $t } = w, Zl = (s) => s.toLowerCase().endsWith(".md");
function ps(s) {
  return s.map((t) => {
    var a;
    return {
      key: t.path,
      title: t.name,
      isLeaf: !t.is_dir,
      icon: t.is_dir ? /* @__PURE__ */ e.jsx(as, {}) : /* @__PURE__ */ e.jsx(is, {}),
      children: (a = t.children) != null && a.length ? ps(t.children) : void 0
    };
  });
}
function xt(s) {
  return s.includes("/") ? s.replace(/\/[^/]+$/, "") : "";
}
const Xl = () => {
  const { message: s, modal: t } = ye.useApp(), { styles: a } = Gl(), { id: l } = mt(), n = Me(), { t: i } = te("system"), [r, p] = x(null), [u, d] = x(null), [m, j] = x(!1), [g, _] = x(""), [z, $] = x(!1), [v, U] = x([]), [J, q] = x(!1), [f, H] = x(!1), [A, G] = x(""), [ne] = o.useForm(), [se, K] = x(null), [O, P] = x(null), [ee, b] = x(""), [B] = o.useForm(), { data: S } = C(
    () => l ? V.system.getSkill({ id: l }) : Promise.reject(new Error("No id")),
    { refreshDeps: [l], ready: !!l }
  ), { data: k, loading: M, refresh: Z } = C(
    () => l ? V.system.listSkillFilesTree({ id: l }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [l],
      ready: !!l,
      onSuccess: (R) => {
        if (!r) {
          for (const D of R)
            if (!D.is_dir && D.name === "SKILL.md") {
              d(D.path), p(D.path), j(!1);
              return;
            }
          for (const D of R)
            if (!D.is_dir && D.name === "SKILLS.md") {
              d(D.path), p(D.path), j(!1);
              return;
            }
        }
      }
    }
  ), W = !!(S != null && S.is_preset), oe = he(() => ps(k || []), [k]), ge = m && u ? u : r ? xt(r) : "", { loading: Ae } = C(() => !l || !r ? Promise.reject(new Error("No id or selected file")) : V.system.getSkillFile({ id: l, path: r || "" }), {
    refreshDeps: [l, r],
    ready: !!l && !!r,
    onSuccess: (R) => {
      _(R.data);
    },
    onBefore: () => {
      _("");
    },
    onError: () => s.error(i("settings.skills.editor.failedToLoadFile", { defaultValue: "Failed to load file" }))
  }), Ee = () => {
    !l || !r || W || V.system.putSkillFile({ id: l, path: r }, g).then(() => {
      s.success(i("settings.skills.editor.saved", { defaultValue: "Saved" })), $(!1);
    }).catch(() => s.error(i("settings.skills.editor.failedToSave", { defaultValue: "Failed to save" })));
  }, Ce = (R, D) => {
    const de = String(D.node.key), E = !D.node.isLeaf;
    d(de), j(E), D.node.isLeaf ? p(de) : p(null);
  }, ve = (R) => {
    R.event.preventDefault(), K({
      path: String(R.node.key),
      isDir: !R.node.isLeaf,
      x: R.event.clientX,
      y: R.event.clientY
    });
  }, _e = Se(() => K(null), []), Le = Se(
    (R) => {
      if (!l || !se || W) return;
      const { path: D, isDir: de } = se;
      switch (_e(), R) {
        case "open":
          p(D), d(D), j(!1);
          break;
        case "rename": {
          const E = D.includes("/") ? D.split("/").pop() : D;
          P({ path: D, isDir: de }), b(E), setTimeout(() => B.setFieldsValue({ name: E }), 0);
          break;
        }
        case "delete":
          t.confirm({
            title: i("settings.skills.editor.deleteConfirm", { defaultValue: "Delete?" }),
            content: de ? i("settings.skills.editor.deleteConfirmContentDir", { path: D, defaultValue: `Delete ${D}? This will remove the folder and all its contents.` }) : i("settings.skills.editor.deleteConfirmContent", { path: D, defaultValue: `Delete ${D}?` }),
            onOk: () => V.system.deleteSkillPath({ id: l, path: D }).then(() => {
              s.success(i("settings.skills.editor.deleted", { defaultValue: "Deleted" })), r === D && (p(null), _("")), u === D && (d(null), j(!1)), Z();
            }).catch(() => s.error(i("settings.skills.editor.failedToDelete", { defaultValue: "Failed to delete" })))
          });
          break;
        case "newFile":
          d(D), j(de), q(!0);
          break;
        case "newDir":
          d(D), j(de), H(!0);
          break;
      }
    },
    [l, se, _e, Z, r, u, B, i, W]
  ), T = () => {
    if (!l || !O || W) return;
    const R = (B.getFieldValue("name") ?? ee).trim();
    if (!R) {
      s.error(i("settings.skills.editor.nameRequired", { defaultValue: "Name is required" }));
      return;
    }
    if (!O.isDir && !/\.(md|txt)$/i.test(R)) {
      s.error(i("settings.skills.editor.fileNameExtension", { defaultValue: "File name must end with .md or .txt" }));
      return;
    }
    const D = xt(O.path), de = D ? `${D}/${R}` : R;
    if (de === O.path) {
      P(null);
      return;
    }
    V.system.moveSkillPath({ id: l }, { from_path: O.path, to_path: de }).then(() => {
      s.success(i("settings.skills.editor.renamed", { defaultValue: "Renamed" })), r === O.path && p(de), u === O.path && d(de), P(null), Z();
    }).catch(() => s.error(i("settings.skills.editor.failedToRename", { defaultValue: "Failed to rename" })));
  }, re = (R) => {
    if (!l || W) return;
    const D = String(R.dragNode.key), de = String(R.dragNode.title);
    let E;
    if (R.dropToGap) {
      const I = xt(String(R.node.key));
      E = I ? `${I}/${de}` : de;
    } else
      E = `${R.node.key}/${de}`;
    E !== D && V.system.moveSkillPath({ id: l }, { from_path: D, to_path: E }).then(() => {
      s.success(i("settings.skills.editor.moved", { defaultValue: "Moved" })), r === D && p(E), u === D && d(E), Z();
    }).catch(() => s.error(i("settings.skills.editor.failedToMove", { defaultValue: "Failed to move" })));
  }, xe = () => {
    const R = A.trim();
    if (!R || !l || W) return;
    const D = ge ? `${ge}/${R}` : R;
    if (!/\.(md|txt)$/i.test(R)) {
      s.error(i("settings.skills.editor.onlyMdTxtAllowed", { defaultValue: "Only .md and .txt files are allowed" }));
      return;
    }
    V.system.putSkillFile({ id: l, path: D }, "").then(() => {
      s.success(i("settings.skills.editor.fileCreated", { defaultValue: "File created" })), q(!1), G(""), Z(), p(D), _("");
    }).catch(() => s.error(i("settings.skills.editor.failedToCreateFile", { defaultValue: "Failed to create file" })));
  }, Te = () => {
    var de;
    const R = (de = ne.getFieldValue("name")) == null ? void 0 : de.trim();
    if (!R || !l || W) return;
    const D = ge ? `${ge}/${R}` : R;
    V.system.createSkillDir({ id: l }, { path: D }).then(() => {
      s.success(i("settings.skills.editor.folderCreated", { defaultValue: "Folder created" })), H(!1), ne.resetFields(), Z();
    }).catch(() => s.error(i("settings.skills.editor.failedToCreateFolder", { defaultValue: "Failed to create folder" })));
  }, Ne = () => {
    const R = u || r;
    !l || !R || W || t.confirm({
      title: i("settings.skills.editor.deleteConfirm", { defaultValue: "Delete?" }),
      content: i("settings.skills.editor.deleteConfirmContent", { path: R, defaultValue: `Delete ${R}?` }),
      onOk: () => V.system.deleteSkillPath({ id: l, path: R }).then(() => {
        s.success(i("settings.skills.editor.deleted", { defaultValue: "Deleted" })), r === R && (p(null), _("")), u === R && (d(null), j(!1)), Z();
      }).catch(() => s.error(i("settings.skills.editor.failedToDelete", { defaultValue: "Failed to delete" })))
    });
  };
  return l ? /* @__PURE__ */ e.jsxs(
    ue,
    {
      title: (S == null ? void 0 : S.name) ?? i("settings.skills.editor.skill", { defaultValue: "Skill" }),
      extra: /* @__PURE__ */ e.jsx(L, { type: "link", onClick: () => n("/system/settings#skills"), children: i("settings.skills.editor.backToSkills", { defaultValue: "Back to Skills" }) }),
      style: { height: "100%", display: "flex", flexDirection: "column", minHeight: "calc(100vh - 160px)" },
      styles: {
        body: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }
      },
      children: [
        W ? /* @__PURE__ */ e.jsx(
          it,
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
              /* @__PURE__ */ e.jsx(L, { size: "small", icon: /* @__PURE__ */ e.jsx(He, {}), disabled: W, onClick: () => q(!0), children: i("settings.skills.editor.file", { defaultValue: "File" }) }),
              /* @__PURE__ */ e.jsx(L, { size: "small", icon: /* @__PURE__ */ e.jsx(as, {}), disabled: W, onClick: () => H(!0), children: i("settings.skills.editor.folder", { defaultValue: "Folder" }) })
            ] }),
            M ? /* @__PURE__ */ e.jsx("div", { children: i("settings.skills.editor.loading", { defaultValue: "Loading..." }) }) : /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, overflow: "auto" }, children: /* @__PURE__ */ e.jsx(
              vs,
              {
                showIcon: !0,
                blockNode: !0,
                draggable: !W,
                expandedKeys: v,
                onExpand: (R) => U(R),
                selectedKeys: u ? [u] : [],
                onSelect: Ce,
                onRightClick: W ? void 0 : ve,
                onDrop: re,
                className: a.fileTree,
                treeData: oe
              }
            ) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", minHeight: 0 }, children: [
            r && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs(Y, { style: { marginBottom: 8, flexShrink: 0 }, children: [
                /* @__PURE__ */ e.jsx("span", { children: r }),
                /* @__PURE__ */ e.jsx(L, { type: "primary", icon: /* @__PURE__ */ e.jsx(Ye, {}), disabled: W || !z, onClick: Ee, children: i("settings.skills.editor.save", { defaultValue: "Save" }) }),
                /* @__PURE__ */ e.jsx(L, { danger: !0, icon: /* @__PURE__ */ e.jsx(qe, {}), disabled: W, onClick: Ne, children: i("settings.skills.editor.delete", { defaultValue: "Delete" }) })
              ] }),
              /* @__PURE__ */ e.jsx(we, { spinning: Ae, wrapperClassName: cl(a.editorSpin, "ez-editor-spin"), children: Zl(r) ? /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minHeight: 0, minWidth: 0, display: "flex", gap: 16 }, children: [
                /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, minWidth: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ e.jsx(
                  $t,
                  {
                    value: g,
                    readOnly: W,
                    onChange: (R) => {
                      _(R.target.value), $(!0);
                    },
                    style: { flex: 1, minHeight: 0, fontFamily: "monospace", resize: "none" },
                    spellCheck: !1
                  }
                ) }),
                /* @__PURE__ */ e.jsx("div", { style: { flex: 1, minHeight: 0, minWidth: 0, overflow: "auto", border: "1px solid #d9d9d9", borderRadius: 8, padding: 12 }, children: /* @__PURE__ */ e.jsx(St, { fallback: /* @__PURE__ */ e.jsx(Tt, {}), children: /* @__PURE__ */ e.jsx(Jl, { content: ds(g) }) }) })
              ] }) : /* @__PURE__ */ e.jsx(
                $t,
                {
                  value: g,
                  readOnly: W,
                  onChange: (R) => {
                    _(R.target.value), $(!0);
                  },
                  style: { flex: 1, minHeight: 0, fontFamily: "monospace", resize: "none" },
                  spellCheck: !1
                }
              ) })
            ] }),
            !r && /* @__PURE__ */ e.jsx("div", { style: { color: "#999" }, children: i("settings.skills.editor.selectFileToEdit", { defaultValue: "Select a file to edit" }) })
          ] })
        ] }),
        se && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              style: { position: "fixed", inset: 0, zIndex: 999 },
              onClick: _e,
              onContextMenu: (R) => R.preventDefault(),
              "aria-hidden": !0
            }
          ),
          /* @__PURE__ */ e.jsx("div", { style: { position: "fixed", left: se.x, top: se.y, zIndex: 1e3 }, children: /* @__PURE__ */ e.jsx(
            _s,
            {
              selectable: !1,
              items: [
                ...se.isDir ? [] : [{ key: "open", icon: /* @__PURE__ */ e.jsx(is, {}), label: i("settings.skills.editor.open", { defaultValue: "Open" }) }],
                { key: "rename", icon: /* @__PURE__ */ e.jsx(Be, {}), label: i("settings.skills.editor.rename", { defaultValue: "Rename" }) },
                { key: "delete", icon: /* @__PURE__ */ e.jsx(qe, {}), label: i("settings.skills.editor.delete", { defaultValue: "Delete" }), danger: !0 },
                { key: "newFile", icon: /* @__PURE__ */ e.jsx(Ps, {}), label: i("settings.skills.editor.newFile", { defaultValue: "New file" }) },
                { key: "newDir", icon: /* @__PURE__ */ e.jsx(Ns, {}), label: i("settings.skills.editor.newFolder", { defaultValue: "New folder" }) }
              ],
              onClick: ({ key: R }) => Le(R)
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsx(be, { getContainer: ".site-layout", title: i("settings.skills.editor.newFileTitle", { defaultValue: "New file" }), open: J, onOk: xe, onCancel: () => {
          q(!1), G("");
        }, okText: i("settings.skills.editor.create", { defaultValue: "Create" }), children: /* @__PURE__ */ e.jsx(w, { placeholder: i("settings.skills.editor.placeholderNewFile", { defaultValue: "filename.md or filename.txt" }), value: A, onChange: (R) => G(R.target.value) }) }),
        /* @__PURE__ */ e.jsx(be, { getContainer: ".site-layout", title: i("settings.skills.editor.newFolderTitle", { defaultValue: "New folder" }), open: f, onOk: () => ne.validateFields().then(Te), onCancel: () => H(!1), okText: i("settings.skills.editor.create", { defaultValue: "Create" }), children: /* @__PURE__ */ e.jsx(o, { form: ne, layout: "vertical", children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: i("settings.skills.editor.folderName", { defaultValue: "Folder name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(w, { placeholder: i("settings.skills.editor.placeholderFolder", { defaultValue: "folder-name" }) }) }) }) }),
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
            children: /* @__PURE__ */ e.jsx(o, { form: B, layout: "vertical", onValuesChange: (R, D) => b(D.name ?? ""), children: /* @__PURE__ */ e.jsx(o.Item, { name: "name", label: O != null && O.isDir ? i("settings.skills.editor.folderName", { defaultValue: "Folder name" }) : i("settings.skills.editor.fileName", { defaultValue: "File name" }), rules: [{ required: !0 }], children: /* @__PURE__ */ e.jsx(
              w,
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
}, Na = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xl
}, Symbol.toStringTag, { value: "Module" })), Ql = wt(() => import("./markdown-viewer.js")), Yl = () => {
  const { message: s } = ye.useApp(), { id: t } = mt(), a = Me(), { t: l } = te("system"), { data: n, loading: i } = C(
    () => t ? V.system.getSkill({ id: t }) : Promise.reject(new Error("No id")),
    { refreshDeps: [t], ready: !!t }
  ), { data: r, loading: p, mutate: u } = C(
    () => t ? V.system.previewSkill({ id: t }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [t],
      ready: !!t,
      onError: () => s.error(l("settings.skills.previewFailed", { defaultValue: "Failed to load preview" })),
      onBefore: () => u()
    }
  ), d = he(() => r == null ? void 0 : r.map((j) => ({
    key: j.file_name,
    label: j.file_name,
    children: /* @__PURE__ */ e.jsx(St, { fallback: /* @__PURE__ */ e.jsx(Tt, {}), children: /* @__PURE__ */ e.jsx(Ql, { content: ds(j.content) }) })
  })), [r]);
  if (!t) return null;
  const m = i || p;
  return /* @__PURE__ */ e.jsx(we, { spinning: m, children: /* @__PURE__ */ e.jsx(
    ue,
    {
      title: (n == null ? void 0 : n.name) ?? l("settings.skills.editor.previewTitle", { defaultValue: "Skill Preview" }),
      extra: /* @__PURE__ */ e.jsx(L, { type: "link", onClick: () => a("/system/settings#skills"), children: l("settings.skills.editor.backToSkills", { defaultValue: "Back to Skills" }) }),
      tabList: d
    }
  ) });
}, Ma = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yl
}, Symbol.toStringTag, { value: "Module" })), { Text: ke, Title: ea } = Ie, kt = ["agent", "llm", "tool"], Bt = {
  llm_request: { color: "blue", icon: /* @__PURE__ */ e.jsx(Hs, {}) },
  llm_response: { color: "green", icon: /* @__PURE__ */ e.jsx(Bs, {}) },
  token_usage: { color: "purple", icon: /* @__PURE__ */ e.jsx($s, {}) },
  tool_call: { color: "orange", icon: /* @__PURE__ */ e.jsx(jt, {}) },
  tool_result: { color: "cyan", icon: /* @__PURE__ */ e.jsx(nt, {}) },
  error: { color: "red", icon: /* @__PURE__ */ e.jsx(qs, {}) },
  summary: { color: "geekblue", icon: /* @__PURE__ */ e.jsx(nt, {}) }
}, Ht = {
  agent: "#1677ff",
  llm: "#52c41a",
  tool: "#fa8c16"
}, ta = {
  llm_request: "#1677ff",
  llm_response: "#52c41a",
  tool_call: "#fa8c16",
  tool_result: "#13c2c2",
  token_usage: "#722ed1",
  error: "#ff4d4f",
  summary: "#2f54eb"
}, fs = At(({ css: s }) => ({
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
})), hs = At(({ token: s, css: t }) => ({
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
function sa(s) {
  const t = s.map((l) => {
    const { parsed: n, isJSON: i } = ut(l.content);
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
      l.display = { text: JSON.stringify(u, null, 2), value: u }, r !== void 0 && a && (a.rawRequest = Pt(r)), p !== void 0 && (l.rawResponse = Pt(p));
    }
    a = null;
  }
  return t;
}
function la(s) {
  return s.cache_read_tokens != null || s.cache_write_tokens != null;
}
function gs(s, t) {
  return s <= 0 || t <= 0 ? 0 : Math.min(100, Math.round(t / s * 1e3) / 10);
}
function aa(s) {
  if (!s || s.total_tokens == null) return "";
  const t = s.total_tokens.toLocaleString();
  return s.cache_read_tokens == null || s.prompt_tokens <= 0 || s.cache_read_tokens <= 0 ? ` · ${t}` : ` · ${t} · cache ${gs(s.prompt_tokens, s.cache_read_tokens)}%`;
}
const yt = "#ff4d4f";
function xs(s, t) {
  if (!t || !s) return !1;
  if (typeof s.ok == "boolean") return !s.ok;
  const a = (s.result || "").trim();
  return a ? !!(a === "tool call failed" || /^unknown tool:/i.test(a) || /^tool .+ failed:/i.test(a)) : !1;
}
const ia = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const { styles: l } = hs();
  if (!s.isJSON)
    return /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
  const n = s.parsed, i = la(n), r = n.cache_read_tokens ?? 0, p = n.cache_write_tokens ?? 0, u = gs(n.prompt_tokens, r), d = [
    { key: "prompt", label: t("trace.promptTokens", { defaultValue: "Prompt Tokens" }), value: n.prompt_tokens },
    { key: "completion", label: t("trace.completionTokens", { defaultValue: "Completion Tokens" }), value: n.completion_tokens },
    { key: "total", label: t("trace.totalTokens", { defaultValue: "Total Tokens" }), value: n.total_tokens },
    { key: "active", label: t("trace.activeTokens", { defaultValue: "Active Tokens" }), value: n.active_tokens }
  ];
  return /* @__PURE__ */ e.jsxs("div", { className: l.tokenPanel, style: { maxHeight: a }, children: [
    /* @__PURE__ */ e.jsx("div", { className: l.tokenGrid, children: d.map((m) => m.value !== void 0 ? /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(at, { title: m.label, value: m.value, groupSeparator: "," }) }, m.key) : null) }),
    i && /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsxs("div", { className: l.tokenGrid, children: [
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          at,
          {
            title: t("trace.cacheReadTokens", { defaultValue: "Cache read" }),
            value: r,
            groupSeparator: ","
          }
        ) }),
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          at,
          {
            title: t("trace.cacheWriteTokens", { defaultValue: "Cache write" }),
            value: p,
            groupSeparator: ","
          }
        ) }),
        /* @__PURE__ */ e.jsx("div", { className: l.tokenStat, children: /* @__PURE__ */ e.jsx(
          at,
          {
            title: t("trace.cacheHitRate", { defaultValue: "Cache hit rate" }),
            value: u,
            precision: u % 1 === 0 ? 0 : 1,
            suffix: "%"
          }
        ) })
      ] }),
      /* @__PURE__ */ e.jsx(
        ws,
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
}, na = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const l = s.isJSON ? s.parsed : null, n = he(
    () => l != null && l.arguments ? rs(l.arguments) : null,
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
}, oa = ({
  entry: s,
  t,
  maxHeight: a
}) => {
  const l = s.isJSON ? s.parsed : null, n = he(
    () => l != null && l.result ? rs(l.result) : null,
    [l]
  );
  if (!l)
    return /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
  const i = xs(l, !0);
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
}, ct = { verticalAlign: "-2px" }, ra = ({ entry: s, t, maxHeight: a }) => {
  const [l, n] = x("request"), { styles: i } = fs({ isRaw: l === "raw" });
  return s.rawRequest ? /* @__PURE__ */ e.jsxs("div", { className: i.rawToggleWrap, children: [
    /* @__PURE__ */ e.jsx("div", { className: i.rawToggleHeader, children: /* @__PURE__ */ e.jsx(
      _t,
      {
        size: "small",
        value: l,
        onChange: (r) => n(r),
        options: [
          {
            value: "request",
            icon: /* @__PURE__ */ e.jsx(Gt, { style: ct }),
            title: t("trace.request", { defaultValue: "Request" })
          },
          {
            value: "raw",
            icon: /* @__PURE__ */ e.jsx(Zt, { style: ct }),
            title: t("trace.rawRequest", { defaultValue: "Raw Request" })
          }
        ]
      }
    ) }),
    l === "raw" ? /* @__PURE__ */ e.jsx(rt, { children: /* @__PURE__ */ e.jsx(Re, { payload: s.rawRequest, maxHeight: a }) }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a })
  ] }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
}, da = ({ entry: s, t, maxHeight: a }) => {
  const [l, n] = x("response"), { styles: i } = fs({ isRaw: l === "raw" });
  return s.rawResponse ? /* @__PURE__ */ e.jsxs("div", { className: i.rawToggleWrap, children: [
    /* @__PURE__ */ e.jsx("div", { className: i.rawToggleHeader, children: /* @__PURE__ */ e.jsx(
      _t,
      {
        size: "small",
        value: l,
        onChange: (r) => n(r),
        options: [
          {
            value: "response",
            icon: /* @__PURE__ */ e.jsx(Gt, { style: ct }),
            title: t("trace.response", { defaultValue: "Response" })
          },
          {
            value: "raw",
            icon: /* @__PURE__ */ e.jsx(Zt, { style: ct }),
            title: t("trace.rawResponse", { defaultValue: "Raw Response" })
          }
        ]
      }
    ) }),
    l === "raw" ? /* @__PURE__ */ e.jsx(rt, { children: /* @__PURE__ */ e.jsx(Re, { payload: s.rawResponse, maxHeight: a }) }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a })
  ] }) : /* @__PURE__ */ e.jsx(Re, { payload: s.display, maxHeight: a });
}, Kt = ({ entry: s, t, maxHeight: a }) => {
  const { event: l } = s;
  switch (l.event_type) {
    case "llm_request":
      return /* @__PURE__ */ e.jsx(ra, { entry: s, t, maxHeight: a });
    case "llm_response":
      return /* @__PURE__ */ e.jsx(da, { entry: s, t, maxHeight: a });
    case "token_usage":
      return /* @__PURE__ */ e.jsx(ia, { entry: s, t, maxHeight: a });
    case "tool_call":
      return /* @__PURE__ */ e.jsx(na, { entry: s, t, maxHeight: a });
    case "tool_result":
      return /* @__PURE__ */ e.jsx(oa, { entry: s, t, maxHeight: a });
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
function Wt(s) {
  return kt.indexOf(s);
}
function Jt(s, t) {
  return s > 0 ? ` (${t("trace.durationMs", {
    ms: s,
    defaultValue: `${s}ms`
  })})` : "";
}
function ua(s, t) {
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
    }), u = ta[r.event_type] || "#8c8c8c";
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
          label: `${p}${Jt(r.duration_ms, t)}`,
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
        const d = n.isJSON ? n.parsed : null, m = xs(d, n.isJSON), j = (d == null ? void 0 : d.tool_call_id) && a.get(d.tool_call_id) || "", g = j ? `${p}: ${j}` : p;
        return {
          id: r.id,
          entry: n,
          from: "tool",
          to: "agent",
          label: m ? `${g} · ${l}` : g,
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
        const d = n.isJSON ? n.parsed : null, m = aa(d);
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
        const d = i > 0 ? s[i - 1].event : void 0, m = (d == null ? void 0 : d.event_type) === "llm_request", j = `${p}${Jt(r.duration_ms, t)} · ${l}`;
        return m ? {
          id: r.id,
          entry: n,
          from: "llm",
          to: "agent",
          label: j,
          kind: "return",
          color: yt,
          failed: !0
        } : {
          id: r.id,
          entry: n,
          from: "agent",
          to: "agent",
          label: j,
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
const ca = ({ from: s, to: t, label: a, color: l, kind: n, failed: i, styles: r, cx: p }) => {
  const u = Wt(s), d = Wt(t), m = (Math.min(u, d) + 0.5) * (100 / 3), j = (Math.max(u, d) + 0.5) * (100 / 3), g = j - m, _ = d > u, z = n === "return";
  return /* @__PURE__ */ e.jsxs("div", { className: r.arrowTrack, children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: r.arrowLine,
        style: {
          left: `${m}%`,
          width: `${g}%`,
          borderTopColor: l,
          borderTopStyle: z ? "dashed" : "solid"
        }
      }
    ),
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: r.arrowHead,
        style: _ ? {
          left: `calc(${j}% - 2px)`,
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
          i && /* @__PURE__ */ e.jsx(ns, { className: r.failIcon }),
          /* @__PURE__ */ e.jsx("span", { children: a })
        ]
      }
    )
  ] });
}, ma = ({ entries: s, t, selectedId: a, onSelect: l }) => {
  const { styles: n, cx: i } = hs(), r = he(
    () => ua(s, t),
    [s, t]
  ), p = (u) => t(`trace.actors.${u}`, {
    defaultValue: u === "agent" ? "Agent" : u === "llm" ? "LLM" : "Tool"
  });
  return r.length === 0 ? /* @__PURE__ */ e.jsx(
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
        style: { borderColor: Ht[u], color: Ht[u] },
        children: p(u)
      },
      u
    )) }),
    /* @__PURE__ */ e.jsxs("div", { className: n.messageList, children: [
      /* @__PURE__ */ e.jsx("div", { className: n.lifelineBg, children: kt.map((u) => /* @__PURE__ */ e.jsx("div", { className: n.lifeline }, u)) }),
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
                  u.failed && /* @__PURE__ */ e.jsx(ns, { className: n.failIcon }),
                  /* @__PURE__ */ e.jsx("span", { children: u.label })
                ]
              }
            ) : /* @__PURE__ */ e.jsx(
              ca,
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
}, pa = () => {
  const { message: s, modal: t } = ye.useApp(), { t: a } = te("ai"), l = Me(), [n, i] = cs(), [r, p] = x(""), [u, d] = x(""), [m, j] = x("sequence"), [g, _] = x(
    null
  ), {
    data: z,
    loading: $,
    refresh: v
  } = C(() => V.ai.getAiTraceStatus(), {
    onError: () => {
      s.error(
        a("trace.statusFetchFailed", {
          defaultValue: "Failed to fetch AI debug status"
        })
      );
    }
  }), U = (z == null ? void 0 : z.enabled) ?? !1, { loading: J, run: q } = C(
    (S) => V.ai.toggleAiTrace({ enabled: S }),
    {
      manual: !0,
      onSuccess: (S, [k]) => {
        s.success(
          k ? a("trace.enableSuccess", {
            defaultValue: "AI debug tracing enabled"
          }) : a("trace.disableSuccess", {
            defaultValue: "AI debug tracing disabled"
          })
        ), v(), k || d("");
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
    loading: H,
    run: A
  } = C(
    (S) => V.ai.getAiTraceEvents({ trace_id: S }),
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
  ), G = Se(
    (S) => {
      d(S), _(null), A(S);
    },
    [A]
  ), ne = Ts(!1);
  Ue(() => {
    var M, Z;
    if (ne.current) return;
    ne.current = !0;
    const S = (M = n.get("trace_id")) == null ? void 0 : M.trim();
    S && (p(S), G(S));
    const k = (Z = n.get("view")) == null ? void 0 : Z.trim();
    k && j(k);
  }, [n, G, j]);
  const se = Se(() => {
    const S = r.trim();
    S && (i(
      (k) => {
        const M = new URLSearchParams(k);
        return M.set("trace_id", S), M;
      },
      { replace: !0 }
    ), G(S));
  }, [r, G, i]), K = Se(
    (S) => {
      const k = S ? a("trace.enableConfirm", {
        defaultValue: "Enable AI debug tracing? This will record detailed AI interaction data."
      }) : a("trace.disableConfirm", {
        defaultValue: "Disable AI debug tracing? All stored trace data will be deleted."
      });
      t.confirm({
        title: S ? a("trace.debugEnabled", { defaultValue: "AI Debug Enabled" }) : a("trace.debugDisabled", { defaultValue: "AI Debug Disabled" }),
        content: k,
        onOk: () => q(S)
      });
    },
    [a, q, t]
  ), O = Se(async () => {
    if (u)
      try {
        const S = await fetch(
          `/api/ai/trace/events/download?trace_id=${encodeURIComponent(u)}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
          }
        );
        if (!S.ok) throw new Error("download failed");
        const k = await S.blob(), M = window.URL.createObjectURL(k), Z = document.createElement("a");
        Z.href = M, Z.download = `ai-trace-${u}.json`, document.body.appendChild(Z), Z.click(), window.URL.revokeObjectURL(M), document.body.removeChild(Z);
      } catch {
        s.error(
          a("trace.downloadFailed", {
            defaultValue: "Failed to download trace data"
          })
        );
      }
  }, [u, a]), P = he(() => f ?? [], [f]), ee = he(() => sa(P), [P]);
  Ue(() => {
    _(null);
  }, [u, m]);
  const b = he(
    () => ee.map((S) => {
      const { event: k } = S, M = Bt[k.event_type] || {
        color: "gray",
        icon: /* @__PURE__ */ e.jsx(nt, {})
      }, Z = a(`trace.eventTypes.${k.event_type}`, {
        defaultValue: k.event_type
      });
      return {
        key: k.id,
        dot: M.icon,
        color: M.color,
        children: /* @__PURE__ */ e.jsx(
          Xt,
          {
            size: "small",
            defaultActiveKey: [k.id],
            items: [
              {
                key: k.id,
                label: /* @__PURE__ */ e.jsxs(Y, { size: "middle", children: [
                  /* @__PURE__ */ e.jsx(me, { color: M.color, children: Z }),
                  /* @__PURE__ */ e.jsxs(ke, { type: "secondary", style: { fontSize: 12 }, children: [
                    "#",
                    k.step_order
                  ] }),
                  k.duration_ms > 0 && /* @__PURE__ */ e.jsxs(ke, { type: "secondary", style: { fontSize: 12 }, children: [
                    a("trace.duration", { defaultValue: "Duration" }),
                    ":",
                    " ",
                    k.duration_ms,
                    "ms"
                  ] }),
                  /* @__PURE__ */ e.jsx(ke, { type: "secondary", style: { fontSize: 12 }, children: dt(k.created_at) })
                ] }),
                children: /* @__PURE__ */ e.jsx(rt, { children: /* @__PURE__ */ e.jsx(Kt, { entry: S, t: a, maxHeight: 400 }) })
              }
            ]
          }
        )
      };
    }),
    [ee, a]
  ), B = g ? Bt[g.event.event_type] : null;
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
                icon: /* @__PURE__ */ e.jsx(Ct, {}),
                onClick: () => l("/system/settings#ai-models"),
                children: a("trace.back", { defaultValue: "Back" })
              }
            ),
            /* @__PURE__ */ e.jsx(ea, { level: 4, style: { margin: 0 }, children: a("trace.title", { defaultValue: "AI Trace Viewer" }) })
          ] }),
          /* @__PURE__ */ e.jsxs(Y, { children: [
            /* @__PURE__ */ e.jsx(ke, { children: U ? a("trace.debugEnabled", {
              defaultValue: "AI Debug Enabled"
            }) : a("trace.debugDisabled", {
              defaultValue: "AI Debug Disabled"
            }) }),
            /* @__PURE__ */ e.jsx(
              pe,
              {
                checked: U,
                loading: $ || J,
                onChange: K
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsxs(Y.Compact, { style: { width: "100%" }, children: [
      /* @__PURE__ */ e.jsx(
        w,
        {
          placeholder: a("trace.traceIdPlaceholder", {
            defaultValue: "Enter trace ID to search"
          }),
          value: r,
          onChange: (S) => p(S.target.value),
          onPressEnter: se,
          prefix: /* @__PURE__ */ e.jsx(Ms, {}),
          allowClear: !0
        }
      ),
      /* @__PURE__ */ e.jsx(L, { type: "primary", onClick: se, loading: H, children: a("trace.search", { defaultValue: "Search" }) }),
      u && P.length > 0 && /* @__PURE__ */ e.jsx(L, { icon: /* @__PURE__ */ e.jsx(Ds, {}), onClick: O, children: a("trace.download", { defaultValue: "Download" }) })
    ] }) }),
    H ? /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx("div", { style: { textAlign: "center", padding: 40 }, children: /* @__PURE__ */ e.jsx(we, { size: "large" }) }) }) : u && P.length === 0 ? /* @__PURE__ */ e.jsx(ue, { children: /* @__PURE__ */ e.jsx(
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
          _t,
          {
            value: m,
            onChange: (S) => {
              j(S), i(
                (k) => {
                  const M = new URLSearchParams(k);
                  return M.set("view", S), M;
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
                icon: /* @__PURE__ */ e.jsx(Us, {})
              },
              {
                label: a("trace.viewTimeline", {
                  defaultValue: "Timeline"
                }),
                value: "timeline",
                icon: /* @__PURE__ */ e.jsx(ls, {})
              }
            ]
          }
        ),
        children: m === "sequence" ? /* @__PURE__ */ e.jsx(
          ma,
          {
            entries: ee,
            t: a,
            selectedId: g == null ? void 0 : g.event.id,
            onSelect: _
          }
        ) : /* @__PURE__ */ e.jsx(Ss, { items: b })
      }
    ) : null,
    /* @__PURE__ */ e.jsx(
      Qt,
      {
        title: g ? /* @__PURE__ */ e.jsxs(Y, { children: [
          /* @__PURE__ */ e.jsx(me, { color: (B == null ? void 0 : B.color) || "default", children: a(`trace.eventTypes.${g.event.event_type}`, {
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
        open: m === "sequence" && !!g,
        onClose: () => _(null),
        width: 800,
        getContainer: ".site-layout",
        styles: {
          body: { paddingRight: 0 },
          wrapper: { maxWidth: "100%" }
        },
        children: g && /* @__PURE__ */ e.jsx(rt, { children: /* @__PURE__ */ e.jsx(Kt, { entry: g, t: a }) }, g.event.id)
      }
    )
  ] });
}, Da = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pa
}, Symbol.toStringTag, { value: "Module" })), { Text: Je, Title: fa } = Ie, ha = wt(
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
  const { parsed: a, isJSON: l } = ut(s);
  return l ? /* @__PURE__ */ e.jsx(
    Vt,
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
}, xa = () => {
  var B;
  const { message: s } = ye.useApp(), { t } = te("system"), { t: a } = te("common"), l = Me(), { id: n } = mt(), [i, r] = x(void 0), [p, u] = x("schema"), [d, m] = x({}), [j, g] = x("{}"), [_, z] = x(null), [$, v] = x(null), { loading: U, data: J } = C(
    () => V.system.getToolSet({ id: n }),
    {
      ready: !!n,
      onError: () => {
        s.error(t("settings.toolsets.fetchFailed", { defaultValue: "Failed to fetch toolset" }));
      }
    }
  ), { loading: q, data: f } = C(
    () => V.system.getToolSetTools({ id: n }),
    {
      ready: !!n,
      onError: () => {
        s.error(t("settings.toolsets.fetchToolsFailed", { defaultValue: "Failed to fetch tools" }));
      }
    }
  ), H = f == null ? void 0 : f.find(
    (S) => {
      var k;
      return ((k = S.function) == null ? void 0 : k.name) === i;
    }
  ), { loading: A, run: G } = C(
    (S, k) => V.system.callTool({ id: n }, { name: S, parameters: k }),
    {
      manual: !0,
      onSuccess: (S) => {
        z((S == null ? void 0 : S.result) ?? "");
      },
      onError: (S) => {
        var M, Z;
        const k = ((Z = (M = S.response) == null ? void 0 : M.data) == null ? void 0 : Z.message) || S.message || t("settings.toolsets.callToolFailed", { defaultValue: "Tool call failed" });
        s.error(k), z(null);
      }
    }
  ), ne = Se((S) => {
    r(S), m({}), g("{}"), z(null), v(null);
  }, []), se = Se(() => {
    if (p === "schema")
      g(JSON.stringify(d, null, 2)), u("code");
    else {
      const { parsed: S, isJSON: k } = ut(j);
      k && (m(S), v(null)), u("schema");
    }
  }, [p, d, j]), K = Se((S) => {
    g(S);
    const { parsed: k, isJSON: M } = ut(S);
    M ? (m(k), v(null)) : v(t("settings.toolsets.invalidJSON", { defaultValue: "Invalid JSON" }));
  }, [t]), O = Se(() => {
    if (!i) {
      s.warning(t("settings.toolsets.selectToolFirst", { defaultValue: "Please select a tool first" }));
      return;
    }
    let S;
    if (p === "code") {
      if ($) {
        s.error(t("settings.toolsets.invalidJSON", { defaultValue: "Invalid JSON" }));
        return;
      }
      S = j;
    } else
      S = JSON.stringify(d);
    z(null), G(i, S);
  }, [i, p, d, j, $, G, t]), P = J, ee = (P == null ? void 0 : P.status) === "enabled" ? "green" : "red", b = (P == null ? void 0 : P.status) === "enabled" ? a("enabled", { defaultValue: "Enabled" }) : a("disabled", { defaultValue: "Disabled" });
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, children: /* @__PURE__ */ e.jsx("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: /* @__PURE__ */ e.jsxs(Y, { children: [
      /* @__PURE__ */ e.jsx(
        L,
        {
          icon: /* @__PURE__ */ e.jsx(Ct, {}),
          onClick: () => l("/system/settings#ai-toolsets"),
          children: t("settings.toolsets.backToList", { defaultValue: "Back" })
        }
      ),
      /* @__PURE__ */ e.jsx(fa, { level: 4, style: { margin: 0 }, children: t("settings.toolsets.debugTitle", { defaultValue: "Tool Debug" }) })
    ] }) }) }),
    /* @__PURE__ */ e.jsx(ue, { style: { marginBottom: 16 }, loading: U, children: P && /* @__PURE__ */ e.jsxs(Ve, { column: 2, size: "small", children: [
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.name", { defaultValue: "Name" }), children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: P.name }) }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.type", { defaultValue: "Type" }), children: /* @__PURE__ */ e.jsx(me, { color: "blue", children: String(P.type).toUpperCase() }) }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.description", { defaultValue: "Description" }), span: 2, children: P.description || "-" }),
      /* @__PURE__ */ e.jsx(Ve.Item, { label: t("settings.toolsets.status", { defaultValue: "Status" }), children: /* @__PURE__ */ e.jsx(me, { color: ee, children: b }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs(ue, { children: [
      /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.selectTool", { defaultValue: "Select Tool" }) }) }),
        q ? /* @__PURE__ */ e.jsx(we, { size: "small" }) : /* @__PURE__ */ e.jsx(
          X,
          {
            style: { width: "100%" },
            placeholder: t("settings.toolsets.selectToolPlaceholder", { defaultValue: "Select a tool to debug" }),
            value: i,
            onChange: ne,
            optionLabelProp: "label",
            children: (f ?? []).map((S) => {
              var W, oe;
              const k = ((W = S.function) == null ? void 0 : W.name) ?? "", M = ((oe = S.function) == null ? void 0 : oe.description) ?? "", Z = M ? `${k} - ${M}` : k;
              return /* @__PURE__ */ e.jsx(X.Option, { value: k, label: Z, children: /* @__PURE__ */ e.jsx(
                "div",
                {
                  style: {
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  title: Z,
                  children: Z
                }
              ) }, k);
            })
          }
        )
      ] }),
      H && /* @__PURE__ */ e.jsxs("div", { style: { marginBottom: 16 }, children: [
        /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }, children: [
          /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.parameters", { defaultValue: "Parameters" }) }),
          /* @__PURE__ */ e.jsx(
            Xe,
            {
              title: p === "schema" ? t("settings.toolsets.switchToCodeEditor", { defaultValue: "Switch to JSON editor" }) : t("settings.toolsets.switchToFormEditor", { defaultValue: "Switch to form editor" }),
              children: /* @__PURE__ */ e.jsx(
                L,
                {
                  size: "small",
                  icon: p === "schema" ? /* @__PURE__ */ e.jsx(Ks, {}) : /* @__PURE__ */ e.jsx(Ws, {}),
                  onClick: se
                }
              )
            }
          )
        ] }),
        p === "schema" ? (B = H.function) != null && B.parameters ? /* @__PURE__ */ e.jsx(
          Zs,
          {
            schema: H.function.parameters,
            value: d,
            onChange: m
          }
        ) : /* @__PURE__ */ e.jsx(Je, { type: "secondary", children: t("settings.toolsets.noParameters", { defaultValue: "This tool has no parameters" }) }) : /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(
            St,
            {
              fallback: /* @__PURE__ */ e.jsx("div", { style: { height: 200, display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ e.jsx(we, {}) }),
              children: /* @__PURE__ */ e.jsx(
                ha,
                {
                  value: j,
                  height: "200px",
                  onChange: K,
                  basicSetup: { lineNumbers: !0, foldGutter: !0 }
                }
              )
            }
          ),
          $ && /* @__PURE__ */ e.jsx(Je, { type: "danger", style: { fontSize: 12, marginTop: 4, display: "block" }, children: $ })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("div", { style: { marginBottom: _ !== null ? 16 : 0 }, children: /* @__PURE__ */ e.jsx(
        L,
        {
          type: "primary",
          icon: /* @__PURE__ */ e.jsx(Js, {}),
          loading: A,
          disabled: !i,
          onClick: O,
          children: t("settings.toolsets.callTool", { defaultValue: "Run" })
        }
      ) }),
      _ !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("div", { style: { marginBottom: 8 }, children: /* @__PURE__ */ e.jsx(Je, { strong: !0, children: t("settings.toolsets.result", { defaultValue: "Result" }) }) }),
        /* @__PURE__ */ e.jsx(ga, { content: _, maxHeight: 300 })
      ] })
    ] })
  ] });
}, Ua = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xa
}, Symbol.toStringTag, { value: "Module" })), ya = () => {
  const { t: s } = te("system"), [t] = cs(), a = t.get("provider"), l = t.get("code"), n = t.get("state"), [i, r] = x(null), [p, u] = x(null), [d, m] = x(null);
  return C(async () => {
    if (!l || !n || !a)
      throw new Error(s("settings.oauth.testConnection.missingRequiredParameters", { defaultValue: "Missing required parameters" }));
    const j = await V.system.testOauthCallback({ code: l, state: n, provider: a });
    if (!j.user_info)
      throw new Error(s("settings.oauth.testConnection.responseUserInfoIsNull", { defaultValue: "response user_info is null" }));
    if (!j.user)
      throw new Error(s("settings.oauth.testConnection.responseUserIsNull", { defaultValue: "response user is null" }));
    r(j.user), u(j.user_info);
  }, {
    onSuccess: () => {
      m({
        status: "success",
        message: s("settings.oauth.testConnection.success", { defaultValue: "Successfully tested connection" })
      });
    },
    onError: (j) => {
      m({
        status: "error",
        message: s("settings.oauth.testConnection.callbackFailed", { defaultValue: "Failed to test connection" }),
        error: j.message
      });
    }
  }), d ? /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx(
    Cs,
    {
      status: d.status,
      title: d.message,
      subTitle: d.error,
      extra: /* @__PURE__ */ e.jsxs(Y, { style: { display: !p || !i ? "none" : "inline-block", textAlign: "left" }, direction: "vertical", children: [
        /* @__PURE__ */ e.jsx(ue, { title: s("settings.oauth.testConnection.oauthUserInfo", { defaultValue: "OAuth User Info" }), children: /* @__PURE__ */ e.jsx(Vt, { value: p || {} }) }),
        /* @__PURE__ */ e.jsx(ue, { title: s("settings.oauth.testConnection.loginUserInfo", { defaultValue: "Login User Info" }), style: { marginTop: 16 }, children: /* @__PURE__ */ e.jsx(Vt, { value: i || {} }) })
      ] })
    }
  ) }) : /* @__PURE__ */ e.jsx(Tt, {});
}, qa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ya
}, Symbol.toStringTag, { value: "Module" }));
export {
  Da as A,
  Pa as O,
  Na as S,
  Ua as T,
  Ma as a,
  qa as b,
  Ra as i
};
