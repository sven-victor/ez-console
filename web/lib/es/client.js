var w = Object.defineProperty;
var I = (s, e, t) => e in s ? w(s, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : s[e] = t;
var a = (s, e, t) => I(s, typeof e != "symbol" ? e + "" : e, t);
import { g as d } from "./base.js";
import _ from "axios";
import { isString as g } from "lodash-es";
import y from "i18next";
const b = "/api";
class l extends Error {
  constructor(t, n) {
    super(n);
    a(this, "code");
    this.code = t;
  }
}
function E(s) {
  return _.create({
    baseURL: b,
    timeout: 3e4,
    headers: {
      "Content-Type": "application/json"
    },
    ...s
  });
}
function S(s) {
  s.instance.interceptors.request.use(
    (e) => {
      if (!e.withoutAuth) {
        const n = localStorage.getItem("token");
        if (n && (e.headers = e.headers || {}, e.headers.Authorization = `Bearer ${n}`, !e.headers["X-Scope-OrgID"])) {
          const r = localStorage.getItem("orgID");
          r && (e.headers["X-Scope-OrgID"] = r);
        }
      }
      const t = localStorage.getItem("i18nextLng");
      return t && (e.headers["Accept-Language"] = t), e;
    },
    (e) => Promise.reject(e)
  ), s.instance.interceptors.response.use(
    (e) => {
      if (e.config.rawResponse)
        return e;
      const t = e.headers["content-type"];
      if (t && (!g(t) || !t.includes("application/json")))
        return e;
      const n = e.data;
      return n && n.code !== void 0 ? n.code === "0" ? n.total !== void 0 && n.current !== void 0 && n.page_size !== void 0 ? {
        data: n.data,
        total: n.total,
        current: n.current,
        page_size: n.page_size
      } : n.data : Promise.reject(n || "Unknown error") : e.data;
    },
    (e) => {
      var o, u, h, m, f;
      if ((o = e.config) != null && o.skipErrorHandler)
        return Promise.reject(e);
      const t = (u = e.response) == null ? void 0 : u.headers["content-type"], n = t && g(t) && t.includes("application/json") ? (h = e.response) == null ? void 0 : h.data : void 0, r = (n == null ? void 0 : n.code) === "E4013";
      ((m = e.response) == null ? void 0 : m.status) === 401 && !r && window.location.pathname !== d("/login") && (localStorage.removeItem("token"), delete s.defaults.headers.common.Authorization, window.location.href = d("/login?redirect=" + encodeURIComponent(window.location.href)));
      let i = new l(((f = e.response) == null ? void 0 : f.status.toString()) || "500", e.message);
      if (n)
        if (n.err) {
          let p = n.err || "Unknown error";
          n.code === "E4291" ? p = y.t("common:errors.rateLimit", { defaultValue: "Rate limit exceeded" }) : n.code === "E4292" && (p = y.t("common:errors.quotaExceeded", { defaultValue: "Quota exceeded" })), i = new l(n.code || "500", p);
        } else n.error && (i = new l(n.code || "500", n.error || "Unknown error"));
      return Promise.reject(i);
    }
  );
}
class L {
  constructor(e, t = {}) {
    a(this, "_instance");
    a(this, "request", (e) => this._instance.request(e));
    a(this, "get", (e, t) => this._instance.get(e, t));
    a(this, "delete", (e, t) => this._instance.delete(e, t));
    a(this, "head", (e, t) => this._instance.head(e, t));
    a(this, "options", (e, t) => this._instance.options(e, t));
    a(this, "post", (e, t, n) => this._instance.post(e, t, n));
    a(this, "put", (e, t, n) => this._instance.put(e, t, n));
    a(this, "patch", (e, t, n) => this._instance.patch(e, t, n));
    a(this, "postForm", (e, t, n) => this._instance.postForm(e, t, n));
    a(this, "putForm", (e, t, n) => this._instance.putForm(e, t, n));
    a(this, "patchForm", (e, t, n) => this._instance.patchForm(e, t, n));
    this._instance = e ?? E(), t.applyInterceptors !== !1 && S(this);
  }
  /** Current underlying Axios instance. */
  get instance() {
    return this._instance;
  }
  /** Axios defaults of the current instance (live binding). */
  get defaults() {
    return this._instance.defaults;
  }
  /** Axios interceptors of the current instance (live binding). */
  get interceptors() {
    return this._instance.interceptors;
  }
  /**
   * Replace the underlying AxiosInstance.
   * Existing imports of `client` keep working because methods always delegate to `_instance`.
   */
  setInstance(e, t = {}) {
    this._instance = e, t.applyInterceptors !== !1 && S(this);
  }
}
const c = new L();
function T(s, e) {
  c.setInstance(s, e);
}
const D = async (s, e) => c.get(s, e), P = async (s, e, t) => c.post(s, e, t), v = async (s, e, t) => c.put(s, e, t), C = async (s, e) => c.delete(s, e);
async function x(s, e) {
  const { signal: t, ...n } = e || {}, r = await fetch(s, {
    method: n.method || "GET",
    headers: n.headers,
    body: n.body,
    signal: t
  });
  if (!r.ok || !r.body) {
    let i = r.statusText;
    if (r.body)
      try {
        const o = await r.json();
        i = `SSE connection failed: ${o.message || o.err}`;
      } catch (o) {
        console.log("SSE connection failed: ", o), i = `SSE connection failed: ${r.statusText}`;
      }
    throw new Error(i);
  }
  if (r.status !== 200) {
    const i = await r.json();
    throw new Error(`SSE connection failed: ${i.message}`);
  }
  return r.body;
}
function j(s) {
  if (s)
    return typeof s.toJSON == "function" ? s.toJSON() : Object.fromEntries(Object.entries(s).map(([e, t]) => [e, String(t)]));
}
async function O(s, e) {
  const { requestType: t, signal: n, ...r } = e || {}, i = r.responseType;
  if (t === "sse") {
    const u = localStorage.getItem("orgID");
    return x(s, {
      headers: {
        Accept: "text/event-stream",
        "Content-Type": "application/json",
        "X-Base-Path": d(),
        "Accept-Language": localStorage.getItem("i18nextLng") || "en-US",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        ...u ? { "X-Scope-OrgID": u } : {},
        ...j(r.headers)
      },
      method: r.method,
      body: JSON.stringify(r.data),
      signal: n
    });
  }
  const o = t === "form" ? {
    ...e == null ? void 0 : e.headers,
    "Content-Type": "multipart/form-data",
    "X-Base-Path": d()
  } : {
    ...e == null ? void 0 : e.headers,
    "X-Base-Path": d()
  };
  switch (i) {
    case "arraybuffer":
      return c.request({
        url: s,
        baseURL: "",
        ...r,
        headers: o
      });
    case "blob":
      return c.request({
        url: s,
        baseURL: "",
        ...r,
        headers: o
      });
    case "text":
      return c.request({
        url: s,
        baseURL: "",
        ...r,
        headers: o
      });
    default:
      return r.rawResponse ? c.request({
        url: s,
        baseURL: "",
        ...r,
        headers: o,
        rawResponse: !0
      }) : c.request({
        url: s,
        baseURL: "",
        ...r,
        headers: o
      });
  }
}
export {
  l as A,
  L as H,
  C as a,
  b,
  D as c,
  P as d,
  v as e,
  c as f,
  x as g,
  O as r,
  T as s
};
