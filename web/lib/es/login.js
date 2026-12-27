import { j as e } from "./vendor.js";
import { useState as c, useRef as ne, useEffect as N } from "react";
import { App as se, Form as f, Result as le, Card as de, Typography as ge, Alert as z, Input as y, Button as D, Divider as ce, Space as me, Avatar as ue } from "antd";
import { KeyOutlined as fe, UserOutlined as pe, LockOutlined as he, GithubOutlined as xe } from "@ant-design/icons";
import { useNavigate as we, useLocation as je, useSearchParams as ye } from "react-router-dom";
import { u as Pe, b as _e } from "./contexts.js";
import { useTranslation as be } from "react-i18next";
import { a as V } from "./index.js";
import { A } from "./client.js";
import { L, e as ke, g as Ne, t as Ve } from "./components.js";
import { p as Ae, q as Le, u as ve, s as G, v as Te, g as Ee } from "./base.js";
import { clearCache as Fe } from "ahooks";
import i from "classnames";
import { createStyles as Se } from "antd-style";
const { Title: Ue } = ge, Ie = Se(({ css: n, isDarkMode: d }) => ({
  loginPageContainer: n`
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      ${d ? n`
        background: #424242;
      ` : n`
        background: #f0f2f5;
      `}
    `,
  loginPageCard: n`
      width: 400px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    `,
  languageSwitch: n`
      position: absolute;
      top: 0;
      right: 30px;
    `,
  themeSwitch: n`
      position: absolute;
      top: 0;
      right: 0;
    `,
  loginPageTitle: n`
      text-align: center;
      margin-bottom: 20px;
    `,
  loginPageError: n`
      margin-bottom: 20px;
    `,
  loginPageMfaAlert: n`
      margin-bottom: 20px;
    `,
  loginPageProviders: n`
      width: 100%;
    `
})), Ye = ({ transformLangConfig: n, stayOnPage: d = !1 }) => {
  const { message: v } = se.useApp(), { styles: m } = Ie(), w = we(), H = je(), [g] = ye(), { login: T, oauthLogin: E, user: F, updateUser: K } = Pe(), { t, i18n: _ } = be(), [S, u] = c(null), [b, U] = c({}), [p, j] = c("login"), [W, X] = c(null), [k, Y] = c(null), [h, J] = c(null), [x] = f.useForm(), I = ne(!1), [Q, C] = c(!1), [M, O] = c([]), { siteConfig: a, loading: Z, error: P } = _e(), [ee, R] = c("Loading..."), q = async (o) => {
    const l = async (r) => "username" in r ? await T({ username: r.username, password: r.password }) : "mfa_token" in r ? await T({ mfa_token: r.mfa_token, mfa_code: r.mfa_code }) : await E({ code: r.code, state: r.state, provider: r.provider });
    try {
      C(!0);
      const r = await l(o);
      if (d && r)
        try {
          const s = await V.authorization.getCurrentUser({ skipErrorHandler: !0 });
          s && K(s);
        } catch (s) {
          console.error("Failed to refresh current user after login:", s);
        }
      if (Fe(), await new Promise((s) => setTimeout(s, 100)), ve(r) && H.pathname !== "/profile") {
        if (!d) {
          const s = G();
          s ? window.location.href = s : w("/profile#mfa");
        }
      } else if (!d) {
        const s = G();
        if (s)
          window.location.href = s;
        else {
          const B = g.get("redirect");
          B ? window.location.href = B : a != null && a.home_page ? window.location.href = a.home_page : w("/");
        }
      }
    } catch (r) {
      r.password_expired ? (j("password_expired"), X(r.token || null), u(null)) : r.needsMFA ? (u(null), j("mfa"), d || w("/login", { replace: !0 }), Y(r.mfaType), J(r.user || null), x.setFieldValue("mfa_token", r.mfaToken)) : "username" in o || "mfa_token" in o ? (r instanceof A ? u(t("login.error", { defaultValue: "Login failed: {{error}}", error: t(`login.${r}`, { defaultValue: r.message }) })) : u(typeof r == "string" ? r : t("login.error", { defaultValue: "Login failed" })), "mfa_token" in o ? (x.setFieldValue("mfa_code", ""), r instanceof A && r.code === "E40038" && (j("login"), x.setFieldValue("mfa_token", ""))) : "username" in o && j("login")) : (r instanceof A ? u(t("login.oauthError", { defaultValue: "OAuth login failed: {{error}}", error: t(`login.${r.code}`, { defaultValue: r.message }) })) : u(typeof r == "string" ? r : t("login.oauthError", { defaultValue: "OAuth login failed: {{error}}", error: r })), d || w("/login", { replace: !0 }), $());
    } finally {
      C(!1);
    }
  }, $ = async () => {
    try {
      O(await V.oauth.getProviders() || []);
    } catch (o) {
      v.error(t("login.fetchOAuthProvidersError", {
        defaultValue: "Failed to fetch OAuth providers: {{error}}",
        error: o.message || o.toString() || String(o)
      })), O([]);
    }
  };
  N(() => {
    if (!I.current) {
      I.current = !0;
      const o = g.get("code"), l = g.get("state"), r = g.get("provider");
      o && l && r ? q({ code: o, state: l, provider: r }) : $();
    }
  }, [g, E]), N(() => {
    _.language && R((a == null ? void 0 : a.name_i18n[_.language]) || (a == null ? void 0 : a.name) || "");
  }, [a, _.language]);
  const re = async (o) => {
    try {
      U({ ...b, [o]: !0 }), d && Te(window.location.href);
      const { url: l } = await V.oauth.getLoginUrl({ provider: o }, { headers: { "X-Base-Path": Ee() } });
      window.location.href = l;
    } catch (l) {
      v.error(t("login.oauthError", { defaultValue: "OAuth login failed" })), console.error("OAuth login error:", l);
    } finally {
      U({ ...b, [o]: !1 });
    }
  }, oe = (o) => {
    switch (o.toLowerCase()) {
      case "github":
        return /* @__PURE__ */ e.jsx(xe, {});
      default:
        return null;
    }
  }, ae = g.get("code"), te = g.get("state"), ie = g.get("provider");
  if (N(() => {
    var o;
    a && (R(a.name), window.document.title = a.name, (o = document.getElementById("site-icon")) == null || o.setAttribute("href", a.logo || ""));
  }, [a]), Z)
    return /* @__PURE__ */ e.jsx(L, {});
  if (!a)
    return /* @__PURE__ */ e.jsx(
      le,
      {
        status: "500",
        title: "500",
        subTitle: t("login.fetchSiteConfigError", { defaultValue: "Failed to fetch site config: {{error}}", error: (P == null ? void 0 : P.message) || P })
      }
    );
  if (ae && te && ie)
    return /* @__PURE__ */ e.jsx(L, {});
  if (F && F.status === "active") {
    if (d)
      return null;
    const o = Ae();
    if (o)
      return window.location.href = o, /* @__PURE__ */ e.jsx(L, {});
    const l = g.get("redirect");
    l ? window.location.href = l : a != null && a.home_page ? window.location.href = a.home_page : w("/");
  }
  return /* @__PURE__ */ e.jsx("div", { className: "login-page", children: /* @__PURE__ */ e.jsx("div", { className: i(m.loginPageContainer, "login-page-container"), children: /* @__PURE__ */ e.jsxs(de, { className: i(m.loginPageCard, "login-page-card"), children: [
    /* @__PURE__ */ e.jsx("div", { className: i(m.languageSwitch, "language-switch"), children: /* @__PURE__ */ e.jsx(ke, { transformLangConfig: n }) }),
    /* @__PURE__ */ e.jsx("div", { className: i(m.themeSwitch, "theme-switch"), children: /* @__PURE__ */ e.jsx(Ne, {}) }),
    /* @__PURE__ */ e.jsxs("div", { className: i(m.loginPageTitle, "login-page-title"), children: [
      /* @__PURE__ */ e.jsx(Ue, { className: "login-page-title-text", level: 2, children: ee }),
      /* @__PURE__ */ e.jsx("p", { className: "login-page-subtitle-text", children: t("login.subtitle", { defaultValue: "Enter your credentials to continue" }) })
    ] }),
    S && /* @__PURE__ */ e.jsx(
      z,
      {
        className: i(m.loginPageError, "login-page-error"),
        message: S,
        type: "error",
        showIcon: !0
      }
    ),
    p === "mfa" && k && /* @__PURE__ */ e.jsx(
      z,
      {
        message: t(`login.mfaTips.${k}`, { defaultValue: "You have enabled MFA based on ${mfaType}, please enter the corresponding one-time password." }),
        type: "info",
        showIcon: !0,
        className: i(m.loginPageMfaAlert, "login-page-mfa-alert")
      }
    ),
    /* @__PURE__ */ e.jsxs(
      f,
      {
        name: "login",
        initialValues: { remember: !0 },
        onFinish: q,
        size: "large",
        form: x,
        hidden: p === "password_expired",
        className: "login-page-form",
        children: [
          p === "mfa" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(f.Item, { hidden: !(h != null && h.email) || k !== "email", className: i("login-page-form-item", "login-page-form-email"), children: /* @__PURE__ */ e.jsx(y, { value: Le(h == null ? void 0 : h.email) }) }),
            /* @__PURE__ */ e.jsx(f.Item, { name: "mfa_token", hidden: !0, className: i("login-page-form-item", "login-page-form-mfa-token"), children: /* @__PURE__ */ e.jsx(y, {}) }),
            /* @__PURE__ */ e.jsx(f.Item, { name: "mfa_code", hidden: p !== "mfa", className: i("login-page-form-item", "login-page-form-mfa-code"), children: /* @__PURE__ */ e.jsx(y, { placeholder: t("login.mfa-code", { defaultValue: "MFA Code" }), prefix: /* @__PURE__ */ e.jsx(fe, {}) }) })
          ] }),
          p === "login" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(
              f.Item,
              {
                name: "username",
                rules: [{ required: !0, message: t("login.usernameRequired", { defaultValue: "Username is required" }) }],
                className: i("login-page-form-item", "login-page-form-username"),
                children: /* @__PURE__ */ e.jsx(y, { prefix: /* @__PURE__ */ e.jsx(pe, {}), placeholder: t("login.username", { defaultValue: "Username" }), autoComplete: "username" })
              }
            ),
            /* @__PURE__ */ e.jsx(
              f.Item,
              {
                name: "password",
                rules: [{ required: !0, message: t("login.passwordRequired", { defaultValue: "Password is required" }) }],
                className: i("login-page-form-item", "login-page-form-password"),
                children: /* @__PURE__ */ e.jsx(
                  y.Password,
                  {
                    prefix: /* @__PURE__ */ e.jsx(he, {}),
                    placeholder: t("login.password", { defaultValue: "Password" }),
                    autoComplete: "current-password"
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx(f.Item, { className: i("login-page-form-item", "login-page-form-submit"), children: /* @__PURE__ */ e.jsx(
            D,
            {
              type: "primary",
              htmlType: "submit",
              loading: Q,
              block: !0,
              children: t("login.login", { defaultValue: "Login" })
            }
          ) })
        ]
      }
    ),
    M.length > 0 && p !== "password_expired" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(ce, { className: i("login-page-divider", "login-page-divider-or"), children: t("login.or", { defaultValue: "Or" }) }),
      /* @__PURE__ */ e.jsx(me, { direction: "vertical", className: i(m.loginPageProviders, "login-page-providers"), children: M.map((o) => /* @__PURE__ */ e.jsx(
        D,
        {
          icon: oe(o.name),
          onClick: () => re(o.name),
          loading: b[o.name],
          block: !0,
          children: o.icon_url ? /* @__PURE__ */ e.jsx(ue, { src: o.icon_url }) : t("login.continueWith", { defaultValue: "Continue with {{provider}}", provider: o.display_name })
        },
        o.name
      )) })
    ] }),
    p === "password_expired" && /* @__PURE__ */ e.jsx(Ve, { className: "login-page-password-expired", onSuccess: () => {
      j("login"), x.setFieldValue("password", ""), x.setFieldValue("mfa_code", "");
    }, token: W || void 0 })
  ] }) }) });
};
export {
  Ye as default
};
