const s = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
function t() {
  n.forEach((r) => r());
}
function o(r) {
  var e;
  !(r != null && r.id) || !((e = r.url) != null && e.startsWith("/")) || (s.set(r.id, r), t());
}
function a(r) {
  s.delete(r) && t();
}
function u() {
  return [...s.values()];
}
function c(r) {
  return n.add(r), () => {
    n.delete(r);
  };
}
function i(r, e) {
  return {
    id: r.id,
    provider: "nav",
    type: r.type,
    group: r.group || "navigation",
    title: e,
    icon: r.icon,
    url: r.url,
    source: "local",
    keywords: r.keywords,
    titleKey: r.titleKey,
    score: r.priority,
    tags: r.type === "page" ? ["page"] : void 0
  };
}
export {
  i as a,
  u as l,
  o as r,
  c as s,
  a as u
};
