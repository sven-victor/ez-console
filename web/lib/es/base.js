import j from "i18next";
import { initReactI18next as ee } from "react-i18next";
import te from "i18next-browser-languagedetector";
import { r as B } from "./client.js";
import { load as re } from "js-yaml";
const Se = (e) => {
  if (!e)
    return !1;
  const t = new Date(e);
  return !Number.isNaN(t.getTime()) && t.getUTCFullYear() > 1;
}, we = (e, t = "YYYY-MM-DDTHH:mm:ssZ") => {
  const i = e instanceof Date ? e : new Date(e), l = i.getFullYear(), m = String(i.getMonth() + 1).padStart(2, "0"), y = String(i.getDate()).padStart(2, "0"), o = String(i.getHours()).padStart(2, "0"), p = String(i.getMinutes()).padStart(2, "0"), h = String(i.getSeconds()).padStart(2, "0");
  return t.replace("YYYY", String(l)).replace("MM", m).replace("DD", y).replace("HH", o).replace("mm", p).replace("ss", h);
}, $e = (e, t) => {
  if (typeof e != "string")
    throw new Error("Color must be a string.");
  const i = e.trim().toLowerCase();
  if (i.startsWith("#")) {
    let p = i.slice(1);
    if (p.length === 3 && (p = p[0] + p[0] + p[1] + p[1] + p[2] + p[2]), p.length !== 6)
      throw new Error("Invalid HEX color format. Expected #RRGGBB or #RGB.");
    const h = parseInt(p.slice(0, 2), 16), g = parseInt(p.slice(2, 4), 16), S = parseInt(p.slice(4, 6), 16);
    if (isNaN(h) || isNaN(g) || isNaN(S))
      throw new Error("Invalid characters in HEX color value.");
    return `rgba(${h}, ${g}, ${S}, ${t})`;
  }
  const l = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/, m = i.match(l);
  if (m) {
    const p = parseInt(m[1], 10), h = parseInt(m[2], 10), g = parseInt(m[3], 10);
    if (p < 0 || p > 255 || h < 0 || h > 255 || g < 0 || g > 255)
      throw new Error("Invalid RGB color value. Each component must be between 0 and 255.");
    return `rgba(${p}, ${h}, ${g}, ${t})`;
  }
  const y = /^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*([0-9.]+)\s*\)$/, o = i.match(y);
  if (o) {
    const p = parseInt(o[1], 10), h = parseInt(o[2], 10), g = parseInt(o[3], 10);
    if (p < 0 || p > 255 || h < 0 || h > 255 || g < 0 || g > 255)
      throw new Error("Invalid RGBA color value. RGB components must be between 0 and 255.");
    return `rgba(${p}, ${h}, ${g}, ${t})`;
  }
  throw new Error(
    "Unsupported color format. Please use HEX (#RRGGBB, #RGB), RGB (rgb(r,g,b)), or RGBA (rgba(r,g,b,a))."
  );
}, Ae = (e) => {
  if (!e)
    return "";
  const [t, i] = e.split("@");
  return t.length <= 2 ? t[0] + "*".repeat(t.length - 1) + "@" + i : t[0] + "*".repeat(t.length - 2) + t[t.length - 1] + "@" + i;
}, Ne = (e) => e ? "/".endsWith("/") ? e.startsWith("/") ? "/" + e.substring(1) : "/" + e : e.startsWith("/") ? "/" + e : "//" + e : "/", Ie = (e) => {
  const t = ["of", "the", "and", "in", "on", "at", "to", "for"];
  return e.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase().split(/\s+/).map((i, l) => l !== 0 && t.includes(i) ? i : i.charAt(0).toUpperCase() + i.slice(1)).join(" ");
}, ve = (e, t, i) => {
  if (e === void 0 && t === void 0) return !0;
  if (e === void 0 || t === void 0 || e.length !== t.length) return !1;
  const l = new Array(t.length).fill(!1);
  for (const m of e) {
    let y = !1;
    for (let o = 0; o < t.length; o++)
      if (!l[o] && i(m, t[o])) {
        l[o] = !0, y = !0;
        break;
      }
    if (!y) return !1;
  }
  return !0;
};
function xe(e) {
  try {
    return { parsed: JSON.parse(e), isJSON: !0 };
  } catch {
    return { parsed: null, isJSON: !1 };
  }
}
const ne = 2;
function oe(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, i = t.default;
  return i && typeof i == "object" && !Array.isArray(i) ? i : "default" in t && Object.keys(t).every((l) => l === "default" || l === "__esModule") ? null : t;
}
function R(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && Object.keys(e).length > 0;
}
function se(e, t) {
  if (e.length === 1) return { [e[0]]: t };
  const i = {};
  for (const l of e) {
    const m = t[l];
    m && typeof m == "object" && !Array.isArray(m) && (i[l] = m);
  }
  return i;
}
function ie() {
  let e = () => {
  };
  return { promise: new Promise((i) => {
    e = i;
  }), resolve: e };
}
function ae(e) {
  const { fallbackLng: t } = e, i = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Map();
  let y = !1, o, p;
  const h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  let S = !1, I;
  function N(r, n, s) {
    if (S || r.includes(".") || !i.has(`${r}|${n}`) || R(o == null ? void 0 : o.getResourceBundle(r, n))) return !1;
    const c = `${r}|${n}`, a = h.get(c);
    return a ? a.push(s) : h.set(c, [s]), !0;
  }
  function z(r, n) {
    const s = I;
    if (s)
      for (const c of n) {
        const a = `${r}|${c}`, u = h.get(a);
        if (!(!u || u.length === 0)) {
          h.delete(a);
          for (const f of u)
            f.kind === "bundle" ? s.addResourceBundle(r, c, f.resources, f.deep, f.overwrite, f.options) : f.kind === "resource" ? s.addResource(r, c, f.key, f.value, f.options) : s.addResources(r, c, f.resources);
        }
      }
  }
  function _(r) {
    const n = {
      addResource: r.addResource.bind(r),
      addResources: r.addResources.bind(r),
      addResourceBundle: r.addResourceBundle.bind(r)
    };
    I = n, r.addResource = (s, c, a, u, f) => N(s, c, { kind: "resource", key: a, value: u, options: f }) ? r : n.addResource(s, c, a, u, f), r.addResources = (s, c, a) => N(s, c, { kind: "resources", resources: a }) ? r : n.addResources(s, c, a), r.addResourceBundle = (s, c, a, u, f, b) => N(s, c, {
      kind: "bundle",
      resources: a,
      deep: u,
      overwrite: f,
      options: b
    }) ? r : n.addResourceBundle(s, c, a, u, f, b);
  }
  function Y(r, n) {
    if (process.env.NODE_ENV === "production") return;
    const s = `${r}|${n}`;
    l.has(s) || (l.add(s), console.warn(`[i18n] No resource registered for "${r}" namespace "${n}".`));
  }
  function k(r, n) {
    return (async () => {
      let s;
      for (let c = 0; c < ne; c += 1)
        try {
          const a = oe(await r());
          if (!a) throw new Error("Invalid i18n resource");
          const u = se(n, a);
          if (n.length > 1 && Object.keys(u).length === 0)
            throw new Error("Invalid i18n resource");
          return u;
        } catch (a) {
          s = a;
        }
      throw s instanceof Error ? s : new Error(String(s));
    })();
  }
  function P(r) {
    if (r.pending) return r.pending;
    const n = k(r.loader, r.namespaces);
    return r.pending = n, n.catch(() => {
      r.pending === n && (r.pending = void 0);
    }), n;
  }
  function q(r) {
    if (r.pending) return r.pending;
    const n = k(r.loader, r.namespaces);
    return r.pending = n, n.catch(() => {
      r.pending === n && (r.pending = void 0);
    }), n;
  }
  async function D(r, n) {
    const s = I;
    if (!s || !o) return;
    const c = /* @__PURE__ */ new Set();
    for (const a of n) {
      const u = g.get(`${r}|${a}`);
      if (u) {
        for (const f of u)
          if (!c.has(f)) {
            c.add(f);
            try {
              const b = await q(f);
              for (const w of f.namespaces) {
                const $ = b[w];
                R($) && s.addResourceBundle(r, w, $, f.deep, f.overwrite, f.options);
              }
            } catch (b) {
              const w = b instanceof Error ? b : new Error(String(b));
              console.error(`[i18n] Failed to apply overlay for "${r}" namespace "${a}".`, w);
            }
          }
      }
    }
  }
  function W(r, n, s, c) {
    if (o) {
      S = !0;
      try {
        for (const a of s.namespaces) {
          if (a === n) continue;
          const u = c[a];
          !R(u) || R(o.getResourceBundle(r, a)) || o.addResourceBundle(r, a, u, !0, !0);
        }
      } finally {
        S = !1;
      }
    }
  }
  function L(r, n, s) {
    const c = i.get(`${r}|${n}`);
    if (!c) {
      Y(r, n), s(null, null);
      return;
    }
    P(c).then(
      async (a) => {
        W(r, n, c, a);
        const u = a[n], f = I;
        if (f && o && R(u) && !R(o.getResourceBundle(r, n))) {
          S = !0;
          try {
            f.addResourceBundle(r, n, u, !0, !0);
          } finally {
            S = !1;
          }
        }
        await D(r, c.namespaces), z(r, c.namespaces);
        const b = o == null ? void 0 : o.getResourceBundle(r, n);
        s(null, R(b) ? b : R(u) ? u : null);
      },
      (a) => {
        const u = a instanceof Error ? a : new Error(String(a));
        console.error(`[i18n] Failed to load "${r}" namespace "${n}".`, u), s(u, {});
      }
    );
  }
  function H() {
    y || (y = !0, queueMicrotask(() => {
      m.clear(), y = !1;
    }));
  }
  function V(r, n, s, c) {
    r.resolve(!n && R(s)), c(n, s);
  }
  const J = {
    type: "backend",
    init() {
    },
    read(r, n, s) {
      if (H(), r === t) {
        const a = m.get(n);
        if (a) {
          a.promise.then((f) => {
            f ? s(null, null) : L(r, n, s);
          });
          return;
        }
        const u = p || (o == null ? void 0 : o.language);
        if (u && u !== t && R(o == null ? void 0 : o.getResourceBundle(u, n))) {
          s(null, null);
          return;
        }
      }
      const c = ie();
      r !== t && m.set(n, c), L(r, n, (a, u) => V(c, a, u, s));
    }
  };
  function X(r, n, s, c, a, u) {
    const f = typeof n == "string" ? [n] : [...n];
    if (f.length === 0) return;
    const b = f.filter((E) => i.has(`${r}|${E}`)), w = f.filter((E) => !i.has(`${r}|${E}`));
    let $;
    if (b.length > 0) {
      const E = {
        namespaces: b,
        loader: s,
        deep: c ?? !0,
        overwrite: a ?? !1,
        options: u
      };
      for (const v of b) {
        const x = `${r}|${v}`, U = g.get(x);
        U ? U.push(E) : g.set(x, [E]);
      }
      if (o != null && o.isInitialized && o.language === r) {
        const v = b.filter((x) => R(o == null ? void 0 : o.getResourceBundle(r, x)));
        v.length > 0 && ($ = D(r, v));
      }
    }
    if (w.length === 0) return $;
    const K = { namespaces: w, loader: s };
    for (const E of w)
      i.set(`${r}|${E}`, K);
    if (!(o != null && o.isInitialized) || o.language !== r) return $;
    const O = o.options.ns, Q = typeof O == "string" ? [O] : O ?? [], T = w.filter((E) => Q.includes(E) ? !R(o == null ? void 0 : o.getResourceBundle(r, E)) : !1);
    return T.length === 0 || o.reloadResources([r], T), $;
  }
  function Z(r) {
    o = r, r.on("languageChanging", (s) => {
      s && (p = s);
    });
    const n = r.init.bind(r);
    r.init = ((...s) => {
      const c = n(...s);
      return _(r), c;
    });
  }
  return { backend: J, register: X, bind: Z };
}
const C = "en-US", { backend: ce, register: d, bind: ue } = ae({ fallbackLng: C });
ue(j);
const A = ["translation", "common", "inbox", "task"];
d("zh-CN", A, () => import("./i18n-zh-CN-shell.js"));
d("en-US", A, () => import("./i18n-en-US-shell.js"));
d("de-DE", A, () => import("./i18n-de-DE-shell.js"));
d("es-ES", A, () => import("./i18n-es-ES-shell.js"));
d("fr-FR", A, () => import("./i18n-fr-FR-shell.js"));
d("ar-AE", A, () => import("./i18n-ar-AE-shell.js"));
d("sv-SE", A, () => import("./i18n-sv-SE-shell.js"));
d("zh-CN", "authorization", () => import("./i18n-zh-CN-authorization.js"));
d("en-US", "authorization", () => import("./i18n-en-US-authorization.js"));
d("de-DE", "authorization", () => import("./i18n-de-DE-authorization.js"));
d("es-ES", "authorization", () => import("./i18n-es-ES-authorization.js"));
d("fr-FR", "authorization", () => import("./i18n-fr-FR-authorization.js"));
d("ar-AE", "authorization", () => import("./i18n-ar-AE-authorization.js"));
d("sv-SE", "authorization", () => import("./i18n-sv-SE-authorization.js"));
d("zh-CN", "system", () => import("./i18n-zh-CN-system.js"));
d("en-US", "system", () => import("./i18n-en-US-system.js"));
d("de-DE", "system", () => import("./i18n-de-DE-system.js"));
d("es-ES", "system", () => import("./i18n-es-ES-system.js"));
d("fr-FR", "system", () => import("./i18n-fr-FR-system.js"));
d("ar-AE", "system", () => import("./i18n-ar-AE-system.js"));
d("sv-SE", "system", () => import("./i18n-sv-SE-system.js"));
d("zh-CN", "ai", () => import("./i18n-zh-CN-ai.js"));
d("en-US", "ai", () => import("./i18n-en-US-ai.js"));
d("de-DE", "ai", () => import("./i18n-de-DE-ai.js"));
d("es-ES", "ai", () => import("./i18n-es-ES-ai.js"));
d("fr-FR", "ai", () => import("./i18n-fr-FR-ai.js"));
d("ar-AE", "ai", () => import("./i18n-ar-AE-ai.js"));
d("sv-SE", "ai", () => import("./i18n-sv-SE-ai.js"));
function Be(e, t, i, l, m, y) {
  return d(e, t, i, l, m, y);
}
j.use(te).use(ee).use(ce).init({
  ns: ["translation", "common"],
  defaultNS: "translation",
  fallbackLng: C,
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
async function fe(e, t) {
  return B("/api/files", {
    method: "GET",
    params: {
      ...e
    },
    ...t || {}
  });
}
async function le(e, t, i) {
  const l = new FormData();
  return t && l.append("file", t), Object.keys(e).forEach((m) => {
    const y = e[m];
    y != null && (typeof y == "object" && !(y instanceof File) ? y instanceof Array ? y.forEach((o) => l.append(m, o || "")) : l.append(
      m,
      new Blob([JSON.stringify(y)], { type: "application/json" })
    ) : l.append(m, y));
  }), B("/api/files", {
    method: "POST",
    data: l,
    requestType: "form",
    ...i || {}
  });
}
async function de(e, t) {
  const { fileKey: i, ...l } = e;
  return B(`/api/files/${i}`, {
    method: "GET",
    params: { ...l },
    ...t || {}
  });
}
async function pe(e) {
  return B("/api/statistics", {
    method: "GET",
    ...e || {}
  });
}
const Oe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  downloadFile: de,
  getStatistics: pe,
  listFiles: fe,
  uploadFile: le
}, Symbol.toStringTag, { value: "Module" }));
function G(e) {
  const t = e.payload;
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function ke(e, t) {
  return e(`types.${t.type}`, { defaultValue: t.type, ...G(t) });
}
function De(e, t) {
  return e(`typeDescriptions.${t.type}`, { defaultValue: "", ...G(t) });
}
function Le(e) {
  return !e.read_at;
}
const Te = {
  DEFAULT_CURRENT: 1,
  DEFAULT_PAGE_SIZE: 10
};
function me(e) {
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.top = "0", t.style.left = "0", t.style.width = "1px", t.style.height = "1px", t.style.opacity = "0", document.body.appendChild(t), t.focus(), t.select(), t.setSelectionRange(0, e.length);
  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(t);
  }
}
async function Ue(e) {
  var t;
  if (window.isSecureContext && ((t = navigator.clipboard) != null && t.writeText))
    try {
      await navigator.clipboard.writeText(e);
      return;
    } catch {
    }
  if (!me(e))
    throw new Error("Failed to copy text");
}
function ye(e) {
  try {
    const t = re(e);
    return t && typeof t == "object" && !Array.isArray(t) ? t : {};
  } catch (t) {
    return console.error(t), {};
  }
}
function M(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  if (typeof e == "number" || typeof e == "boolean" || typeof e == "bigint")
    return String(e);
  if (e instanceof Date)
    return e.toISOString();
  if (Array.isArray(e))
    return e.map((t) => M(t)).join(", ");
  if (typeof e == "object")
    try {
      return JSON.stringify(e);
    } catch {
      return "";
    }
  return String(e);
}
function F(e) {
  return M(e).replace(/\|/g, "\\|").replace(/\n/g, " ");
}
function Fe(e) {
  if (typeof e != "string" || !e.trim()) return e;
  const t = e.trimStart();
  if (!t.startsWith("---")) return e;
  const i = t.slice(3), l = i.indexOf(`
---`);
  if (l === -1) return e;
  const m = i.slice(0, l).trim(), y = i.slice(l + 4).trimStart(), o = ye(m), p = Object.keys(o);
  if (p.length === 0) return e;
  const h = "| Field | Value |", g = "| --- | --- |", S = p.map((N) => "| " + F(N) + " | " + F(o[N]) + " |").join(`
`);
  return h + `
` + g + `
` + S + `

` + y;
}
export {
  Te as P,
  Le as a,
  De as b,
  ke as c,
  Ue as d,
  Oe as e,
  we as f,
  Ne as g,
  $e as h,
  ve as i,
  Se as j,
  Fe as k,
  xe as l,
  Ae as m,
  Be as r,
  Ie as t
};
