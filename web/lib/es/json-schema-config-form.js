import { j as d } from "./vendor.js";
import ve, { useState as L, useMemo as D, useRef as E, useCallback as P, useEffect as G, useSyncExternalStore as xe, useImperativeHandle as je } from "react";
import Se, { Templates as ce } from "@rjsf/antd";
import { getDefaultRegistry as we } from "@rjsf/core";
import { customizeValidator as Oe } from "@rjsf/validator-ajv8";
import { createStyles as Ce, useTheme as Te } from "antd-style";
import { Select as Q, TreeSelect as te, Space as re, Input as Y, Button as Fe, Typography as Ae, Tag as Ee, Form as Ve, Spin as _e } from "antd";
import Re from "@uiw/react-codemirror";
import { json as ke } from "@codemirror/lang-json";
import De from "classnames";
import { isString as Le, isNumber as Pe } from "lodash-es";
import { useTranslation as ue } from "react-i18next";
import ne from "ajv-i18n";
import { getOptionValueFormat as Ie, enumOptionSelectedValue as Be, enumOptionValueEncoder as Ne, ariaDescribedByIds as M, enumOptionValueDecoder as J, getInputProps as Me } from "@rjsf/utils";
import { flushSync as $e } from "react-dom";
import { useRequest as We } from "ahooks";
import { a as Ge } from "./index.js";
import { r as Je } from "./client.js";
import Ue from "axios";
const qe = {
  width: "100%"
};
function X({
  autofocus: e,
  disabled: t,
  registry: o,
  id: r,
  htmlName: n,
  multiple: s,
  onBlur: i,
  onChange: l,
  onFocus: c,
  options: a,
  placeholder: u,
  readonly: p,
  value: f,
  schema: w
}) {
  const [m, v] = L(!1), { formContext: h } = o, { readonlyAsDisabled: T = !0 } = h, { enumOptions: x, enumDisabled: b, emptyValue: j } = a, C = Ie(a), R = (g) => l(J(g, x, C, j)), k = () => i(r, J(f, x, C, j)), _ = () => c(r, J(f, x, C, j)), F = (g, y) => y && Le(y.label) ? y.label.toLowerCase().includes(g.toLowerCase()) : !1, V = X.getPopupContainerCallback(), S = Be(f, x, !!s, C, j), O = {
    name: n || r
  }, A = !s && w.default === void 0, I = D(() => {
    if (Array.isArray(x)) {
      const g = x.map(
        ({ value: y, label: B }, $) => ({
          disabled: Array.isArray(b) && b.includes(y),
          key: String($),
          value: Ne(y, $, C),
          label: B
        })
      );
      return A && g.unshift({ value: "", label: u || "" }), g;
    }
  }, [b, x, u, A, C]);
  return /* @__PURE__ */ d.jsx(
    Q,
    {
      open: m,
      autoFocus: e,
      disabled: t || T && p,
      getPopupContainer: V,
      id: r,
      mode: s ? "multiple" : void 0,
      onBlur: p ? void 0 : k,
      onChange: p ? void 0 : R,
      onFocus: p ? void 0 : _,
      placeholder: u,
      style: qe,
      value: S,
      maxTagCount: s ? "responsive" : void 0,
      ...O,
      onOpenChange: v,
      filterOption: F,
      "aria-describedby": M(r),
      options: I
    }
  );
}
X.getPopupContainerCallback = () => (e) => (e == null ? void 0 : e.parentElement) ?? document.body;
const ze = {
  width: "100%"
};
function de(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function fe(e, t) {
  if (!Array.isArray(e))
    return [];
  const o = [];
  for (const r of e) {
    if (!de(r) || r.value == null || r.value === "")
      continue;
    const n = fe(r.children, t), s = String(r.value);
    o.push({
      value: s,
      title: r.label == null || r.label === "" ? s : String(r.label),
      disabled: r.disabled === !0 || t && n.length > 0,
      children: n.length > 0 ? n : void 0
    });
  }
  return o;
}
function Ke(e) {
  const t = /* @__PURE__ */ new Map(), o = (r) => {
    const n = String(r.value ?? ""), s = r.children ?? [], i = s.length === 0 ? r.disabled || n === "" ? [] : [n] : s.flatMap((l) => o(l));
    return n !== "" && t.set(n, i), i;
  };
  return e.forEach(o), t;
}
function oe(e, t) {
  const o = /* @__PURE__ */ new Set(), r = [], n = (i) => {
    const l = t.get(i), c = l === void 0 ? [i] : l;
    for (const a of c)
      a !== "" && !o.has(a) && (o.add(a), r.push(a));
  }, s = (i) => {
    if (Array.isArray(i)) {
      i.forEach(s);
      return;
    }
    if (!(i == null || i === "")) {
      if (de(i)) {
        if (i.halfChecked === !0)
          return;
        "value" in i && s(i.value);
        return;
      }
      n(String(i));
    }
  };
  return s(e), r;
}
const Ye = (e, t) => {
  const o = t.title;
  return typeof o == "string" && o.toLowerCase().includes(e.toLowerCase());
}, He = (e) => e.parentElement ?? document.body;
function Qe({
  autofocus: e,
  disabled: t,
  registry: o,
  id: r,
  multiple: n,
  onBlur: s,
  onChange: i,
  onFocus: l,
  placeholder: c,
  readonly: a,
  value: u,
  schema: p
}) {
  const { formContext: f } = o, { readonlyAsDisabled: w = !0 } = f, m = !!n || p.type === "array", v = D(
    () => fe(p["x-tree-options"], !m),
    [p, m]
  ), h = D(() => Ke(v), [v]), T = oe(u, h), x = m ? T : T[0], b = (j) => {
    const C = oe(j, h);
    i(m ? C : C[0]);
  };
  return /* @__PURE__ */ d.jsx(
    te,
    {
      id: r,
      autoFocus: e,
      allowClear: !0,
      disabled: t || w && a,
      getPopupContainer: He,
      placeholder: c,
      showSearch: !0,
      style: ze,
      treeData: v,
      treeDefaultExpandAll: !0,
      treeCheckable: m || void 0,
      showCheckedStrategy: m ? te.SHOW_CHILD : void 0,
      maxTagCount: m ? "responsive" : void 0,
      value: x,
      filterTreeNode: Ye,
      onBlur: a ? void 0 : () => s(r, u),
      onChange: a ? void 0 : b,
      onFocus: a ? void 0 : () => l(r, u),
      "aria-describedby": M(r)
    }
  );
}
function Z(e) {
  const [t, o] = L(e), [r, n] = L(e), s = E(e), i = E(e), l = E(!1);
  !l.current && e !== r && (n(e), o(e), s.current = e, i.current = e);
  const c = P((f) => {
    s.current = f, o(f);
  }, []), a = P((f, w) => {
    s.current = f, o(f), !Object.is(f, i.current) && (i.current = f, $e(() => w(f)));
  }, []), u = P((f) => {
    a(s.current, f);
  }, [a]), p = P((f) => {
    l.current = f;
  }, []);
  return { draft: t, updateDraft: c, flush: a, flushDraft: u, markFocused: p };
}
function Xe(e) {
  const { disabled: t, registry: o, id: r, onBlur: n, onChange: s, onFocus: i, options: l, placeholder: c, readonly: a, value: u } = e, { t: p } = ue("common"), { formContext: f } = o, { readonlyAsDisabled: w = !0, secretEditMode: m = !1 } = f, { type: v, ...h } = Me(e.schema, "password", l, !1), T = l.emptyValue || "", x = u != null && u !== "", [b, j] = L(!m || x), { draft: C, updateDraft: R, flush: k, markFocused: _ } = Z(b && x ? String(u) : "");
  if (m && !b)
    return /* @__PURE__ */ d.jsxs(re.Compact, { style: { width: "100%" }, children: [
      /* @__PURE__ */ d.jsx(
        Y.Password,
        {
          id: r,
          name: r,
          disabled: !0,
          value: "********",
          "aria-describedby": M(r),
          style: { flex: 1 }
        }
      ),
      /* @__PURE__ */ d.jsx(
        Fe,
        {
          disabled: t || w && a,
          onClick: () => {
            j(!0), s(T);
          },
          children: p("changeSecret", { defaultValue: "Change" })
        }
      )
    ] });
  const F = ({ target: O }) => R(O.value === "" ? T : O.value), V = ({ target: O }) => {
    _(!1);
    const A = O.value === "" ? T : O.value;
    k(A, s), n(r, A);
  }, S = ({ target: O }) => {
    _(!0), i(r, O.value);
  };
  return /* @__PURE__ */ d.jsxs(re, { direction: "vertical", style: { width: "100%" }, size: 4, children: [
    /* @__PURE__ */ d.jsx(
      Y.Password,
      {
        ...h,
        disabled: t || w && a,
        id: r,
        name: r,
        onBlur: a ? void 0 : V,
        onChange: a ? void 0 : F,
        onFocus: a ? void 0 : S,
        placeholder: c,
        value: typeof C == "string" ? C : "",
        "aria-describedby": M(r)
      }
    ),
    m && /* @__PURE__ */ d.jsx(
      Ae.Link,
      {
        onClick: () => {
          j(!1), s(void 0);
        },
        children: p("keepSavedSecret", { defaultValue: "Keep saved secret" })
      }
    )
  ] });
}
function Ze(e) {
  return e == null || typeof e == "string" && e.trim() === "";
}
function et(e, t) {
  return !t || t.length === 0 ? !0 : t.every((o) => !Ze(e[o]));
}
function tt(e, t, o) {
  const r = (e.method || "GET").toUpperCase(), n = e.depends_on ?? [];
  if (!(r !== "GET" && r !== "HEAD" && n.length > 0))
    return { params: ot(e, o), localFilter: !1 };
  const i = {};
  for (const l of n)
    Object.prototype.hasOwnProperty.call(t, l) && (i[l] = t[l]);
  return {
    data: {
      ...e.params || {},
      ...e.filter || {},
      [e.body_key || "config"]: i
    },
    localFilter: !0
  };
}
function rt(e) {
  return e ? e instanceof Error ? e.message : typeof e == "object" && e && "err" in e ? String(e.err ?? "") : String(e) : "";
}
function nt(e) {
  return Array.isArray(e) ? e : e && typeof e == "object" && Array.isArray(e.data) ? e.data : [];
}
function se(e, t, o = "", r = "", n) {
  const s = t.label_key ? e[t.label_key] : void 0, i = t.value_key ? e[t.value_key] : void 0, l = i != null && String(i) !== "" ? String(i) : r, c = s != null && String(s) !== "" ? String(s) : o || l, a = typeof e.description == "string" ? e.description : "";
  return { label: n ? n(c, e) : c, value: l, title: a || void 0 };
}
function ot(e, t) {
  const o = e.search_key || "search";
  return {
    current: 1,
    page_size: 20,
    ...e.params || {},
    ...e.filter || {},
    ...t ? { [o]: t } : {}
  };
}
function W(e) {
  if (typeof e == "boolean")
    return e;
  if (e === "true")
    return !0;
  if (e === "false")
    return !1;
}
function st(e, t) {
  var i, l;
  const o = W((i = e.options) == null ? void 0 : i.loadOnOpen);
  if (o !== void 0)
    return o;
  const r = e.uiSchema, n = W((r == null ? void 0 : r["ui:loadOnOpen"]) ?? (r == null ? void 0 : r["ui:load-on-open"]));
  if (n !== void 0)
    return n;
  const s = W((l = e.schema) == null ? void 0 : l["x-ui-load-on-open"]);
  return s !== void 0 ? s : W(t.load_on_open) ?? !1;
}
function U(e, t) {
  return t ? (Array.isArray(e) ? e : e == null || e === "" ? [] : [e]).filter((r) => r != null && r !== "").map((r) => String(r)) : e == null || e === "" ? [] : [String(e)];
}
async function it(e, t) {
  switch (e.type) {
    case "toolsets": {
      const o = t.params || {};
      return ((await Ge.system.listToolSets(o)).data ?? []).map((n) => se(
        n,
        e,
        n.name,
        n.id,
        (s, i) => o.type ? s : /* @__PURE__ */ d.jsxs("span", { children: [
          /* @__PURE__ */ d.jsx(Ee, { color: "blue", style: { marginInlineEnd: 0 }, children: i.type }),
          " ",
          s
        ] })
      )).filter((n) => n.value !== "");
    }
    case "api": {
      if (!e.url)
        return [];
      const o = e.url.startsWith("/") ? await Je(e.url, {
        method: e.method,
        params: t.params,
        data: t.data
      }) : (await Ue(e.url, {
        params: t.params,
        data: t.data,
        method: e.method
      })).data;
      return nt(o).map((r) => se(r, e)).filter((r) => r.value !== "");
    }
    default:
      return [];
  }
}
const q = {};
function ie() {
  return () => {
  };
}
function at(e) {
  const t = e == null ? void 0 : e["x-data-source"];
  return t ? [...t.depends_on ?? [], ...t.ready_on ?? []] : [];
}
function lt(e, t) {
  const o = {};
  for (const r of t)
    Object.prototype.hasOwnProperty.call(e, r) && (o[r] = e[r]);
  return o;
}
function ct(e, t, o) {
  return o.every((r) => Object.is(e[r], t[r]) && Object.prototype.hasOwnProperty.call(e, r) === Object.prototype.hasOwnProperty.call(t, r));
}
function ut(e) {
  var l;
  const t = (l = e.registry) == null ? void 0 : l.formContext, o = at(e.schema), r = o.join("\0"), n = E(q), s = () => {
    var u;
    if (e.formValues)
      return e.formValues;
    if (!r)
      return q;
    const c = ((u = t == null ? void 0 : t.getFormValues) == null ? void 0 : u.call(t)) ?? q, a = lt(c, o);
    return ct(n.current, a, o) ? n.current : (n.current = a, a);
  }, i = e.formValues || !r ? ie : (t == null ? void 0 : t.subscribeFormValues) ?? ie;
  return xe(i, s, s);
}
const ee = (e) => {
  var A, I;
  const { schema: t, value: o, onChange: r, disabled: n, readonly: s, multiple: i, placeholder: l } = e, c = ut(e), a = (t == null ? void 0 : t["x-data-source"]) || {}, u = !!i || (t == null ? void 0 : t.type) === "array", [p, f] = L(""), w = E(/* @__PURE__ */ new Map()), m = E(!1), v = (I = (A = e.registry) == null ? void 0 : A.formContext) == null ? void 0 : I.recordId, h = D(() => {
    const g = tt(a, c, p);
    return v && g.data && (g.data = { ...g.data, id: v }), g;
  }, [a, c, p, v]), T = `${a.type ?? ""}:${a.method ?? ""}:${a.url ?? ""}:${JSON.stringify(h.data ?? h.params)}`, x = typeof a.cache_ttl == "number" ? a.cache_ttl * 1e3 : 0, b = x > 0 ? x : -1, j = (a.type === "toolsets" || a.type === "api") && et(c, a.ready_on), C = st(e, a), { data: R, loading: k, error: _, run: F } = We(
    () => it(a, h),
    {
      manual: C,
      ready: j,
      refreshDeps: [T],
      debounceWait: 300,
      cacheKey: T,
      cacheTime: b,
      staleTime: b
    }
  );
  G(() => {
    !C || !m.current || F();
  }, [C, T, j, F]);
  const V = D(() => {
    const g = /* @__PURE__ */ new Map();
    for (const y of R ?? [])
      w.current.set(y.value, y.label || y.value), g.set(y.value, y);
    for (const y of U(o, u))
      g.has(y) || g.set(y, { label: w.current.get(y) || y, value: y });
    return Array.from(g.values());
  }, [R, o, u]), S = u ? U(o, !0) : U(o, !1)[0], O = j ? rt(_) : "";
  return /* @__PURE__ */ d.jsxs("div", { children: [
    /* @__PURE__ */ d.jsx(
      Q,
      {
        mode: u ? "multiple" : void 0,
        maxTagCount: u ? "responsive" : void 0,
        maxTagPlaceholder: (g) => `+${g.length}`,
        showSearch: !0,
        filterOption: h.localFilter ? (g, y) => {
          const B = g.trim().toLowerCase();
          if (!B)
            return !0;
          const $ = String((y == null ? void 0 : y.value) ?? "").toLowerCase(), ge = typeof (y == null ? void 0 : y.label) == "string" ? y.label.toLowerCase() : "", be = String((y == null ? void 0 : y.title) ?? "").toLowerCase();
          return $.includes(B) || ge.includes(B) || be.includes(B);
        } : !1,
        onSearch: h.localFilter ? void 0 : f,
        onOpenChange: (g) => {
          if (m.current = g, !g) {
            f("");
            return;
          }
          C && !k && F();
        },
        options: V,
        value: S,
        loading: k,
        disabled: n || s,
        placeholder: l,
        allowClear: !0,
        onChange: (g) => r == null ? void 0 : r(u ? Array.isArray(g) ? g : [] : g),
        style: { width: "100%" }
      }
    ),
    O ? /* @__PURE__ */ d.jsx("div", { style: { color: "#ff4d4f", marginTop: 4 }, children: O }) : null
  ] });
};
ee.displayName = "RemoteSelectWidget";
const me = (e) => {
  var t;
  return /* @__PURE__ */ d.jsx(
    ee,
    {
      ...e,
      schema: {
        ...e.schema || {},
        "x-data-source": {
          ...((t = e.schema) == null ? void 0 : t["x-data-source"]) || {},
          type: "toolsets"
        }
      }
    }
  );
};
me.displayName = "ToolsetsSelectWidget";
const { BaseInputTemplate: dt } = ce, ft = { width: "100%" };
function H(e, t) {
  return e === "" ? t : e;
}
function mt(e) {
  const { value: t, onChange: o, onBlur: r, onFocus: n, options: s } = e, { draft: i, updateDraft: l, flushDraft: c, markFocused: a } = Z(t), u = ({ target: m }) => {
    l(H(m.value, s.emptyValue));
  }, p = (m, v) => {
    a(!1), c(o), r(m, v);
  }, f = (m, v) => {
    a(!0), n(m, v);
  }, w = dt;
  return w ? /* @__PURE__ */ d.jsx(
    w,
    {
      ...e,
      value: i,
      onChangeOverride: u,
      onChange: (m) => l(m),
      onBlur: p,
      onFocus: f
    }
  ) : null;
}
function pt({
  disabled: e,
  registry: t,
  id: o,
  htmlName: r,
  onBlur: n,
  onChange: s,
  onFocus: i,
  options: l,
  placeholder: c,
  readonly: a,
  value: u
}) {
  const { readonlyAsDisabled: p = !0 } = t.formContext, { draft: f, updateDraft: w, flush: m, markFocused: v } = Z(u ?? ""), h = ({ target: b }) => {
    w(H(b.value, l.emptyValue));
  }, T = ({ target: b }) => {
    v(!1);
    const j = H(b.value, l.emptyValue);
    m(j, s), n(o, j);
  }, x = ({ target: b }) => {
    v(!0), i(o, b.value);
  };
  return /* @__PURE__ */ d.jsx(
    Y.TextArea,
    {
      disabled: e || p && a,
      id: o,
      name: r || o,
      onBlur: a ? void 0 : T,
      onChange: a ? void 0 : h,
      onFocus: a ? void 0 : x,
      placeholder: c,
      rows: l.rows || 4,
      style: ft,
      value: typeof f == "string" ? f : "",
      "aria-describedby": M(o)
    }
  );
}
const { FieldTemplate: z } = ce, N = 4, pe = we().fields.LayoutGridField;
function he(e) {
  var r;
  const t = e == null ? void 0 : e["ui:layoutGrid"], o = (r = t == null ? void 0 : t["ui:row"]) == null ? void 0 : r.children;
  return Array.isArray(o) ? o : null;
}
function ht(e, t) {
  const o = e ?? {}, r = o["ui:layoutGrid"] ?? {}, n = r["ui:row"] ?? {};
  return {
    ...o,
    "ui:layoutGrid": {
      ...r,
      "ui:row": {
        ...n,
        children: t
      }
    }
  };
}
function yt({ total: e, ...t }) {
  const [o, r] = L(() => Math.min(N, e)), [n, s] = L(e);
  n !== e && (s(e), r(Math.min(N, e)));
  const i = n === e ? o : Math.min(N, e);
  G(() => {
    if (i >= e)
      return;
    const c = window.setTimeout(() => {
      r((a) => Math.min(a + N, e));
    }, 0);
    return () => window.clearTimeout(c);
  }, [i, e]);
  const l = D(
    () => ht(t.uiSchema, (he(t.uiSchema) ?? []).slice(0, i)),
    [t.uiSchema, i]
  );
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsx(pe, { ...t, uiSchema: l }),
    i < e ? /* @__PURE__ */ d.jsx("div", { style: { textAlign: "center", padding: 8 }, children: /* @__PURE__ */ d.jsx(_e, { size: "small" }) }) : null
  ] });
}
function gt(e) {
  const t = he(e.uiSchema);
  return !t || t.length <= N ? /* @__PURE__ */ d.jsx(pe, { ...e }) : /* @__PURE__ */ d.jsx(yt, { ...e, total: t.length });
}
const bt = 2, vt = 300, xt = Ce(({ css: e }) => ({
  jsonSchemaForm: e`
      .ant-form-item-control-input-content>#root {
        border-width: 0;
        padding: 0px;
        display: contents;
      }
      >.ant-btn-submit{
        display: none;
      }
      >.field-object>.ant-form-item{
        margin-bottom: 0px;
      }
      .ant-col:empty{
        display: none; 
      }
      .ant-form-item{
        >.ant-form-item-with-help,.ant-form-item-has-feedback.ant-form-item-has-error{
          margin-bottom: 0px;
        }
      }
      .ant-form-item-additional{
        height: 24px;
        overflow: hidden;
      }
      .ant-form-item-additional:has(>.ant-form-item-explain){
        >.ant-form-item-extra{
          display: none;
        }
      }
    `
}));
function K(e) {
  if (e == null)
    return "";
  try {
    return JSON.stringify(e, null, bt);
  } catch {
    return "";
  }
}
function ae(e) {
  const t = e.trim();
  if (t !== "")
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
}
function jt({ t: e, ...t }) {
  const { isDarkMode: o } = Te(), { formData: r, schema: n, onChange: s, disabled: i, id: l, required: c, name: a, fieldPathId: u } = t, p = Array.isArray(n.examples) ? n.examples : [], f = E(void 0), w = E(!1), m = E(void 0), v = E(!1), h = E(void 0), T = E(s), x = E(u.path);
  T.current = s, x.current = u.path;
  const [b, j] = L(() => K(r)), [C, R] = L(null), k = ye(t.fieldPathId.path), _ = P(() => {
    h.current && (clearTimeout(h.current), h.current = void 0), v.current && (v.current = !1, w.current = !0, f.current = m.current, T.current(m.current, x.current));
  }, []);
  G(() => () => _(), [_]), G(() => {
    if (w.current) {
      w.current = !1;
      return;
    }
    f.current !== r && (f.current = r, j(K(r)), R(null));
  }, [r]);
  const F = P(
    (S) => {
      j(S);
      const O = ae(S);
      if (O === void 0 && S.trim() !== "") {
        R("Invalid JSON"), v.current = !1, h.current && (clearTimeout(h.current), h.current = void 0);
        return;
      }
      R(null), m.current = O, v.current = !0, h.current && clearTimeout(h.current), h.current = setTimeout(_, vt);
    },
    [_]
  ), V = P(
    (S) => {
      const O = p[S];
      if (O === void 0) return;
      let A = typeof O == "string" ? ae(O) : O;
      A && typeof A == "object" && !Array.isArray(A) && "value" in A && A.value !== void 0 && (A = A.value);
      const I = K(A);
      j(I), R(null), h.current && (clearTimeout(h.current), h.current = void 0), v.current = !1, f.current = A, w.current = !0, s(A, u.path);
    },
    [s, p, u]
  );
  return /* @__PURE__ */ d.jsxs("div", { id: l, style: { position: "relative" }, children: [
    p.length > 0 && /* @__PURE__ */ d.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 10
        },
        children: /* @__PURE__ */ d.jsx(
          Q,
          {
            placeholder: "Load example…",
            allowClear: !0,
            style: { minWidth: 160 },
            disabled: i,
            options: p.map((S, O) => ({
              label: typeof S == "object" && S !== null && "title" in S ? String(S.title) : `Example ${O + 1}`,
              value: O
            })),
            onChange: (S) => S != null && V(S)
          }
        )
      }
    ),
    /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-label", children: /* @__PURE__ */ d.jsx("label", { className: c ? "ant-form-item-required" : "ant-form-item-optional", children: k ? e == null ? void 0 : e(`${k}.label`, { defaultValue: n.title || a }) : n.title || a }) }),
    /* @__PURE__ */ d.jsx(
      Re,
      {
        value: b,
        height: "200px",
        theme: o ? "dark" : "light",
        extensions: [ke()],
        onChange: F,
        onBlur: _,
        editable: !i,
        basicSetup: { lineNumbers: !0, foldGutter: !0 }
      }
    ),
    C && /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-additional", children: /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-explain ant-form-item-explain-connected", children: /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-explain-error", children: /* @__PURE__ */ d.jsx("div", { id: "root_args__error", children: /* @__PURE__ */ d.jsx("div", { children: C }) }) }) }) })
  ] });
}
const St = (e) => (t) => /* @__PURE__ */ d.jsx(jt, { ...t, t: e });
function wt(e) {
  const t = e.$defs || e.definitions || {};
  function o(n) {
    if (!n.startsWith("#/$defs/") && !n.startsWith("#/definitions/"))
      return null;
    const s = n.split("/").pop();
    return s ? t[s] : null;
  }
  function r(n) {
    if (!n) return {};
    if (n.$ref) {
      const i = o(n.$ref);
      return r(i);
    }
    const s = {};
    if (Object.keys(n).forEach((i) => {
      i.startsWith("x-ui-") && (s[`ui:${i.slice(5)}`] = n[i]);
    }), n["x-hidden"] && (s["ui:widget"] = "hidden"), n["x-disabled"] && (s["ui:disabled"] = !0), n.type === "object") {
      if (n.properties)
        for (const [i, l] of Object.entries(n.properties)) {
          const c = r(l);
          Object.keys(c).length > 0 && (s[i] = c);
        }
      n.dependencies && Object.keys(n.dependencies).forEach((i) => {
        const l = n.dependencies[i];
        l.properties ? Object.keys(l.properties).forEach((c) => {
          const a = r(l.properties[c]);
          Object.keys(a).length > 0 && (s[i] = a);
        }) : l.oneOf && l.oneOf.forEach((c) => {
          c.properties && Object.keys(c.properties).forEach((a) => {
            const u = r(c.properties[a]);
            s[a] = u;
          });
        });
      });
    }
    return n.type === "array" && n.items && (s.items = r(n.items)), n.oneOf && (s["ui:options"] = {
      ...s["ui:options"] || {},
      oneOf: n.oneOf.map((i) => r(i))
    }), n.anyOf && (s["ui:options"] = {
      ...s["ui:options"] || {},
      anyOf: n.anyOf.map((i) => r(i))
    }), n.allOf && (s["ui:options"] = {
      ...s["ui:options"] || {},
      allOf: n.allOf.map((i) => r(i))
    }), s;
  }
  if (e.$ref) {
    const n = o(e.$ref);
    return r(n);
  }
  return r(e);
}
const ye = (e) => e.filter((t) => !Pe(t)).join("."), Ot = (e) => ({ uiSchema: t, label: o, ...r }) => {
  if (!z) return null;
  const n = ye(r.fieldPathId.path);
  if (!e || !n) return /* @__PURE__ */ d.jsx(z, { ...r, label: o, uiSchema: t });
  const s = t == null ? void 0 : t["ui:placeholder"], i = () => {
    var l, c, a, u;
    if ((l = r.description) != null && l.props)
      return /* @__PURE__ */ d.jsx(
        r.registry.templates.DescriptionFieldTemplate,
        {
          ...(c = r.description) == null ? void 0 : c.props,
          description: e == null ? void 0 : e(`${n}.description`, { defaultValue: (u = (a = r.description) == null ? void 0 : a.props) == null ? void 0 : u.description })
        }
      );
  };
  return /* @__PURE__ */ d.jsx(
    z,
    {
      ...r,
      label: e == null ? void 0 : e(`${n}.label`, { defaultValue: o }),
      description: i(),
      uiSchema: {
        ...t,
        ...s ? { "ui:placeholder": e == null ? void 0 : e(`${n}.placeholder`, { defaultValue: s }) } : {}
      }
    }
  );
}, Ct = {}, le = {}, Tt = {
  remoteSelect: ee,
  toolsetsSelect: me,
  select: X,
  treeSelect: Qe,
  password: Xe,
  TextareaWidget: pt
}, Ft = (e) => {
  const t = e.split("-")[0];
  return ne[e] || ne[t];
};
function At(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return !1;
  const t = e;
  return t.format === "password" || t.type === "password";
}
function Et(e) {
  if (!e || typeof e != "object")
    return e;
  const t = JSON.parse(JSON.stringify(e)), o = (r) => {
    if (!r || typeof r != "object")
      return;
    if (Array.isArray(r)) {
      r.forEach(o);
      return;
    }
    const n = r, s = n.properties;
    s && Array.isArray(n.required) && (n.required = n.required.filter((i) => !At(s[i]))), Object.values(n).forEach(o);
  };
  return o(t), t;
}
const Vt = ({
  schema: e,
  value: t,
  onChange: o,
  uiSchema: r,
  disabled: n = !1,
  secretEditMode: s = !1,
  recordId: i,
  formRef: l,
  t: c
}) => {
  const { styles: a } = xt(), u = E(t ?? le), p = E(/* @__PURE__ */ new Set()), f = E(t), [w, m] = L(t), [v, h] = L(0);
  t !== f.current && (f.current = t, u.current = t ?? le, m(t), h((F) => F + 1));
  const { i18n: T } = ue(), x = D(() => Oe({}, Ft(T.language)), [T.language]), b = D(
    () => (s ? Et(e) : e) || Ct,
    [e, s]
  ), j = ve.useMemo(() => b ? {
    ...wt(b) || {},
    ...r || {}
  } : {}, [b, r]);
  je(l, () => ({
    validate: (F) => {
      const V = x.validateFormData(F, b, void 0, void 0, j);
      return V.errors.filter((S) => S.name !== "additionalProperties").length > 0 ? (console.error(V.errors), Promise.reject(V.errors[0].message)) : Promise.resolve();
    }
  }), [b, x, j]);
  const C = P(
    ({ formData: F }) => {
      const V = F ?? {};
      f.current = V, u.current = V, p.current.forEach((S) => S()), o == null || o(V);
    },
    [o]
  ), R = D(() => ({
    descriptionLocation: "tooltip",
    secretEditMode: s,
    recordId: i,
    getFormValues: () => u.current,
    subscribeFormValues: (F) => (p.current.add(F), () => {
      p.current.delete(F);
    })
  }), [s, i]), k = D(() => ({
    objectEditor: St(c),
    LayoutGridField: gt
  }), [c]), _ = D(() => ({
    FieldTemplate: Ot(c),
    BaseInputTemplate: mt
  }), [c]);
  return /* @__PURE__ */ d.jsx(
    Se,
    {
      tagName: "div",
      className: De(a.jsonSchemaForm, "json-schema-config-form"),
      schema: b,
      initialFormData: w,
      onChange: C,
      validator: x,
      uiSchema: j || {},
      disabled: n,
      showErrorList: !1,
      liveValidate: "onBlur",
      liveOmit: "onBlur",
      autoComplete: "off",
      fields: k,
      widgets: Tt,
      templates: _,
      formContext: R
    },
    v
  );
}, Ht = ({ schema: e, uiSchema: t, secretEditMode: o, recordId: r, t: n, ...s }) => {
  const i = E(null);
  return /* @__PURE__ */ d.jsx(
    Ve.Item,
    {
      noStyle: !0,
      ...s,
      rules: [{
        validator: (l, c) => {
          var a;
          return (a = i.current) == null ? void 0 : a.validate(c);
        },
        message: ""
      }],
      children: /* @__PURE__ */ d.jsx(Vt, { schema: e, formRef: i, uiSchema: t, secretEditMode: o, recordId: r, t: n })
    }
  );
};
export {
  Vt as JsonSchemaConfigForm,
  Ht as JsonSchemaConfigFormItem,
  wt as buildUiSchema
};
