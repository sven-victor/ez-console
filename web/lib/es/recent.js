function o(r) {
  return `ez-console.search.recent.${r}`;
}
function s() {
  try {
    return globalThis.localStorage;
  } catch {
    return;
  }
}
function u(r) {
  var n;
  if (!r) return [];
  const e = (n = s()) == null ? void 0 : n.getItem(o(r));
  if (!e) return [];
  try {
    const c = JSON.parse(e);
    return Array.isArray(c) ? c.filter((t) => t && typeof t.url == "string" && t.url.startsWith("/")).slice(0, 8).map((t) => ({ ...t, source: "local", group: t.group || "recent" })) : [];
  } catch {
    return [];
  }
}
function l(r, e) {
  var c, t;
  if (!r || !((c = e == null ? void 0 : e.url) != null && c.startsWith("/"))) return;
  const n = [{ ...e, source: "local", group: "recent" }, ...u(r).filter((a) => a.url !== e.url)].slice(0, 8);
  (t = s()) == null || t.setItem(o(r), JSON.stringify(n));
}
function i(r, e) {
  return r.filter((n) => e.has(n.url));
}
export {
  i as f,
  u as r,
  l as w
};
