function f(o, s) {
  const e = s.length > 0 ? s : [o], t = [`breadcrumbs.${e.join("_")}`, `menu.${e.join(".")}`];
  return e.length > 1 && t.push(`menu.${o}`), t;
}
function d(o, s, e, t = [], p = !1, a) {
  const r = [];
  for (const n of o) {
    const c = p || !!n.is_private;
    if (n.permissions && n.permissions.length > 0 && !s(n.permissions))
      continue;
    const l = n.name ? [...t, n.name] : t, i = n.path ?? (n.index ? a : void 0);
    c && i && n.name && !i.includes("*") && !i.includes(":") && r.push({
      id: `nav:${i}`,
      provider: "nav",
      type: "page",
      group: "navigation",
      title: e(n.name, l),
      url: i,
      source: "local",
      name: n.name,
      tags: ["page"],
      icon: "page"
    }), n.children && r.push(...d(n.children, s, e, l, c, i ?? a));
  }
  const u = /* @__PURE__ */ new Set();
  return r.filter((n) => u.has(n.url) ? !1 : (u.add(n.url), !0));
}
export {
  d as b,
  f as n
};
