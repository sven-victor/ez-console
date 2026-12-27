import { a as Ge } from "./ai.js";
import { a as we } from "./authorization.js";
import { l as ye, g as ve, m as Ve } from "./base.js";
import { i as Ke } from "./inbox.js";
import { m as He } from "./mcp.js";
import { o as be } from "./oauth.js";
import { a as ee } from "./system.js";
import { t as Ie } from "./tasks.js";
import { j as e, a as We, b as qe, s as Qe, c as Ye, f as Ze, e as Je, d as Xe, g as te, z as Pe } from "./vendor.js";
import { QueryClient as et, QueryClientProvider as tt } from "react-query";
import { useLocation as st, useNavigate as nt, Link as me, matchRoutes as X, Outlet as at, BrowserRouter as it, Routes as ot, Route as ue } from "react-router-dom";
import { ConfigProvider as rt, App as lt } from "antd";
import { useTranslation as se } from "react-i18next";
import { lazy as o, Suspense as je, useState as T, useEffect as N, useMemo as ke } from "react";
import { L as Se, H as he, O as P, A as de, f as ct, b as mt, h as ut, a as ht, W as dt, c as pt, T as ft, M as gt, C as xt, I as wt, d as yt, e as vt, g as bt, r as It, P as jt } from "./components.js";
import { DashboardOutlined as kt, SolutionOutlined as St, UserOutlined as ze, SafetyOutlined as zt, FileSearchOutlined as Mt, SettingOutlined as At, SwapOutlined as _t } from "@ant-design/icons";
import { d as Ct, a as Lt, u as Tt, b as Nt, e as Ot, f as Rt, A as Et, S as Dt, g as Ut } from "./contexts.js";
import { flatMapDeep as Bt, snakeCase as Ft } from "lodash-es";
import { createStyles as $t, ThemeProvider as Gt, createGlobalStyle as Vt } from "antd-style";
import Kt from "classnames";
import "./ai-chat-layout.js";
import "./forbidden.js";
import "./not_found.js";
import "./client.js";
import "i18next";
const Ht = o(() => import("./dashboard.js")), Wt = o(() => import("./login.js")), qt = o(() => import("./activate.js")), Qt = o(() => import("./mcpoauth_authorize.js")), Yt = o(() => import("./mcpoauth_error.js")), Zt = o(() => import("./profile.js")), Jt = o(() => import("./inbox_list.js")), pe = o(() => import("./not_found.js")), Xt = o(() => import("./forbidden.js")), Pt = o(() => import("./users.js").then((t) => t.U)), es = o(() => import("./users.js").then((t) => t.a)), fe = o(() => import("./users.js").then((t) => t.b)), ts = o(() => import("./roles.js").then((t) => t.R)), ge = o(() => import("./roles.js").then((t) => t.a)), ss = o(() => import("./system-settings.js").then((t) => t.i)), ns = o(() => import("./system-settings.js").then((t) => t.O)), as = o(() => import("./system-settings.js").then((t) => t.S)), is = o(() => import("./system-settings.js").then((t) => t.a)), os = o(() => import("./system-settings.js").then((t) => t.A)), rs = o(() => import("./system-settings.js").then((t) => t.T)), ls = o(() => import("./system-settings.js").then((t) => t.b)), cs = o(() => import("./audit.js")), ms = o(() => import("./service-accounts.js").then((t) => t.S)), us = o(() => import("./service-accounts.js").then((t) => t.a)), hs = o(() => import("./task_list.js")), ds = o(() => import("./task_detail.js")), ps = o(() => import("./task_schedule_list.js"));
function i(t, d) {
  return /* @__PURE__ */ e.jsx(je, { fallback: /* @__PURE__ */ e.jsx(Se, {}), children: /* @__PURE__ */ e.jsx(t, { ...d }) });
}
const fs = ({ transformSettingTabs: t, transformLangConfig: d, extraPrivateRoutes: p = [], extraPublicRoutes: y = [] }) => {
  const g = [
    {
      path: "/login",
      element: i(Wt, { transformLangConfig: d }),
      index: !0
    },
    {
      path: "/404",
      element: i(pe),
      index: !0
    },
    {
      path: "/403",
      element: i(Xt),
      index: !0
    },
    {
      path: "/system/settings/oauth/test-callback",
      element: i(ls),
      index: !0
    },
    {
      path: "/activate",
      element: i(qt, { transformLangConfig: d }),
      index: !0
    },
    {
      path: "/mcp/oauth/authorize",
      element: i(Qt, { transformLangConfig: d }),
      index: !0
    },
    {
      path: "/mcp/oauth/error",
      element: i(Yt),
      index: !0
    },
    ...y
  ], v = [
    {
      path: "/",
      is_private: !0,
      children: [
        {
          path: "/",
          element: i(Ht),
          name: "dashboard",
          icon: /* @__PURE__ */ e.jsx(kt, {}),
          index: !0
        },
        {
          path: "/profile",
          element: i(Zt),
          hideInMenu: !0,
          name: "profile",
          index: !1
        },
        {
          path: "/inbox",
          element: i(Jt),
          hideInMenu: !0,
          name: "inbox",
          index: !1
        },
        ...p,
        {
          path: "/tasks",
          children: [
            {
              // path: '/tasks',
              // No permission required: the backend limits the result to the
              // current user's own tasks unless they hold task:list.
              element: i(hs),
              name: "tasks",
              index: !0
            },
            {
              path: "/tasks/schedules",
              element: i(ps),
              permissions: ["task:schedule:list"],
              name: "taskSchedules",
              index: !1
            },
            {
              path: "/tasks/:id",
              // No permission required: the backend allows the task creator
              // to view their own task; task:view grants access to all tasks.
              element: i(ds),
              index: !1
            }
          ]
        },
        {
          name: "authorization",
          icon: /* @__PURE__ */ e.jsx(ze, {}),
          permissions: [
            "authorization:user:list",
            "authorization:service_account:list",
            "authorization:role:view"
          ],
          children: [
            // Role management
            {
              path: "/authorization/roles",
              name: "roles",
              icon: /* @__PURE__ */ e.jsx(St, {}),
              permissions: ["authorization:role:view"],
              children: [
                {
                  element: i(ts),
                  permissions: ["authorization:role:view"],
                  index: !0,
                  name: "roles"
                },
                {
                  path: "/authorization/roles/create",
                  element: i(ge),
                  permissions: ["authorization:role:create"],
                  index: !1,
                  hideInMenu: !0,
                  name: "roleCreate"
                },
                {
                  path: "/authorization/roles/:id/edit",
                  element: i(ge),
                  permissions: ["authorization:role:update"],
                  index: !1,
                  hideInMenu: !0,
                  name: "roleUpdate"
                }
              ]
            },
            // User management
            {
              path: "/authorization/users",
              name: "users",
              icon: /* @__PURE__ */ e.jsx(We, {}),
              permissions: ["authorization:user:list"],
              children: [
                {
                  element: i(Pt),
                  permissions: ["authorization:user:list"],
                  index: !0,
                  name: "users"
                },
                {
                  path: "/authorization/users/create",
                  element: i(fe),
                  permissions: ["authorization:user:create"],
                  index: !1,
                  hideInMenu: !0,
                  name: "userCreate"
                },
                {
                  path: "/authorization/users/:id",
                  element: i(es),
                  permissions: ["authorization:user:view"],
                  index: !1,
                  hideInMenu: !0,
                  name: "userDetail"
                },
                {
                  path: "/authorization/users/:id/edit",
                  element: i(fe),
                  permissions: ["authorization:user:update"],
                  index: !1,
                  hideInMenu: !0,
                  name: "userUpdate"
                }
              ]
            },
            // Service account management
            {
              path: "/authorization/service-accounts",
              name: "serviceAccounts",
              icon: /* @__PURE__ */ e.jsx(qe, {}),
              permissions: [
                "authorization:service_account:list"
              ],
              children: [
                {
                  element: i(ms),
                  permissions: ["authorization:service_account:view"],
                  index: !0,
                  hideInMenu: !0,
                  name: "serviceAccounts"
                },
                {
                  path: "/authorization/service-accounts/:id",
                  element: i(us),
                  permissions: ["authorization:service_account:view"],
                  hideInMenu: !0,
                  name: "serviceAccountDetail",
                  index: !1
                }
              ]
            }
          ]
        },
        // System management menu
        {
          name: "system",
          icon: /* @__PURE__ */ e.jsx(At, {}),
          permissions: ["system:settings:view", "system:settings:update", "system:security:view", "system:security:update", "system:audit_log:view", "system:organization:view", "ai:models:view", "system:toolsets:view", "system:skills:view", "system:rate_limit:view", "system:rate_limit:update"],
          children: [
            // System settings
            {
              path: "/system/settings",
              icon: /* @__PURE__ */ e.jsx(zt, {}),
              name: "settings",
              permissions: ["system:settings:view", "system:settings:update", "system:security:view", "system:security:update", "system:organization:view", "ai:models:view", "system:toolsets:view", "system:skills:view", "system:rate_limit:view", "system:rate_limit:update"],
              children: [
                {
                  path: "/system/settings",
                  index: !0,
                  hideInMenu: !0,
                  element: i(ss, { transformItems: t }),
                  name: "settings"
                },
                {
                  path: "/system/settings/organizations/:id",
                  permissions: ["system:organization:view"],
                  element: i(ns),
                  name: "organizationDetail",
                  index: !1,
                  hideInMenu: !0
                },
                {
                  path: "/system/settings/skills/:id/edit",
                  permissions: ["system:skills:edit_files"],
                  element: i(as),
                  name: "skillEditor",
                  hideInMenu: !0,
                  index: !1
                },
                {
                  path: "/system/settings/skills/:id/preview",
                  permissions: ["system:skills:view"],
                  element: i(is),
                  name: "skillPreview",
                  hideInMenu: !0,
                  index: !1
                },
                {
                  path: "/system/settings/ai-trace",
                  permissions: ["ai:trace:manage"],
                  element: i(os),
                  name: "aiTraceViewer",
                  hideInMenu: !0,
                  index: !1
                },
                {
                  path: "/system/settings/toolsets/:id/debug",
                  permissions: ["system:toolsets:test"],
                  element: i(rs),
                  name: "toolSetDebug",
                  hideInMenu: !0,
                  index: !1
                }
              ]
            },
            // Audit logs
            {
              path: "/system/audit",
              icon: /* @__PURE__ */ e.jsx(Mt, {}),
              name: "audit",
              permissions: ["system:audit_log:view"],
              index: !1,
              element: i(cs)
            }
          ]
        },
        // Redirect and error handling
        {
          path: "*",
          element: i(pe),
          index: !0
        }
      ]
    }
  ];
  return [...g, ...v];
}, Qs = {
  ai: Ge,
  authorization: we,
  base: ye,
  inbox: Ke,
  mcp: He,
  oauth: be,
  system: ee,
  tasks: Ie
}, gs = $t(({ css: t }) => ({
  userName: t`
      height: 1em;
      line-height: 1em;
      margin-left: 5px;
    `
})), xs = ({
  element: t,
  siderWidth: d = 250,
  routes: p,
  transformLangConfig: y,
  menuStyle: g,
  transformHeaderItems: v = (k) => k,
  layout: b = { footer: !1 },
  layoutPreset: $,
  aiChatProps: I
}) => {
  var oe, re, le, ce;
  const { styles: k } = gs(), { resetPageAIContext: S } = Ct(), { t: c, i18n: z } = se(), { t: m } = se("common"), f = st(), { hasPermission: O } = Lt(), M = nt(), { logout: R, user: l } = Tt(), { siteConfig: a, clearCurrentOrgId: u } = Nt();
  Ot();
  const r = !!((oe = a == null ? void 0 : a.attrs) != null && oe.ai_enabled) && O("ai:chat:create"), [j, A] = T([]), [E, Ae] = T(null), [x, _e] = T("Loading..."), w = typeof b == "function" ? void 0 : b, {
    collapsed: ne,
    defaultCollapsed: Ce = !1,
    onCollapse: G
  } = (w == null ? void 0 : w.siderProps) ?? {}, [Le, Te] = T(Ce), Ne = ne ?? Le, D = (s, n) => {
    ne === void 0 && Te(s), G == null || G(s, n);
  };
  N(() => {
    S();
  }, [f.pathname, S]), Rt(p, r), f.pathname !== "/profile" && (l && l.mfa_enforced && !l.mfa_enabled ? M("/profile#mfa") : l && l.status === "password_expired" && M("/profile#password"));
  const ae = () => {
    R(), u(), window.location.href = ve("/login?redirect=" + encodeURIComponent(window.location.href));
  }, Oe = [
    {
      key: "profile",
      label: /* @__PURE__ */ e.jsx(me, { to: "/profile", children: m("profile") })
    },
    {
      key: "logout",
      label: m("logout"),
      onClick: ae
    }
  ];
  N(() => {
    var s, n;
    if (a) {
      const Z = ((s = a.navigation) == null ? void 0 : s.filter((J) => J.path !== a.home_page)) ?? [], h = [...a.home_page ? [{
        name: "home",
        path: a.home_page
      }] : [], ...Z];
      h.length > 1 ? A(h) : A([]), Ae(a.logo), (n = document.getElementById("site-icon")) == null || n.setAttribute("href", a.logo);
    }
  }, [a]), N(() => {
    z.language && _e((a == null ? void 0 : a.name_i18n[z.language]) || (a == null ? void 0 : a.name) || "");
  }, [a, z.language]);
  const V = () => {
    const s = X(p, f.pathname), n = [];
    if (s) {
      for (const [Z, h] of s.entries())
        if (h.route.path === "/" && !h.route.name)
          n.push({
            href: h.route.path,
            title: m("home"),
            key: "home"
          });
        else if (h.route.name) {
          const J = s.slice(0, Z + 1).map(($e) => $e.route.name).filter(Boolean).join(".");
          if ((n.length > 0 ? n[n.length - 1].path : void 0) === (h.route.path || h.pathnameBase))
            continue;
          n.push({
            path: h.pathnameBase,
            title: h.route.name ? c(`breadcrumbs.${J.replace(/\./g, "_")}`, { defaultValue: Ve(h.route.name) }) : void 0,
            key: h.pathname || h.route.name
          });
        }
    }
    return n;
  }, Re = Bt(p, (s) => "children" in s && s.children ? s.children : []).map((s) => s == null ? void 0 : s.name).filter((s) => s !== void 0), ie = (s) => s.map((n) => n && ("children" in n && n.children ? {
    ...n,
    children: ie(n.children)
  } : "key" in n && typeof n.key == "string" && n.key.startsWith("/") && "label" in n ? {
    ...n,
    label: /* @__PURE__ */ e.jsx(me, { to: n.key, children: n.label })
  } : n));
  N(() => {
    const s = V().filter((n) => n.path !== "/").map((n) => n.title).join(" - ");
    s ? document.title = `${x} | ${s}` : document.title = x;
  }, [V, f.pathname]);
  const U = ke(() => {
    const s = X(p, f.pathname);
    if (s) {
      for (const n of s.reverse())
        if (n.route.path && n.route.name && !("hideInMenu" in n.route && n.route.hideInMenu))
          return n.route.path;
    }
    return f.pathname;
  }, [f.pathname]), K = /* @__PURE__ */ e.jsx(
    he,
    {
      className: "header-item navigation-dropdown",
      hidden: j.length <= 1,
      menu: {
        items: j.map((s) => ({
          key: s.path,
          style: { paddingRight: "20px" },
          label: /* @__PURE__ */ e.jsx("a", { href: s.path, children: c(`menu.${s.name}`, { defaultValue: s.name }) })
        }))
      },
      children: /* @__PURE__ */ e.jsx(_t, {})
    },
    "navigation-dropdown"
  ), Ee = a != null && a.enable_multi_org && (((re = l == null ? void 0 : l.organizations) == null ? void 0 : re.length) ?? 0) > 0 ? /* @__PURE__ */ e.jsx(P, { className: "header-item org-switcher" }, "org-switcher") : null, H = /* @__PURE__ */ e.jsx(wt, { className: "header-item inbox-dropdown" }, "inbox-dropdown"), W = /* @__PURE__ */ e.jsx(yt, { className: "header-item task-dropdown" }, "task-dropdown"), q = /* @__PURE__ */ e.jsxs(
    he,
    {
      className: "header-item user-dropdown",
      menu: { items: Oe },
      children: [
        l != null && l.avatar ? /* @__PURE__ */ e.jsx(de, { src: l.avatar, size: "small" }) : /* @__PURE__ */ e.jsx(de, { icon: /* @__PURE__ */ e.jsx(ze, {}), size: "small" }),
        /* @__PURE__ */ e.jsx("span", { className: Kt("header-user-name", k.userName), children: (l == null ? void 0 : l.full_name) || (l == null ? void 0 : l.username) })
      ]
    },
    "user-dropdown"
  ), Q = /* @__PURE__ */ e.jsx(vt, { className: "header-item language-switch", transformLangConfig: y }, "language-switch"), Y = /* @__PURE__ */ e.jsx(bt, { className: "header-item theme-switch" }, "theme-switch"), De = [
    K,
    // Keep the classic header node when multi-org is enabled, even if the
    // switcher later renders null for a user with no organizations.
    ...a != null && a.enable_multi_org ? [/* @__PURE__ */ e.jsx(P, { className: "header-item org-switcher" }, "org-switcher")] : [],
    H,
    W,
    q,
    Q,
    Y
  ], Ue = {
    navigation: K,
    // Keep the header node when multi-org is enabled, even if the switcher
    // later renders null for a user with no organizations.
    organization: a != null && a.enable_multi_org ? /* @__PURE__ */ e.jsx(P, { className: "header-item org-switcher" }, "org-switcher") : null,
    inbox: H,
    tasks: W,
    user: q,
    language: Q,
    theme: Y
  }, Be = (s) => s ? Ft(s).replace(/[^a-zA-Z0-9-]/g, "-") : "", _ = ct(p, O), C = It($), Fe = ie(mt(_, c)), L = {
    siteIconUrl: E,
    menuItems: Fe,
    // Custom layout functions keep the full header action list.
    headerItems: v(De),
    breadcrumbs: V(),
    content: t ?? /* @__PURE__ */ e.jsx(at, {}),
    collapsed: Ne,
    setCollapsed: (s) => D(s, "clickTrigger"),
    siteName: x,
    preset: C,
    organizationSwitcher: Ee,
    userMenu: q,
    languageSwitch: Q,
    themeSwitch: Y,
    inbox: H,
    tasks: W,
    siteNavigation: j.length > 1 ? K : null,
    menuRoutes: _
  };
  if (typeof b == "function")
    return b(L);
  const B = Be((ce = (le = X(p, f.pathname)) == null ? void 0 : le.pop()) == null ? void 0 : ce.route.name), F = v(
    ut(C).map((s) => Ue[s]).filter((s) => s != null)
  );
  if (C === "workspace") {
    const s = {
      ...L,
      menuItems: ht(_, c),
      headerItems: F
    };
    return /* @__PURE__ */ e.jsx(
      dt,
      {
        ctx: s,
        layoutConfig: w,
        siderWidth: d,
        menuStyle: g,
        siteName: x,
        selectedMenuKeys: U,
        pageClassName: B,
        canUseAIChat: r,
        aiChatProps: I,
        onSiderCollapse: D,
        user: l,
        onLogout: ae,
        transformLangConfig: y
      }
    );
  }
  if (C === "topnav") {
    const s = {
      ...L,
      menuItems: pt(_, c),
      headerItems: F
    };
    return /* @__PURE__ */ e.jsx(
      ft,
      {
        ctx: s,
        layoutConfig: w,
        menuStyle: g,
        siteName: x,
        selectedMenuKeys: U,
        pageClassName: B,
        canUseAIChat: r,
        aiChatProps: I
      }
    );
  }
  if (C === "mix") {
    const s = {
      ...L,
      headerItems: F
    };
    return /* @__PURE__ */ e.jsx(
      gt,
      {
        ctx: s,
        layoutConfig: w,
        siderWidth: d,
        menuStyle: g,
        siteName: x,
        selectedMenuKeys: U,
        pageClassName: B,
        canUseAIChat: r,
        aiChatProps: I,
        onSiderCollapse: D,
        menuRoutes: _
      }
    );
  }
  return /* @__PURE__ */ e.jsx(
    xt,
    {
      ctx: { ...L, headerItems: F },
      layoutConfig: w,
      siderWidth: d,
      menuStyle: g,
      siteName: x,
      selectedMenuKeys: U,
      defaultOpenKeys: Re,
      pageClassName: B,
      canUseAIChat: r,
      aiChatProps: I,
      onSiderCollapse: D
    }
  );
}, Me = "theme-mode";
function ws({ styles: t }) {
  const d = ke(() => Vt(t), [t]);
  return /* @__PURE__ */ e.jsx(d, {});
}
function ys() {
  try {
    const t = localStorage.getItem(Me);
    if (t === "light" || t === "dark" || t === "auto")
      return t;
  } catch {
  }
  return "light";
}
const vs = new et({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: !1,
      retry: 1
    }
  }
}), xe = {
  "zh-CN": Pe,
  "en-US": te,
  "de-DE": Xe,
  "es-ES": Je,
  "fr-FR": Ze,
  "ar-AE": Ye,
  "sv-SE": Qe
};
function bs({
  transformRouter: t = (m) => m,
  transformSettingTabs: d = (m) => m,
  transformLangConfig: p = (m) => m,
  extraPrivateRoutes: y = [],
  extraPublicRoutes: g = [],
  menuStyle: v,
  transformHeaderItems: b = (m) => m,
  layout: $,
  layoutPreset: I,
  aiChatProps: k,
  style: S,
  themeProviderProps: c,
  configProviderProps: z
}) {
  const { i18n: m } = se(), [f, O] = T(xe[m.language] || te);
  N(() => {
    O(xe[m.language] || te);
  }, [m.language]);
  const M = (a) => a.map((u) => !("children" in u) || u.children === void 0 ? u : {
    ...u,
    children: M(u.children)
  }), R = t(M(fs({
    transformSettingTabs: d,
    transformLangConfig: p,
    extraPrivateRoutes: y,
    extraPublicRoutes: g
  }))), l = (a, u) => a.flatMap((r) => r.is_private ? [r] : [r]).map((r, j) => {
    const A = r.is_private ? /* @__PURE__ */ e.jsx(jt, { element: /* @__PURE__ */ e.jsx(
      xs,
      {
        routes: R,
        element: r.element,
        transformLangConfig: p,
        menuStyle: v,
        transformHeaderItems: b,
        layout: $,
        layoutPreset: I,
        aiChatProps: k
      }
    ) }) : r.element;
    if ("children" in r && r.children && r.children.length > 0)
      return /* @__PURE__ */ e.jsx(ue, { path: r.path, element: A, children: l(r.children, r) }, r.path ?? r.name ?? j);
    const { path: E } = r;
    return /* @__PURE__ */ e.jsx(ue, { path: E, index: r.index, element: A }, E ?? r.name ?? `${(u == null ? void 0 : u.path) ?? ""}.${j}`);
  }).filter(Boolean);
  return /* @__PURE__ */ e.jsx(tt, { client: vs, children: /* @__PURE__ */ e.jsxs(
    Gt,
    {
      ...c,
      defaultThemeMode: (c == null ? void 0 : c.defaultThemeMode) ?? ys(),
      onThemeModeChange: (a) => {
        var u;
        try {
          localStorage.setItem(Me, a);
        } catch {
        }
        (u = c == null ? void 0 : c.onThemeModeChange) == null || u.call(c, a);
      },
      children: [
        S ? /* @__PURE__ */ e.jsx(ws, { styles: S }) : null,
        /* @__PURE__ */ e.jsx(rt, { ...z, locale: f, children: /* @__PURE__ */ e.jsx(lt, { children: /* @__PURE__ */ e.jsx(Et, { children: /* @__PURE__ */ e.jsx(Dt, { children: /* @__PURE__ */ e.jsx(Ut, { children: /* @__PURE__ */ e.jsx(it, { basename: ve(), children: /* @__PURE__ */ e.jsx(ot, { children: l(R) }) }) }) }) }) }) })
      ]
    }
  ) });
}
function Ys(t) {
  return /* @__PURE__ */ e.jsx(je, { fallback: /* @__PURE__ */ e.jsx(Se, {}), children: /* @__PURE__ */ e.jsx(bs, { ...t }) });
}
const Zs = o(() => import("./ai-chat.js")), Js = o(() => import("./markdown-viewer.js")), Xs = o(() => import("./markdown-viewer.js").then((t) => ({ default: t.Code }))), Ps = {
  ...we,
  ...ye,
  ...be,
  ...ee,
  ...ee,
  ...Ie
};
export {
  Zs as A,
  Xs as M,
  Qs as a,
  xs as b,
  Ys as c,
  Js as d,
  Ps as e,
  i as w
};
