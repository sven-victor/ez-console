import { j as e } from "./vendor.js";
import { useState as l, useRef as oe, useEffect as N } from "react";
import { App as re, Form as c, Result as te, Card as ie, Typography as ne, Alert as C, Input as w, Button as M, Divider as se, Space as le, Avatar as ge } from "antd";
import { KeyOutlined as me, UserOutlined as de, LockOutlined as ce, GithubOutlined as ue } from "@ant-design/icons";
import { useNavigate as fe, useLocation as pe, useSearchParams as he } from "react-router-dom";
import { u as xe, b as we } from "./contexts.js";
import { useTranslation as je } from "react-i18next";
import { a as $ } from "./index.js";
import { A as k } from "./client.js";
import { L as B, a as ye, b as Pe, m as _e } from "./components.js";
import { m as be, g as Ve } from "./base.js";
import { clearCache as Ne } from "ahooks";
import i from "classnames";
import { createStyles as ke } from "antd-style";
const { Title: Ae } = ne, Le = ke(({ css: n, isDarkMode: j }) => ({
  loginPageContainer: n`
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      ${j ? n`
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
})), ze = ({ transformLangConfig: n }) => {
  const { message: j } = re.useApp(), { styles: g } = Le(), h = fe(), z = pe(), [s] = he(), { login: A, oauthLogin: L, user: v } = xe(), { t, i18n: _ } = je(), [T, m] = l(null), [b, F] = l({}), [u, x] = l("login"), [D, G] = l(null), [V, K] = l(null), [f, W] = l(null), [p] = c.useForm(), S = oe(!1), [X, E] = l(!1), [O, I] = l([]), { siteConfig: r, loading: Y, error: y } = we(), [H, R] = l("Loading..."), U = async (o) => {
    const d = async (a) => "username" in a ? await A({ username: a.username, password: a.password }) : "mfa_token" in a ? await A({ mfa_token: a.mfa_token, mfa_code: a.mfa_code }) : await L({ code: a.code, state: a.state, provider: a.provider });
    try {
      E(!0);
      const a = await d(o);
      if (Ne(), await new Promise((P) => setTimeout(P, 100)), a && a.mfa_enforced && !a.mfa_enabled && z.pathname !== "/profile")
        h("/profile#mfa");
      else {
        const P = s.get("redirect");
        P ? window.location.href = P : r != null && r.home_page ? window.location.href = r.home_page : h("/");
      }
    } catch (a) {
      a.password_expired ? (x("password_expired"), G(a.token || null), m(null)) : a.needsMFA ? (m(null), x("mfa"), h("/login", { replace: !0 }), K(a.mfaType), W(a.user || null), p.setFieldValue("mfa_token", a.mfaToken)) : "username" in o || "mfa_token" in o ? (a instanceof k ? m(t("login.error", { defaultValue: "Login failed: {{error}}", error: t(`login.${a}`, { defaultValue: a.message }) })) : m(typeof a == "string" ? a : t("login.error", { defaultValue: "Login failed" })), "mfa_token" in o ? (p.setFieldValue("mfa_code", ""), a instanceof k && a.code === "E40038" && (x("login"), p.setFieldValue("mfa_token", ""))) : "username" in o && x("login")) : (a instanceof k ? m(t("login.oauthError", { defaultValue: "OAuth login failed: {{error}}", error: t(`login.${a.code}`, { defaultValue: a.message }) })) : m(typeof a == "string" ? a : t("login.oauthError", { defaultValue: "OAuth login failed: {{error}}", error: a })), h("/login", { replace: !0 }), q());
    } finally {
      E(!1);
    }
  }, q = async () => {
    try {
      I(await $.oauth.getProviders() || []);
    } catch (o) {
      j.error(t("login.fetchOAuthProvidersError", {
        defaultValue: "Failed to fetch OAuth providers: {{error}}",
        error: o.message || o.toString() || String(o)
      })), I([]);
    }
  };
  N(() => {
    if (!S.current) {
      S.current = !0;
      const o = s.get("code"), d = s.get("state"), a = s.get("provider");
      o && d && a ? U({ code: o, state: d, provider: a }) : q();
    }
  }, [s, L]), N(() => {
    _.language && R((r == null ? void 0 : r.name_i18n[_.language]) || (r == null ? void 0 : r.name) || "");
  }, [r, _.language]);
  const J = async (o) => {
    try {
      F({ ...b, [o]: !0 });
      const { url: d } = await $.oauth.getLoginUrl({ provider: o }, { headers: { "X-Base-Path": Ve() } });
      window.location.href = d;
    } catch (d) {
      j.error(t("login.oauthError", { defaultValue: "OAuth login failed" })), console.error("OAuth login error:", d);
    } finally {
      F({ ...b, [o]: !1 });
    }
  }, Q = (o) => {
    switch (o.toLowerCase()) {
      case "github":
        return /* @__PURE__ */ e.jsx(ue, {});
      default:
        return null;
    }
  }, Z = s.get("code"), ee = s.get("state"), ae = s.get("provider");
  if (N(() => {
    var o;
    r && (R(r.name), window.document.title = r.name, (o = document.getElementById("site-icon")) == null || o.setAttribute("href", r.logo || ""));
  }, [r]), Y)
    return /* @__PURE__ */ e.jsx(B, {});
  if (!r)
    return /* @__PURE__ */ e.jsx(
      te,
      {
        status: "500",
        title: "500",
        subTitle: t("login.fetchSiteConfigError", { defaultValue: "Failed to fetch site config: {{error}}", error: (y == null ? void 0 : y.message) || y })
      }
    );
  if (Z && ee && ae)
    return /* @__PURE__ */ e.jsx(B, {});
  if (v && v.status === "active") {
    const o = s.get("redirect");
    o ? window.location.href = o : r != null && r.home_page ? window.location.href = r.home_page : h("/");
  }
  return /* @__PURE__ */ e.jsx("div", { className: "login-page", children: /* @__PURE__ */ e.jsx("div", { className: i(g.loginPageContainer, "login-page-container"), children: /* @__PURE__ */ e.jsxs(ie, { className: i(g.loginPageCard, "login-page-card"), children: [
    /* @__PURE__ */ e.jsx("div", { className: i(g.languageSwitch, "language-switch"), children: /* @__PURE__ */ e.jsx(ye, { transformLangConfig: n }) }),
    /* @__PURE__ */ e.jsx("div", { className: i(g.themeSwitch, "theme-switch"), children: /* @__PURE__ */ e.jsx(Pe, {}) }),
    /* @__PURE__ */ e.jsxs("div", { className: i(g.loginPageTitle, "login-page-title"), children: [
      /* @__PURE__ */ e.jsx(Ae, { className: "login-page-title-text", level: 2, children: H }),
      /* @__PURE__ */ e.jsx("p", { className: "login-page-subtitle-text", children: t("login.subtitle", { defaultValue: "Enter your credentials to continue" }) })
    ] }),
    T && /* @__PURE__ */ e.jsx(
      C,
      {
        className: i(g.loginPageError, "login-page-error"),
        message: T,
        type: "error",
        showIcon: !0
      }
    ),
    u === "mfa" && V && /* @__PURE__ */ e.jsx(
      C,
      {
        message: t(`login.mfaTips.${V}`, { defaultValue: "You have enabled MFA based on ${mfaType}, please enter the corresponding one-time password." }),
        type: "info",
        showIcon: !0,
        className: i(g.loginPageMfaAlert, "login-page-mfa-alert")
      }
    ),
    /* @__PURE__ */ e.jsxs(
      c,
      {
        name: "login",
        initialValues: { remember: !0 },
        onFinish: U,
        size: "large",
        form: p,
        hidden: u === "password_expired",
        className: "login-page-form",
        children: [
          u === "mfa" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(c.Item, { hidden: !(f != null && f.email) || V !== "email", className: i("login-page-form-item", "login-page-form-email"), children: /* @__PURE__ */ e.jsx(w, { value: be(f == null ? void 0 : f.email) }) }),
            /* @__PURE__ */ e.jsx(c.Item, { name: "mfa_token", hidden: !0, className: i("login-page-form-item", "login-page-form-mfa-token"), children: /* @__PURE__ */ e.jsx(w, {}) }),
            /* @__PURE__ */ e.jsx(c.Item, { name: "mfa_code", hidden: u !== "mfa", className: i("login-page-form-item", "login-page-form-mfa-code"), children: /* @__PURE__ */ e.jsx(w, { placeholder: t("login.mfa-code", { defaultValue: "MFA Code" }), prefix: /* @__PURE__ */ e.jsx(me, {}) }) })
          ] }),
          u === "login" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(
              c.Item,
              {
                name: "username",
                rules: [{ required: !0, message: t("login.usernameRequired", { defaultValue: "Username is required" }) }],
                className: i("login-page-form-item", "login-page-form-username"),
                children: /* @__PURE__ */ e.jsx(w, { prefix: /* @__PURE__ */ e.jsx(de, {}), placeholder: t("login.username", { defaultValue: "Username" }), autoComplete: "username" })
              }
            ),
            /* @__PURE__ */ e.jsx(
              c.Item,
              {
                name: "password",
                rules: [{ required: !0, message: t("login.passwordRequired", { defaultValue: "Password is required" }) }],
                className: i("login-page-form-item", "login-page-form-password"),
                children: /* @__PURE__ */ e.jsx(
                  w.Password,
                  {
                    prefix: /* @__PURE__ */ e.jsx(ce, {}),
                    placeholder: t("login.password", { defaultValue: "Password" }),
                    autoComplete: "current-password"
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx(c.Item, { className: i("login-page-form-item", "login-page-form-submit"), children: /* @__PURE__ */ e.jsx(
            M,
            {
              type: "primary",
              htmlType: "submit",
              loading: X,
              block: !0,
              children: t("login.login", { defaultValue: "Login" })
            }
          ) })
        ]
      }
    ),
    O.length > 0 && u !== "password_expired" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(se, { className: i("login-page-divider", "login-page-divider-or"), children: t("login.or", { defaultValue: "Or" }) }),
      /* @__PURE__ */ e.jsx(le, { direction: "vertical", className: i(g.loginPageProviders, "login-page-providers"), children: O.map((o) => /* @__PURE__ */ e.jsx(
        M,
        {
          icon: Q(o.name),
          onClick: () => J(o.name),
          loading: b[o.name],
          block: !0,
          children: o.icon_url ? /* @__PURE__ */ e.jsx(ge, { src: o.icon_url }) : t("login.continueWith", { defaultValue: "Continue with {{provider}}", provider: o.display_name })
        },
        o.name
      )) })
    ] }),
    u === "password_expired" && /* @__PURE__ */ e.jsx(_e, { className: "login-page-password-expired", onSuccess: () => {
      x("login"), p.setFieldValue("password", ""), p.setFieldValue("mfa_code", "");
    }, token: D || void 0 })
  ] }) }) });
};
export {
  ze as default
};
