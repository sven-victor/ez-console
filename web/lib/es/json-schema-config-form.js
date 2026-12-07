import { j as d } from "./vendor.js";
import ge, { useState as R, useMemo as _, useRef as F, useCallback as I, useEffect as $, useSyncExternalStore as be, useImperativeHandle as ve } from "react";
import xe, { Templates as ce } from "@rjsf/antd";
import { getDefaultRegistry as je } from "@rjsf/core";
import { customizeValidator as Se } from "@rjsf/validator-ajv8";
import { createStyles as Oe, useTheme as we } from "antd-style";
import { Select as H, TreeSelect as te, Space as re, Input as K, Button as Ce, Typography as Te, Tag as Fe, Form as Ee, Spin as Ae } from "antd";
import Ve from "@uiw/react-codemirror";
import { json as _e } from "@codemirror/lang-json";
import Re from "classnames";
import { isString as ke, isNumber as De } from "lodash-es";
import { useTranslation as ue } from "react-i18next";
import ne from "ajv-i18n";
import { getOptionValueFormat as Le, enumOptionSelectedValue as Pe, enumOptionValueEncoder as Ie, ariaDescribedByIds as N, enumOptionValueDecoder as G, getInputProps as Be } from "@rjsf/utils";
import { flushSync as Ne } from "react-dom";
import { useRequest as Me } from "ahooks";
import { a as $e } from "./index.js";
import { r as We } from "./client.js";
import Ge from "axios";
const Je = {
  width: "100%"
};
function Q({
  autofocus: e,
  disabled: t,
  registry: o,
  id: r,
  htmlName: n,
  multiple: s,
  onBlur: i,
  onChange: a,
  onFocus: c,
  options: l,
  placeholder: u,
  readonly: y,
  value: p,
  schema: S
}) {
  const [h, b] = R(!1), { formContext: g } = o, { readonlyAsDisabled: C = !0 } = g, { enumOptions: v, enumDisabled: x, emptyValue: O } = l, T = Le(l), A = (L) => a(G(L, v, T, O)), k = () => i(r, G(p, v, T, O)), j = () => c(r, G(p, v, T, O)), E = (L, P) => P && ke(P.label) ? P.label.toLowerCase().includes(L.toLowerCase()) : !1, V = Q.getPopupContainerCallback(), w = Pe(p, v, !!s, T, O), m = {
    name: n || r
  }, f = !s && S.default === void 0, D = _(() => {
    if (Array.isArray(v)) {
      const L = v.map(
        ({ value: P, label: W }, ee) => ({
          disabled: Array.isArray(x) && x.includes(P),
          key: String(ee),
          value: Ie(P, ee, T),
          label: W
        })
      );
      return f && L.unshift({ value: "", label: u || "" }), L;
    }
  }, [x, v, u, f, T]);
  return /* @__PURE__ */ d.jsx(
    H,
    {
      open: h,
      autoFocus: e,
      disabled: t || C && y,
      getPopupContainer: V,
      id: r,
      mode: s ? "multiple" : void 0,
      onBlur: y ? void 0 : k,
      onChange: y ? void 0 : A,
      onFocus: y ? void 0 : j,
      placeholder: u,
      style: Je,
      value: w,
      maxTagCount: s ? "responsive" : void 0,
      ...m,
      onOpenChange: b,
      filterOption: E,
      "aria-describedby": N(r),
      options: D
    }
  );
}
Q.getPopupContainerCallback = () => (e) => (e == null ? void 0 : e.parentElement) ?? document.body;
const Ue = {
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
function qe(e) {
  const t = /* @__PURE__ */ new Map(), o = (r) => {
    const n = String(r.value ?? ""), s = r.children ?? [], i = s.length === 0 ? r.disabled || n === "" ? [] : [n] : s.flatMap((a) => o(a));
    return n !== "" && t.set(n, i), i;
  };
  return e.forEach(o), t;
}
function oe(e, t) {
  const o = /* @__PURE__ */ new Set(), r = [], n = (i) => {
    const a = t.get(i), c = a === void 0 ? [i] : a;
    for (const l of c)
      l !== "" && !o.has(l) && (o.add(l), r.push(l));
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
const ze = (e, t) => {
  const o = t.title;
  return typeof o == "string" && o.toLowerCase().includes(e.toLowerCase());
}, Ke = (e) => e.parentElement ?? document.body;
function Ye({
  autofocus: e,
  disabled: t,
  registry: o,
  id: r,
  multiple: n,
  onBlur: s,
  onChange: i,
  onFocus: a,
  placeholder: c,
  readonly: l,
  value: u,
  schema: y
}) {
  const { formContext: p } = o, { readonlyAsDisabled: S = !0 } = p, h = !!n || y.type === "array", b = _(
    () => fe(y["x-tree-options"], !h),
    [y, h]
  ), g = _(() => qe(b), [b]), C = oe(u, g), v = h ? C : C[0], x = (O) => {
    const T = oe(O, g);
    i(h ? T : T[0]);
  };
  return /* @__PURE__ */ d.jsx(
    te,
    {
      id: r,
      autoFocus: e,
      allowClear: !0,
      disabled: t || S && l,
      getPopupContainer: Ke,
      placeholder: c,
      showSearch: !0,
      style: Ue,
      treeData: b,
      treeDefaultExpandAll: !0,
      treeCheckable: h || void 0,
      showCheckedStrategy: h ? te.SHOW_CHILD : void 0,
      maxTagCount: h ? "responsive" : void 0,
      value: v,
      filterTreeNode: ze,
      onBlur: l ? void 0 : () => s(r, u),
      onChange: l ? void 0 : x,
      onFocus: l ? void 0 : () => a(r, u),
      "aria-describedby": N(r)
    }
  );
}
function X(e) {
  const [t, o] = R(e), [r, n] = R(e), s = F(e), i = F(e), a = F(!1);
  !a.current && e !== r && (n(e), o(e), s.current = e, i.current = e);
  const c = I((p) => {
    s.current = p, o(p);
  }, []), l = I((p, S) => {
    s.current = p, o(p), !Object.is(p, i.current) && (i.current = p, Ne(() => S(p)));
  }, []), u = I((p) => {
    l(s.current, p);
  }, [l]), y = I((p) => {
    a.current = p;
  }, []);
  return { draft: t, updateDraft: c, flush: l, flushDraft: u, markFocused: y };
}
function He(e) {
  const { disabled: t, registry: o, id: r, onBlur: n, onChange: s, onFocus: i, options: a, placeholder: c, readonly: l, value: u } = e, { t: y } = ue("common"), { formContext: p } = o, { readonlyAsDisabled: S = !0, secretEditMode: h = !1 } = p, { type: b, ...g } = Be(e.schema, "password", a, !1), C = a.emptyValue || "", v = u != null && u !== "", [x, O] = R(!h || v), { draft: T, updateDraft: A, flush: k, markFocused: j } = X(x && v ? String(u) : "");
  if (h && !x)
    return /* @__PURE__ */ d.jsxs(re.Compact, { style: { width: "100%" }, children: [
      /* @__PURE__ */ d.jsx(
        K.Password,
        {
          id: r,
          name: r,
          disabled: !0,
          value: "********",
          "aria-describedby": N(r),
          style: { flex: 1 }
        }
      ),
      /* @__PURE__ */ d.jsx(
        Ce,
        {
          disabled: t || S && l,
          onClick: () => {
            O(!0), s(C);
          },
          children: y("changeSecret", { defaultValue: "Change" })
        }
      )
    ] });
  const E = ({ target: m }) => A(m.value === "" ? C : m.value), V = ({ target: m }) => {
    j(!1);
    const f = m.value === "" ? C : m.value;
    k(f, s), n(r, f);
  }, w = ({ target: m }) => {
    j(!0), i(r, m.value);
  };
  return /* @__PURE__ */ d.jsxs(re, { direction: "vertical", style: { width: "100%" }, size: 4, children: [
    /* @__PURE__ */ d.jsx(
      K.Password,
      {
        ...g,
        disabled: t || S && l,
        id: r,
        name: r,
        onBlur: l ? void 0 : V,
        onChange: l ? void 0 : E,
        onFocus: l ? void 0 : w,
        placeholder: c,
        value: typeof T == "string" ? T : "",
        "aria-describedby": N(r)
      }
    ),
    h && /* @__PURE__ */ d.jsx(
      Te.Link,
      {
        onClick: () => {
          O(!1), s(void 0);
        },
        children: y("keepSavedSecret", { defaultValue: "Keep saved secret" })
      }
    )
  ] });
}
function Qe(e) {
  return e == null || typeof e == "string" && e.trim() === "";
}
function Xe(e, t) {
  return !t || t.length === 0 ? !0 : t.every((o) => !Qe(e[o]));
}
function Ze(e, t, o) {
  const r = (e.method || "GET").toUpperCase(), n = e.depends_on ?? [];
  if (!(r !== "GET" && r !== "HEAD" && n.length > 0))
    return { params: rt(e, o), localFilter: !1 };
  const i = {};
  for (const a of n)
    Object.prototype.hasOwnProperty.call(t, a) && (i[a] = t[a]);
  return {
    data: {
      ...e.params || {},
      ...e.filter || {},
      [e.body_key || "config"]: i
    },
    localFilter: !0
  };
}
function et(e) {
  return e ? e instanceof Error ? e.message : typeof e == "object" && e && "err" in e ? String(e.err ?? "") : String(e) : "";
}
function tt(e) {
  return Array.isArray(e) ? e : e && typeof e == "object" && Array.isArray(e.data) ? e.data : [];
}
function se(e, t, o = "", r = "", n) {
  const s = t.label_key ? e[t.label_key] : void 0, i = t.value_key ? e[t.value_key] : void 0, a = i != null && String(i) !== "" ? String(i) : r, c = s != null && String(s) !== "" ? String(s) : o || a, l = typeof e.description == "string" ? e.description : "";
  return { label: n ? n(c, e) : c, value: a, title: l || void 0 };
}
function rt(e, t) {
  const o = e.search_key || "search";
  return {
    current: 1,
    page_size: 20,
    ...e.params || {},
    ...e.filter || {},
    ...t ? { [o]: t } : {}
  };
}
function M(e) {
  if (typeof e == "boolean")
    return e;
  if (e === "true")
    return !0;
  if (e === "false")
    return !1;
}
function nt(e, t) {
  var i, a;
  const o = M((i = e.options) == null ? void 0 : i.loadOnOpen);
  if (o !== void 0)
    return o;
  const r = e.uiSchema, n = M((r == null ? void 0 : r["ui:loadOnOpen"]) ?? (r == null ? void 0 : r["ui:load-on-open"]));
  if (n !== void 0)
    return n;
  const s = M((a = e.schema) == null ? void 0 : a["x-ui-load-on-open"]);
  return s !== void 0 ? s : M(t.load_on_open) ?? !1;
}
function J(e, t) {
  return t ? (Array.isArray(e) ? e : e == null || e === "" ? [] : [e]).filter((r) => r != null && r !== "").map((r) => String(r)) : e == null || e === "" ? [] : [String(e)];
}
async function ot(e, t) {
  switch (e.type) {
    case "toolsets": {
      const o = t.params || {};
      return ((await $e.system.listToolSets(o)).data ?? []).map((n) => se(
        n,
        e,
        n.name,
        n.id,
        (s, i) => o.type ? s : /* @__PURE__ */ d.jsxs("span", { children: [
          /* @__PURE__ */ d.jsx(Fe, { color: "blue", style: { marginInlineEnd: 0 }, children: i.type }),
          " ",
          s
        ] })
      )).filter((n) => n.value !== "");
    }
    case "api": {
      if (!e.url)
        return [];
      const o = e.url.startsWith("/") ? await We(e.url, {
        method: e.method,
        params: t.params,
        data: t.data
      }) : (await Ge(e.url, {
        params: t.params,
        data: t.data,
        method: e.method
      })).data;
      return tt(o).map((r) => se(r, e)).filter((r) => r.value !== "");
    }
    default:
      return [];
  }
}
const U = {};
function ie() {
  return () => {
  };
}
function st(e) {
  const t = e == null ? void 0 : e["x-data-source"];
  return t ? [...t.depends_on ?? [], ...t.ready_on ?? []] : [];
}
function it(e, t) {
  const o = {};
  for (const r of t)
    Object.prototype.hasOwnProperty.call(e, r) && (o[r] = e[r]);
  return o;
}
function at(e, t, o) {
  return o.every((r) => Object.is(e[r], t[r]) && Object.prototype.hasOwnProperty.call(e, r) === Object.prototype.hasOwnProperty.call(t, r));
}
function lt(e) {
  var a;
  const t = (a = e.registry) == null ? void 0 : a.formContext, o = st(e.schema), r = o.join("\0"), n = F(U), s = () => {
    var u;
    if (e.formValues)
      return e.formValues;
    if (!r)
      return U;
    const c = ((u = t == null ? void 0 : t.getFormValues) == null ? void 0 : u.call(t)) ?? U, l = it(c, o);
    return at(n.current, l, o) ? n.current : (n.current = l, l);
  }, i = e.formValues || !r ? ie : (t == null ? void 0 : t.subscribeFormValues) ?? ie;
  return be(i, s, s);
}
const Z = (e) => {
  const { schema: t, value: o, onChange: r, disabled: n, readonly: s, multiple: i, placeholder: a } = e, c = lt(e), l = (t == null ? void 0 : t["x-data-source"]) || {}, u = !!i || (t == null ? void 0 : t.type) === "array", [y, p] = R(""), S = F(/* @__PURE__ */ new Map()), h = F(!1), b = _(
    () => Ze(l, c, y),
    [l, c, y]
  ), g = `${l.type ?? ""}:${l.method ?? ""}:${l.url ?? ""}:${JSON.stringify(b.data ?? b.params)}`, C = typeof l.cache_ttl == "number" ? l.cache_ttl * 1e3 : 0, v = C > 0 ? C : -1, x = (l.type === "toolsets" || l.type === "api") && Xe(c, l.ready_on), O = nt(e, l), { data: T, loading: A, error: k, run: j } = Me(
    () => ot(l, b),
    {
      manual: O,
      ready: x,
      refreshDeps: [g],
      debounceWait: 300,
      cacheKey: g,
      cacheTime: v,
      staleTime: v
    }
  );
  $(() => {
    !O || !h.current || j();
  }, [O, g, x, j]);
  const E = _(() => {
    const m = /* @__PURE__ */ new Map();
    for (const f of T ?? [])
      S.current.set(f.value, f.label || f.value), m.set(f.value, f);
    for (const f of J(o, u))
      m.has(f) || m.set(f, { label: S.current.get(f) || f, value: f });
    return Array.from(m.values());
  }, [T, o, u]), V = u ? J(o, !0) : J(o, !1)[0], w = x ? et(k) : "";
  return /* @__PURE__ */ d.jsxs("div", { children: [
    /* @__PURE__ */ d.jsx(
      H,
      {
        mode: u ? "multiple" : void 0,
        maxTagCount: u ? "responsive" : void 0,
        maxTagPlaceholder: (m) => `+${m.length}`,
        showSearch: !0,
        filterOption: b.localFilter ? (m, f) => {
          const D = m.trim().toLowerCase();
          if (!D)
            return !0;
          const L = String((f == null ? void 0 : f.value) ?? "").toLowerCase(), P = typeof (f == null ? void 0 : f.label) == "string" ? f.label.toLowerCase() : "", W = String((f == null ? void 0 : f.title) ?? "").toLowerCase();
          return L.includes(D) || P.includes(D) || W.includes(D);
        } : !1,
        onSearch: b.localFilter ? void 0 : p,
        onOpenChange: (m) => {
          if (h.current = m, !m) {
            p("");
            return;
          }
          O && !A && j();
        },
        options: E,
        value: V,
        loading: A,
        disabled: n || s,
        placeholder: a,
        allowClear: !0,
        onChange: (m) => r == null ? void 0 : r(u ? Array.isArray(m) ? m : [] : m),
        style: { width: "100%" }
      }
    ),
    w ? /* @__PURE__ */ d.jsx("div", { style: { color: "#ff4d4f", marginTop: 4 }, children: w }) : null
  ] });
};
Z.displayName = "RemoteSelectWidget";
const me = (e) => {
  var t;
  return /* @__PURE__ */ d.jsx(
    Z,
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
const { BaseInputTemplate: ct } = ce, ut = { width: "100%" };
function Y(e, t) {
  return e === "" ? t : e;
}
function dt(e) {
  const { value: t, onChange: o, onBlur: r, onFocus: n, options: s } = e, { draft: i, updateDraft: a, flushDraft: c, markFocused: l } = X(t), u = ({ target: h }) => {
    a(Y(h.value, s.emptyValue));
  }, y = (h, b) => {
    l(!1), c(o), r(h, b);
  }, p = (h, b) => {
    l(!0), n(h, b);
  }, S = ct;
  return S ? /* @__PURE__ */ d.jsx(
    S,
    {
      ...e,
      value: i,
      onChangeOverride: u,
      onChange: (h) => a(h),
      onBlur: y,
      onFocus: p
    }
  ) : null;
}
function ft({
  disabled: e,
  registry: t,
  id: o,
  htmlName: r,
  onBlur: n,
  onChange: s,
  onFocus: i,
  options: a,
  placeholder: c,
  readonly: l,
  value: u
}) {
  const { readonlyAsDisabled: y = !0 } = t.formContext, { draft: p, updateDraft: S, flush: h, markFocused: b } = X(u ?? ""), g = ({ target: x }) => {
    S(Y(x.value, a.emptyValue));
  }, C = ({ target: x }) => {
    b(!1);
    const O = Y(x.value, a.emptyValue);
    h(O, s), n(o, O);
  }, v = ({ target: x }) => {
    b(!0), i(o, x.value);
  };
  return /* @__PURE__ */ d.jsx(
    K.TextArea,
    {
      disabled: e || y && l,
      id: o,
      name: r || o,
      onBlur: l ? void 0 : C,
      onChange: l ? void 0 : g,
      onFocus: l ? void 0 : v,
      placeholder: c,
      rows: a.rows || 4,
      style: ut,
      value: typeof p == "string" ? p : "",
      "aria-describedby": N(o)
    }
  );
}
const { FieldTemplate: q } = ce, B = 4, pe = je().fields.LayoutGridField;
function he(e) {
  var r;
  const t = e == null ? void 0 : e["ui:layoutGrid"], o = (r = t == null ? void 0 : t["ui:row"]) == null ? void 0 : r.children;
  return Array.isArray(o) ? o : null;
}
function mt(e, t) {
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
function pt({ total: e, ...t }) {
  const [o, r] = R(() => Math.min(B, e)), [n, s] = R(e);
  n !== e && (s(e), r(Math.min(B, e)));
  const i = n === e ? o : Math.min(B, e);
  $(() => {
    if (i >= e)
      return;
    const c = window.setTimeout(() => {
      r((l) => Math.min(l + B, e));
    }, 0);
    return () => window.clearTimeout(c);
  }, [i, e]);
  const a = _(
    () => mt(t.uiSchema, (he(t.uiSchema) ?? []).slice(0, i)),
    [t.uiSchema, i]
  );
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsx(pe, { ...t, uiSchema: a }),
    i < e ? /* @__PURE__ */ d.jsx("div", { style: { textAlign: "center", padding: 8 }, children: /* @__PURE__ */ d.jsx(Ae, { size: "small" }) }) : null
  ] });
}
function ht(e) {
  const t = he(e.uiSchema);
  return !t || t.length <= B ? /* @__PURE__ */ d.jsx(pe, { ...e }) : /* @__PURE__ */ d.jsx(pt, { ...e, total: t.length });
}
const yt = 2, gt = 300, bt = Oe(({ css: e }) => ({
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
function z(e) {
  if (e == null)
    return "";
  try {
    return JSON.stringify(e, null, yt);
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
function vt({ t: e, ...t }) {
  const { isDarkMode: o } = we(), { formData: r, schema: n, onChange: s, disabled: i, id: a, required: c, name: l, fieldPathId: u } = t, y = Array.isArray(n.examples) ? n.examples : [], p = F(void 0), S = F(!1), h = F(void 0), b = F(!1), g = F(void 0), C = F(s), v = F(u.path);
  C.current = s, v.current = u.path;
  const [x, O] = R(() => z(r)), [T, A] = R(null), k = ye(t.fieldPathId.path), j = I(() => {
    g.current && (clearTimeout(g.current), g.current = void 0), b.current && (b.current = !1, S.current = !0, p.current = h.current, C.current(h.current, v.current));
  }, []);
  $(() => () => j(), [j]), $(() => {
    if (S.current) {
      S.current = !1;
      return;
    }
    p.current !== r && (p.current = r, O(z(r)), A(null));
  }, [r]);
  const E = I(
    (w) => {
      O(w);
      const m = ae(w);
      if (m === void 0 && w.trim() !== "") {
        A("Invalid JSON"), b.current = !1, g.current && (clearTimeout(g.current), g.current = void 0);
        return;
      }
      A(null), h.current = m, b.current = !0, g.current && clearTimeout(g.current), g.current = setTimeout(j, gt);
    },
    [j]
  ), V = I(
    (w) => {
      const m = y[w];
      if (m === void 0) return;
      let f = typeof m == "string" ? ae(m) : m;
      f && typeof f == "object" && !Array.isArray(f) && "value" in f && f.value !== void 0 && (f = f.value);
      const D = z(f);
      O(D), A(null), g.current && (clearTimeout(g.current), g.current = void 0), b.current = !1, p.current = f, S.current = !0, s(f, u.path);
    },
    [s, y, u]
  );
  return /* @__PURE__ */ d.jsxs("div", { id: a, style: { position: "relative" }, children: [
    y.length > 0 && /* @__PURE__ */ d.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 10
        },
        children: /* @__PURE__ */ d.jsx(
          H,
          {
            placeholder: "Load example…",
            allowClear: !0,
            style: { minWidth: 160 },
            disabled: i,
            options: y.map((w, m) => ({
              label: typeof w == "object" && w !== null && "title" in w ? String(w.title) : `Example ${m + 1}`,
              value: m
            })),
            onChange: (w) => w != null && V(w)
          }
        )
      }
    ),
    /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-label", children: /* @__PURE__ */ d.jsx("label", { className: c ? "ant-form-item-required" : "ant-form-item-optional", children: k ? e == null ? void 0 : e(`${k}.label`, { defaultValue: n.title || l }) : n.title || l }) }),
    /* @__PURE__ */ d.jsx(
      Ve,
      {
        value: x,
        height: "200px",
        theme: o ? "dark" : "light",
        extensions: [_e()],
        onChange: E,
        onBlur: j,
        editable: !i,
        basicSetup: { lineNumbers: !0, foldGutter: !0 }
      }
    ),
    T && /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-additional", children: /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-explain ant-form-item-explain-connected", children: /* @__PURE__ */ d.jsx("div", { className: "ant-form-item-explain-error", children: /* @__PURE__ */ d.jsx("div", { id: "root_args__error", children: /* @__PURE__ */ d.jsx("div", { children: T }) }) }) }) })
  ] });
}
const xt = (e) => (t) => /* @__PURE__ */ d.jsx(vt, { ...t, t: e });
function jt(e) {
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
        for (const [i, a] of Object.entries(n.properties)) {
          const c = r(a);
          Object.keys(c).length > 0 && (s[i] = c);
        }
      n.dependencies && Object.keys(n.dependencies).forEach((i) => {
        const a = n.dependencies[i];
        a.properties ? Object.keys(a.properties).forEach((c) => {
          const l = r(a.properties[c]);
          Object.keys(l).length > 0 && (s[i] = l);
        }) : a.oneOf && a.oneOf.forEach((c) => {
          c.properties && Object.keys(c.properties).forEach((l) => {
            const u = r(c.properties[l]);
            s[l] = u;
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
const ye = (e) => e.filter((t) => !De(t)).join("."), St = (e) => ({ uiSchema: t, label: o, ...r }) => {
  if (!q) return null;
  const n = ye(r.fieldPathId.path);
  if (!e || !n) return /* @__PURE__ */ d.jsx(q, { ...r, label: o, uiSchema: t });
  const s = t == null ? void 0 : t["ui:placeholder"], i = () => {
    var a, c, l, u;
    if ((a = r.description) != null && a.props)
      return /* @__PURE__ */ d.jsx(
        r.registry.templates.DescriptionFieldTemplate,
        {
          ...(c = r.description) == null ? void 0 : c.props,
          description: e == null ? void 0 : e(`${n}.description`, { defaultValue: (u = (l = r.description) == null ? void 0 : l.props) == null ? void 0 : u.description })
        }
      );
  };
  return /* @__PURE__ */ d.jsx(
    q,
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
}, Ot = {}, le = {}, wt = {
  remoteSelect: Z,
  toolsetsSelect: me,
  select: Q,
  treeSelect: Ye,
  password: He,
  TextareaWidget: ft
}, Ct = (e) => {
  const t = e.split("-")[0];
  return ne[e] || ne[t];
};
function Tt(e) {
  if (!e || typeof e != "object")
    return e;
  const t = JSON.parse(JSON.stringify(e)), o = (r) => {
    const n = r.properties, s = r.required;
    n && Array.isArray(s) && (r.required = s.filter((a) => {
      const c = n[a];
      return !(c && (c.format === "password" || c.type === "password"));
    })), n && Object.values(n).forEach((a) => {
      a && typeof a == "object" && o(a);
    });
    const i = r.$defs || r.definitions;
    i && Object.values(i).forEach((a) => {
      a && typeof a == "object" && o(a);
    });
  };
  return o(t), t;
}
const Ft = ({
  schema: e,
  value: t,
  onChange: o,
  uiSchema: r,
  disabled: n = !1,
  secretEditMode: s = !1,
  formRef: i,
  t: a
}) => {
  const { styles: c } = bt(), l = F(t ?? le), u = F(/* @__PURE__ */ new Set()), y = F(t), [p, S] = R(t), [h, b] = R(0);
  t !== y.current && (y.current = t, l.current = t ?? le, S(t), b((j) => j + 1));
  const { i18n: g } = ue(), C = _(() => Se({}, Ct(g.language)), [g.language]), v = _(
    () => (s ? Tt(e) : e) || Ot,
    [e, s]
  ), x = ge.useMemo(() => v ? {
    ...jt(v) || {},
    ...r || {}
  } : {}, [v, r]);
  ve(i, () => ({
    validate: (j) => {
      const E = C.validateFormData(j, v, void 0, void 0, x);
      return E.errors.filter((V) => V.name !== "additionalProperties").length > 0 ? (console.error(E.errors), Promise.reject(E.errors[0].message)) : Promise.resolve();
    }
  }), [v, C, x]);
  const O = I(
    ({ formData: j }) => {
      const E = j ?? {};
      y.current = E, l.current = E, u.current.forEach((V) => V()), o == null || o(E);
    },
    [o]
  ), T = _(() => ({
    descriptionLocation: "tooltip",
    secretEditMode: s,
    getFormValues: () => l.current,
    subscribeFormValues: (j) => (u.current.add(j), () => {
      u.current.delete(j);
    })
  }), [s]), A = _(() => ({
    objectEditor: xt(a),
    LayoutGridField: ht
  }), [a]), k = _(() => ({
    FieldTemplate: St(a),
    BaseInputTemplate: dt
  }), [a]);
  return /* @__PURE__ */ d.jsx(
    xe,
    {
      tagName: "div",
      className: Re(c.jsonSchemaForm, "json-schema-config-form"),
      schema: v,
      initialFormData: p,
      onChange: O,
      validator: C,
      uiSchema: x || {},
      disabled: n,
      showErrorList: !1,
      liveValidate: "onBlur",
      liveOmit: "onBlur",
      autoComplete: "off",
      fields: A,
      widgets: wt,
      templates: k,
      formContext: T
    },
    h
  );
}, zt = ({ schema: e, uiSchema: t, secretEditMode: o, t: r, ...n }) => {
  const s = F(null);
  return /* @__PURE__ */ d.jsx(
    Ee.Item,
    {
      noStyle: !0,
      ...n,
      rules: [{
        validator: (i, a) => {
          var c;
          return (c = s.current) == null ? void 0 : c.validate(a);
        },
        message: ""
      }],
      children: /* @__PURE__ */ d.jsx(Ft, { schema: e, formRef: s, uiSchema: t, secretEditMode: o, t: r })
    }
  );
};
export {
  Ft as JsonSchemaConfigForm,
  zt as JsonSchemaConfigFormItem,
  jt as buildUiSchema
};
