function n(e, r) {
  const s = r.trim().toLowerCase();
  return s ? [e.title, e.url, e.name, e.subtitle, ...e.keywords ?? []].some((o) => (o ?? "").toLowerCase().includes(s)) : !0;
}
function a(e, r) {
  return e.filter((s) => n(s, r));
}
function u(e) {
  const r = e.query.trim();
  if (!r) {
    const t = e.recents.slice(0, 8).map((c) => ({ ...c, group: "recent", source: "local" })), o = new Set(t.map((c) => c.url)), l = e.local.filter((c) => !o.has(c.url)).slice(0, 8);
    return [...t, ...l];
  }
  return [...a(e.local, r).sort((t, o) => (o.score ?? 0) - (t.score ?? 0)), ...e.remote];
}
export {
  a as f,
  u as m
};
