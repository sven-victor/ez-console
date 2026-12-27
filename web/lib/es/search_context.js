import { j as Z } from "./vendor.js";
import { createContext as $, useState as c, useRef as U, useEffect as h, useMemo as w, useCallback as y, useContext as tt } from "react";
import { useLocation as et, useNavigate as rt } from "react-router-dom";
import { useTranslation as nt } from "react-i18next";
import { u as st, a as ot, b as at } from "./contexts.js";
import { m as it } from "./base.js";
import { g as ct } from "./search.js";
import { b as lt, n as ut } from "./nav_index.js";
import { f as ft, m as mt } from "./merge.js";
import { f as dt, r as gt, w as _ } from "./recent.js";
import { s as pt, l as ht, a as wt } from "./registry.js";
const z = $(void 0);
function yt() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function Lt() {
  return yt() ? "⌘ K" : "Ctrl K";
}
const Tt = ({ routes: m, children: B }) => {
  const { t: E, i18n: H } = nt(), { user: e } = st(), { hasAnyPermission: x } = ot(), { currentOrgId: G } = at(), C = et(), T = rt(), [d, P] = c(!1), [a, k] = c(""), [l, g] = c(0), [A, p] = c([]), [I, K] = c([]), [q, v] = c(!1), [j, S] = c(!1), [J, W] = c(0), L = U(null), b = U(0);
  h(() => pt(() => W((t) => t + 1)), []);
  const i = w(() => {
    const t = lt(
      m,
      x,
      (n, u) => {
        for (const f of ut(n, u)) {
          const s = E(f, { defaultValue: "" });
          if (typeof s == "string" && s && s !== f)
            return s;
        }
        return it(n) || n;
      }
    ), r = ht().filter((n) => !n.permissions || n.permissions.length === 0 || x(n.permissions)).map((n) => {
      const u = n.titleKey ? E(n.titleKey, { defaultValue: n.title || n.id }) : n.title || n.id;
      return wt(n, u);
    });
    return [...t, ...r];
  }, [m, x, E, H.language, G, e == null ? void 0 : e.roles, J]), D = w(() => new Set(i.map((t) => t.url)), [i]), F = w(() => e != null && e.id ? dt(gt(e.id), D).map((t) => {
    const r = i.find((n) => n.url === t.url);
    return r ? { ...r, group: "recent" } : { ...t, group: "recent" };
  }) : [], [e == null ? void 0 : e.id, D, i, C.pathname, d]), o = w(() => {
    const t = a.trim() ? ft(i, a) : i;
    return mt({
      query: a,
      recents: F,
      local: t,
      remote: a.trim() ? A : []
    });
  }, [a, F, i, A]), M = y(() => {
    P(!0), g(0);
  }, []), R = y(() => {
    var t;
    P(!1), k(""), p([]), K([]), S(!1), v(!1), (t = L.current) == null || t.abort();
  }, []), N = y((t) => {
    k(t), g(0);
  }, []), O = y((t) => {
    const r = t ?? o[l];
    r && (e != null && e.id && _(e.id, r), R(), T(r.url));
  }, [o, l, e == null ? void 0 : e.id, R, T]), Q = y((t) => {
    o.length !== 0 && g((r) => (r + t + o.length) % o.length);
  }, [o.length]);
  h(() => {
    const t = (r) => {
      (r.ctrlKey || r.metaKey) && r.key.toLowerCase() === "k" && (r.preventDefault(), P((n) => n ? (k(""), p([]), !1) : !0));
    };
    return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
  }, []), h(() => {
    if (!(e != null && e.id)) return;
    const t = i.find((r) => r.url === C.pathname);
    t && _(e.id, t);
  }, [C.pathname, i, e == null ? void 0 : e.id]), h(() => {
    var u;
    if (!d) return;
    const t = a.trim();
    if ((u = L.current) == null || u.abort(), !t) {
      p([]), K([]), S(!1), v(!1);
      return;
    }
    v(!0);
    const r = ++b.current, n = window.setTimeout(() => {
      const f = new AbortController();
      L.current = f, ct({ q: t, lang: H.language, limit: 32 }, { signal: f.signal }).then((s) => {
        if (r !== b.current) return;
        const V = s;
        p((V.hits ?? []).map((Y) => ({ ...Y, source: "remote" }))), K(V.errors ?? []), S(!1);
      }).catch((s) => {
        f.signal.aborted || r !== b.current || (s == null ? void 0 : s.name) === "CanceledError" || (s == null ? void 0 : s.code) === "ERR_CANCELED" || (p([]), S(!0));
      }).finally(() => {
        r === b.current && v(!1);
      });
    }, 250);
    return () => {
      window.clearTimeout(n);
    };
  }, [d, a, H.language]), h(() => {
    l >= o.length && g(0);
  }, [l, o.length]);
  const X = w(() => ({
    open: d,
    query: a,
    hits: o,
    activeIndex: l,
    loading: q,
    remoteFailed: j,
    partialFailed: I.length > 0 && o.some((t) => t.source === "remote"),
    openPalette: M,
    closePalette: R,
    setQuery: N,
    setActiveIndex: g,
    moveActive: Q,
    activateHit: O
  }), [d, a, o, l, q, j, I.length, M, R, N, Q, O]);
  return /* @__PURE__ */ Z.jsx(z.Provider, { value: X, children: B });
};
function At() {
  const m = tt(z);
  if (!m)
    throw new Error("useSearch must be used within SearchProvider");
  return m;
}
export {
  Tt as S,
  Lt as s,
  At as u
};
