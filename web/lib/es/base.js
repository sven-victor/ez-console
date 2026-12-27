import F from "i18next";
import { initReactI18next as ae } from "react-i18next";
import ue from "i18next-browser-languagedetector";
import { r as N } from "./client.js";
import { load as ce } from "js-yaml";
const Ge = (e) => {
  if (!e)
    return !1;
  const t = new Date(e);
  return !Number.isNaN(t.getTime()) && t.getUTCFullYear() > 1;
}, je = (e, t = "YYYY-MM-DD HH:mm:ss") => {
  const r = e instanceof Date ? e : new Date(e), s = r.getFullYear(), a = String(r.getMonth() + 1).padStart(2, "0"), c = String(r.getDate()).padStart(2, "0"), o = String(r.getHours()).padStart(2, "0"), h = String(r.getMinutes()).padStart(2, "0"), g = String(r.getSeconds()).padStart(2, "0");
  return t.replace("YYYY", String(s)).replace("MM", a).replace("DD", c).replace("HH", o).replace("mm", h).replace("ss", g);
}, qe = (e, t) => {
  if (typeof e != "string")
    throw new Error("Color must be a string.");
  const r = e.trim().toLowerCase();
  if (r.startsWith("#")) {
    let h = r.slice(1);
    if (h.length === 3 && (h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]), h.length !== 6)
      throw new Error("Invalid HEX color format. Expected #RRGGBB or #RGB.");
    const g = parseInt(h.slice(0, 2), 16), y = parseInt(h.slice(2, 4), 16), R = parseInt(h.slice(4, 6), 16);
    if (isNaN(g) || isNaN(y) || isNaN(R))
      throw new Error("Invalid characters in HEX color value.");
    return `rgba(${g}, ${y}, ${R}, ${t})`;
  }
  const s = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/, a = r.match(s);
  if (a) {
    const h = parseInt(a[1], 10), g = parseInt(a[2], 10), y = parseInt(a[3], 10);
    if (h < 0 || h > 255 || g < 0 || g > 255 || y < 0 || y > 255)
      throw new Error("Invalid RGB color value. Each component must be between 0 and 255.");
    return `rgba(${h}, ${g}, ${y}, ${t})`;
  }
  const c = /^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*([0-9.]+)\s*\)$/, o = r.match(c);
  if (o) {
    const h = parseInt(o[1], 10), g = parseInt(o[2], 10), y = parseInt(o[3], 10);
    if (h < 0 || h > 255 || g < 0 || g > 255 || y < 0 || y > 255)
      throw new Error("Invalid RGBA color value. RGB components must be between 0 and 255.");
    return `rgba(${h}, ${g}, ${y}, ${t})`;
  }
  throw new Error(
    "Unsupported color format. Please use HEX (#RRGGBB, #RGB), RGB (rgb(r,g,b)), or RGBA (rgba(r,g,b,a))."
  );
}, Ye = (e) => {
  if (!e)
    return "";
  const [t, r] = e.split("@");
  return t.length <= 2 ? t[0] + "*".repeat(t.length - 1) + "@" + r : t[0] + "*".repeat(t.length - 2) + t[t.length - 1] + "@" + r;
}, We = (e) => e ? "/".endsWith("/") ? e.startsWith("/") ? "/" + e.substring(1) : "/" + e : e.startsWith("/") ? "/" + e : "//" + e : "/", Je = (e) => {
  const t = ["of", "the", "and", "in", "on", "at", "to", "for"];
  return e.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase().split(/\s+/).map((r, s) => s !== 0 && t.includes(r) ? r : r.charAt(0).toUpperCase() + r.slice(1)).join(" ");
}, He = (e, t, r) => {
  if (e === void 0 && t === void 0) return !0;
  if (e === void 0 || t === void 0 || e.length !== t.length) return !1;
  const s = new Array(t.length).fill(!1);
  for (const a of e) {
    let c = !1;
    for (let o = 0; o < t.length; o++)
      if (!s[o] && r(a, t[o])) {
        s[o] = !0, c = !0;
        break;
      }
    if (!c) return !1;
  }
  return !0;
};
function Ve(e) {
  try {
    return { parsed: JSON.parse(e), isJSON: !0 };
  } catch {
    return { parsed: null, isJSON: !1 };
  }
}
const fe = 2;
function le(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, r = t.default;
  return r && typeof r == "object" && !Array.isArray(r) ? r : "default" in t && Object.keys(t).every((s) => s === "default" || s === "__esModule") ? null : t;
}
function S(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && Object.keys(e).length > 0;
}
function de(e, t) {
  if (e.length === 1) return { [e[0]]: t };
  const r = {};
  for (const s of e) {
    const a = t[s];
    a && typeof a == "object" && !Array.isArray(a) && (r[s] = a);
  }
  return r;
}
function pe() {
  let e = () => {
  };
  return { promise: new Promise((r) => {
    e = r;
  }), resolve: e };
}
function me(e) {
  const { fallbackLng: t } = e, r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  let c = !1, o, h;
  const g = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map();
  let R = !1, T;
  function O(n, i, u) {
    if (R || n.includes(".") || !r.has(`${n}|${i}`) || S(o == null ? void 0 : o.getResourceBundle(n, i))) return !1;
    const l = `${n}|${i}`, f = g.get(l);
    return f ? f.push(u) : g.set(l, [u]), !0;
  }
  function H(n, i) {
    const u = T;
    if (u)
      for (const l of i) {
        const f = `${n}|${l}`, d = g.get(f);
        if (!(!d || d.length === 0)) {
          g.delete(f);
          for (const p of d)
            p.kind === "bundle" ? u.addResourceBundle(n, l, p.resources, p.deep, p.overwrite, p.options) : p.kind === "resource" ? u.addResource(n, l, p.key, p.value, p.options) : u.addResources(n, l, p.resources);
        }
      }
  }
  function V(n) {
    const i = {
      addResource: n.addResource.bind(n),
      addResources: n.addResources.bind(n),
      addResourceBundle: n.addResourceBundle.bind(n)
    };
    T = i, n.addResource = (u, l, f, d, p) => O(u, l, { kind: "resource", key: f, value: d, options: p }) ? n : i.addResource(u, l, f, d, p), n.addResources = (u, l, f) => O(u, l, { kind: "resources", resources: f }) ? n : i.addResources(u, l, f), n.addResourceBundle = (u, l, f, d, p, w) => O(u, l, {
      kind: "bundle",
      resources: f,
      deep: d,
      overwrite: p,
      options: w
    }) ? n : i.addResourceBundle(u, l, f, d, p, w);
  }
  function X(n, i) {
    if (process.env.NODE_ENV === "production") return;
    const u = `${n}|${i}`;
    s.has(u) || (s.add(u), console.warn(`[i18n] No resource registered for "${n}" namespace "${i}".`));
  }
  function x(n, i) {
    return (async () => {
      let u;
      for (let l = 0; l < fe; l += 1)
        try {
          const f = le(await n());
          if (!f) throw new Error("Invalid i18n resource");
          const d = de(i, f);
          if (i.length > 1 && Object.keys(d).length === 0)
            throw new Error("Invalid i18n resource");
          return d;
        } catch (f) {
          u = f;
        }
      throw u instanceof Error ? u : new Error(String(u));
    })();
  }
  function K(n) {
    if (n.pending) return n.pending;
    const i = x(n.loader, n.namespaces);
    return n.pending = i, i.catch(() => {
      n.pending === i && (n.pending = void 0);
    }), i;
  }
  function Z(n) {
    if (n.pending) return n.pending;
    const i = x(n.loader, n.namespaces);
    return n.pending = i, i.catch(() => {
      n.pending === i && (n.pending = void 0);
    }), i;
  }
  async function I(n, i) {
    const u = T;
    if (!u || !o) return;
    const l = /* @__PURE__ */ new Set();
    for (const f of i) {
      const d = y.get(`${n}|${f}`);
      if (d) {
        for (const p of d)
          if (!l.has(p)) {
            l.add(p);
            try {
              const w = await Z(p);
              for (const b of p.namespaces) {
                const A = w[b];
                S(A) && u.addResourceBundle(n, b, A, p.deep, p.overwrite, p.options);
              }
            } catch (w) {
              const b = w instanceof Error ? w : new Error(String(w));
              console.error(`[i18n] Failed to apply overlay for "${n}" namespace "${f}".`, b);
            }
          }
      }
    }
  }
  function Q(n, i, u, l) {
    if (o) {
      R = !0;
      try {
        for (const f of u.namespaces) {
          if (f === i) continue;
          const d = l[f];
          !S(d) || S(o.getResourceBundle(n, f)) || o.addResourceBundle(n, f, d, !0, !0);
        }
      } finally {
        R = !1;
      }
    }
  }
  function M(n, i, u) {
    const l = r.get(`${n}|${i}`);
    if (!l) {
      X(n, i), u(null, null);
      return;
    }
    K(l).then(
      async (f) => {
        Q(n, i, l, f);
        const d = f[i], p = T;
        if (p && o && S(d) && !S(o.getResourceBundle(n, i))) {
          R = !0;
          try {
            p.addResourceBundle(n, i, d, !0, !0);
          } finally {
            R = !1;
          }
        }
        await I(n, l.namespaces), H(n, l.namespaces);
        const w = o == null ? void 0 : o.getResourceBundle(n, i);
        u(null, S(w) ? w : S(d) ? d : null);
      },
      (f) => {
        const d = f instanceof Error ? f : new Error(String(f));
        console.error(`[i18n] Failed to load "${n}" namespace "${i}".`, d), u(d, {});
      }
    );
  }
  function ee() {
    c || (c = !0, queueMicrotask(() => {
      a.clear(), c = !1;
    }));
  }
  function te(n, i, u, l) {
    n.resolve(!i && S(u)), l(i, u);
  }
  const re = {
    type: "backend",
    init() {
    },
    read(n, i, u) {
      if (ee(), n === t) {
        const f = a.get(i);
        if (f) {
          f.promise.then((p) => {
            p ? u(null, null) : M(n, i, u);
          });
          return;
        }
        const d = h || (o == null ? void 0 : o.language);
        if (d && d !== t && S(o == null ? void 0 : o.getResourceBundle(d, i))) {
          u(null, null);
          return;
        }
      }
      const l = pe();
      n !== t && a.set(i, l), M(n, i, (f, d) => te(l, f, d, u));
    }
  };
  function ne(n, i, u, l, f, d) {
    const p = typeof i == "string" ? [i] : [...i];
    if (p.length === 0) return;
    const w = p.filter((E) => r.has(`${n}|${E}`)), b = p.filter((E) => !r.has(`${n}|${E}`));
    let A;
    if (w.length > 0) {
      const E = {
        namespaces: w,
        loader: u,
        deep: l ?? !0,
        overwrite: f ?? !1,
        options: d
      };
      for (const _ of w) {
        const C = `${n}|${_}`, D = y.get(C);
        D ? D.push(E) : y.set(C, [E]);
      }
      if (o != null && o.isInitialized && o.language === n) {
        const _ = w.filter((C) => S(o == null ? void 0 : o.getResourceBundle(n, C)));
        _.length > 0 && (A = I(n, _));
      }
    }
    if (b.length === 0) return A;
    const se = { namespaces: b, loader: u };
    for (const E of b)
      r.set(`${n}|${E}`, se);
    if (!(o != null && o.isInitialized) || o.language !== n) return A;
    const L = o.options.ns, ie = typeof L == "string" ? [L] : L ?? [], B = b.filter((E) => ie.includes(E) ? !S(o == null ? void 0 : o.getResourceBundle(n, E)) : !1);
    return B.length === 0 || o.reloadResources([n], B), A;
  }
  function oe(n) {
    o = n, n.on("languageChanging", (u) => {
      u && (h = u);
    });
    const i = n.init.bind(n);
    n.init = ((...u) => {
      const l = i(...u);
      return V(n), l;
    });
  }
  return { backend: re, register: ne, bind: oe };
}
const P = "en-US", { backend: he, register: m, bind: ge } = me({ fallbackLng: P });
ge(F);
const $ = ["translation", "common", "inbox", "task", "search"];
m("zh-CN", $, () => import("./i18n-zh-CN-shell.js"));
m("en-US", $, () => import("./i18n-en-US-shell.js"));
m("de-DE", $, () => import("./i18n-de-DE-shell.js"));
m("es-ES", $, () => import("./i18n-es-ES-shell.js"));
m("fr-FR", $, () => import("./i18n-fr-FR-shell.js"));
m("ar-AE", $, () => import("./i18n-ar-AE-shell.js"));
m("sv-SE", $, () => import("./i18n-sv-SE-shell.js"));
m("zh-CN", "authorization", () => import("./i18n-zh-CN-authorization.js"));
m("en-US", "authorization", () => import("./i18n-en-US-authorization.js"));
m("de-DE", "authorization", () => import("./i18n-de-DE-authorization.js"));
m("es-ES", "authorization", () => import("./i18n-es-ES-authorization.js"));
m("fr-FR", "authorization", () => import("./i18n-fr-FR-authorization.js"));
m("ar-AE", "authorization", () => import("./i18n-ar-AE-authorization.js"));
m("sv-SE", "authorization", () => import("./i18n-sv-SE-authorization.js"));
m("zh-CN", "system", () => import("./i18n-zh-CN-system.js"));
m("en-US", "system", () => import("./i18n-en-US-system.js"));
m("de-DE", "system", () => import("./i18n-de-DE-system.js"));
m("es-ES", "system", () => import("./i18n-es-ES-system.js"));
m("fr-FR", "system", () => import("./i18n-fr-FR-system.js"));
m("ar-AE", "system", () => import("./i18n-ar-AE-system.js"));
m("sv-SE", "system", () => import("./i18n-sv-SE-system.js"));
m("zh-CN", "ai", () => import("./i18n-zh-CN-ai.js"));
m("en-US", "ai", () => import("./i18n-en-US-ai.js"));
m("de-DE", "ai", () => import("./i18n-de-DE-ai.js"));
m("es-ES", "ai", () => import("./i18n-es-ES-ai.js"));
m("fr-FR", "ai", () => import("./i18n-fr-FR-ai.js"));
m("ar-AE", "ai", () => import("./i18n-ar-AE-ai.js"));
m("sv-SE", "ai", () => import("./i18n-sv-SE-ai.js"));
function Xe(e, t, r, s, a, c) {
  return m(e, t, r, s, a, c);
}
F.use(ue).use(ae).use(he).init({
  ns: ["translation", "common", "search"],
  defaultNS: "translation",
  fallbackLng: P,
  // Do not also request the language subtag (`zh` for `zh-CN`).
  load: "currentOnly",
  partialBundledLanguages: !0,
  // Retry once inside the backend. A truthy error payload then clears i18next's failed
  // state so the next language change can try again. The default of 5 retries would
  // multiply that and delay Suspense.
  maxRetries: 0,
  debug: process.env.NODE_ENV === "development",
  interpolation: {
    escapeValue: !1
  },
  react: {
    useSuspense: !0
  }
});
async function ye(e, t) {
  return N("/api/files", {
    method: "GET",
    params: {
      ...e
    },
    ...t || {}
  });
}
async function we(e, t, r) {
  const s = new FormData();
  return t && s.append("file", t), Object.keys(e).forEach((a) => {
    const c = e[a];
    c != null && (typeof c == "object" && !(c instanceof File) ? c instanceof Array ? c.forEach((o) => s.append(a, o || "")) : s.append(
      a,
      new Blob([JSON.stringify(c)], { type: "application/json" })
    ) : s.append(a, c));
  }), N("/api/files", {
    method: "POST",
    data: s,
    requestType: "form",
    ...r || {}
  });
}
async function Se(e, t) {
  const { fileKey: r, ...s } = e;
  return N(`/api/files/${r}`, {
    method: "GET",
    params: { ...s },
    ...t || {}
  });
}
async function Ee(e) {
  return N("/api/statistics", {
    method: "GET",
    ...e || {}
  });
}
const Ke = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  downloadFile: Se,
  getStatistics: Ee,
  listFiles: ye,
  uploadFile: we
}, Symbol.toStringTag, { value: "Module" }));
function z(e) {
  const t = e.payload;
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function Ze(e, t) {
  return e(`types.${t.type}`, { defaultValue: t.type, ...z(t) });
}
function Qe(e, t) {
  return e(`typeDescriptions.${t.type}`, { defaultValue: "", ...z(t) });
}
function et(e) {
  return !e.read_at;
}
const v = "mcp_oauth_login_return", Re = 600 * 1e3;
function be() {
  var e;
  return typeof window > "u" || !((e = window.location) != null && e.origin) ? null : window.location.origin;
}
function Ae() {
  if (typeof sessionStorage > "u")
    return null;
  const e = sessionStorage.getItem(v);
  if (!e)
    return null;
  try {
    const t = JSON.parse(e);
    return !t || typeof t.url != "string" || typeof t.ts != "number" ? null : t;
  } catch {
    return null;
  }
}
function G(e, t = be()) {
  if (!t)
    return !1;
  try {
    const r = new URL(e, t);
    return r.origin !== t || !r.pathname.includes("/mcp/oauth/authorize") ? !1 : !!r.searchParams.get("request_id");
  } catch {
    return !1;
  }
}
function tt(e, t = Date.now()) {
  if (typeof sessionStorage > "u" || !G(e))
    return;
  const r = { url: e, ts: t };
  sessionStorage.setItem(v, JSON.stringify(r));
}
function $e(e = Date.now()) {
  const t = Ae();
  return t ? e - t.ts > Re || !G(t.url) ? (j(), null) : t.url : null;
}
function rt(e = Date.now()) {
  const t = $e(e);
  return j(), t;
}
function j() {
  typeof sessionStorage > "u" || sessionStorage.removeItem(v);
}
function nt(e) {
  return !!(e != null && e.mfa_enforced && !(e != null && e.mfa_enabled));
}
function ot(e) {
  return (e == null ? void 0 : e.status) === "password_expired";
}
function Oe(e) {
  var t, r, s;
  if (e && typeof e == "object") {
    const a = e;
    if (a.isAxiosError || a.response) {
      const o = (t = a.response) == null ? void 0 : t.data;
      return {
        code: (o == null ? void 0 : o.code) || String(((r = a.response) == null ? void 0 : r.status) || ""),
        message: (o == null ? void 0 : o.err) || (o == null ? void 0 : o.error) || a.message || "Unknown error",
        status: (s = a.response) == null ? void 0 : s.status
      };
    }
    const c = e;
    if (typeof c.message == "string")
      return {
        code: typeof c.code == "string" ? c.code : "",
        message: c.message
      };
  }
  return e instanceof Error ? { code: "", message: e.message } : { code: "", message: String(e) };
}
const Te = "mcpOAuth.selectedTools";
function st(e, t) {
  return `${e || ""}@${t || ""}`;
}
function q(e, t, r) {
  return `${Te}:${e}:${t}:${r}`;
}
function it(e, t, r) {
  if (!e || !t || t === "@" || !r)
    return null;
  try {
    const s = localStorage.getItem(q(e, t, r));
    if (!s)
      return null;
    const a = JSON.parse(s);
    return !Array.isArray(a) || a.some((c) => typeof c != "string") ? null : a;
  } catch {
    return null;
  }
}
function at(e, t, r, s) {
  if (!(!e || !t || t === "@" || !r))
    try {
      localStorage.setItem(
        q(e, t, r),
        JSON.stringify(s)
      );
    } catch {
    }
}
function ut(e, t) {
  if (!t || t.length === 0)
    return e;
  const r = new Set(e), s = t.filter((a) => r.has(a));
  return s.length > 0 ? s : e;
}
function ct(e) {
  const t = Oe(e), r = t.message.toLowerCase();
  return t.code === "E4041" || t.status === 404 || t.code === "404" ? "invalid_request" : r.includes("password expired") ? "password_expired" : r.includes("mfa is required") ? "mfa_required" : t.code === "E4011" || t.status === 401 && t.code !== "E4012" ? "unauthenticated" : "other";
}
const _e = {
  username: { width: 148, ellipsis: !0 },
  timestamp: { width: 178 },
  operation: { minWidth: 200 },
  userAgent: { width: 200, ellipsis: !0 },
  ip: { width: 120, ellipsis: !0 },
  status: { width: 80 },
  details: { width: 64 }
};
function ft(e) {
  const t = _e;
  return (e ? t.username.width : 0) + t.timestamp.width + t.operation.minWidth + t.userAgent.width + t.ip.width + t.status.width + t.details.width;
}
function lt(e) {
  if (e == null)
    return "{}";
  try {
    return JSON.stringify(e, null, 2) ?? "{}";
  } catch {
    return "{}";
  }
}
const Ce = /* @__PURE__ */ new Set(["ai:tool:call", "mcp:tool:call"]), Ne = ["服务账户", "工具集", "用户", "角色", "组织", "技能"], Le = ["username", "name", "full_name", "title"], Ue = [
  "authorization:user:login",
  "authorization:user:login_mfa",
  "authorization:user:logout",
  "authorization:user:change_password",
  "authorization:user:reset_password",
  "ai:tool:call",
  "mcp:tool:call"
];
function Y(e, t, r) {
  if (!e)
    return t ?? "";
  const s = e.replace(/:/g, ".");
  return r(`action.${s}`, {
    defaultValue: r(`permission.title.${s}`, { defaultValue: t ?? e })
  });
}
function dt(e, t, r = "en-US") {
  const s = Y(e.action, e.action_name, t);
  if (e.action && Ce.has(e.action)) {
    const a = ve(e);
    return a ? t("auditLog.toolCall", { action: s, title: a, defaultValue: `${s}: ${a}` }) : s;
  }
  return Ie(s, xe(e.details), r);
}
function pt(e, t) {
  const r = e == null ? void 0 : e.trim();
  if (!r)
    return;
  const s = t.find((o) => o.value === r || o.label === r);
  if (s)
    return s.value;
  const a = r.toLowerCase(), c = t.filter(
    (o) => o.value.toLowerCase().includes(a) || o.label.toLowerCase().includes(a)
  );
  return c.length === 1 ? c[0].value : r;
}
function mt(e, t) {
  const r = /* @__PURE__ */ new Set(), s = [], a = (c, o) => {
    !c || r.has(c) || (r.add(c), s.push({
      value: c,
      label: Y(c, o, t)
    }));
  };
  for (const c of Ue)
    a(c);
  for (const c of e ?? [])
    for (const o of c.permissions ?? [])
      a(o.code, o.name);
  return s;
}
function ve(e) {
  var s;
  const t = W((s = e.details) == null ? void 0 : s.request), r = U(t, "display_title");
  return r || U(t, "tool_name");
}
function xe(e) {
  for (const t of [e == null ? void 0 : e.new_data, e == null ? void 0 : e.old_data, e == null ? void 0 : e.request]) {
    const r = W(t);
    for (const s of Le) {
      const a = U(r, s);
      if (a)
        return a;
    }
  }
  return "";
}
function Ie(e, t, r) {
  if (!t)
    return e;
  if (r.toLowerCase().startsWith("zh")) {
    for (const s of Ne)
      if (e.endsWith(s) && e.length > s.length)
        return `${e.slice(0, -s.length)} ${t} ${s}`;
    return `${e}：${t}`;
  }
  return `${e}: ${t}`;
}
function W(e) {
  if (!(!e || typeof e != "object" || Array.isArray(e)))
    return e;
}
function U(e, t) {
  const r = e == null ? void 0 : e[t];
  return typeof r == "string" ? r.trim() : "";
}
const ht = {
  DEFAULT_CURRENT: 1,
  DEFAULT_PAGE_SIZE: 10
};
function Me(e) {
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.top = "0", t.style.left = "0", t.style.width = "1px", t.style.height = "1px", t.style.opacity = "0", document.body.appendChild(t), t.focus(), t.select(), t.setSelectionRange(0, e.length);
  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(t);
  }
}
async function gt(e) {
  var t;
  if (window.isSecureContext && ((t = navigator.clipboard) != null && t.writeText))
    try {
      await navigator.clipboard.writeText(e);
      return;
    } catch {
    }
  if (!Me(e))
    throw new Error("Failed to copy text");
}
function Be(e) {
  try {
    const t = ce(e);
    return t && typeof t == "object" && !Array.isArray(t) ? t : {};
  } catch (t) {
    return console.error(t), {};
  }
}
function J(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  if (typeof e == "number" || typeof e == "boolean" || typeof e == "bigint")
    return String(e);
  if (e instanceof Date)
    return e.toISOString();
  if (Array.isArray(e))
    return e.map((t) => J(t)).join(", ");
  if (typeof e == "object")
    try {
      return JSON.stringify(e);
    } catch {
      return "";
    }
  return String(e);
}
function k(e) {
  return J(e).replace(/\|/g, "\\|").replace(/\n/g, " ");
}
function yt(e) {
  if (typeof e != "string" || !e.trim()) return e;
  const t = e.trimStart();
  if (!t.startsWith("---")) return e;
  const r = t.slice(3), s = r.indexOf(`
---`);
  if (s === -1) return e;
  const a = r.slice(0, s).trim(), c = r.slice(s + 4).trimStart(), o = Be(a), h = Object.keys(o);
  if (h.length === 0) return e;
  const g = "| Field | Value |", y = "| --- | --- |", R = h.map((O) => "| " + k(O) + " | " + k(o[O]) + " |").join(`
`);
  return g + `
` + y + `
` + R + `

` + c;
}
export {
  _e as A,
  st as B,
  it as C,
  ut as D,
  at as E,
  Ge as F,
  yt as G,
  ht as P,
  et as a,
  Qe as b,
  Ze as c,
  lt as d,
  mt as e,
  je as f,
  We as g,
  dt as h,
  He as i,
  ft as j,
  gt as k,
  Ke as l,
  Je as m,
  Xe as n,
  qe as o,
  $e as p,
  Ye as q,
  pt as r,
  rt as s,
  Ve as t,
  nt as u,
  tt as v,
  ot as w,
  j as x,
  ct as y,
  Oe as z
};
