import { j as e } from "./vendor.js";
import { useState as m, useEffect as w } from "react";
import { Card as M, Typography as fe, Alert as ae, Space as q, Checkbox as ne, Button as se } from "antd";
import { TeamOutlined as xe, CheckOutlined as ge } from "@ant-design/icons";
import { useNavigate as je, useSearchParams as ye } from "react-router-dom";
import { useTranslation as le } from "react-i18next";
import p from "classnames";
import { createStyles as we } from "antd-style";
import ve from "./login.js";
import { L, t as Ae, u as Ce, H as ze, e as Oe, g as _e } from "./components.js";
import { u as be, b as Se } from "./contexts.js";
import { a as R } from "./index.js";
import { w as Te, u as Ne, x as Pe, y as E, z as W, B as oe, C as ke, D as Ve, E as Me } from "./base.js";
const { Title: J, Paragraph: Q, Text: j } = fe, ce = we(({ css: o, isDarkMode: l }) => ({
  pageContainer: o`
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      ${l ? o`
        background: #424242;
      ` : o`
        background: #f0f2f5;
      `}
    `,
  pageCard: o`
      position: relative;
      width: 640px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    `,
  cornerControls: o`
      position: absolute;
      top: 0;
      right: 0;
      display: flex;
      align-items: center;
    `,
  orgName: o`
      display: inline-block;
      max-width: 160px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      vertical-align: middle;
    `,
  title: o`
      text-align: center;
      margin-top: 28px;
      margin-bottom: 20px;
    `
})), H = ({
  transformLangConfig: o,
  showOrganizationSwitch: l,
  organizationId: s,
  organizations: $,
  onOrganizationChange: A
}) => {
  const { styles: c } = ce(), { t: r } = le(), f = $ || [], C = f.find((u) => u.id === s), x = (C == null ? void 0 : C.name) || r("mcpOAuth.organizationPlaceholder", { defaultValue: "Select an organization" });
  return /* @__PURE__ */ e.jsxs("div", { className: p(c.cornerControls, "mcp-oauth-authorize-corner"), children: [
    l && f.length > 0 && /* @__PURE__ */ e.jsxs(
      ze,
      {
        className: "org-switcher",
        menu: {
          selectedKeys: s ? [s] : [],
          items: f.map((u) => ({
            key: u.id || "",
            label: /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }, children: [
              /* @__PURE__ */ e.jsx("span", { children: u.name }),
              s === u.id && /* @__PURE__ */ e.jsx(ge, {})
            ] }),
            onClick: () => {
              u.id && (A == null || A(u.id));
            }
          }))
        },
        children: [
          /* @__PURE__ */ e.jsx(xe, { style: { marginRight: 4 } }),
          /* @__PURE__ */ e.jsx("span", { className: c.orgName, title: x, children: x })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Oe, { transformLangConfig: o }),
    /* @__PURE__ */ e.jsx(_e, {})
  ] });
}, We = ({ transformLangConfig: o }) => {
  const { styles: l } = ce(), { t: s } = le(), $ = je(), [A] = ye(), c = A.get("request_id") || "", { user: r, loading: f, updateUser: C, logout: x } = be(), { siteConfig: u, enableMultiOrg: y, currentOrgId: z, setCurrentOrgId: ue, loading: de } = Se(), [a, he] = m(null), [pe, X] = m(!1), [D, F] = m(!1), [I, U] = m(!1), [d, B] = m(), [N, Y] = m([]), [O, P] = m([]), [me, Z] = m(!1), [k, ee] = m(null), [V, v] = m(null), [te, g] = m(null), _ = r == null ? void 0 : r.organizations, b = Te(r) || te === "password", S = Ne(r) || te === "mfa", T = () => {
    $("/mcp/oauth/error", { replace: !0 });
  }, re = async () => {
    const t = await R.authorization.getCurrentUser({ skipErrorHandler: !0 });
    return C(t), t;
  };
  w(() => {
    c || T();
  }, [c]), w(() => {
    r && Pe();
  }, [r]), w(() => {
    if (f)
      return;
    if (!r) {
      U(!1), F(!1);
      return;
    }
    let t = !1;
    return U(!1), F(!0), re().catch((i) => {
      if (t)
        return;
      const n = E(i);
      if (n === "unauthenticated") {
        x();
        return;
      }
      if (n === "password_expired") {
        g("password");
        return;
      }
      n === "mfa_required" && g("mfa");
    }).finally(() => {
      t || (F(!1), U(!0));
    }), () => {
      t = !0;
    };
  }, [r == null ? void 0 : r.id, f]), w(() => {
    if (!c || f || D || !I || !r || b || S)
      return;
    let t = !1;
    return X(!0), R.mcp.getMcpoAuthAuthorizationRequest({ request_id: c }, {
      skipErrorHandler: !0
    }).then((i) => {
      t || he(i);
    }).catch((i) => {
      if (t)
        return;
      const n = E(i);
      if (n === "password_expired") {
        g("password");
        return;
      }
      if (n === "mfa_required") {
        g("mfa");
        return;
      }
      if (n === "unauthenticated") {
        x();
        return;
      }
      if (n === "other") {
        const h = W(i);
        v(h.message);
        return;
      }
      T();
    }).finally(() => {
      t || X(!1);
    }), () => {
      t = !0;
    };
  }, [c, r, f, D, I, b, S]), w(() => {
    var n;
    if (!r)
      return;
    if (!y) {
      B((u == null ? void 0 : u.default_organization_id) || z || void 0);
      return;
    }
    const t = _ || [], i = z && t.some((h) => h.id === z) ? z : (n = t[0]) == null ? void 0 : n.id;
    B(i);
  }, [r, y, u == null ? void 0 : u.default_organization_id, z, _]), w(() => {
    if (!c || !r || !d || b || S)
      return;
    let t = !1;
    return Z(!0), R.mcp.getMcpoAuthConsentTools({ request_id: c, organization_id: d }, {
      skipErrorHandler: !0
    }).then((i) => {
      if (t)
        return;
      const n = (i == null ? void 0 : i.toolsets) || [];
      Y(n);
    }).catch((i) => {
      if (t)
        return;
      if (E(i) === "unauthenticated") {
        x();
        return;
      }
      const h = W(i);
      v(h.message), Y([]), P([]);
    }).finally(() => {
      t || Z(!1);
    }), () => {
      t = !0;
    };
  }, [c, r, d, b, S]), w(() => {
    const t = N.flatMap((h) => (h.tools || []).map((K) => `${h.id}:${K.name}`));
    if (t.length === 0) {
      P([]);
      return;
    }
    const i = oe(a == null ? void 0 : a.client_name, a == null ? void 0 : a.redirect_uri), n = r != null && r.id && d ? ke(r.id, i, d) : null;
    P(Ve(t, n));
  }, [N, r == null ? void 0 : r.id, a == null ? void 0 : a.client_name, a == null ? void 0 : a.redirect_uri, d]);
  const G = (t) => {
    B(t), ue(t);
  }, ie = async (t) => {
    if (!c) {
      T();
      return;
    }
    if (t && y && !d) {
      v(s("mcpOAuth.organizationRequired", { defaultValue: "Select an organization to continue." }));
      return;
    }
    if (t && O.length === 0) {
      v(s("mcpOAuth.toolsRequired", { defaultValue: "Select at least one tool." }));
      return;
    }
    ee(t ? "approve" : "deny"), v(null);
    try {
      const i = await R.mcp.submitMcpoAuthConsent({
        request_id: c,
        organization_id: d || "",
        approve: t,
        tools: t ? O.map((n) => {
          const [h, K] = n.split(":");
          return { toolset_id: h, tool_name: K };
        }) : []
      }, {
        skipErrorHandler: !0
      });
      if (!(i != null && i.redirect_to)) {
        T();
        return;
      }
      t && (r != null && r.id) && d && Me(
        r.id,
        oe(a == null ? void 0 : a.client_name, a == null ? void 0 : a.redirect_uri),
        d,
        O
      ), window.location.href = i.redirect_to;
    } catch (i) {
      const n = E(i);
      if (n === "invalid_request") {
        T();
        return;
      }
      if (n === "password_expired") {
        g("password");
        return;
      }
      if (n === "mfa_required") {
        g("mfa");
        return;
      }
      if (n === "unauthenticated") {
        x();
        return;
      }
      const h = W(i);
      v(s("mcpOAuth.consentFailed", {
        defaultValue: "Failed to submit authorization: {{error}}",
        error: h.message
      }));
    } finally {
      ee(null);
    }
  };
  return c ? f || r === void 0 ? /* @__PURE__ */ e.jsx(L, {}) : r ? D || !I ? /* @__PURE__ */ e.jsx(L, {}) : b ? /* @__PURE__ */ e.jsx("div", { className: p(l.pageContainer, "mcp-oauth-authorize-page"), children: /* @__PURE__ */ e.jsxs(M, { className: p(l.pageCard, "mcp-oauth-authorize-card"), children: [
    /* @__PURE__ */ e.jsx(
      H,
      {
        transformLangConfig: o,
        showOrganizationSwitch: y,
        organizationId: d,
        organizations: _,
        onOrganizationChange: G
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: p(l.title, "mcp-oauth-authorize-title"), children: [
      /* @__PURE__ */ e.jsx(J, { level: 3, children: s("mcpOAuth.passwordTitle", { defaultValue: "Change your password" }) }),
      /* @__PURE__ */ e.jsx(Q, { children: s("mcpOAuth.passwordRequired", {
        defaultValue: "Change your password to continue authorizing this application."
      }) })
    ] }),
    /* @__PURE__ */ e.jsx(
      Ae,
      {
        onSuccess: () => {
          g(null), x();
        }
      }
    )
  ] }) }) : S ? /* @__PURE__ */ e.jsx("div", { className: p(l.pageContainer, "mcp-oauth-authorize-page"), children: /* @__PURE__ */ e.jsxs(M, { className: p(l.pageCard, "mcp-oauth-authorize-card"), children: [
    /* @__PURE__ */ e.jsx(
      H,
      {
        transformLangConfig: o,
        showOrganizationSwitch: y,
        organizationId: d,
        organizations: _,
        onOrganizationChange: G
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: p(l.title, "mcp-oauth-authorize-title"), children: [
      /* @__PURE__ */ e.jsx(J, { level: 3, children: s("mcpOAuth.mfaTitle", { defaultValue: "Set up multi-factor authentication" }) }),
      /* @__PURE__ */ e.jsx(Q, { children: s("mcpOAuth.mfaRequired", {
        defaultValue: "Complete MFA enrollment to continue authorizing this application."
      }) })
    ] }),
    /* @__PURE__ */ e.jsx(
      Ce,
      {
        user: r,
        onSuccess: async () => {
          g(null), await re();
        }
      }
    )
  ] }) }) : de || pe || !a && !V ? /* @__PURE__ */ e.jsx(L, {}) : a ? /* @__PURE__ */ e.jsx("div", { className: p(l.pageContainer, "mcp-oauth-authorize-page"), children: /* @__PURE__ */ e.jsxs(M, { className: p(l.pageCard, "mcp-oauth-authorize-card"), children: [
    /* @__PURE__ */ e.jsx(
      H,
      {
        transformLangConfig: o,
        showOrganizationSwitch: y,
        organizationId: d,
        organizations: _,
        onOrganizationChange: G
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: p(l.title, "mcp-oauth-authorize-title"), children: [
      /* @__PURE__ */ e.jsx(J, { level: 3, children: s("mcpOAuth.title", { defaultValue: "Authorize application" }) }),
      /* @__PURE__ */ e.jsx(Q, { children: s("mcpOAuth.subtitle", {
        defaultValue: "{{client}} wants to access MCP tools for your account.",
        client: a.client_name || a.client_id
      }) })
    ] }),
    V && /* @__PURE__ */ e.jsx(
      ae,
      {
        type: "error",
        showIcon: !0,
        message: V,
        style: { marginBottom: 16 }
      }
    ),
    /* @__PURE__ */ e.jsxs(q, { direction: "vertical", size: "middle", style: { width: "100%" }, children: [
      /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: 24 }, children: [
        /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ e.jsx(j, { type: "secondary", children: s("mcpOAuth.client", { defaultValue: "Application" }) }),
          /* @__PURE__ */ e.jsx("div", { children: a.client_name || a.client_id })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ e.jsx(j, { type: "secondary", children: s("mcpOAuth.scope", { defaultValue: "Requested scope" }) }),
          /* @__PURE__ */ e.jsx("div", { children: a.scope || "mcp" })
        ] })
      ] }),
      a.redirect_uri && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(j, { type: "secondary", children: s("mcpOAuth.redirectUri", { defaultValue: "Redirect URI" }) }),
        /* @__PURE__ */ e.jsx("div", { children: a.redirect_uri })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(j, { type: "secondary", children: s("mcpOAuth.tools", { defaultValue: "Tools" }) }),
        /* @__PURE__ */ e.jsx("div", { style: { marginTop: 8, maxHeight: 336, overflow: "auto" }, children: me ? /* @__PURE__ */ e.jsx(j, { type: "secondary", children: s("mcpOAuth.toolsLoading", { defaultValue: "Loading tools..." }) }) : N.length === 0 ? /* @__PURE__ */ e.jsx(j, { type: "secondary", children: s("mcpOAuth.toolsEmpty", { defaultValue: "No tools are available for this organization." }) }) : /* @__PURE__ */ e.jsx(
          ne.Group,
          {
            style: { width: "100%" },
            value: O,
            onChange: (t) => P(t),
            children: /* @__PURE__ */ e.jsx(q, { direction: "vertical", style: { width: "100%" }, children: N.map((t) => /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx(j, { strong: !0, children: t.name }),
              /* @__PURE__ */ e.jsx(q, { direction: "vertical", size: 4, style: { width: "100%", marginTop: 4 }, children: (t.tools || []).map((i) => /* @__PURE__ */ e.jsxs(ne, { value: `${t.id}:${i.name}`, children: [
                i.name,
                i.description ? /* @__PURE__ */ e.jsxs(j, { type: "secondary", children: [
                  " — ",
                  i.description
                ] }) : null
              ] }, `${t.id}:${i.name}`)) })
            ] }, t.id)) })
          }
        ) })
      ] }),
      /* @__PURE__ */ e.jsxs(q, { style: { width: "100%", justifyContent: "flex-end" }, children: [
        /* @__PURE__ */ e.jsx(
          se,
          {
            onClick: () => ie(!1),
            loading: k === "deny",
            disabled: k !== null,
            children: s("mcpOAuth.deny", { defaultValue: "Deny" })
          }
        ),
        /* @__PURE__ */ e.jsx(
          se,
          {
            type: "primary",
            onClick: () => ie(!0),
            loading: k === "approve",
            disabled: k !== null || y && !d || O.length === 0,
            children: s("mcpOAuth.approve", { defaultValue: "Approve" })
          }
        )
      ] })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx("div", { className: p(l.pageContainer, "mcp-oauth-authorize-page"), children: /* @__PURE__ */ e.jsxs(M, { className: p(l.pageCard, "mcp-oauth-authorize-card"), children: [
    /* @__PURE__ */ e.jsx(H, { transformLangConfig: o }),
    /* @__PURE__ */ e.jsx(
      ae,
      {
        type: "error",
        showIcon: !0,
        message: V
      }
    )
  ] }) }) : /* @__PURE__ */ e.jsx(ve, { transformLangConfig: o, stayOnPage: !0 }) : /* @__PURE__ */ e.jsx(L, {});
};
export {
  We as default
};
