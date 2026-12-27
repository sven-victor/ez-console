import { j as n, L as qr } from "./vendor.js";
import { Navigate as gn, useNavigate as Ht, Link as Ve, useLocation as Jr } from "react-router-dom";
import { u as Kt, a as qt, b as Jt, c as Yr, d as Gr } from "./contexts.js";
import { g as Xr, i as Qr, a as Zr, b as ei, f as xt, c as ti, t as ni, d as ri, e as ii, A as je, h as ai, j as oi, r as si, k as li } from "./base.js";
import { Spin as Oe, Result as Pt, Dropdown as gt, Avatar as ci, Upload as di, Modal as Ze, Popover as Pn, List as Fe, Image as ui, Divider as Rn, Skeleton as pi, Progress as mi, Typography as he, Button as V, Tag as xe, Badge as hi, Space as se, Tooltip as Je, Layout as Ue, Breadcrumb as fi, Menu as Ye, Input as ne, Empty as st, App as Te, Popconfirm as Yt, Table as Gt, Form as H, Alert as qe, Segmented as Rt, Steps as xi, QRCode as gi, Checkbox as yi, Drawer as bi, Card as $t, Row as wi, Col as He, AutoComplete as ji, Select as $n, DatePicker as vi, InputNumber as Nt, Switch as ki, Flex as lt, Collapse as Si } from "antd";
import { useTranslation as U } from "react-i18next";
import * as Ci from "@ant-design/icons";
import { UploadOutlined as Ti, CheckOutlined as Ni, TeamOutlined as Dn, UnorderedListOutlined as Ii, DownloadOutlined as Mi, BellOutlined as Li, SunOutlined as Dt, MoonOutlined as zt, MenuUnfoldOutlined as zn, MenuFoldOutlined as Vn, UserOutlined as Bn, RightOutlined as Fi, AppstoreOutlined as Ai, SearchOutlined as yt, FileOutlined as Ei, ScheduleOutlined as Pi, RobotOutlined as Ri, MoreOutlined as $i, PlusOutlined as Di, ClockCircleFilled as zi, MailOutlined as Vi, EyeOutlined as _n, EyeInvisibleOutlined as Bi, ApiOutlined as _i, LaptopOutlined as Oi, EnvironmentOutlined as Ui, GlobalOutlined as Wi, ClockCircleOutlined as Hi, AlignLeftOutlined as Ki, CodeOutlined as qi, UndoOutlined as Ji, AudioOutlined as Yi, PauseOutlined as On, ArrowUpOutlined as Gi, CaretRightOutlined as Xi } from "@ant-design/icons";
import Vt, { useState as C, useEffect as ee, useCallback as ue, useRef as R, useMemo as Be, Suspense as Xt, forwardRef as Qi, useImperativeHandle as Zi, lazy as Un, useLayoutEffect as ea } from "react";
import { a as Y } from "./index.js";
import { useRequest as pe } from "ahooks";
import { createStyles as ce, useThemeMode as et } from "antd-style";
import E from "classnames";
import { createPortal as Wn } from "react-dom";
import { A as ta, a as na } from "./ai-chat-layout.js";
import { u as Hn, s as ra } from "./search_context.js";
import { b as It, A as Kn } from "./client.js";
import ia from "antd-img-crop";
import aa from "react-infinite-scroll-component";
import { isString as oa } from "lodash-es";
import sa from "@uiw/react-json-view";
import { XMarkdown as la } from "@ant-design/x-markdown";
const ct = ({ style: t, size: e = "large" }) => /* @__PURE__ */ n.jsx("div", { style: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  width: "100%",
  ...t
}, children: /* @__PURE__ */ n.jsx(Oe, { size: e }) }), Ps = ({
  element: t,
  requiredPermission: e,
  requiredPermissions: i
}) => {
  const { t: r } = U(), { user: a, loading: o, error: l } = Kt(), { hasPermission: c, hasAllPermissions: u } = qt();
  return o ? /* @__PURE__ */ n.jsx(ct, {}) : l ? l.code === "E4011" ? /* @__PURE__ */ n.jsx(ct, {}) : /* @__PURE__ */ n.jsx(
    Pt,
    {
      status: "500",
      title: "500",
      subTitle: r("login.fetchCurrentUserError", { defaultValue: "Failed to fetch current user: {{error}}", error: (l == null ? void 0 : l.message) || l })
    }
  ) : a ? e && !c(e) ? /* @__PURE__ */ n.jsx(gn, { to: "/forbidden", replace: !0 }) : i && !u(i) ? /* @__PURE__ */ n.jsx(gn, { to: "/forbidden", replace: !0 }) : t : (window.location.href = Xr("/login?redirect=" + encodeURIComponent(window.location.href)), null);
}, ca = ce(({ token: t, css: e }) => ({
  container: e`
      ${e`
        @media screen and (max-width: ${t.screenXS}px) {
          width: 100% !important;
          > * {
            border-radius: 0 !important;
          }
        }
      `}
    > *{
      background-color: ${t.colorBgElevated};
      border-radius: 4px;
      box-shadow: ${t.boxShadowTertiary};
    }
    `,
  iconStyle: {
    cursor: "pointer",
    padding: "12px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    verticalAlign: "middle",
    "&:hover": {
      color: t.colorPrimaryTextHover
    }
  }
})), tt = ({
  overlayClassName: t,
  overlay: e,
  hidden: i,
  children: r,
  ...a
}) => {
  const { styles: o } = ca();
  return i ? /* @__PURE__ */ n.jsx(n.Fragment, {}) : /* @__PURE__ */ n.jsx(
    gt,
    {
      popupRender: e,
      overlayClassName: E(o.container, t),
      ...a,
      children: /* @__PURE__ */ n.jsx("span", { className: o.iconStyle, children: r })
    }
  );
}, da = () => /* @__PURE__ */ n.jsxs(
  "svg",
  {
    viewBox: "0 0 24 24",
    focusable: "false",
    width: "1em",
    height: "1em",
    fill: "currentColor",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ n.jsx("path", { d: "M0 0h24v24H0z", fill: "none" }),
      /* @__PURE__ */ n.jsx(
        "path",
        {
          d: "M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z ",
          className: "css-c4d79v"
        }
      )
    ]
  }
), ua = ce(() => ({
  menuItemStyle: {
    minWidth: "160px"
  },
  menuItemIconStyle: {
    marginRight: "8px"
  }
})), qn = [
  { lang: "en-US", label: "English", icon: "🇺🇸" },
  { lang: "sv-SE", label: "Svenska", icon: "🇸🇪" },
  { lang: "ar-AE", label: "العربية", icon: "🇦🇪" },
  { lang: "de-DE", label: "Deutsch", icon: "🇩🇪" },
  { lang: "es-ES", label: "Español", icon: "🇪🇸" },
  { lang: "fr-FR", label: "Français", icon: "🇫🇷" },
  { lang: "zh-CN", label: "中文", icon: "🇨🇳" }
], Rs = ({
  transformLangConfig: t = (i) => i,
  className: e
}) => {
  const { i18n: i } = U(), { styles: r } = ua(), a = (l) => {
    i.changeLanguage(l);
  }, o = {
    selectedKeys: [i.language],
    onClick: (l) => {
      a(l.key);
    },
    items: t(qn).map((l) => ({
      key: l.lang,
      className: r.menuItemStyle,
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": (l == null ? void 0 : l.label) || "en-US", className: r.menuItemIconStyle, children: (l == null ? void 0 : l.icon) || "🌐" }),
        (l == null ? void 0 : l.label) || "en-US"
      ] })
    }))
  };
  return /* @__PURE__ */ n.jsx(
    tt,
    {
      className: e,
      menu: o,
      children: /* @__PURE__ */ n.jsx(da, {})
    }
  );
}, pa = ce(({ css: t }) => ({
  avatarItem: t`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `
})), Qt = (t) => oa(t) && t.match(/^[-_a-zA-Z0-9]+$/) ? It.endsWith("/") ? It + `files/${t}` : It + `/files/${t}` : t, yn = ({ src: t, fallback: e, ...i }) => /* @__PURE__ */ n.jsx(ci, { src: Qt(t), icon: e, ...i }), ma = ({ onChange: t, shape: e = "square" }) => {
  const [i, r] = C([]), { styles: a } = pa(), [o, l] = C(!1), [c, u] = C(!0), [d, f] = C(0), { run: h, loading: p } = pe(() => Y.base.listFiles({ current: d + 1, page_size: 40, file_type: "avatar", access: "public", search: "" }), {
    manual: !0,
    onSuccess: ({ data: x }) => {
      console.log(x), r([...i, ...x]), u(x.length === 40), f(d + 1);
    }
  }), w = () => {
    u(!0), f(0), r([]);
  };
  return /* @__PURE__ */ n.jsx(
    Pn,
    {
      style: { zIndex: 1e3 },
      onOpenChange: (x) => {
        l(x), x ? h() : w();
      },
      open: o,
      content: /* @__PURE__ */ n.jsx("div", { style: { width: 360, height: 200 }, children: /* @__PURE__ */ n.jsx(
        "div",
        {
          id: "iconsScrollableDiv",
          style: {
            height: "100%",
            overflow: "auto"
          },
          children: /* @__PURE__ */ n.jsx(
            aa,
            {
              dataLength: i.length,
              next: () => {
                h();
              },
              hasMore: c,
              loader: /* @__PURE__ */ n.jsx(pi, { avatar: !0, paragraph: { rows: 1 }, active: !0 }),
              endMessage: /* @__PURE__ */ n.jsx(Rn, { plain: !0, children: "End" }),
              scrollableTarget: "iconsScrollableDiv",
              children: /* @__PURE__ */ n.jsx(
                Fe,
                {
                  grid: { gutter: 16, column: 8 },
                  dataSource: i,
                  style: { margin: "0 8px" },
                  loading: p,
                  renderItem: ({ id: x }) => /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: a.avatarItem,
                      onClick: (T) => {
                        T.stopPropagation(), t == null || t(x), l(!1), w();
                      },
                      children: /* @__PURE__ */ n.jsx(ui, { src: Qt(x), placeholder: /* @__PURE__ */ n.jsx(Oe, { size: "default" }), preview: !1 })
                    }
                  )
                }
              )
            }
          )
        }
      ) }),
      placement: "bottom",
      trigger: "hover",
      children: /* @__PURE__ */ n.jsx(
        Ti,
        {
          shape: e,
          style: { width: 112, height: 112, placeContent: "center" }
        }
      )
    }
  );
}, ha = ({ value: t, onChange: e, shape: i, ...r }) => {
  const [a, o] = C(void 0), [l, c] = C(!1), [u, d] = C(void 0), f = async (h) => {
    c(!0), d(h.url ?? h.preview);
  };
  return ee(() => {
    o(t ? {
      uid: t,
      name: t,
      url: Qt(t)
    } : void 0);
  }, [t]), /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      ia,
      {
        beforeCrop: async (h) => {
          if (h.type === "image/svg+xml") {
            const p = await Y.base.uploadFile({ type: "avatar" }, h);
            return p.length > 0 && (e == null || e(p[0].id)), !1;
          }
          return !0;
        },
        children: /* @__PURE__ */ n.jsx(
          di,
          {
            customRequest: async (h) => {
              var w, x;
              const p = await Y.base.uploadFile({ type: "avatar", access: "public" }, h.file);
              p.length > 0 ? ((w = h.onSuccess) == null || w.call(h, p[0].id), e == null || e(p[0].id)) : (x = h.onError) == null || x.call(h, new Error("Upload file failed"));
            },
            listType: "picture-card",
            onPreview: f,
            maxCount: 1,
            onChange: ({ file: h }) => {
              switch (h.status) {
                case "removed":
                  e == null || e(void 0);
                  break;
                case "done":
                  break;
                default:
                  o(h);
                  break;
              }
            },
            fileList: a ? [a] : [],
            ...r,
            children: a ? void 0 : /* @__PURE__ */ n.jsx(ma, { shape: i, onChange: e })
          }
        )
      }
    ),
    /* @__PURE__ */ n.jsx(Ze, { getContainer: ".site-layout", open: l, footer: null, onCancel: () => c(!1), children: /* @__PURE__ */ n.jsx("img", { style: { width: "100%" }, src: u }) })
  ] });
}, $s = ({
  className: t,
  align: e,
  getPopupContainer: i
}) => {
  const { t: r } = U("common"), { user: a } = Kt(), { currentOrgId: o, setCurrentOrgId: l } = Jt(), c = (a == null ? void 0 : a.organizations) || [], u = (p) => {
    l(p), window.location.reload();
  };
  if (c.length === 0)
    return null;
  const d = c.find((p) => p.id === o), f = d ? d.name : r("organization.global", { defaultValue: "Global" }), h = [
    ...c.map((p) => ({
      key: p.id,
      label: /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ n.jsx("span", { children: p.name }),
        o === p.id && /* @__PURE__ */ n.jsx(Ni, {})
      ] }),
      onClick: () => u(p.id)
    }))
  ];
  return /* @__PURE__ */ n.jsxs(
    tt,
    {
      className: t,
      align: e,
      getPopupContainer: i,
      menu: {
        items: h,
        selectedKeys: o ? [o] : [""]
      },
      children: [
        /* @__PURE__ */ n.jsx(Dn, { style: { marginRight: 4 } }),
        /* @__PURE__ */ n.jsx("span", { style: { height: "1em", lineHeight: "1em", marginLeft: "5px" }, children: f })
      ]
    }
  );
}, fa = {
  pending: "default",
  running: "processing",
  success: "success",
  failed: "error",
  cancelled: "default"
}, Ds = ({ className: t }) => {
  const { t: e } = U("task"), i = Ht(), { user: r } = Yr(), { tasksDropdownOpen: a, setTasksDropdownOpen: o, tasks: l, setTasks: c } = Jt(), { runAsync: u, loading: d } = pe(async () => Y.tasks.listUserTasks({}), {
    onSuccess: (p) => {
      Qr(l, p, (w, x) => w.id === x.id && w.status === x.status && w.progress === x.progress) || c(p);
    },
    pollingInterval: a ? 3e3 : 6e4,
    ready: !!r,
    refreshDeps: [r]
  });
  ee(() => {
    a && u();
  }, [a]);
  const f = async (p) => {
    const w = await Y.base.downloadFile({ fileKey: p }, { params: { method: "sign" } }), x = `/api/files/${p}?signature=${w.signature}&expires=${w.expires}`;
    window.open(x, "_blank");
  }, h = () => /* @__PURE__ */ n.jsxs("div", { style: { width: 520, maxHeight: 500, overflow: "auto", padding: 8 }, children: [
    /* @__PURE__ */ n.jsx(
      Fe,
      {
        size: "small",
        dataSource: l,
        loading: d,
        renderItem: (p) => /* @__PURE__ */ n.jsx(
          Fe.Item,
          {
            extra: /* @__PURE__ */ n.jsx(xe, { color: fa[p.status], style: { marginLeft: 6 }, children: e(`status.${p.status}`, { defaultValue: p.status }) }),
            actions: [
              p.artifact_file_key && /* @__PURE__ */ n.jsx(
                V,
                {
                  type: "text",
                  size: "small",
                  icon: /* @__PURE__ */ n.jsx(Mi, {}),
                  onClick: () => f(p.artifact_file_key)
                }
              )
            ].filter(Boolean),
            children: /* @__PURE__ */ n.jsx(
              Fe.Item.Meta,
              {
                title: /* @__PURE__ */ n.jsx("span", { style: { fontSize: 13 }, children: /* @__PURE__ */ n.jsxs(he.Text, { ellipsis: { tooltip: !0 }, children: [
                  e(`type.${p.type}`, { defaultValue: p.type }),
                  " ",
                  p.artifact_file_name && `- ${p.artifact_file_name}`
                ] }) }),
                description: (p.status === "running" || p.status === "pending") && /* @__PURE__ */ n.jsx(mi, { percent: p.progress ?? 0, size: "small", style: { marginTop: 4 } })
              }
            )
          },
          p.id
        )
      }
    ),
    /* @__PURE__ */ n.jsx("div", { style: { borderTop: "1px solid #f0f0f0", paddingTop: 8, marginTop: 8, textAlign: "center" }, children: /* @__PURE__ */ n.jsx(V, { type: "link", size: "small", onClick: () => i("/tasks"), children: e("more", { defaultValue: "More" }) }) })
  ] });
  return !l || l.length === 0 ? null : /* @__PURE__ */ n.jsxs(tt, { className: t, overlay: h, placement: "bottomRight", open: a, onOpenChange: o, children: [
    /* @__PURE__ */ n.jsx(Ii, { style: { marginRight: 4 } }),
    /* @__PURE__ */ n.jsx("span", { style: { height: "1em", lineHeight: "1em", marginLeft: 2 }, children: e("tasks", { defaultValue: "Tasks" }) })
  ] });
}, xa = 20, zs = ({ className: t }) => {
  const { t: e } = U("inbox"), i = Ht(), { user: r } = Kt(), { inboxUnreadCount: a, inboxRevision: o, setInboxUnreadCount: l, bumpInboxRevision: c } = Jt(), [u, d] = C(!1), { data: f = [], loading: h, run: p } = pe(
    async () => (await Y.inbox.listInboxMessages({
      current: 1,
      page_size: xa
    })).data ?? [],
    {
      ready: !!r,
      refreshDeps: [r == null ? void 0 : r.id, o]
    }
  ), w = async (F) => {
    await Y.inbox.markInboxMessageRead({ id: F }), c(), p();
  }, x = async () => {
    await Y.inbox.markAllInboxMessagesRead(), l(0), c(), p();
  }, T = () => /* @__PURE__ */ n.jsxs("div", { style: { width: 420, maxHeight: 500, overflow: "auto", padding: 8 }, children: [
    /* @__PURE__ */ n.jsx(
      Fe,
      {
        size: "small",
        dataSource: f,
        loading: h,
        locale: { emptyText: e("empty", { defaultValue: "No messages" }) },
        renderItem: (F) => {
          const b = Zr(F);
          return /* @__PURE__ */ n.jsx(
            Fe.Item,
            {
              style: { cursor: b ? "pointer" : "default" },
              onClick: () => {
                b && w(F.id);
              },
              children: /* @__PURE__ */ n.jsx(
                Fe.Item.Meta,
                {
                  title: /* @__PURE__ */ n.jsx(he.Text, { strong: b, ellipsis: { tooltip: !0 }, children: ti(e, F) }),
                  description: /* @__PURE__ */ n.jsxs(se, { direction: "vertical", size: 0, style: { width: "100%" }, children: [
                    /* @__PURE__ */ n.jsx(he.Text, { type: "secondary", ellipsis: { tooltip: !0 }, children: ei(e, F) }),
                    /* @__PURE__ */ n.jsx(he.Text, { type: "secondary", style: { fontSize: 12 }, children: F.created_at ? xt(F.created_at) : "" })
                  ] })
                }
              )
            },
            F.id
          );
        }
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { style: { borderTop: "1px solid #f0f0f0", paddingTop: 8, marginTop: 8, display: "flex", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ n.jsx(V, { type: "link", size: "small", disabled: a <= 0, onClick: () => void x(), children: e("markAllRead", { defaultValue: "Mark all as read" }) }),
      /* @__PURE__ */ n.jsx(
        V,
        {
          type: "link",
          size: "small",
          onClick: () => {
            d(!1), i("/inbox");
          },
          children: e("viewAll", { defaultValue: "View all" })
        }
      )
    ] })
  ] });
  return /* @__PURE__ */ n.jsx(tt, { className: t, overlay: T, placement: "bottomRight", open: u, onOpenChange: d, children: /* @__PURE__ */ n.jsx(hi, { count: a, size: "small", overflowCount: 99, children: /* @__PURE__ */ n.jsx(Li, { style: { marginRight: 4, height: 18, width: 18, fontSize: 18 } }) }) });
}, Vs = ({
  className: t
}) => {
  const { t: e } = U("common"), { themeMode: i, setThemeMode: r } = et();
  return /* @__PURE__ */ n.jsx(
    tt,
    {
      className: t,
      menu: {
        items: [
          { key: "light", label: /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(Dt, {}),
            " ",
            e("light", { defaultValue: "Light Mode" })
          ] }) },
          { key: "dark", label: /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(zt, {}),
            " ",
            e("dark", { defaultValue: "Dark Mode" })
          ] }) }
        ],
        onClick: ({ key: a }) => {
          r(a);
        },
        selectedKeys: [i]
      },
      children: i === "light" ? /* @__PURE__ */ n.jsx(Dt, {}) : /* @__PURE__ */ n.jsx(zt, {})
    },
    "theme-switch"
  );
}, ga = ce(({ token: t, css: e }) => ({
  root: e`
    width: 4px;
    align-self: stretch;
    cursor: col-resize;
    position: relative;
    flex-shrink: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${t.controlItemBgHover};
    transition: background-color 0.2s ease;

    &:hover {
      background-color: ${t.controlItemBgActive};
    }
    &:active {
      background-color: ${t.controlItemBgActiveHover};
    }
  `,
  grip: e`
    width: 2px;
    height: 40px;
    border-radius: 2px;
    background-color: ${t.colorFill};
    opacity: 0.85;
    transition: opacity 0.2s ease, background-color 0.2s ease;
    pointer-events: none;
  `,
  gripHover: e`
    background-color: ${t.colorBgContainer};
    opacity: 1;
  `,
  gripDragging: e`
    background-color: ${t.colorTextLightSolid};
    opacity: 1;
  `
})), Bs = ({
  onResize: t,
  minWidth: e = 300,
  maxWidth: i = window.innerWidth * 0.5,
  rootClassName: r = ""
}) => {
  const { styles: a } = ga(), [o, l] = C(!1), c = ue((f) => {
    f.preventDefault(), l(!0);
  }, []), u = ue(
    (f) => {
      if (!o) return;
      const h = window.innerWidth - f.clientX, p = Math.max(e, Math.min(i, h));
      t(p);
    },
    [o, e, i, t]
  ), d = ue(() => {
    l(!1);
  }, []);
  return ee(() => {
    if (o)
      return document.addEventListener("mousemove", u), document.addEventListener("mouseup", d), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", () => {
        document.removeEventListener("mousemove", u), document.removeEventListener("mouseup", d), document.body.style.cursor = "", document.body.style.userSelect = "";
      };
  }, [o, u, d]), /* @__PURE__ */ n.jsx(
    "div",
    {
      onMouseDown: c,
      className: E(a.root, r),
      children: /* @__PURE__ */ n.jsx(
        "div",
        {
          className: E(a.grip)
        }
      )
    }
  );
}, _e = 40, ya = 28, ba = 6, Jn = "ai-chat-float-pos", wa = ce(({ token: t, css: e }) => ({
  root: e`
    position: fixed;
    z-index: 1050;
    width: ${_e}px;
    height: ${_e}px;
    padding: 0;
    margin: 0;
    border: none;
    background: transparent;
    appearance: none;
    -webkit-appearance: none;
    touch-action: none;
    user-select: none;
    cursor: grab;
    transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease;

    &:hover,
    &:focus,
    &:active,
    &:focus-visible {
      background: transparent;
      outline: none;
      box-shadow: none;
    }

    &:active {
      cursor: grabbing;
    }
  `,
  dragging: e`
    transition: none;
    cursor: grabbing;
    z-index: 1100;
  `,
  docked: e`
    &:hover,
    &:focus-visible {
      transform: translate(0, 0) rotate(0deg) !important;
    }
  `,
  dockLeft: e`
    transform: translateX(calc(-30% - 2px)) rotate(32deg);
  `,
  dockRight: e`
    transform: translateX(calc(30% + 2px)) rotate(-32deg);
  `,
  dockTop: e`
    transform: translateY(calc(-40% - 2px)) rotate(180deg);
  `,
  dockBottom: e`
    transform: translateY(calc(30% + 2px)) rotate(0deg);
  `,
  body: e`
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(145deg, ${t.colorPrimaryHover}, ${t.colorPrimary});
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgba(255, 255, 255, 0.35);
    overflow: visible;

    &:hover {
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22), 0 3px 8px rgba(0, 0, 0, 0.12);
    }
  `,
  robot: e`
    width: 32px;
    height: 32px;
    display: block;
    padding-bottom: 5px;
    overflow: visible;
  `,
  eye: e`
    transform-box: fill-box;
    transform-origin: center;
    animation: ai-robot-blink 4.2s infinite;

    &:nth-of-type(2) {
      animation-delay: 0.12s;
    }

    @keyframes ai-robot-blink {
      0%,
      42%,
      48%,
      100% {
        transform: scaleY(1);
      }
      45% {
        transform: scaleY(0.08);
      }
    }
  `
}));
function ge(t, e, i) {
  return Math.min(Math.max(t, e), i);
}
function Ae() {
  return Math.max(0, window.innerWidth - _e);
}
function Ee() {
  return Math.max(0, window.innerHeight - _e);
}
function Mt() {
  const t = Ae(), e = Ee();
  return {
    rx: t > 0 ? ge((t - 24) / t, 0, 1) : 1,
    ry: e > 0 ? ge((e - 24) / e, 0, 1) : 1,
    edge: null
  };
}
function Yn(t, e, i) {
  let r = ge(t, 0, Ae()), a = ge(e, 0, Ee());
  return i === "left" && (r = 0), i === "right" && (r = Ae()), i === "top" && (a = 0), i === "bottom" && (a = Ee()), { x: r, y: a, edge: i };
}
function Gn(t) {
  const e = Ae(), i = Ee();
  return {
    rx: e > 0 ? ge(t.x / e, 0, 1) : 0,
    ry: i > 0 ? ge(t.y / i, 0, 1) : 0,
    edge: t.edge
  };
}
function bn(t) {
  return Yn(t.rx * Ae(), t.ry * Ee(), t.edge);
}
function ja() {
  try {
    const t = localStorage.getItem(Jn);
    if (!t) return Mt();
    const e = JSON.parse(t);
    return typeof e.rx == "number" && typeof e.ry == "number" ? {
      rx: ge(e.rx, 0, 1),
      ry: ge(e.ry, 0, 1),
      edge: e.edge ?? null
    } : typeof e.x == "number" && typeof e.y == "number" ? Gn({
      x: ge(e.x, 0, Ae()),
      y: ge(e.y, 0, Ee()),
      edge: e.edge ?? null
    }) : Mt();
  } catch {
    return Mt();
  }
}
function wn(t) {
  localStorage.setItem(Jn, JSON.stringify(t));
}
function va(t, e) {
  const i = t, r = window.innerWidth - (t + _e), a = e, o = window.innerHeight - (e + _e), l = Math.min(i, r, a, o);
  return l > ya ? null : l === i ? "left" : l === r ? "right" : l === a ? "top" : "bottom";
}
const ka = ({
  className: t,
  eyeClassName: e
}) => /* @__PURE__ */ n.jsxs("svg", { className: t, viewBox: "0 0 64 64", "aria-hidden": !0, children: [
  /* @__PURE__ */ n.jsx("circle", { cx: "32", cy: "12", r: "3.2", fill: "rgba(255,255,255,0.9)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "30.4", y: "14", width: "3.2", height: "7", rx: "1.4", fill: "rgba(255,255,255,0.85)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "10", y: "22", width: "44", height: "34", rx: "14", fill: "rgba(255,255,255,0.95)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "16", y: "28", width: "32", height: "18", rx: "9", fill: "rgba(0,0,0,0.12)" }),
  /* @__PURE__ */ n.jsx("ellipse", { className: e, cx: "25", cy: "37", rx: "4.2", ry: "5", fill: "#1f2937" }),
  /* @__PURE__ */ n.jsx("ellipse", { className: e, cx: "39", cy: "37", rx: "4.2", ry: "5", fill: "#1f2937" }),
  /* @__PURE__ */ n.jsx("circle", { cx: "26.2", cy: "35.5", r: "1.2", fill: "#fff" }),
  /* @__PURE__ */ n.jsx("circle", { cx: "40.2", cy: "35.5", r: "1.2", fill: "#fff" }),
  /* @__PURE__ */ n.jsx(
    "path",
    {
      d: "M26 48c2.2 2.4 9.8 2.4 12 0",
      stroke: "#1f2937",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      fill: "none"
    }
  ),
  /* @__PURE__ */ n.jsx("rect", { x: "4", y: "34", width: "7", height: "10", rx: "3.5", fill: "rgba(255,255,255,0.9)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "53", y: "34", width: "7", height: "10", rx: "3.5", fill: "rgba(255,255,255,0.9)" })
] }), _s = ({ icon: t }) => {
  const { styles: e } = wa(), { setVisible: i, visible: r } = Gr(), { t: a } = U("common"), o = R(
    typeof window > "u" ? { rx: 1, ry: 1, edge: null } : ja()
  ), [l, c] = C(
    () => typeof window > "u" ? { x: 0, y: 0, edge: null } : bn(o.current)
  ), [u, d] = C(!1), f = R(null), h = R(l);
  h.current = l;
  const p = !u && l.edge === "left" ? e.dockLeft : !u && l.edge === "right" ? e.dockRight : !u && l.edge === "top" ? e.dockTop : !u && l.edge === "bottom" ? e.dockBottom : void 0, w = ue((g) => {
    const j = Gn(g);
    o.current = j, wn(j), c(g);
  }, []), x = ue(() => {
    f.current || c(bn(o.current));
  }, []);
  ee(() => (wn(o.current), window.addEventListener("resize", x), () => window.removeEventListener("resize", x)), [x]);
  const T = (g) => {
    g.button === 0 && (g.currentTarget.setPointerCapture(g.pointerId), f.current = {
      pointerId: g.pointerId,
      startX: g.clientX,
      startY: g.clientY,
      originX: h.current.x,
      originY: h.current.y,
      moved: !1
    }, d(!0));
  }, F = (g) => {
    const j = f.current;
    if (!j || j.pointerId !== g.pointerId) return;
    const L = g.clientX - j.startX, $ = g.clientY - j.startY;
    !j.moved && Math.hypot(L, $) > ba && (j.moved = !0), c({
      x: ge(j.originX + L, 0, Ae()),
      y: ge(j.originY + $, 0, Ee()),
      edge: null
    });
  }, b = (g) => {
    const j = f.current;
    if (!j || j.pointerId !== g.pointerId) return;
    try {
      g.currentTarget.releasePointerCapture(g.pointerId);
    } catch {
    }
    const L = !j.moved;
    if (f.current = null, d(!1), L) {
      i(!0);
      return;
    }
    const $ = va(h.current.x, h.current.y);
    w(Yn(h.current.x, h.current.y, $));
  };
  return r ? null : Wn(
    /* @__PURE__ */ n.jsx(
      Je,
      {
        title: a("ai.openAssistant", { defaultValue: "Open AI Assistant" }),
        placement: "left",
        mouseEnterDelay: 0.4,
        open: u ? !1 : void 0,
        children: /* @__PURE__ */ n.jsx(
          "button",
          {
            type: "button",
            "aria-label": a("ai.openAssistant", { defaultValue: "Open AI Assistant" }),
            className: E(
              "ai-chat-float-button",
              e.root,
              u && e.dragging,
              !u && l.edge && e.docked,
              p
            ),
            style: { left: l.x, top: l.y },
            onPointerDown: T,
            onPointerMove: F,
            onPointerUp: b,
            onPointerCancel: b,
            children: t ?? /* @__PURE__ */ n.jsx("span", { className: e.body, children: /* @__PURE__ */ n.jsx(ka, { className: e.robot, eyeClassName: e.eye }) })
          }
        )
      }
    ),
    document.body
  );
}, Bt = { background: "#001529", text: "rgba(255, 255, 255, 0.85)" };
function bt({ preset: t, menuStyle: e, isDarkMode: i, siderTheme: r, menuTheme: a }) {
  const o = i ? "light" : e ?? (t === "classic" ? "dark" : "light"), l = r ?? o;
  return {
    sider: l,
    siderMenu: a ?? l,
    header: a ?? o
  };
}
const { Header: Sa, Content: Ca, Footer: Ta } = Ue, Xn = ce(({ token: t, css: e }) => ({
  layout: e`
      height: 100vh;
      display: flex;
      flex-direction: row;
      overflow: hidden;
    `,
  header: e`
      padding: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: ${t.colorBgContainer};
      border-block-end: 1px solid ${t.colorBorderSecondary};
      overflow: hidden;
    `,
  footer: e`
      text-align: center;
      padding: 15px 50px;
    `,
  contentContainer: e`
      padding: 24px;
      background-color: ${t.colorBgContainer};
    `,
  content: e`
      margin: 0 16px;
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
    `,
  mainLayout: e`
      /* Containing block for in-page drawers. isolation keeps their z-index
         inside this column so they cannot paint over the AI sidebar. */
      position: relative;
      isolation: isolate;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      background-color: ${t.colorBgContainer};
      > .ant-modal-root > .ant-modal-wrap{
        position: absolute;
      }
      > .ant-drawer{
        position: absolute;
      }
    `
})), Qn = ce(({ css: t }) => ({
  headerDark: t`
    && {
      background: ${Bt.background};
      color: ${Bt.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `
})), wt = ({
  header: t,
  headerClassName: e,
  className: i,
  content: r,
  footer: a,
  contentWrapper: o
}) => {
  const { styles: l } = Xn(), c = o === !1 ? r : /* @__PURE__ */ n.jsx(
    "div",
    {
      className: E("site-content-container", l.contentContainer, o == null ? void 0 : o.className),
      style: o == null ? void 0 : o.style,
      children: r
    }
  );
  return /* @__PURE__ */ n.jsxs(Ue, { className: E("site-layout", "main-layout", l.mainLayout, i), children: [
    t != null && t !== !1 && /* @__PURE__ */ n.jsx(Sa, { className: E("site-header", l.header, e), children: t }),
    /* @__PURE__ */ n.jsx(Ca, { className: E("site-content", l.content), children: c }),
    a != null && a !== !1 && /* @__PURE__ */ n.jsx(Ta, { className: E("site-footer", l.footer), children: a })
  ] });
}, jt = ({
  pageClassName: t,
  className: e,
  canUseAIChat: i,
  aiChatProps: r,
  children: a
}) => {
  const { styles: o } = Xn();
  return /* @__PURE__ */ n.jsxs(Ue, { className: E("main-layout", o.layout, e, { [`page-${t}`]: t }), children: [
    a,
    i && /* @__PURE__ */ n.jsx(ta, { icon: r == null ? void 0 : r.floatButtonIcon }),
    i && /* @__PURE__ */ n.jsx(na, { ...r })
  ] });
}, dt = { onDark: "rgba(255, 255, 255, 0.92)", onLight: "rgba(0, 0, 0, 0.88)" };
function Zn(t) {
  return `
    font-family: "JetBrains Mono", SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono",
      "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC",
      "WenQuanYi Micro Hei", monospace;
    font-size: ${t}px;
    font-weight: 500;
    word-spacing: -0.25em;
    line-height: 1.5;
    text-box: trim-both cap alphabetic;
    padding-block: 0.4em;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  `;
}
function Na(t, e) {
  return t ? /* @__PURE__ */ n.jsx("img", { src: t, alt: "logo", className: e }) : /* @__PURE__ */ n.jsx(Oe, {});
}
function vt(t) {
  const e = Na(t.siteIconUrl, t.logoClassName);
  if (typeof t.logoConfig == "function") {
    const i = {
      collapsed: t.collapsed,
      siteIconUrl: t.siteIconUrl,
      siteName: t.siteName,
      theme: t.theme,
      layout: t.layout,
      logo: e
    };
    return t.logoConfig(i);
  }
  return t.logoConfig !== void 0 ? t.logoConfig : t.showNameWhenExpanded && !t.collapsed ? /* @__PURE__ */ n.jsxs("div", { className: t.brandClassName, children: [
    e,
    /* @__PURE__ */ n.jsx("span", { className: t.nameClassName, children: t.siteName })
  ] }) : e;
}
const { Sider: Ia } = Ue, Ma = ce(({ token: t, css: e }) => ({
  breadcrumb: e`
      margin-left: 8px;
    `,
  headerItems: e`
      margin-right: 20px;
    `,
  searchWrap: e`
      flex: 1;
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 16px;
    `,
  menuSider: e`
      height: 100%;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
    `,
  menuToggleButton: e`
      &&{
        font-size: 16px;
        width: 64px;
        height: 64px;
        border-radius: 0px;
      }
    `,
  layoutLogo: e`
      padding: 8px;
      border-inline-end: 1px solid rgba(5, 5, 5, 0.06);
      display: flex;
    `,
  layoutLogoContainer: e`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    `,
  layoutLogoBrand: e`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-width: 0;
      padding-inline: 16px;
      box-sizing: border-box;
    `,
  layoutLogoName: e`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      ${Zn(t.fontSizeLG + 2)}
      color: ${dt.onLight};
    `,
  layoutLogoNameDark: e`
      && {
        color: ${dt.onDark};
      }
    `,
  layoutLogoImage: e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,
  menu: e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
    `
})), La = (t) => {
  const e = t.href || t.path;
  return e ? /* @__PURE__ */ n.jsx(Ve, { to: e, children: t.title }) : /* @__PURE__ */ n.jsx("span", { children: t.title });
}, Os = ({
  ctx: t,
  layoutConfig: e,
  siderWidth: i = 250,
  menuStyle: r,
  siteName: a,
  selectedMenuKeys: o,
  defaultOpenKeys: l,
  pageClassName: c,
  canUseAIChat: u,
  aiChatProps: d,
  onSiderCollapse: f
}) => {
  const { isDarkMode: h } = et(), { styles: p } = Ma(), w = (e == null ? void 0 : e.siderProps) ?? {}, {
    className: x,
    width: T,
    theme: F,
    collapsible: b,
    breakpoint: g = "xxl"
  } = w, j = { ...w };
  delete j.className, delete j.width, delete j.theme, delete j.collapsed, delete j.defaultCollapsed, delete j.onCollapse, delete j.collapsible, delete j.breakpoint;
  const {
    className: L,
    theme: $,
    ...Z
  } = (e == null ? void 0 : e.menuProps) ?? {}, S = b ?? !0, I = t.collapsed, X = bt({ preset: "classic", menuStyle: r, isDarkMode: h, siderTheme: F, menuTheme: $ }), N = e == null ? void 0 : e.logo, k = e == null ? void 0 : e.breadcrumb, M = e == null ? void 0 : e.footer, z = e == null ? void 0 : e.contentWrapper;
  let B = null;
  if (N !== !1) {
    const P = vt({
      logoConfig: N,
      collapsed: I,
      siteIconUrl: t.siteIconUrl,
      siteName: a,
      theme: h ? "dark" : "light",
      layout: t.preset,
      logoClassName: p.layoutLogoImage,
      brandClassName: p.layoutLogoBrand,
      nameClassName: E(p.layoutLogoName, (h || X.sider === "dark") && p.layoutLogoNameDark),
      showNameWhenExpanded: !0
    });
    B = /* @__PURE__ */ n.jsx("div", { className: E("logo", p.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: E("layout-logo-container", p.layoutLogoContainer), children: P }) });
  }
  const re = k === !1 ? null : /* @__PURE__ */ n.jsx(
    fi,
    {
      className: E("site-breadcrumb", p.breadcrumb, k == null ? void 0 : k.className),
      style: k == null ? void 0 : k.style,
      itemRender: (k == null ? void 0 : k.itemRender) ?? La,
      items: t.breadcrumbs
    }
  ), D = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs(se, { children: [
      S && /* @__PURE__ */ n.jsx(
        V,
        {
          type: "text",
          icon: I ? /* @__PURE__ */ n.jsx(zn, {}) : /* @__PURE__ */ n.jsx(Vn, {}),
          onClick: () => f(!I, "clickTrigger"),
          className: E("layout-menu-toggle", p.menuToggleButton)
        }
      ),
      re
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: p.searchWrap, children: t.search }),
    /* @__PURE__ */ n.jsx("div", { className: E("header-items", p.headerItems), children: t.headerItems })
  ] }), W = M !== !1 ? M === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    a
  ] }) : M : void 0;
  return /* @__PURE__ */ n.jsxs(jt, { pageClassName: c, canUseAIChat: u, aiChatProps: d, children: [
    /* @__PURE__ */ n.jsxs(
      Ia,
      {
        ...j,
        width: T ?? i,
        breakpoint: g,
        collapsible: S,
        collapsed: I,
        onCollapse: f,
        className: E(p.menuSider, "layout-menu-sider", x),
        theme: X.sider,
        children: [
          B,
          /* @__PURE__ */ n.jsx(
            Ye,
            {
              defaultOpenKeys: l,
              defaultSelectedKeys: ["1"],
              mode: "inline",
              ...Z,
              className: E("layout-menu", p.menu, L),
              theme: X.siderMenu,
              selectedKeys: [o],
              items: t.menuItems
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      wt,
      {
        header: D,
        content: t.content,
        footer: W,
        contentWrapper: z
      }
    )
  ] });
};
function er(t) {
  return t.replace(/_/g, " ").split(" ").map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function Fa(t, e) {
  return !t.permissions || t.permissions.length === 0 ? !0 : t.permissions.some((i) => e(i));
}
function Aa(t, e) {
  return {
    key: t.path ?? t.name,
    name: t.name,
    path: t.path,
    icon: t.icon,
    children: e && e.length > 0 ? e : void 0
  };
}
function Ea(t, e, i) {
  if (t.hideInMenu || !t.name || !Fa(t, e))
    return [];
  if (t.children) {
    const r = i(t.children, e);
    return r.length === 0 ? t.path ? [{
      key: t.path,
      name: t.name,
      path: t.path,
      icon: t.icon
    }] : [] : r.length === 1 && t.path && r[0].path === t.path && r[0].name === t.name && !r[0].children ? [{
      key: t.path,
      name: t.name,
      path: t.path,
      icon: t.icon
    }] : [Aa(t, r)];
  }
  return t.path ? [{
    key: t.path,
    name: t.name,
    path: t.path,
    icon: t.icon
  }] : [];
}
function Pa(t, e) {
  return t.flatMap((i) => i.children && !i.name ? i.children : [i]).flatMap((i) => Ea(i, e, Pa));
}
function tr(t, e, i) {
  for (const r of e) {
    const a = t(r, { defaultValue: "" });
    if (a) return a;
  }
  return i;
}
function Zt(t, e, i) {
  const r = `menu.${[...e, t.name].join(".")}`, a = e.length > 0 ? [r, `menu.${t.name}`] : [r];
  return tr(i, a, er(t.name));
}
function en(t, e, i) {
  const r = `menu.${[...e, t.name, t.name].join(".")}`;
  return tr(i, [r, `menu.${t.name}`], er(t.name));
}
function tn(t, e, i) {
  return t.children && t.children.length > 0 ? {
    key: t.key,
    icon: t.icon,
    label: en(t, e, i),
    children: t.children.map((r) => tn(r, [...e, t.name], i))
  } : {
    key: t.path ?? t.key,
    icon: t.icon,
    label: Zt(t, e, i)
  };
}
function Ra(t, e) {
  return t.map((i) => tn(i, [], e));
}
function _t(t, e, i) {
  return t.flatMap((r) => r.children && r.children.length > 0 ? _t(r.children, [...e, r.name], i) : r.path ? [{
    key: r.path,
    icon: r.icon,
    label: Zt(r, e, i)
  }] : []);
}
function Us(t, e) {
  return t.flatMap((i) => i.children && i.children.length > 0 ? [{
    key: i.key,
    icon: i.icon,
    label: en(i, [], e),
    children: _t(i.children, [i.name], e)
  }] : _t([i], [], e));
}
function $a(t, e) {
  return t.map((i) => i && !("icon" in i && i.icon) ? { ...i, icon: e } : i);
}
function Da(t) {
  return t.flatMap((e) => !e || !("children" in e) || !e.children || !("key" in e) || e.key == null ? [] : [String(e.key)]);
}
function Ws(t, e) {
  return Ra(t, e);
}
function za(t, e) {
  return t.map((i) => ({
    key: i.path ?? i.name,
    icon: i.icon,
    label: i.children && i.children.length > 0 ? en(i, [], e) : Zt(i, [], e)
  }));
}
function nr(t, e) {
  let i = -1;
  t.path && (e === t.path || t.path !== "/" && e.startsWith(t.path + "/")) && (i = t.path.length);
  for (const r of t.children ?? [])
    i = Math.max(i, nr(r, e));
  return i;
}
function rr(t, e) {
  let i, r = -1;
  for (const a of t) {
    const o = nr(a, e);
    o > r && (i = a, r = o);
  }
  return r >= 0 ? i : void 0;
}
function Va(t, e, i) {
  const r = rr(t, e);
  return !(r != null && r.children) || r.children.length === 0 ? [] : r.children.map((a) => tn(a, [r.name], i));
}
function ir(t) {
  if (t.children && t.children.length > 0)
    for (const e of t.children) {
      const i = ir(e);
      if (i) return i;
    }
  return t.path;
}
const { Sider: Ba } = Ue, at = 40, ar = 4, _a = ce(({ token: t, css: e }, { collapsedWidth: i }) => ({
  collapsedPopup: e`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(i - at) / 2 + ar}px;
      }
    `,
  headerItems: e`
      margin-right: 20px;
      display: flex;
      align-items: center;
      height: 46.08px;
      line-height: 46.08px;
    `,
  searchWrap: e`
      flex: 1;
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 16px;
    `,
  compactHeader: e`
      height: 46.08px !important;
      line-height: 46.08px !important;
      background: color-mix(in srgb, ${t.colorBgContainer} 72%, transparent) !important;
      backdrop-filter: blur(16px) saturate(1.4);
      -webkit-backdrop-filter: blur(16px) saturate(1.4);
      border-block-end: 1px solid ${t.colorBorderSecondary};
      .header-item {
        height: 46.08px;
        display: inline-flex;
        align-items: center;
      }
      .header-item > span {
        padding: 6px 8px;
      }
    `,
  workspaceShell: e`
      background: ${t.colorBgLayout};
      .ai-sidebar-docked {
        height: calc(100% - 16px) !important;
        margin: 8px 8px 8px 0;
        overflow: hidden;
        background: ${t.colorBgContainer};
        border: 1px solid ${t.colorBorderSecondary};
        border-radius: 12px;
      }
    `,
  workspaceContent: e`
      position: relative;
      height: calc(100% - 16px);
      margin: 8px 8px 8px 0;
      overflow: hidden;
      background: ${t.colorBgContainer};
      border: 1px solid ${t.colorBorderSecondary};
      border-radius: 12px;
      .site-header {
        position: absolute;
        inset-inline: 0;
        top: 0;
        z-index: 3;
      }
      .site-content {
        padding-top: 46.08px;
      }
    `,
  menuSider: e`
      height: calc(100% - 16px) !important;
      margin: 8px;
      overflow: hidden;
      border: 1px solid transparent;
      border-radius: 12px;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        overflow: hidden;
        border-radius: 12px;
      }
    `,
  siderLight: e`
      background: ${t.colorBgContainer} !important;
      border-color: ${t.colorBorderSecondary};
      color: ${t.colorText};
    `,
  siderDark: e`
      color: ${Bt.text};
    `,
  menuToggleButton: e`
      &&{
        font-size: 16px;
        width: 46.08px;
        height: 46.08px;
        border-radius: 0px;
      }
    `,
  menuPane: e`
      position: relative;
      flex: 1 1 0%;
      min-height: 0;
      display: flex;
      flex-direction: column;
    `,
  layoutLogo: e`
      padding: 8px;
      display: flex;
    `,
  layoutLogoContainer: e`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    `,
  layoutLogoBrand: e`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-width: 0;
      padding-inline: 8px;
      box-sizing: border-box;
    `,
  layoutLogoName: e`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      ${Zn(t.fontSizeLG + 2)}
      color: ${dt.onLight};
    `,
  layoutLogoNameDark: e`
      && {
        color: ${dt.onDark};
      }
    `,
  layoutLogoImage: e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,
  orgSwitcher: e`
      padding: 4px 12px 8px;
      .org-switcher {
        display: flex;
        align-items: center;
        max-width: 100%;
      }
      .org-switcher > span:not(.anticon) {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  orgSwitcherCollapsed: e`
      padding-inline: 0;
      text-align: center;
      /* Hide the organization name; keep the team icon. */
      .org-switcher > span:not(.anticon) {
        display: none;
      }
    `,
  menu: e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      padding: 4px 0 8px;
      border-inline-end: none !important;
      .ant-menu-item,
      .ant-menu-submenu-title {
        margin-inline: 8px !important;
        width: calc(100% - 16px) !important;
        border-radius: ${t.borderRadius}px;
      }
      .ant-menu-submenu-title {
        position: relative;
        font-size: 12px;
        height: 32px;
        line-height: 32px;
        padding-inline-end: 28px !important;
      }
      .ant-menu-sub.ant-menu-inline {
        position: relative;
        background: transparent !important;
      }
      /* A thin bar marks section children apart from first-level items. */
      .ant-menu-sub.ant-menu-inline::before {
        content: '';
        display: block;
        position: absolute;
        z-index: 1;
        inset-block: 4px;
        inset-inline-start: 8px;
        width: 2px;
        border-radius: 1px;
        background: color-mix(in srgb, currentColor 16%, transparent);
      }
      .ant-menu-sub.ant-menu-inline .ant-menu-item {
        padding-inline-start: 24px !important;
      }
    `,
  menuLight: e`
      background: transparent;
      .ant-menu-submenu-title {
        color: ${t.colorTextSecondary};
      }
    `,
  menuCollapsed: e`
      && .ant-menu-submenu-title,
      && .ant-menu-item {
        display: flex !important;
        align-items: center;
        justify-content: center;
        width: ${at}px !important;
        height: ${at}px !important;
        margin-inline: auto !important;
        padding-inline: 0 !important;
      }
      && .ant-menu-submenu-title .ant-menu-item-icon,
      && .ant-menu-submenu-title .anticon,
      && .ant-menu-item .ant-menu-item-icon,
      && .ant-menu-item .anticon {
        margin-inline: 0 !important;
      }
      && .ant-menu-title-content,
      && .ant-menu-submenu-arrow,
      && .section-chevron {
        display: none !important;
      }
    `,
  userBar: e`
      margin-top: auto;
      padding: 12px;
      border-block-start: 1px solid color-mix(in srgb, currentColor 7%, transparent);
    `,
  userBarCollapsed: e`
      padding-inline: 8px;
    `,
  userMenu: e`
      min-width: 168px;
    `,
  userTrigger: e`
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      cursor: pointer;
      color: inherit;
      background: transparent;
      border: none;
      padding: 0;
      text-align: start;
    `,
  userTriggerCollapsed: e`
      justify-content: center;
    `,
  userName: e`
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `,
  userArrow: e`
      flex-shrink: 0;
      font-size: 12px;
      opacity: 0.75;
    `,
  sectionChevron: e`
      position: absolute;
      inset-inline-end: 16px;
      top: 50%;
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-top: -4px;
      border-inline-end: 1.5px solid currentColor;
      border-block-end: 1.5px solid currentColor;
      transform: rotate(-45deg);
      transition: transform 0.2s;
    `,
  sectionChevronOpen: e`
      margin-top: -5px;
      transform: rotate(45deg);
    `
}));
function or(t) {
  return t.map((e) => e && ("children" in e && e.children ? {
    ...e,
    children: or(e.children)
  } : "key" in e && typeof e.key == "string" && e.key.startsWith("/") && "label" in e ? {
    ...e,
    label: /* @__PURE__ */ n.jsx(Ve, { to: e.key, children: e.label })
  } : e));
}
const Hs = ({
  ctx: t,
  layoutConfig: e,
  siderWidth: i = 250,
  menuStyle: r,
  siteName: a,
  selectedMenuKeys: o,
  pageClassName: l,
  canUseAIChat: c,
  aiChatProps: u,
  onSiderCollapse: d,
  user: f,
  onLogout: h,
  transformLangConfig: p = (w) => w
}) => {
  var Ne;
  const w = Number(((Ne = e == null ? void 0 : e.siderProps) == null ? void 0 : Ne.collapsedWidth) ?? 80), { styles: x, theme: T } = _a({ collapsedWidth: w }), F = (w - at) / 2 + ar - T.sizePopupArrow / 2 - T.marginXXS, { themeMode: b, setThemeMode: g, isDarkMode: j } = et(), { t: L, i18n: $ } = U("common"), Z = (e == null ? void 0 : e.siderProps) ?? {}, {
    className: S,
    width: I,
    theme: X,
    collapsible: N,
    breakpoint: k = "xxl"
  } = Z, M = { ...Z };
  delete M.className, delete M.width, delete M.theme, delete M.collapsed, delete M.defaultCollapsed, delete M.onCollapse, delete M.collapsible, delete M.breakpoint;
  const {
    className: z,
    theme: B,
    ...re
  } = (e == null ? void 0 : e.menuProps) ?? {}, D = N ?? !0, W = bt({ preset: "workspace", menuStyle: r, isDarkMode: j, siderTheme: X, menuTheme: B }), P = t.collapsed, le = Be(() => Da(t.menuItems), [t.menuItems]), ie = $a(t.menuItems, /* @__PURE__ */ n.jsx(Ai, {})), de = P ? ie.map((A) => A && "children" in A ? { ...A, popupClassName: x.collapsedPopup } : A) : ie, _ = P && Vt.isValidElement(t.organizationSwitcher) ? Vt.cloneElement(t.organizationSwitcher, {
    align: {
      points: ["tl", "tr"],
      offset: [5, 0],
      overflow: { adjustX: !0, adjustY: !0 }
    },
    getPopupContainer: () => document.body
  }) : t.organizationSwitcher, G = e == null ? void 0 : e.logo, ye = e == null ? void 0 : e.footer, Pe = e == null ? void 0 : e.contentWrapper;
  let Re = null;
  if (G !== !1) {
    const A = vt({
      logoConfig: G,
      collapsed: P,
      siteIconUrl: t.siteIconUrl,
      siteName: a,
      theme: j ? "dark" : "light",
      layout: t.preset,
      logoClassName: x.layoutLogoImage,
      brandClassName: x.layoutLogoBrand,
      nameClassName: E(x.layoutLogoName, (j || W.sider === "dark") && x.layoutLogoNameDark),
      showNameWhenExpanded: !0
    });
    Re = /* @__PURE__ */ n.jsx("div", { className: E("logo", x.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: E("layout-logo-container", x.layoutLogoContainer), children: A }) });
  }
  const ke = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(se, { children: D && /* @__PURE__ */ n.jsx(
      V,
      {
        type: "text",
        icon: P ? /* @__PURE__ */ n.jsx(zn, {}) : /* @__PURE__ */ n.jsx(Vn, {}),
        onClick: () => d(!P, "clickTrigger"),
        className: E("layout-menu-toggle", x.menuToggleButton)
      }
    ) }),
    /* @__PURE__ */ n.jsx("div", { className: x.searchWrap, children: t.search }),
    /* @__PURE__ */ n.jsx("div", { className: E("header-items", x.headerItems), children: t.headerItems })
  ] }), me = ye !== !1 ? ye === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    a
  ] }) : ye : void 0, te = (f == null ? void 0 : f.full_name) || (f == null ? void 0 : f.username), fe = [
    {
      key: "profile",
      label: /* @__PURE__ */ n.jsx(Ve, { to: "/profile", children: L("profile") })
    },
    ...f != null && f.disable_change_password ? [] : [{
      key: "change-password",
      label: /* @__PURE__ */ n.jsx(Ve, { to: "/profile#password", children: L("changePassword") })
    }],
    {
      key: "theme",
      label: L("theme", { defaultValue: "Theme" }),
      children: [
        { key: "theme-light", icon: /* @__PURE__ */ n.jsx(Dt, {}), label: L("light", { defaultValue: "Light Mode" }) },
        { key: "theme-dark", icon: /* @__PURE__ */ n.jsx(zt, {}), label: L("dark", { defaultValue: "Dark Mode" }) }
      ]
    },
    {
      key: "language",
      label: L("languageLabel", { defaultValue: "Language" }),
      children: p(qn).map((A) => ({
        key: `lang-${A.lang}`,
        label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": (A == null ? void 0 : A.label) || "en-US", style: { marginRight: 8 }, children: (A == null ? void 0 : A.icon) || "🌐" }),
          (A == null ? void 0 : A.label) || "en-US"
        ] })
      }))
    },
    {
      key: "logout",
      label: L("logout")
    }
  ], Se = ({ key: A }) => {
    if (A === "theme-light" || A === "theme-dark") {
      g(A === "theme-light" ? "light" : "dark");
      return;
    }
    if (A.startsWith("lang-")) {
      $.changeLanguage(A.slice(5));
      return;
    }
    A === "logout" && h();
  };
  return /* @__PURE__ */ n.jsxs(jt, { pageClassName: l, className: x.workspaceShell, canUseAIChat: c, aiChatProps: u, children: [
    /* @__PURE__ */ n.jsxs(
      Ba,
      {
        ...M,
        width: I ?? i,
        breakpoint: k,
        collapsible: D,
        collapsed: P,
        onCollapse: d,
        trigger: null,
        className: E(x.menuSider, W.sider === "dark" ? x.siderDark : x.siderLight, "layout-menu-sider", S),
        theme: W.sider,
        children: [
          P && /* @__PURE__ */ n.jsx("style", { children: `
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${F}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${F}px; }
          ` }),
          Re,
          t.organizationSwitcher != null && /* @__PURE__ */ n.jsx("div", { className: E(x.orgSwitcher, { [x.orgSwitcherCollapsed]: P }), children: _ }),
          /* @__PURE__ */ n.jsx("div", { className: x.menuPane, children: /* @__PURE__ */ n.jsx(
            Ye,
            {
              defaultSelectedKeys: ["1"],
              defaultOpenKeys: P ? [] : le,
              mode: "inline",
              inlineCollapsed: P,
              expandIcon: ({ isOpen: A }) => /* @__PURE__ */ n.jsx("span", { className: E("section-chevron", x.sectionChevron, { [x.sectionChevronOpen]: A }) }),
              ...re,
              className: E("layout-menu", x.menu, { [x.menuLight]: W.siderMenu === "light", [x.menuCollapsed]: P }, z),
              theme: W.siderMenu,
              selectedKeys: [o],
              items: or(de)
            },
            P ? "collapsed" : "expanded"
          ) }),
          /* @__PURE__ */ n.jsx("div", { className: E(x.userBar, { [x.userBarCollapsed]: P }), children: /* @__PURE__ */ n.jsx(
            gt,
            {
              trigger: ["click"],
              align: {
                points: ["bl", "br"],
                offset: [P ? 13 : 20, 0],
                overflow: { adjustX: !0, adjustY: !0 }
              },
              getPopupContainer: () => document.body,
              menu: {
                items: fe,
                className: x.userMenu,
                inlineCollapsed: !1,
                selectedKeys: [
                  b === "dark" ? "theme-dark" : "theme-light",
                  `lang-${$.language}`
                ],
                onClick: Se
              },
              children: /* @__PURE__ */ n.jsxs(
                "button",
                {
                  type: "button",
                  className: E(x.userTrigger, { [x.userTriggerCollapsed]: P }),
                  children: [
                    f != null && f.avatar ? /* @__PURE__ */ n.jsx(yn, { src: f.avatar, size: "small" }) : /* @__PURE__ */ n.jsx(yn, { icon: /* @__PURE__ */ n.jsx(Bn, {}), size: "small" }),
                    !P && /* @__PURE__ */ n.jsx("span", { className: x.userName, children: te }),
                    !P && /* @__PURE__ */ n.jsx(Fi, { className: x.userArrow })
                  ]
                }
              )
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      wt,
      {
        className: x.workspaceContent,
        header: ke,
        headerClassName: x.compactHeader,
        content: t.content,
        footer: me,
        contentWrapper: Pe
      }
    )
  ] });
}, Oa = ce(({ token: t, css: e }) => ({
  headerBar: e`
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      height: 100%;
    `,
  headerItems: e`
      margin-right: 20px;
      flex-shrink: 0;
    `,
  searchWrap: e`
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 12px;
      flex-shrink: 0;
    `,
  layoutLogo: e`
      padding: 0 16px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    `,
  layoutLogoContainer: e`
      display: flex;
      align-items: center;
      justify-content: center;
    `,
  layoutLogoImage: e`
      height: 32px;
      width: 32px;
    `,
  menuWrapper: e`
      flex: 1 1 auto;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      display: flex;
      align-items: center;
    `,
  menu: e`
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 100%;
      border-bottom: none !important;
      background: transparent;
      line-height: 64px;
      color: ${t.colorText};
    `
}));
function sr(t) {
  return t.map((e) => e && ("children" in e && e.children ? {
    ...e,
    children: sr(e.children)
  } : "key" in e && typeof e.key == "string" && e.key.startsWith("/") && "label" in e ? {
    ...e,
    label: /* @__PURE__ */ n.jsx(Ve, { to: e.key, children: e.label })
  } : e));
}
const Ks = ({
  ctx: t,
  layoutConfig: e,
  menuStyle: i,
  siteName: r,
  selectedMenuKeys: a,
  pageClassName: o,
  canUseAIChat: l,
  aiChatProps: c
}) => {
  const { isDarkMode: u } = et(), { styles: d } = Oa(), { styles: f } = Qn(), {
    className: h,
    theme: p,
    ...w
  } = (e == null ? void 0 : e.menuProps) ?? {}, x = bt({ preset: "topnav", menuStyle: i, isDarkMode: u, menuTheme: p }), T = e == null ? void 0 : e.logo, F = e == null ? void 0 : e.footer, b = e == null ? void 0 : e.contentWrapper;
  let g = null;
  if (T !== !1) {
    const $ = vt({
      logoConfig: T,
      collapsed: !1,
      siteIconUrl: t.siteIconUrl,
      siteName: r,
      theme: u ? "dark" : "light",
      layout: t.preset,
      logoClassName: d.layoutLogoImage
    });
    g = /* @__PURE__ */ n.jsx("div", { className: E("logo", d.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: E("layout-logo-container", d.layoutLogoContainer), children: $ }) });
  }
  const j = /* @__PURE__ */ n.jsxs("div", { className: d.headerBar, children: [
    g,
    /* @__PURE__ */ n.jsx("div", { className: d.menuWrapper, children: /* @__PURE__ */ n.jsx(
      Ye,
      {
        defaultSelectedKeys: ["1"],
        mode: "horizontal",
        ...w,
        className: E("layout-menu", d.menu, h),
        theme: x.header,
        selectedKeys: [a],
        items: sr(t.menuItems)
      }
    ) }),
    /* @__PURE__ */ n.jsx("div", { className: d.searchWrap, children: t.search }),
    /* @__PURE__ */ n.jsx("div", { className: E("header-items", d.headerItems), children: t.headerItems })
  ] }), L = F !== !1 ? F === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    r
  ] }) : F : void 0;
  return /* @__PURE__ */ n.jsx(jt, { pageClassName: o, canUseAIChat: l, aiChatProps: c, children: /* @__PURE__ */ n.jsx(
    wt,
    {
      header: j,
      headerClassName: E({ [f.headerDark]: x.header === "dark" }),
      content: t.content,
      footer: L,
      contentWrapper: b
    }
  ) });
}, { Header: Ua, Sider: Wa } = Ue, Ha = ce(({ token: t, css: e }) => ({
  mixFrame: e`
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
      height: 100%;
    `,
  mixHeader: e`
      padding: 0;
      display: flex;
      align-items: center;
      flex-shrink: 0;
      overflow: hidden;
      background-color: ${t.colorBgContainer};
      border-block-end: 1px solid ${t.colorBorderSecondary};
    `,
  mixBody: e`
      display: flex;
      flex-direction: row;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    `,
  headerBar: e`
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      height: 100%;
    `,
  headerItems: e`
      margin-right: 20px;
      flex-shrink: 0;
    `,
  searchWrap: e`
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 12px;
      flex-shrink: 0;
    `,
  layoutLogo: e`
      padding: 0 16px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    `,
  layoutLogoContainer: e`
      display: flex;
      align-items: center;
      justify-content: center;
    `,
  layoutLogoImage: e`
      height: 32px;
      width: 32px;
    `,
  menuWrapper: e`
      flex: 1 1 auto;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      display: flex;
      align-items: center;
    `,
  headerMenu: e`
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 100%;
      border-bottom: none !important;
      background: transparent;
      line-height: 64px;
      color: ${t.colorText};
    `,
  mixPageColumn: e`
      .site-content {
        margin-inline: 0;
      }
    `,
  menuSider: e`
      height: 100%;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
    `,
  siderLight: e`
      background: ${t.colorBgContainer} !important;
      border-inline-end: 1px solid ${t.colorBorderSecondary};
      .ant-layout-sider-trigger {
        border-inline-end: 1px solid ${t.colorBorderSecondary};
        box-sizing: border-box;
      }
    `,
  siderMenu: e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      border-inline-end: none !important;
    `,
  siderMenuLight: e`
      background: transparent;
    `
}));
function lr(t) {
  return t.map((e) => e && ("children" in e && e.children ? {
    ...e,
    children: lr(e.children)
  } : "key" in e && typeof e.key == "string" && e.key.startsWith("/") && "label" in e ? {
    ...e,
    label: /* @__PURE__ */ n.jsx(Ve, { to: e.key, children: e.label })
  } : e));
}
function cr(t) {
  return t.flatMap((e) => !e || !("children" in e) || !e.children ? [] : [..."key" in e && e.key != null ? [String(e.key)] : [], ...cr(e.children)]);
}
const qs = ({
  ctx: t,
  layoutConfig: e,
  siderWidth: i = 250,
  menuStyle: r,
  siteName: a,
  selectedMenuKeys: o,
  pageClassName: l,
  canUseAIChat: c,
  aiChatProps: u,
  onSiderCollapse: d,
  menuRoutes: f
}) => {
  const { isDarkMode: h } = et(), { styles: p } = Ha(), { styles: w } = Qn(), { t: x } = U(), T = Jr(), F = Ht(), b = (e == null ? void 0 : e.siderProps) ?? {}, {
    className: g,
    width: j,
    theme: L,
    collapsible: $,
    breakpoint: Z = "xxl"
  } = b, S = { ...b };
  delete S.className, delete S.width, delete S.theme, delete S.collapsed, delete S.defaultCollapsed, delete S.onCollapse, delete S.collapsible, delete S.breakpoint;
  const {
    className: I,
    theme: X,
    ...N
  } = (e == null ? void 0 : e.menuProps) ?? {}, k = $ ?? !0, M = bt({ preset: "mix", menuStyle: r, isDarkMode: h, siderTheme: L, menuTheme: X }), z = t.collapsed, B = za(f, x), re = Va(f, T.pathname, x), D = re.length > 0, W = rr(f, T.pathname), P = W ? W.path ?? W.name : void 0, le = R(!1), ie = R(!D);
  D && ie.current && (le.current = !0), ie.current = !D, ee(() => {
    le.current = !1;
  }, [D]);
  const de = (me, te) => {
    if (le.current && te === "responsive") {
      le.current = !1, me && d(me, te);
      return;
    }
    d(me, te);
  }, _ = e == null ? void 0 : e.logo, G = e == null ? void 0 : e.footer, ye = e == null ? void 0 : e.contentWrapper;
  let Pe = null;
  if (_ !== !1) {
    const me = vt({
      logoConfig: _,
      collapsed: D ? z : !1,
      siteIconUrl: t.siteIconUrl,
      siteName: a,
      theme: h ? "dark" : "light",
      layout: t.preset,
      logoClassName: p.layoutLogoImage
    });
    Pe = /* @__PURE__ */ n.jsx("div", { className: E("logo", p.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: E("layout-logo-container", p.layoutLogoContainer), children: me }) });
  }
  const Re = /* @__PURE__ */ n.jsxs("div", { className: p.headerBar, children: [
    Pe,
    /* @__PURE__ */ n.jsx("div", { className: p.menuWrapper, children: /* @__PURE__ */ n.jsx(
      Ye,
      {
        defaultSelectedKeys: ["1"],
        mode: "horizontal",
        ...N,
        className: E("layout-menu", p.headerMenu, I),
        theme: M.header,
        selectedKeys: P ? [P] : [],
        items: B,
        onClick: ({ key: me }) => {
          const te = f.find((Se) => (Se.path ?? Se.name) === String(me));
          if (!te) return;
          const fe = ir(te);
          fe && F(fe);
        }
      }
    ) }),
    /* @__PURE__ */ n.jsx("div", { className: p.searchWrap, children: t.search }),
    /* @__PURE__ */ n.jsx("div", { className: E("header-items", p.headerItems), children: t.headerItems })
  ] }), ke = G !== !1 ? G === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    a
  ] }) : G : void 0;
  return /* @__PURE__ */ n.jsx(jt, { pageClassName: l, canUseAIChat: c, aiChatProps: u, children: /* @__PURE__ */ n.jsxs("div", { className: p.mixFrame, children: [
    /* @__PURE__ */ n.jsx(Ua, { className: E("site-header", p.mixHeader, { [w.headerDark]: M.header === "dark" }), children: Re }),
    /* @__PURE__ */ n.jsxs("div", { className: p.mixBody, children: [
      D && /* @__PURE__ */ n.jsx(
        Wa,
        {
          ...S,
          width: j ?? i,
          breakpoint: Z,
          collapsible: k,
          collapsed: z,
          onCollapse: de,
          className: E(p.menuSider, { [p.siderLight]: M.sider === "light" }, "layout-menu-sider", g),
          theme: M.sider,
          children: /* @__PURE__ */ n.jsx(
            Ye,
            {
              defaultOpenKeys: cr(re),
              defaultSelectedKeys: ["1"],
              mode: "inline",
              inlineCollapsed: z,
              ...N,
              className: E("layout-menu", p.siderMenu, { [p.siderMenuLight]: M.siderMenu === "light" }, I),
              theme: M.siderMenu,
              selectedKeys: [o],
              items: lr(re)
            }
          )
        }
      ),
      /* @__PURE__ */ n.jsx(
        wt,
        {
          className: p.mixPageColumn,
          content: t.content,
          footer: ke,
          contentWrapper: ye
        }
      )
    ] })
  ] }) });
}, Ka = ["classic", "workspace", "topnav", "mix"];
function Js(t) {
  return t && Ka.includes(t) ? t : "classic";
}
const qa = [
  "navigation",
  "organization",
  "inbox",
  "tasks",
  "user",
  "language",
  "theme"
];
function Ys(t) {
  return t === "workspace" ? ["inbox", "tasks"] : qa;
}
const Ja = ce(({ token: t, css: e }) => ({
  trigger: e`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 220px;
    max-width: 420px;
    width: 36%;
    height: 32px;
    padding: 0 10px;
    border: 1px solid ${t.colorBorder};
    border-radius: ${t.borderRadius}px;
    background: ${t.colorBgContainer};
    color: ${t.colorTextTertiary};
    cursor: pointer;
    user-select: none;
  `,
  compact: e`
    min-width: 160px;
    width: 220px;
    max-width: 240px;
  `,
  placeholder: e`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: start;
  `,
  shortcut: e`
    font-size: 12px;
    color: ${t.colorTextQuaternary};
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: 4px;
    padding: 0 6px;
    line-height: 20px;
  `
})), Gs = ({ compact: t }) => {
  const { styles: e } = Ja(), { t: i } = U("search"), { openPalette: r } = Hn();
  return /* @__PURE__ */ n.jsxs(
    "button",
    {
      type: "button",
      className: E("header-search-trigger", e.trigger, t && e.compact),
      onClick: r,
      children: [
        /* @__PURE__ */ n.jsx(yt, {}),
        /* @__PURE__ */ n.jsx("span", { className: e.placeholder, children: i("placeholder") }),
        /* @__PURE__ */ n.jsx("span", { className: e.shortcut, children: ra() })
      ]
    }
  );
}, Ya = Ci, dr = (t) => Ya[t], Xs = ({ iconName: t }) => {
  if (!t)
    return null;
  const e = dr(t);
  return e ? /* @__PURE__ */ n.jsx(Xt, { fallback: null, children: /* @__PURE__ */ n.jsx(e, {}) }) : null;
}, Ga = ce(({ token: t, css: e }) => ({
  mask: e`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1100;
    display: flex;
    justify-content: center;
    padding-top: 12vh;
  `,
  panel: e`
    width: min(640px, calc(100vw - 32px));
    max-height: 70vh;
    background: ${t.colorBgElevated};
    border-radius: ${t.borderRadiusLG}px;
    box-shadow: ${t.boxShadowSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  `,
  inputWrap: e`
    padding: 12px 12px 8px;
    border-bottom: 1px solid ${t.colorBorderSecondary};
  `,
  notice: e`
    padding: 8px 16px;
    color: ${t.colorWarning};
    font-size: 12px;
  `,
  list: e`
    overflow: auto;
    padding: 8px 0;
    flex: 1;
  `,
  group: e`
    padding: 8px 16px 4px;
    color: ${t.colorTextTertiary};
    font-size: 12px;
  `,
  row: e`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    cursor: pointer;
  `,
  rowActive: e`
    background: ${t.controlItemBgActive};
  `,
  icon: e`
    color: ${t.colorTextSecondary};
    font-size: 16px;
  `,
  body: e`
    flex: 1;
    min-width: 0;
  `,
  title: e`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  subtitle: e`
    color: ${t.colorTextTertiary};
    font-size: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,
  tags: e`
    display: flex;
    gap: 4px;
    flex-shrink: 0;
  `,
  footer: e`
    display: flex;
    gap: 16px;
    padding: 8px 16px;
    border-top: 1px solid ${t.colorBorderSecondary};
    color: ${t.colorTextTertiary};
    font-size: 12px;
  `
}));
function Xa({ hit: t }) {
  const e = t.icon ? dr(t.icon) : void 0;
  if (e) {
    const i = e;
    return /* @__PURE__ */ n.jsx(i, {});
  }
  switch (t.icon || t.type) {
    case "user":
      return /* @__PURE__ */ n.jsx(Bn, {});
    case "role":
      return /* @__PURE__ */ n.jsx(Dn, {});
    case "service_account":
      return /* @__PURE__ */ n.jsx(Ri, {});
    case "task":
      return /* @__PURE__ */ n.jsx(Pi, {});
    case "page":
      return /* @__PURE__ */ n.jsx(Ei, {});
    default:
      return /* @__PURE__ */ n.jsx(yt, {});
  }
}
const Qs = () => {
  const { styles: t } = Ga(), { t: e } = U("search"), {
    open: i,
    query: r,
    hits: a,
    activeIndex: o,
    loading: l,
    remoteFailed: c,
    partialFailed: u,
    closePalette: d,
    setQuery: f,
    setActiveIndex: h,
    moveActive: p,
    activateHit: w
  } = Hn(), x = R(null);
  ee(() => {
    if (!i) return;
    const b = window.setTimeout(() => {
      var g;
      return (g = x.current) == null ? void 0 : g.focus();
    }, 0);
    return () => window.clearTimeout(b);
  }, [i]), ee(() => {
    if (!i) return;
    const b = (g) => {
      g.key === "Escape" ? (g.preventDefault(), d()) : g.key === "ArrowDown" ? (g.preventDefault(), p(1)) : g.key === "ArrowUp" ? (g.preventDefault(), p(-1)) : g.key === "Enter" && (g.preventDefault(), w());
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [i, d, p, w]);
  const T = Be(() => {
    const b = [], g = /* @__PURE__ */ new Map();
    for (const j of a)
      g.has(j.group) || (g.set(j.group, []), b.push(j.group)), g.get(j.group).push(j);
    return b.map((j) => ({ group: j, hits: g.get(j) }));
  }, [a]);
  if (!i) return null;
  let F = -1;
  return Wn(
    /* @__PURE__ */ n.jsx("div", { className: t.mask, onClick: d, role: "presentation", children: /* @__PURE__ */ n.jsxs("div", { className: t.panel, onClick: (b) => b.stopPropagation(), role: "dialog", "aria-modal": "true", children: [
      /* @__PURE__ */ n.jsx("div", { className: t.inputWrap, children: /* @__PURE__ */ n.jsx(
        ne,
        {
          ref: x,
          value: r,
          onChange: (b) => f(b.target.value),
          prefix: /* @__PURE__ */ n.jsx(yt, {}),
          placeholder: e("placeholder"),
          allowClear: !0
        }
      ) }),
      c && /* @__PURE__ */ n.jsx("div", { className: t.notice, children: e("remoteFailed") }),
      u && /* @__PURE__ */ n.jsx("div", { className: t.notice, children: e("partialFailed") }),
      l && /* @__PURE__ */ n.jsx("div", { className: t.notice, children: e("loading") }),
      /* @__PURE__ */ n.jsx("div", { className: t.list, children: a.length === 0 && !l ? /* @__PURE__ */ n.jsx(st, { image: st.PRESENTED_IMAGE_SIMPLE, description: e("empty") }) : T.map(({ group: b, hits: g }) => /* @__PURE__ */ n.jsxs("div", { children: [
        /* @__PURE__ */ n.jsx("div", { className: t.group, children: e(`group.${b}`, { defaultValue: b }) }),
        g.map((j) => {
          F += 1;
          const L = F;
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: E(t.row, L === o && t.rowActive),
              onMouseEnter: () => h(L),
              onClick: () => w(j),
              children: [
                /* @__PURE__ */ n.jsx("span", { className: t.icon, children: /* @__PURE__ */ n.jsx(Xa, { hit: j }) }),
                /* @__PURE__ */ n.jsxs("div", { className: t.body, children: [
                  /* @__PURE__ */ n.jsx("div", { className: t.title, children: j.title }),
                  j.subtitle ? /* @__PURE__ */ n.jsx("div", { className: t.subtitle, children: j.subtitle }) : null
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: t.tags, children: (j.tags ?? []).map(($) => /* @__PURE__ */ n.jsx(xe, { children: e(`tag.${$}`, { defaultValue: $ }) }, $)) })
              ]
            },
            `${j.provider}:${j.id}`
          );
        })
      ] }, b)) }),
      /* @__PURE__ */ n.jsxs("div", { className: t.footer, children: [
        /* @__PURE__ */ n.jsxs("span", { children: [
          "↑↓ ",
          e("hintMove")
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          "Enter ",
          e("hintOpen")
        ] }),
        /* @__PURE__ */ n.jsxs("span", { children: [
          "Esc ",
          e("hintClose")
        ] })
      ] })
    ] }) }),
    document.body
  );
}, ur = ({
  permission: t,
  permissions: e = [],
  checkAll: i = !1,
  fallback: r = null,
  children: a
}) => {
  const { hasPermission: o, hasAnyPermission: l, hasAllPermissions: c, isAdmin: u, loading: d } = qt();
  return d ? null : u ? /* @__PURE__ */ n.jsx(n.Fragment, { children: a }) : t ? o(t) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: a }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: r }) : e.length > 0 ? (i ? c(e) : l(e)) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: a }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: r }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: a });
}, Zs = ({
  fallback: t = null,
  children: e
}) => {
  const { isAdmin: i, loading: r } = qt();
  return r ? null : i ? /* @__PURE__ */ n.jsx(n.Fragment, { children: e }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: t });
}, jn = (t) => {
  const [e, i] = C(!1), { permission: r, icon: a, tooltip: o, onClick: l, confirm: c, label: u, ...d } = t, f = !!d.disabled, [h, p] = C(!1), w = l ? async () => {
    i(!0);
    try {
      await l();
    } finally {
      i(!1), p(!1);
    }
  } : void 0;
  let x = /* @__PURE__ */ n.jsx(
    V,
    {
      type: "link",
      size: "small",
      loading: e,
      icon: a,
      onClick: c && !f ? void 0 : w,
      ...d,
      children: u && /* @__PURE__ */ n.jsx("span", { style: { position: "inherit", top: "-2px" }, children: u })
    }
  );
  if (c && !f) {
    const T = async () => {
      c.onConfirm ? await c.onConfirm() : w && await w();
    };
    x = /* @__PURE__ */ n.jsx(
      Yt,
      {
        title: c.title,
        description: c.description,
        onConfirm: T,
        okText: c.okText,
        cancelText: c.cancelText,
        children: x
      }
    );
  }
  return o && (x = f ? /* @__PURE__ */ n.jsx(Je, { title: o, open: h, onOpenChange: p, children: /* @__PURE__ */ n.jsx("span", { style: { display: "inline-block", cursor: "not-allowed" }, children: x }) }) : /* @__PURE__ */ n.jsx(Je, { title: o, open: h, onOpenChange: p, children: x })), r && (x = /* @__PURE__ */ n.jsx(ur, { permission: r, children: x })), x;
}, el = ({ actions: t, maxVisibleItems: e }) => {
  const { modal: i } = Te.useApp(), r = t.filter((c) => !c.hidden);
  if (!e || r.length <= e)
    return /* @__PURE__ */ n.jsx(n.Fragment, { children: r.map(({ key: c, ...u }) => /* @__PURE__ */ n.jsx(jn, { ...u }, c)) });
  const a = r.slice(0, e - 1), l = r.slice(e - 1).map((c) => {
    const { key: u, label: d, icon: f, permission: h, onClick: p, confirm: w, disabled: x, tooltip: T } = c, b = {
      key: u,
      label: d,
      icon: f,
      disabled: x,
      onClick: async () => {
        w ? i.confirm({
          title: w.title,
          content: w.description,
          onOk: w.onConfirm || p,
          okText: w.okText,
          cancelText: w.cancelText
        }) : p && await p();
      }
    };
    return h ? {
      ...b,
      label: /* @__PURE__ */ n.jsx(ur, { permission: h, children: /* @__PURE__ */ n.jsx("span", { children: d ?? T }) })
    } : b;
  });
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    a.map(({ key: c, ...u }) => /* @__PURE__ */ n.jsx(jn, { ...u }, c)),
    /* @__PURE__ */ n.jsx(gt, { menu: { items: l }, trigger: ["click"], children: /* @__PURE__ */ n.jsx(V, { type: "text", size: "small", icon: /* @__PURE__ */ n.jsx($i, {}) }) })
  ] });
}, tl = ({ onChange: t }) => {
  const [e, i] = C(""), [r, a] = C("");
  return /* @__PURE__ */ n.jsxs(se.Compact, { children: [
    /* @__PURE__ */ n.jsx(ne, { style: { width: "calc(100% - 80px)" }, value: e, onChange: (o) => i(o.target.value) }),
    /* @__PURE__ */ n.jsx(ne, { style: { width: "40px" }, readOnly: !0, value: "=", tabIndex: -1 }),
    /* @__PURE__ */ n.jsx(ne, { style: { width: "calc(100% - 80px)" }, value: r, onChange: (o) => a(o.target.value) }),
    /* @__PURE__ */ n.jsx(V, { type: "primary", icon: /* @__PURE__ */ n.jsx(Di, {}), onClick: () => {
      t(e, r);
    } })
  ] });
}, Qa = ({ request: t, tableRef: e, ...i }, r) => {
  const [a, o] = C({
    current: 1,
    pageSize: 10
  }), [l, c] = C(0), { data: u, loading: d, refresh: f } = pe(async () => {
    const h = await t({
      current: a.current,
      page_size: a.pageSize
    });
    return c(h.total), h.data;
  }, {
    refreshDeps: [a]
  });
  return Zi(r, () => ({
    reload: () => {
      f();
    }
  })), /* @__PURE__ */ n.jsx(
    Gt,
    {
      rowKey: "id",
      loading: d,
      dataSource: u ?? [],
      pagination: {
        ...a,
        total: l,
        onChange: (h, p) => {
          o({ current: h, pageSize: p });
        }
      },
      ...i,
      ref: e
    }
  );
}, nl = ({ actionRef: t, ...e }) => {
  const [i, r] = C();
  return ee(() => {
    r(Qi(Qa));
  }, []), i ? /* @__PURE__ */ n.jsx(i, { ...e, ref: t }) : null;
}, Za = Un(() => import("./json-schema-config-form.js").then((t) => ({
  default: t.JsonSchemaConfigForm
}))), eo = Un(() => import("./json-schema-config-form.js").then((t) => ({
  default: t.JsonSchemaConfigFormItem
})));
function rl(t) {
  return /* @__PURE__ */ n.jsx(Xt, { fallback: /* @__PURE__ */ n.jsx(ct, { style: { minHeight: "200px", height: "calc(100vh - 800px)" } }), children: /* @__PURE__ */ n.jsx(Za, { ...t }) });
}
function il(t) {
  return /* @__PURE__ */ n.jsx(Xt, { fallback: /* @__PURE__ */ n.jsx(ct, { style: { minHeight: "200px", height: "calc(100vh - 800px)" } }), children: /* @__PURE__ */ n.jsx(eo, { ...t }) });
}
const al = ({ className: t, onSuccess: e, token: i }) => {
  const { message: r } = Te.useApp(), { t: a } = U("authorization"), { t: o } = U("common"), [l] = H.useForm(), { run: c, loading: u } = pe(async (d) => Y.authorization.changePassword(d, i ? { headers: { Authorization: `Bearer ${i}` } } : {}), {
    manual: !0,
    onSuccess: () => {
      r.success(a("user.passwordChanged")), l.resetFields(), e == null || e();
    },
    onError: (d) => {
      if (d instanceof Kn) {
        const f = d.code ?? "normal";
        r.error(a(`user.passwordChangeFailed.${f}`, { error: d.message, defaultValue: "Password change failed: {{error}}" }));
      } else
        r.error(a("user.passwordChangeFailed.normal", { error: d.message, defaultValue: "Password change failed: {{error}}" }));
      console.error("Failed to change password:", d);
    }
  });
  return /* @__PURE__ */ n.jsxs(
    H,
    {
      form: l,
      layout: "vertical",
      onFinish: c,
      style: { maxWidth: 500, margin: "0 auto" },
      className: E("profile-password", t),
      children: [
        /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "old_password",
            label: a("user.oldPassword"),
            rules: [{ required: !0, message: a("validation.oldPasswordRequired") }],
            className: E("profile-password-item", "profile-password-item-old-password"),
            children: /* @__PURE__ */ n.jsx(ne.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "new_password",
            label: a("user.newPassword"),
            rules: [
              { required: !0, message: a("validation.newPasswordRequired") },
              { min: 8, message: a("validation.passwordMinLength") }
            ],
            className: E("profile-password-item", "profile-password-item-new-password"),
            children: /* @__PURE__ */ n.jsx(ne.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "confirm_password",
            label: a("user.confirmPassword"),
            className: E("profile-password-item", "profile-password-item-confirm-password"),
            rules: [
              { required: !0, message: a("validation.confirmPasswordRequired") },
              ({ getFieldValue: d }) => ({
                validator(f, h) {
                  return !h || d("new_password") === h ? Promise.resolve() : Promise.reject(new Error(a("validation.passwordMismatch")));
                }
              })
            ],
            children: /* @__PURE__ */ n.jsx(ne.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(H.Item, { className: E("profile-password-item", "profile-password-item-submit"), children: /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", loading: u, children: o("save") }) })
      ]
    }
  );
}, ol = ({ user: t, onSuccess: e }) => {
  const { message: i } = Te.useApp(), { t: r } = U("authorization"), { t: a } = U("common"), [o, l] = C(0), [c, u] = C(!1), [d, f] = C(!0), [h, p] = C(""), [w, x] = C("totp"), [T, F] = C(!1), [b, g] = C("password"), [j, L] = C(""), [$, Z] = C(""), [S, I] = C(""), [X, N] = C(""), [k, M] = C(0);
  ee(() => {
    if (k <= 0) return;
    const _ = setTimeout(() => M((G) => G - 1), 1e3);
    return () => clearTimeout(_);
  }, [k]);
  const { run: z, data: B = { secret: "", qr_code: "", token: void 0 } } = pe(
    () => Y.authorization.enableMfa({ mfa_type: w }),
    {
      manual: !0,
      onSuccess: () => {
        l(1);
      },
      onBefore: () => {
        u(!0);
      },
      onFinally: () => {
        u(!1);
      }
    }
  ), re = async () => {
    if (!h) {
      i.warning(r("mfa.enterVerificationCode"));
      return;
    }
    const _ = {
      code: h,
      mfa_type: w
    };
    "token" in B && (_.token = B.token);
    try {
      u(!0), await Y.authorization.verifyAndActivateMfa(_), i.success(r("mfa.enableSuccess")), l(2), e();
    } catch (G) {
      i.error(r("mfa.verificationFailed")), console.error("Failed to verify MFA:", G);
    } finally {
      u(!1);
    }
  }, D = () => {
    F(!1), g("password"), L(""), Z(""), I(""), N(""), M(0);
  }, { runAsync: W, loading: P } = pe(
    () => Y.authorization.sendDisableMfaCode(),
    { manual: !0 }
  ), le = async () => {
    try {
      const _ = await W();
      N((_ == null ? void 0 : _.token) ?? ""), I(""), M(60), i.success(r("mfa.codeSent", { defaultValue: "Verification code has been sent to your email" }));
    } catch (_) {
      i.error(_ instanceof Error ? _.message : a("operationFailed")), console.error("Failed to send disable-MFA code:", _);
    }
  }, ie = async () => {
    if (b === "email") {
      if (!X) {
        i.warning(r("mfa.sendCodeFirst", { defaultValue: "Please send the verification code first" }));
        return;
      }
      if (!S) {
        i.warning(r("mfa.enterVerificationCode"));
        return;
      }
    } else if (b === "totp") {
      if (!$) {
        i.warning(r("mfa.enterVerificationCode"));
        return;
      }
    } else if (!j) {
      i.warning(r("mfa.enterPassword", { defaultValue: "Enter your password" }));
      return;
    }
    const _ = { password: "", mfa_code: "", email_code: "", email_token: "" };
    b === "email" ? (_.email_code = S, _.email_token = X) : b === "totp" ? _.mfa_code = $ : _.password = j;
    try {
      u(!0), await Y.authorization.disableMfa(_), i.success(r("mfa.disableSuccess")), D(), e();
    } catch (G) {
      i.error(G instanceof Error ? G.message : a("operationFailed")), console.error("Failed to disable MFA:", G), b === "email" && (N(""), I(""), M(0));
    } finally {
      u(!1);
    }
  }, de = () => {
    if (!t) return null;
    if (t.mfa_enabled)
      return /* @__PURE__ */ n.jsx(
        Pt,
        {
          status: "success",
          title: r("mfa.enabled"),
          subTitle: r("mfa.enabledDescription"),
          extra: /* @__PURE__ */ n.jsx(V, { danger: !0, onClick: () => F(!0), children: r("mfa.disable") })
        }
      );
    const _ = () => {
      var G;
      switch (o) {
        case 0:
          return /* @__PURE__ */ n.jsxs("div", { style: { textAlign: "center", marginTop: 20 }, children: [
            /* @__PURE__ */ n.jsx(
              qe,
              {
                message: /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("p", { children: r("mfa.setupInfo") }),
                  /* @__PURE__ */ n.jsx("p", { children: r(w === "totp" ? "mfa.totpDescription" : "mfa.emailDescription") })
                ] }),
                type: "info",
                showIcon: !0,
                style: { marginBottom: 20 }
              }
            ),
            /* @__PURE__ */ n.jsx(
              V,
              {
                type: "primary",
                onClick: z,
                loading: c,
                children: r("mfa.startSetup")
              }
            )
          ] });
        case 1:
          return /* @__PURE__ */ n.jsxs("div", { style: { textAlign: "center", marginTop: 20 }, children: [
            /* @__PURE__ */ n.jsx(
              qe,
              {
                message: r("mfa.scanQrCode"),
                type: "info",
                showIcon: !0,
                style: { marginBottom: 20, display: w === "totp" ? "block" : "none" }
              }
            ),
            /* @__PURE__ */ n.jsx("div", { style: { display: w === "totp" ? "flex" : "none", justifyContent: "center", marginBottom: 24 }, children: /* @__PURE__ */ n.jsx(gi, { value: B.qr_code ?? "", size: 200 }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 16, display: w === "email" ? "block" : "none" }, children: /* @__PURE__ */ n.jsxs("p", { children: [
              r("user.email"),
              ": ",
              /* @__PURE__ */ n.jsx("strong", { children: t == null ? void 0 : t.email })
            ] }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 16, display: w === "totp" ? "block" : "none" }, children: /* @__PURE__ */ n.jsxs("p", { children: [
              r("mfa.secretKey"),
              ": ",
              /* @__PURE__ */ n.jsx("strong", { children: d ? "*".repeat(((G = B.secret) == null ? void 0 : G.length) ?? 0) : B.secret }),
              /* @__PURE__ */ n.jsx(
                V,
                {
                  type: "link",
                  onClick: () => f(!d),
                  icon: d ? /* @__PURE__ */ n.jsx(_n, {}) : /* @__PURE__ */ n.jsx(Bi, {})
                }
              )
            ] }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 24 }, children: /* @__PURE__ */ n.jsx(
              ne,
              {
                placeholder: r("mfa.enterCode"),
                style: { width: 200 },
                maxLength: 6,
                value: h,
                onChange: (ye) => p(ye.target.value)
              }
            ) }),
            /* @__PURE__ */ n.jsxs(se, { children: [
              /* @__PURE__ */ n.jsx(V, { onClick: () => l(0), children: a("previous") }),
              /* @__PURE__ */ n.jsx(
                V,
                {
                  type: "primary",
                  onClick: re,
                  loading: c,
                  children: a("verify")
                }
              )
            ] })
          ] });
        case 2:
          return /* @__PURE__ */ n.jsx(
            Pt,
            {
              status: "success",
              title: r("mfa.setupSuccess"),
              subTitle: r("mfa.setupSuccessDescription"),
              extra: /* @__PURE__ */ n.jsx(V, { type: "primary", onClick: () => l(0), children: a("done") })
            }
          );
        default:
          return null;
      }
    };
    return /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsxs("div", { style: { display: o === 2 ? "none" : "unset" }, children: [
        /* @__PURE__ */ n.jsx(
          Rt,
          {
            defaultValue: "totp",
            onChange: (G) => {
              x(G), l(0);
            },
            value: w,
            options: [
              { value: "totp", icon: /* @__PURE__ */ n.jsx(zi, {}), label: r("mfa.totp", { defaultValue: "TOTP" }) },
              { value: "email", icon: /* @__PURE__ */ n.jsx(Vi, {}), label: r("mfa.email", { defaultValue: "E-Mail" }) }
            ]
          }
        ),
        /* @__PURE__ */ n.jsx(Rn, {})
      ] }),
      /* @__PURE__ */ n.jsx(
        xi,
        {
          current: o,
          items: [
            { title: r(w === "totp" ? "mfa.totpStep1" : "mfa.emailStep1"), description: r(w === "totp" ? "mfa.totpStep1Description" : "mfa.emailStep1Description") },
            { title: r(w === "totp" ? "mfa.totpStep2" : "mfa.emailStep2"), description: r(w === "totp" ? "mfa.totpStep2Description" : "mfa.emailStep2Description") },
            { title: r(w === "totp" ? "mfa.totpStep3" : "mfa.emailStep3"), description: r(w === "totp" ? "mfa.totpStep3Description" : "mfa.emailStep3Description") }
          ],
          style: { marginBottom: 30 }
        }
      ),
      _()
    ] });
  };
  return /* @__PURE__ */ n.jsxs("div", { style: { padding: 8 }, children: [
    de(),
    /* @__PURE__ */ n.jsxs(
      Ze,
      {
        title: r("mfa.confirmDisable"),
        open: T,
        onOk: ie,
        okText: r("mfa.disable"),
        okButtonProps: { danger: !0, loading: c },
        onCancel: D,
        destroyOnHidden: !0,
        getContainer: ".site-layout",
        children: [
          /* @__PURE__ */ n.jsx(
            qe,
            {
              message: r("mfa.disableWarning"),
              type: "warning",
              showIcon: !0,
              style: { marginBottom: 16 }
            }
          ),
          /* @__PURE__ */ n.jsx("p", { children: r("mfa.disableVerifyDescription", { defaultValue: "For security reasons, please verify your identity with your password or a verification code." }) }),
          /* @__PURE__ */ n.jsx(
            Rt,
            {
              block: !0,
              value: b,
              onChange: (_) => g(_),
              options: [
                { value: "password", label: r("mfa.methodPassword", { defaultValue: "Password" }) },
                ...(t == null ? void 0 : t.mfa_type) === "totp" ? [{ value: "totp", label: r("mfa.totp", { defaultValue: "TOTP" }) }] : [],
                { value: "email", label: r("mfa.methodEmailCode", { defaultValue: "Email code" }) }
              ],
              style: { marginBottom: 16 }
            }
          ),
          b === "password" && /* @__PURE__ */ n.jsx(
            ne.Password,
            {
              placeholder: r("mfa.enterPassword", { defaultValue: "Enter your password" }),
              autoComplete: "current-password",
              value: j,
              onChange: (_) => L(_.target.value),
              onPressEnter: ie
            }
          ),
          b === "totp" && /* @__PURE__ */ n.jsx(
            ne,
            {
              placeholder: r("mfa.enterTotpCode", { defaultValue: "Enter the 6-digit code from your authenticator app" }),
              maxLength: 6,
              value: $,
              onChange: (_) => Z(_.target.value),
              onPressEnter: ie
            }
          ),
          b === "email" && /* @__PURE__ */ n.jsxs(se.Compact, { style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(
              ne,
              {
                placeholder: r("mfa.enterEmailCode", { defaultValue: "Enter the 6-digit code sent to your email" }),
                maxLength: 6,
                value: S,
                onChange: (_) => I(_.target.value),
                onPressEnter: ie
              }
            ),
            /* @__PURE__ */ n.jsx(
              V,
              {
                onClick: le,
                loading: P,
                disabled: k > 0,
                children: k > 0 ? r("mfa.resendIn", { defaultValue: "Resend ({{seconds}}s)", seconds: k }) : r("mfa.sendCode", { defaultValue: "Send code" })
              }
            )
          ] })
        ]
      }
    )
  ] });
}, to = ({ open: t, user: e, onClose: i, onSuccess: r }) => {
  const { message: a } = Te.useApp(), { t: o } = U("authorization"), { t: l } = U("common"), [c] = H.useForm(), [u, d] = C("edit"), [f, h] = C(""), [p, w] = C(!1), x = (e == null ? void 0 : e.email_change_requires_verification) === !0;
  ee(() => {
    t || (d("edit"), h(""), c.resetFields());
  }, [t, c]);
  const T = (j) => {
    a.error(j instanceof Error ? j.message : l("operationFailed"));
  }, F = async () => {
    const j = c.getFieldValue("email");
    w(!0);
    try {
      const L = await Y.authorization.sendCurrentUserEmailCode({ email: j });
      h(L.token), d("code"), a.success(o("profile.codeSent"));
    } catch (L) {
      T(L);
    } finally {
      w(!1);
    }
  }, b = async () => {
    const j = await c.validateFields();
    w(!0);
    try {
      await Y.authorization.confirmCurrentUserEmailChange({
        email: j.email,
        token: x ? f : "",
        code: x && j.code || ""
      }), a.success(o("profile.emailChanged")), r(), i();
    } catch (L) {
      if ((L instanceof Kn || L instanceof Error ? L.message : "") === "invalid verification code") {
        h(""), d("edit"), c.setFieldsValue({ code: void 0 }), T(L);
        return;
      }
      T(L);
    } finally {
      w(!1);
    }
  }, g = () => {
    c.setFieldsValue({ code: void 0 }), d("edit");
  };
  return /* @__PURE__ */ n.jsx(
    Ze,
    {
      open: t,
      title: o("profile.changeEmailTitle"),
      onCancel: i,
      footer: null,
      destroyOnClose: !0,
      children: /* @__PURE__ */ n.jsxs(H, { form: c, layout: "vertical", children: [
        /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "email",
            label: o("profile.newEmail"),
            rules: [
              { required: !0, message: o("user.emailRequired") },
              { type: "email", message: o("user.emailInvalid") }
            ],
            children: /* @__PURE__ */ n.jsx(ne, { disabled: x && u === "code" })
          }
        ),
        x && u === "code" && /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "code",
            label: o("profile.verificationCode"),
            rules: [{ required: !0, message: o("profile.verificationCode") }],
            children: /* @__PURE__ */ n.jsx(ne, {})
          }
        ),
        x && u === "edit" ? /* @__PURE__ */ n.jsx(V, { type: "primary", loading: p, onClick: () => c.validateFields(["email"]).then(F), children: o("profile.sendCode") }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          x && /* @__PURE__ */ n.jsx(V, { style: { marginRight: 8 }, onClick: g, children: o("profile.back") }),
          /* @__PURE__ */ n.jsx(V, { type: "primary", loading: p, onClick: b, children: o("profile.confirmChange") })
        ] })
      ] })
    }
  );
}, sl = ({ user: t, onSuccess: e }) => {
  const { message: i } = Te.useApp(), { t: r } = U("authorization"), { t: a } = U("common"), [o] = H.useForm(), [l, c] = C(!1), [u, d] = C(!1);
  Vt.useEffect(() => {
    t && o.setFieldsValue({
      username: t.username,
      email: t.email,
      full_name: t.full_name,
      phone: t.phone || "",
      avatar: t.avatar
    });
  }, [t, o]);
  const f = async (h) => {
    try {
      c(!0), await Y.authorization.updateCurrentUser(h), i.success(a("updateSuccess")), e();
    } catch (p) {
      i.error(a("updateFailed")), console.error("Failed to update user information:", p);
    } finally {
      c(!1);
    }
  };
  return /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center" }, children: [
    /* @__PURE__ */ n.jsxs("div", { style: { marginBottom: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ n.jsx("h2", { children: (t == null ? void 0 : t.full_name) || (t == null ? void 0 : t.username) }),
      (t == null ? void 0 : t.roles) && t.roles.length > 0 && /* @__PURE__ */ n.jsxs("div", { children: [
        r("user.roles"),
        ": ",
        t.roles.map((h) => h.name).join(", ")
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs(
      H,
      {
        form: o,
        layout: "vertical",
        onFinish: f,
        style: { width: "100%", maxWidth: 500 },
        children: [
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              style: { marginBottom: 24, textAlign: "center", justifyItems: "center" },
              name: "avatar",
              children: /* @__PURE__ */ n.jsx(ha, {})
            }
          ),
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              name: "username",
              label: r("user.username"),
              children: /* @__PURE__ */ n.jsx(ne, { disabled: !0 })
            }
          ),
          /* @__PURE__ */ n.jsx(H.Item, { label: r("user.email"), children: /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ n.jsx(
              H.Item,
              {
                name: "email",
                noStyle: !0,
                rules: [
                  { required: !0, message: r("validation.emailRequired") },
                  { type: "email", message: r("validation.emailInvalid") }
                ],
                children: /* @__PURE__ */ n.jsx(ne, { disabled: !0, style: { flex: 1 } })
              }
            ),
            (t == null ? void 0 : t.source) !== "ldap" && /* @__PURE__ */ n.jsx(V, { onClick: () => d(!0), children: r("profile.changeEmail") })
          ] }) }),
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              name: "full_name",
              label: r("user.fullName"),
              rules: [{ required: !0, message: r("validation.fullNameRequired") }],
              children: /* @__PURE__ */ n.jsx(ne, {})
            }
          ),
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              name: "phone",
              label: r("user.phone"),
              children: /* @__PURE__ */ n.jsx(ne, {})
            }
          ),
          /* @__PURE__ */ n.jsx(H.Item, { children: /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", loading: l, children: a("save") }) })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      to,
      {
        open: u,
        user: t,
        onClose: () => d(!1),
        onSuccess: e
      }
    )
  ] });
}, { Text: Ke } = he, ll = () => {
  const { message: t } = Te.useApp(), { t: e } = U("authorization"), { t: i } = U("common"), [r, a] = C(null), [o, l] = C(!1), [c, u] = C(!1), [d, f] = C(!1), { data: h = [], loading: p, run: w } = pe(() => Y.authorization.getUserSessions({}), {
    onError: (b) => {
      t.error(e("session.getSessionsFailed", { error: b, defaultValue: "Failed to get session list: {{error}}" }));
    }
  }), { run: x } = pe((b) => Y.authorization.terminateSession({ id: b }), {
    onSuccess: () => {
      t.success(e("session.terminateSuccess", { defaultValue: "Session terminated successfully" })), w();
    },
    onError: (b) => {
      t.error(e("session.terminateFailed", { error: b, defaultValue: "Failed to terminate session: {{error}}" }));
    },
    onFinally: () => {
      a(null);
    },
    onBefore: ([b]) => {
      a(b);
    },
    manual: !0
  }), { run: T } = pe(() => Y.authorization.terminateOtherSessions({ include_mcp: d }), {
    onSuccess: () => {
      t.success(e("session.terminateAllSuccess", { defaultValue: "All other sessions terminated successfully" })), w();
    },
    onError: (b) => {
      t.error(e("session.terminateAllFailed", { error: b, defaultValue: "Failed to terminate all other sessions: {{error}}" }));
    },
    onFinally: () => {
      l(!1), u(!1), f(!1);
    },
    onBefore: () => {
      l(!0);
    },
    manual: !0
  }), F = [
    {
      title: e("session.type", { defaultValue: "Type" }),
      dataIndex: "type",
      key: "type",
      render: (b) => b === "mcp" ? /* @__PURE__ */ n.jsx(xe, { color: "purple", children: e("session.typeMCP", { defaultValue: "MCP" }) }) : /* @__PURE__ */ n.jsx(xe, { children: e("session.typeConsole", { defaultValue: "Console" }) })
    },
    {
      title: e("session.device"),
      dataIndex: "user_agent",
      key: "device",
      render: (b, g) => /* @__PURE__ */ n.jsxs(se, { direction: "vertical", size: 0, children: [
        /* @__PURE__ */ n.jsxs(se, { children: [
          g.type === "mcp" ? /* @__PURE__ */ n.jsx(_i, {}) : /* @__PURE__ */ n.jsx(Oi, {}),
          /* @__PURE__ */ n.jsx(Ke, { strong: !0, children: g.client_name || b })
        ] }),
        g.type === "mcp" ? /* @__PURE__ */ n.jsx(Ke, { type: "secondary", children: g.organization_name || g.organization_id }) : /* @__PURE__ */ n.jsxs(se, { children: [
          /* @__PURE__ */ n.jsx(Ui, {}),
          /* @__PURE__ */ n.jsx(Ke, { type: "secondary", children: g.location })
        ] })
      ] })
    },
    {
      title: e("session.ipAddress"),
      dataIndex: "ip_address",
      key: "ip_address",
      render: (b) => b ? /* @__PURE__ */ n.jsxs(se, { children: [
        /* @__PURE__ */ n.jsx(Wi, {}),
        /* @__PURE__ */ n.jsx("span", { children: b })
      ] }) : /* @__PURE__ */ n.jsx(Ke, { type: "secondary", children: "-" })
    },
    {
      title: e("session.lastActive"),
      dataIndex: "last_active_at",
      key: "last_active",
      render: (b) => /* @__PURE__ */ n.jsxs(se, { children: [
        /* @__PURE__ */ n.jsx(Hi, {}),
        /* @__PURE__ */ n.jsx("span", { children: xt(b) })
      ] })
    },
    {
      title: e("session.status"),
      key: "status",
      render: (b) => b.is_current ? /* @__PURE__ */ n.jsx(xe, { color: "green", children: e("session.current") }) : /* @__PURE__ */ n.jsx(xe, { color: "blue", children: e("session.active") })
    },
    {
      title: i("actions"),
      key: "action",
      render: (b) => b.is_current ? /* @__PURE__ */ n.jsx(Ke, { type: "secondary", children: e("session.currentSession") }) : /* @__PURE__ */ n.jsx(
        Yt,
        {
          title: e("session.confirmTerminate"),
          onConfirm: () => x(b.id),
          okText: i("confirm"),
          cancelText: i("cancel"),
          children: /* @__PURE__ */ n.jsx(
            V,
            {
              type: "link",
              danger: !0,
              loading: r === b.id,
              children: e("session.terminate")
            }
          )
        }
      )
    }
  ];
  return /* @__PURE__ */ n.jsxs(se, { direction: "vertical", style: { padding: 8, width: "100%" }, children: [
    /* @__PURE__ */ n.jsxs(se, { direction: "horizontal", style: { float: "right" }, children: [
      h.length > 1 && /* @__PURE__ */ n.jsx(
        V,
        {
          danger: !0,
          loading: o,
          onClick: () => {
            f(!1), u(!0);
          },
          children: e("session.terminateOthers")
        }
      ),
      /* @__PURE__ */ n.jsx(V, { onClick: () => w(), loading: p, children: i("refresh") })
    ] }),
    !p && h.length === 0 ? /* @__PURE__ */ n.jsx(st, { description: e("session.noSessions") }) : /* @__PURE__ */ n.jsx(
      Gt,
      {
        columns: F,
        dataSource: h,
        rowKey: "id",
        loading: p,
        pagination: !1
      }
    ),
    /* @__PURE__ */ n.jsx(
      Ze,
      {
        title: e("session.terminateOthers"),
        open: c,
        onCancel: () => {
          u(!1), f(!1);
        },
        onOk: () => T(),
        confirmLoading: o,
        okText: i("confirm"),
        cancelText: i("cancel"),
        okButtonProps: { danger: !0 },
        children: /* @__PURE__ */ n.jsxs(se, { direction: "vertical", children: [
          /* @__PURE__ */ n.jsx("span", { children: e("session.confirmTerminateAll") }),
          /* @__PURE__ */ n.jsx(
            yi,
            {
              checked: d,
              onChange: (b) => f(b.target.checked),
              children: e("session.includeMCP", { defaultValue: "Also terminate MCP sessions" })
            }
          )
        ] })
      }
    )
  ] });
};
function no(t) {
  const { parsed: e, isJSON: i } = ni(t);
  return i && typeof e == "object" && e !== null ? { text: t, value: e } : { text: t };
}
function cl(t) {
  if (typeof t == "string") return { text: t };
  const e = JSON.stringify(t, null, 2);
  return typeof t == "object" && t !== null ? { text: e, value: t } : { text: e };
}
const ro = ({ children: t, fallback: e }) => {
  const [i, r] = C(!1);
  return ee(() => {
    let a = 0;
    const o = window.requestAnimationFrame(() => {
      a = window.requestAnimationFrame(() => r(!0));
    });
    return () => {
      window.cancelAnimationFrame(o), window.cancelAnimationFrame(a);
    };
  }, []), i ? /* @__PURE__ */ n.jsx(n.Fragment, { children: t }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: e ?? /* @__PURE__ */ n.jsx("div", { style: { textAlign: "center", padding: "16px 0" }, children: /* @__PURE__ */ n.jsx(Oe, { size: "small" }) }) });
}, io = ({
  payload: t,
  maxHeight: e
}) => {
  const [i, r] = C("raw"), a = /* @__PURE__ */ n.jsx(
    "pre",
    {
      style: {
        background: "var(--ant-color-bg-container)",
        border: "1px solid var(--ant-color-border)",
        borderRadius: 6,
        padding: 12,
        maxHeight: e,
        overflow: "auto",
        fontSize: 12,
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        margin: 0
      },
      children: t.text
    }
  );
  return t.value ? /* @__PURE__ */ n.jsxs("div", { style: { position: "relative" }, children: [
    /* @__PURE__ */ n.jsx("div", { className: "json-block-mode-toggle", style: { position: "absolute", top: 6, right: 6, zIndex: 2 }, children: /* @__PURE__ */ n.jsx(
      Rt,
      {
        size: "small",
        value: i,
        onChange: (o) => r(o),
        options: [
          { value: "raw", icon: /* @__PURE__ */ n.jsx(Ki, {}), title: "Raw" },
          { value: "json", icon: /* @__PURE__ */ n.jsx(qi, {}), title: "JSON" }
        ]
      }
    ) }),
    i === "json" ? /* @__PURE__ */ n.jsx(ro, { children: /* @__PURE__ */ n.jsx(
      sa,
      {
        style: {
          background: "var(--ant-color-bg-container)",
          border: "1px solid var(--ant-color-border)",
          borderRadius: 6,
          padding: 12,
          maxHeight: e,
          overflow: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
          margin: 0
        },
        value: t.value
      }
    ) }) : a
  ] }) : a;
}, ao = ({
  open: t,
  details: e,
  onClose: i
}) => {
  const { t: r } = U("authorization"), a = Be(
    () => no(ri(e)),
    [e]
  );
  return /* @__PURE__ */ n.jsx(
    bi,
    {
      title: r("auditLog.details"),
      open: t,
      onClose: i,
      width: 800,
      destroyOnHidden: !0,
      getContainer: ".site-layout",
      styles: {
        body: { paddingRight: 0 },
        wrapper: { maxWidth: "100%" }
      },
      children: /* @__PURE__ */ n.jsx("div", { style: { paddingRight: 24 }, children: /* @__PURE__ */ n.jsx(io, { payload: a, maxHeight: "calc(100vh - 160px)" }) })
    }
  );
}, { RangePicker: oo } = vi, { Option: vn } = $n, so = (t) => t || "N/A", lo = (t, e) => t === "success" ? /* @__PURE__ */ n.jsx(xe, { color: "success", children: e("statuses.success") }) : /* @__PURE__ */ n.jsx(xe, { color: "error", children: e("statuses.failed") }), dl = ({
  userId: t,
  request: e = (r) => t ? Y.authorization.getUserLogs({ id: t, ...r }) : Y.authorization.getCurrentUserLogs(r),
  columnsFilter: i = (r) => r
}) => {
  const { message: r } = Te.useApp(), { t: a, i18n: o } = U("authorization"), { t: l } = U("common"), [c, u] = C([]), d = Be(() => ii(c, a), [c, a]), [f, h] = C(null), [p, w] = C({
    current: 1,
    pageSize: 10,
    total: 0
  }), [x, T] = C({}), [F] = H.useForm(), { loading: b, run: g, data: { data: j } = {} } = pe(async (N = x, k = 1, M = 10) => e({
    ...N,
    current: k ?? 1,
    page_size: M ?? 10
  }), {
    onError(N) {
      r.error(a("auditLog.fetchFailed", { error: N }));
    },
    onSuccess({ total: N }) {
      w((k) => ({
        ...k,
        total: N
      }));
    }
  });
  ee(() => {
    g(x, 1, p.pageSize);
  }, []), ee(() => {
    Y.authorization.listPermissions().then((N) => {
      u(N ?? []);
    }).catch(() => {
      u([]);
    });
  }, []);
  const L = (N) => {
    w({
      ...p,
      current: N.current || 1,
      pageSize: N.pageSize || 10
    }), g(x, N.current, N.pageSize);
  }, $ = (N) => {
    var M, z, B, re;
    const k = {
      search: N.search,
      action: si(N.action, d),
      status: N.status,
      start_time: (z = (M = N.dateRange) == null ? void 0 : M[0]) == null ? void 0 : z.toISOString(),
      end_time: (re = (B = N.dateRange) == null ? void 0 : B[1]) == null ? void 0 : re.toISOString()
    };
    T(k), w((D) => ({ ...D, current: 1 })), g(k, 1, p.pageSize);
  }, Z = () => {
    F.resetFields(), T({}), w({ ...p, current: 1 }), g({}, 1, p.pageSize);
  }, S = [
    {
      title: a("auditLog.timestamp"),
      dataIndex: "timestamp",
      key: "timestamp",
      width: je.timestamp.width,
      render: (N) => xt(N)
    },
    {
      title: a("auditLog.action"),
      dataIndex: "action",
      key: "action",
      onCell: () => ({ style: { minWidth: je.operation.minWidth } }),
      render: (N, k) => ai(k, a, o.language)
    },
    {
      title: a("auditLog.user_agent"),
      dataIndex: "user_agent",
      key: "user_agent",
      width: je.userAgent.width,
      ellipsis: je.userAgent.ellipsis,
      render: (N) => /* @__PURE__ */ n.jsx(he.Text, { ellipsis: { tooltip: N || "N/A" }, children: N || "N/A" })
    },
    {
      title: a("auditLog.ip"),
      dataIndex: "ip",
      key: "ip",
      width: je.ip.width,
      ellipsis: je.ip.ellipsis,
      render: (N) => so(N)
    },
    {
      title: a("auditLog.status"),
      dataIndex: "status",
      key: "status",
      width: je.status.width,
      render: (N) => lo(N, a)
    },
    {
      title: a("auditLog.details"),
      dataIndex: "details",
      key: "details",
      width: je.details.width,
      render: (N, k) => /* @__PURE__ */ n.jsx(V, { type: "link", icon: /* @__PURE__ */ n.jsx(_n, {}), onClick: () => h(k) })
    }
  ], I = i(S).map((N) => N.key !== "username" ? N : {
    ...N,
    width: N.width ?? je.username.width,
    ellipsis: N.ellipsis ?? je.username.ellipsis,
    render: N.render ?? ((k) => /* @__PURE__ */ n.jsx(he.Text, { ellipsis: { tooltip: k }, children: k }))
  }), X = I.some((N) => N.key === "username");
  return /* @__PURE__ */ n.jsxs("div", { children: [
    /* @__PURE__ */ n.jsx($t, { style: { marginBottom: 16 }, children: /* @__PURE__ */ n.jsx(
      H,
      {
        form: F,
        layout: "horizontal",
        onFinish: $,
        initialValues: x,
        children: /* @__PURE__ */ n.jsxs(wi, { gutter: [16, 16], children: [
          /* @__PURE__ */ n.jsx(He, { xxl: 6, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "search", noStyle: !0, children: /* @__PURE__ */ n.jsx(ne, { placeholder: a("auditLog.searchPlaceholder") }) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 4, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "action", noStyle: !0, children: /* @__PURE__ */ n.jsx(
            ji,
            {
              allowClear: !0,
              options: d,
              placeholder: a("auditLog.selectAction"),
              style: { width: "100%" },
              filterOption: (N, k) => {
                const M = N.trim().toLowerCase();
                if (!M)
                  return !0;
                const z = String((k == null ? void 0 : k.value) ?? "").toLowerCase(), B = String((k == null ? void 0 : k.label) ?? "").toLowerCase();
                return z.includes(M) || B.includes(M);
              }
            }
          ) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 3, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "status", noStyle: !0, children: /* @__PURE__ */ n.jsxs($n, { allowClear: !0, placeholder: a("auditLog.selectStatus"), style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(vn, { value: "success", children: a("statuses.success") }),
            /* @__PURE__ */ n.jsx(vn, { value: "failed", children: a("statuses.failed") })
          ] }) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 6, xl: 6, lg: 10, md: 12, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "dateRange", noStyle: !0, children: /* @__PURE__ */ n.jsx(oo, { style: { width: "100%" } }) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 5, xl: 24, lg: 14, md: 24, sm: 24, xs: 24, style: { textAlign: "right" }, children: /* @__PURE__ */ n.jsxs(se, { children: [
            /* @__PURE__ */ n.jsx(V, { onClick: Z, children: l("reset") }),
            /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", icon: /* @__PURE__ */ n.jsx(yt, {}), children: l("search") })
          ] }) })
        ] })
      }
    ) }),
    /* @__PURE__ */ n.jsx($t, { children: /* @__PURE__ */ n.jsx(
      Gt,
      {
        rowKey: "id",
        columns: I,
        dataSource: j,
        tableLayout: "fixed",
        pagination: {
          ...p,
          showSizeChanger: !0,
          showTotal: (N) => l("totalItems", { total: N })
        },
        loading: b,
        onChange: L,
        scroll: { x: oi(X) }
      }
    ) }),
    /* @__PURE__ */ n.jsx(
      ao,
      {
        open: !!f,
        details: f == null ? void 0 : f.details,
        onClose: () => h(null)
      }
    )
  ] });
}, { Text: co } = he, ul = ({ kind: t, subjectId: e, readOnly: i }) => {
  const { message: r } = Te.useApp(), { t: a } = U("authorization"), { t: o } = U("common"), [l] = H.useForm(), c = t === "user" ? Y.authorization.getUserRateLimit : Y.authorization.getServiceAccountRateLimit, u = t === "user" ? Y.authorization.updateUserRateLimit : Y.authorization.updateServiceAccountRateLimit, { data: d, loading: f, refresh: h } = pe(() => c({ id: e }), {
    ready: !!e,
    refreshDeps: [e, t],
    onSuccess: (g) => {
      l.setFieldsValue({
        rate: g.rate,
        period: g.period || "1m",
        burst: g.burst,
        quota: g.quota,
        enabled: g.enabled !== !1
      });
    }
  }), { run: p, loading: w } = pe(
    async (g) => u({ id: e }, {
      ...g,
      clear: !1,
      inherited: !1,
      enabled: g.enabled !== !1
    }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(a("rateLimit.saveSuccess", { defaultValue: "Rate limit override saved" })), h();
      },
      onError: (g) => {
        r.error(g.message || a("rateLimit.saveFailed", { defaultValue: "Failed to save override" }));
      }
    }
  ), { run: x, loading: T } = pe(
    async () => u({ id: e }, {
      clear: !0,
      rate: 0,
      burst: 0,
      quota: 0,
      period: "",
      quota_period: "",
      enabled: !1,
      inherited: !0
    }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(a("rateLimit.resetSuccess", { defaultValue: "Override cleared; type default restored" })), h();
      },
      onError: (g) => {
        r.error(g.message);
      }
    }
  ), { run: F, loading: b } = pe(
    async () => t === "user" ? Y.authorization.resetUserRateLimit({ id: e }) : Y.authorization.resetServiceAccountRateLimit({ id: e }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(a("rateLimit.resetCountersSuccess", { defaultValue: "Counters reset" }));
      },
      onError: (g) => {
        r.error(g.message);
      }
    }
  );
  return /* @__PURE__ */ n.jsxs(H, { form: l, layout: "vertical", onFinish: p, disabled: i || f, style: { maxWidth: 480, marginTop: 16 }, children: [
    (d == null ? void 0 : d.inherited) && /* @__PURE__ */ n.jsx(
      qe,
      {
        type: "info",
        showIcon: !0,
        style: { marginBottom: 16 },
        message: a("rateLimit.inherited", { defaultValue: "Using the type default. Save to create a subject-specific override." })
      }
    ),
    /* @__PURE__ */ n.jsx(H.Item, { name: "rate", label: a("rateLimit.rate", { defaultValue: "Rate" }), rules: [{ required: !0 }], children: /* @__PURE__ */ n.jsx(Nt, { min: 1, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(H.Item, { name: "period", label: a("rateLimit.period", { defaultValue: "Period" }), extra: a("rateLimit.periodHint", { defaultValue: "Examples: 1s, 1m, 1h" }), children: /* @__PURE__ */ n.jsx(ne, { placeholder: "1m" }) }),
    /* @__PURE__ */ n.jsx(H.Item, { name: "burst", label: a("rateLimit.burst", { defaultValue: "Burst" }), children: /* @__PURE__ */ n.jsx(Nt, { min: 1, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(H.Item, { name: "quota", label: a("rateLimit.quota", { defaultValue: "Daily quota (0 = none)" }), children: /* @__PURE__ */ n.jsx(Nt, { min: 0, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(
      H.Item,
      {
        name: "enabled",
        label: a("rateLimit.enabled", { defaultValue: "Enabled" }),
        valuePropName: "checked",
        extra: a("rateLimit.enabledHint", { defaultValue: "Off: this override is ignored and the type default applies. Use Reset to default to delete the override." }),
        children: /* @__PURE__ */ n.jsx(ki, {})
      }
    ),
    !i && /* @__PURE__ */ n.jsxs(se, { children: [
      /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", loading: w, children: o("save", { defaultValue: "Save" }) }),
      /* @__PURE__ */ n.jsx(
        Yt,
        {
          title: a("rateLimit.resetCountersConfirm", { defaultValue: "Reset rate-limit and quota counters for this subject? They will be able to send requests immediately." }),
          onConfirm: () => F(),
          children: /* @__PURE__ */ n.jsx(V, { htmlType: "button", icon: /* @__PURE__ */ n.jsx(Ji, {}), loading: b, children: a("rateLimit.resetCounters", { defaultValue: "Reset counters" }) })
        }
      ),
      !(d != null && d.inherited) && /* @__PURE__ */ n.jsx(V, { onClick: () => x(), loading: T, children: a("rateLimit.resetToDefault", { defaultValue: "Reset to default" }) })
    ] }),
    (d == null ? void 0 : d.inherited) && /* @__PURE__ */ n.jsx(co, { type: "secondary", children: a("rateLimit.sourceHint", { defaultValue: "Values shown are inherited." }) })
  ] });
};
function pl({
  value: t,
  onChange: e,
  disabled: i,
  hasSavedSecret: r = !1,
  placeholder: a
}) {
  const { t: o } = U("common"), [l, c] = C(!r || t !== void 0);
  return r && !l ? /* @__PURE__ */ n.jsxs(se.Compact, { style: { width: "100%" }, children: [
    /* @__PURE__ */ n.jsx(ne.Password, { disabled: !0, value: "********", style: { flex: 1 } }),
    /* @__PURE__ */ n.jsx(
      V,
      {
        disabled: i,
        onClick: () => {
          c(!0), e == null || e("");
        },
        children: o("changeSecret", { defaultValue: "Change" })
      }
    )
  ] }) : /* @__PURE__ */ n.jsxs(se, { direction: "vertical", style: { width: "100%" }, size: 4, children: [
    /* @__PURE__ */ n.jsx(
      ne.Password,
      {
        disabled: i,
        value: t ?? "",
        placeholder: a,
        autoComplete: "new-password",
        onChange: (u) => e == null ? void 0 : e(u.target.value)
      }
    ),
    r && /* @__PURE__ */ n.jsx(
      he.Link,
      {
        onClick: () => {
          c(!1), e == null || e(void 0);
        },
        children: o("keepSavedSecret", { defaultValue: "Keep saved secret" })
      }
    )
  ] });
}
const { Text: kn } = he, uo = {
  debug: "default",
  info: "processing",
  warn: "warning",
  error: "error"
}, ml = ({ taskId: t, poll: e }) => {
  const { t: i } = U("task"), { data: r = [], loading: a } = pe(
    () => t ? Y.tasks.getTaskLogs({ id: t }) : Promise.reject(new Error("No task id")),
    {
      refreshDeps: [t],
      ready: !!t,
      pollingInterval: e ? 2e3 : 0
    }
  );
  return /* @__PURE__ */ n.jsx(
    $t,
    {
      title: i("logsTitle", { defaultValue: "Task logs" }),
      size: "small",
      style: { marginTop: 16 },
      children: a && !r.length ? /* @__PURE__ */ n.jsx("div", { style: { textAlign: "center", padding: 24 }, children: /* @__PURE__ */ n.jsx(Oe, {}) }) : r.length ? /* @__PURE__ */ n.jsx(
        "pre",
        {
          style: {
            margin: 0,
            padding: 12,
            maxHeight: 320,
            overflow: "auto",
            fontSize: 12,
            background: "var(--ant-colorFillTertiary)",
            borderRadius: 6,
            whiteSpace: "pre-wrap",
            wordBreak: "break-all"
          },
          children: r.map((o) => /* @__PURE__ */ n.jsxs("div", { style: { marginBottom: 4 }, children: [
            /* @__PURE__ */ n.jsx(kn, { type: "secondary", style: { fontSize: 11 }, children: o.created_at ? xt(o.created_at) : "" }),
            o.level && /* @__PURE__ */ n.jsxs(kn, { type: uo[o.level], style: { marginLeft: 8, fontSize: 11 }, children: [
              "[",
              o.level,
              "]"
            ] }),
            /* @__PURE__ */ n.jsx("div", { style: { display: "inline", marginLeft: 8 }, children: o.message })
          ] }, o.id))
        }
      ) : /* @__PURE__ */ n.jsx(st, { description: i("noLogs", { defaultValue: "No logs yet." }) })
    }
  );
}, po = ce(({ token: t, css: e }) => ({
  wrap: e`
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: ${t.borderRadiusLG}px;
    background: ${t.colorFillAlter};
  `,
  header: e`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 8px;
    min-width: 0;
    margin-bottom: 4px;
  `,
  title: e`
    font-weight: 600;
    line-height: 1.4;
    word-break: break-word;
  `,
  description: e`
    font-size: 13px;
    line-height: 1.45;
    color: ${t.colorTextSecondary};
    word-break: break-word;
  `,
  toolName: e`
    font-size: 12px;
    font-weight: 400;
    word-break: break-all;
  `,
  arguments: e`
    .ant-collapse-header {
      padding-inline: 0 !important;
      padding-block: 4px !important;
    }
    .ant-collapse-content-box {
      padding-inline: 0 !important;
      padding-block: 4px 0 !important;
    }
  `,
  argsPre: e`
    margin: 0;
    max-height: 160px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 12px;
    line-height: 1.45;
  `,
  actions: e`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  `,
  action: e`
    height: auto;
    min-height: 32px;
    padding-block: 4px;
    padding-inline: 12px;
    white-space: normal;
    text-align: left;
  `
}));
function mo(t) {
  const e = t.trim();
  if (!e)
    return "";
  try {
    return JSON.stringify(JSON.parse(e), null, 2);
  } catch {
    return e;
  }
}
function ho(t) {
  const e = t.description;
  if (typeof e == "string" && e.trim())
    return e.trim();
  try {
    const i = JSON.parse(t.arguments || "{}");
    return typeof i.description == "string" ? i.description.trim() : "";
  } catch {
    return "";
  }
}
function pr(t, e) {
  return t ? t.id === "approve" ? e("chat.hitlExecute", { defaultValue: t.label || "Execute" }) : t.id === "reject" ? e("chat.hitlDontExecute", { defaultValue: t.label || "Don't execute" }) : t.label : "";
}
function fo(t, e, i) {
  var a;
  const r = (a = t.options) == null ? void 0 : a.find((o) => o.id === e);
  return pr(r, i) || e || "…";
}
const hl = ({
  card: t,
  submitting: e = !1,
  onSelect: i
}) => {
  var F, b;
  const { t: r } = U("ai"), { styles: a } = po(), o = mo(t.arguments || ""), [l, c] = C(t.selected_option_id || "");
  ee(() => {
    c(t.selected_option_id || "");
  }, [t.selected_option_id, t.tool_call_id]);
  const u = l || t.selected_option_id || "", d = ((F = t.title) == null ? void 0 : F.trim()) || t.tool_name, f = !!((b = t.title) != null && b.trim() && t.tool_name && t.title.trim() !== t.tool_name && t.tool_name !== "ui_choose"), h = t.kind === "choice" || t.tool_name === "ui_choose", p = ho(t), w = !h && !!o, x = t.status === "abandoned" || t.status === "decided";
  let T;
  return t.status === "abandoned" ? T = /* @__PURE__ */ n.jsx(he.Text, { type: "secondary", children: r("chat.hitlAbandoned", { defaultValue: "You continued without choosing." }) }) : x && u ? T = /* @__PURE__ */ n.jsx(he.Text, { children: r("chat.hitlChose", {
    defaultValue: "You chose {{label}}.",
    label: fo(t, u, r)
  }) }) : x ? T = /* @__PURE__ */ n.jsx(he.Text, { children: r("chat.hitlChose", {
    defaultValue: "You chose {{label}}.",
    label: "…"
  }) }) : T = /* @__PURE__ */ n.jsx("div", { className: a.actions, children: (t.options ?? []).map((g) => {
    const j = u === g.id;
    return /* @__PURE__ */ n.jsx(
      V,
      {
        className: a.action,
        type: j ? "primary" : "default",
        loading: e && j,
        disabled: e,
        onClick: () => {
          c(g.id), i == null || i(g.id);
        },
        children: /* @__PURE__ */ n.jsxs(lt, { vertical: !0, align: "flex-start", children: [
          /* @__PURE__ */ n.jsx("span", { children: pr(g, r) }),
          g.description ? /* @__PURE__ */ n.jsx("span", { style: { fontSize: 12, fontWeight: 400, opacity: 0.85 }, children: g.description }) : null
        ] })
      },
      g.id
    );
  }) }), /* @__PURE__ */ n.jsxs("div", { className: a.wrap, children: [
    /* @__PURE__ */ n.jsxs("div", { className: a.header, children: [
      /* @__PURE__ */ n.jsx("span", { className: a.title, children: d }),
      f ? /* @__PURE__ */ n.jsx(he.Text, { className: a.toolName, type: "secondary", code: !0, children: t.tool_name }) : null
    ] }),
    /* @__PURE__ */ n.jsxs(lt, { vertical: !0, gap: 8, children: [
      p ? /* @__PURE__ */ n.jsx("div", { className: a.description, children: p }) : null,
      w ? /* @__PURE__ */ n.jsx(
        Si,
        {
          className: a.arguments,
          ghost: !0,
          size: "small",
          items: [{
            key: "arguments",
            label: r("chat.hitlArguments", { defaultValue: "Arguments" }),
            children: /* @__PURE__ */ n.jsx("pre", { className: a.argsPre, children: o })
          }]
        }
      ) : null,
      T
    ] })
  ] });
};
function xo(t) {
  try {
    return JSON.stringify(JSON.parse(t), null, 2);
  } catch {
    return t;
  }
}
const kt = ce(({ token: t, css: e }) => ({
  root: e`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    width: 100%;
    margin-top: 2px;
  `,
  rootEnd: e`
    align-items: flex-end;
  `,
  actions: e`
    display: flex;
    align-items: center;
    gap: 2px;
    width: fit-content;
  `,
  action: e`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${t.colorTextSecondary};
    cursor: pointer;
    &:hover {
      background: ${t.colorPrimaryBg};
      color: ${t.colorText};
    }
  `,
  chevron: e`
    transform: rotate(0deg);
    transition: transform 0.15s ease;
  `,
  chevronOpen: e`
    transform: rotate(90deg);
  `,
  rows: e`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    width: 100%;
    &[hidden] {
      display: none;
    }
  `,
  run: e`
    width: 100%;
    margin: 0;
    color: ${t.colorTextSecondary};
    font-size: 12px;
  `,
  summary: e`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    cursor: pointer;
  `,
  line: e`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    margin: 0;
  `,
  name: e`
    flex: 0 0 auto;
    color: ${t.colorTextSecondary};
    font-family: ${t.fontFamilyCode};
    font-size: 11px;
  `,
  title: e`
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    color: ${t.colorText};
    font-weight: 650;
    font-size: 12px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  status: e`
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 6px;
    color: ${t.colorTextSecondary};
    font-size: 11px;
    &::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${t.colorPrimary};
    }
  `,
  statusRunning: e`
    color: ${t.colorPrimary};
    &::before {
      animation: chat-tool-pulse 1s ease-in-out infinite;
    }
    @keyframes chat-tool-pulse {
      50% { opacity: 0.35; }
    }
    @media (prefers-reduced-motion: reduce) {
      &::before { animation: none; }
    }
  `,
  statusFailed: e`
    color: ${t.colorError};
    &::before {
      background: ${t.colorError};
    }
  `,
  pre: e`
    margin: 4px 0 0;
    white-space: pre-wrap;
    color: ${t.colorText};
    font-size: 12px;
    font-family: ${t.fontFamilyCode};
  `
}));
function go({ open: t }) {
  const { styles: e, cx: i } = kt();
  return /* @__PURE__ */ n.jsx("svg", { className: i(e.chevron, t && e.chevronOpen), width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M6 4.5 10 8 6 11.5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function yo() {
  return /* @__PURE__ */ n.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsx("rect", { x: "6", y: "6", width: "7", height: "7", rx: "1.4", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
    /* @__PURE__ */ n.jsx("path", { d: "M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
  ] });
}
function bo() {
  return /* @__PURE__ */ n.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M3.5 8.2 6.4 11 12.5 5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function Sn({ call: t }) {
  var u;
  const { styles: e, cx: i } = kt(), { t: r } = U("ai"), a = t.status === "running" || t.status === "pending", o = t.status === "failed", l = o ? r("chat.toolFailed", { defaultValue: "Failed" }) : a ? r("chat.toolRunning", { defaultValue: "Running" }) : r("chat.toolDone", { defaultValue: "Done" }), c = (u = t.title) == null ? void 0 : u.trim();
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("code", { className: e.name, children: t.name }),
    c ? /* @__PURE__ */ n.jsx("span", { className: e.title, title: c, children: c }) : null,
    /* @__PURE__ */ n.jsx("span", { className: i(e.status, a && e.statusRunning, o && e.statusFailed), children: l })
  ] });
}
function wo({ call: t }) {
  const { styles: e } = kt(), i = t.status === "running" || t.status === "pending";
  return t.arguments ? /* @__PURE__ */ n.jsx("section", { className: e.run, "aria-busy": i, children: /* @__PURE__ */ n.jsxs("details", { className: e.run, children: [
    /* @__PURE__ */ n.jsx("summary", { className: e.summary, children: /* @__PURE__ */ n.jsx(Sn, { call: t }) }),
    /* @__PURE__ */ n.jsx("pre", { className: e.pre, children: xo(t.arguments) })
  ] }) }) : /* @__PURE__ */ n.jsx("section", { className: e.run, "aria-busy": i, children: /* @__PURE__ */ n.jsx("p", { className: e.line, children: /* @__PURE__ */ n.jsx(Sn, { call: t }) }) });
}
function fl({
  text: t,
  tools: e = [],
  live: i = !1,
  align: r = "start"
}) {
  const { styles: a, cx: o } = kt(), { t: l } = U("ai"), [c, u] = C(i), [d, f] = C(!1), h = d ? l("chat.copied", { defaultValue: "Copied" }) : l("chat.copyMessage", { defaultValue: "Copy message" }), p = c ? l("chat.hideToolCalls", { defaultValue: "Hide tool calls" }) : l("chat.showToolCalls", { defaultValue: "Show tool calls" });
  async function w() {
    try {
      await li(t), f(!0), window.setTimeout(() => f(!1), 1200);
    } catch {
      f(!1);
    }
  }
  return !t && e.length === 0 ? null : /* @__PURE__ */ n.jsxs("div", { className: o("chat-message-actions", a.root, r === "end" && a.rootEnd, c && e.length > 0 && "has-tools"), children: [
    /* @__PURE__ */ n.jsxs("div", { className: a.actions, children: [
      t ? /* @__PURE__ */ n.jsx(Je, { title: h, placement: "bottom", children: /* @__PURE__ */ n.jsx("button", { type: "button", className: a.action, "aria-label": h, onClick: () => void w(), children: d ? /* @__PURE__ */ n.jsx(bo, {}) : /* @__PURE__ */ n.jsx(yo, {}) }) }) : null,
      e.length > 0 ? /* @__PURE__ */ n.jsx(Je, { title: p, placement: "bottom", children: /* @__PURE__ */ n.jsx(
        "button",
        {
          type: "button",
          className: a.action,
          "aria-expanded": c,
          "aria-label": p,
          onClick: () => u((x) => !x),
          children: /* @__PURE__ */ n.jsx(go, { open: c })
        }
      ) }) : null
    ] }),
    e.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: o("chat-tool-log", a.rows), hidden: !c, children: e.map((x) => /* @__PURE__ */ n.jsx(wo, { call: x }, x.id)) }) : null
  ] });
}
const jo = 4, vo = 1, ko = 4;
function So(t, e) {
  return mr(t, e, "attachment");
}
function Co(t, e) {
  return mr(t, e, "skill");
}
function mr(t, e, i) {
  let r = !1;
  const a = [];
  for (const o of t) {
    if (o.type === i && o.id === e) {
      r = !0;
      continue;
    }
    a.push(o);
  }
  return r ? Ge(a) : t;
}
function xl(t, e, i) {
  let r = "";
  for (const a of t)
    a.type === "text" ? r += a.text : a.type === "skill" && (r += i(a.id));
  return r;
}
function To(t, e, i) {
  const r = e < 0 || e > t.length ? t.length : e;
  return {
    nodes: t.slice(0, r).concat(i, t.slice(r)),
    caret: r + i.length
  };
}
function Lt(t, e, i) {
  let r = 0;
  for (const o of t)
    o.type === "attachment" && i.get(o.id) === e && (r += 1);
  return r < (e === "image" ? jo : e === "audio" ? vo : ko);
}
function Ge(t) {
  const e = [];
  for (const i of t) {
    const r = e[e.length - 1];
    if (i.type === "text" && (r == null ? void 0 : r.type) === "text") {
      e[e.length - 1] = {
        type: "text",
        id: r.id,
        text: r.text + i.text
      };
      continue;
    }
    e.push(i);
  }
  return e;
}
const hr = ["image/png", "image/jpeg", "image/webp", "image/gif"], nn = ["audio/wav", "audio/mpeg", "audio/mp4", "audio/webm"], No = [
  "text/plain",
  "text/markdown",
  "text/csv",
  "text/html",
  "text/css",
  "text/javascript",
  "text/x-python",
  "text/x-go",
  "text/x-java-source",
  "text/x-sh",
  "text/x-yaml",
  "text/yaml",
  "text/xml",
  "application/json",
  "application/javascript",
  "application/xml",
  "application/x-yaml",
  "application/toml"
], fr = 512 * 1024, Io = 256 * 1024, Mo = 8 * 1024 * 1024 - 64 * 1024, ot = "skill:", Ot = "domain:";
function we() {
  const t = globalThis.crypto;
  return t && typeof t.randomUUID == "function" ? t.randomUUID() : `n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function Ce(t, e) {
  return `${t === "skill" ? ot : Ot}${encodeURIComponent(e)}`;
}
function Xe(t) {
  const e = t.startsWith(ot) ? ot : t.startsWith(Ot) ? Ot : "";
  if (!e) return null;
  try {
    return {
      type: e === ot ? "skill" : "domain",
      value: decodeURIComponent(t.slice(e.length))
    };
  } catch {
    return null;
  }
}
function xr(t) {
  let e = "";
  for (const i of t)
    i.type === "text" && (e += i.text);
  return e;
}
function Cn(t, e) {
  return e.some((i) => i.status === "uploading" || i.status === "error") ? !1 : xr(t).trim() ? !0 : e.length > 0;
}
function Ft(t) {
  return new Map(t.map((e) => [e.id, e.kind]));
}
function ze(t) {
  var r;
  let e = t;
  (e.length === 0 || ((r = e[0]) == null ? void 0 : r.type) !== "text") && (e = [{ type: "text", id: we(), text: "" }, ...e]);
  const i = e[e.length - 1];
  return (!i || i.type !== "text") && (e = [...e, { type: "text", id: we(), text: "" }]), e;
}
function Lo(t) {
  if (t.length === 0) return 0;
  const e = t[t.length - 1];
  return (e == null ? void 0 : e.type) === "text" && e.text === "" && t.length > 1 ? t.length - 1 : t.length;
}
function Ut(t, e) {
  const i = e[e.length - 1];
  if (i) {
    const o = t.findIndex((c) => c.id === i.id), l = o >= 0 ? t[o + 1] : void 0;
    if ((l == null ? void 0 : l.type) === "text") return { id: l.id, offset: 0 };
  }
  const r = [...t].reverse().find((o) => o.type === "text");
  if ((r == null ? void 0 : r.type) === "text") return { id: r.id, offset: r.text.length };
  const a = t.find((o) => o.type === "text");
  return { id: (a == null ? void 0 : a.type) === "text" ? a.id : we(), offset: 0 };
}
function ve(t, e, i) {
  let r = Ge(t);
  if (i.length === 0) {
    const c = ze(r);
    return { nodes: c, caret: Ut(c, []) };
  }
  const a = e ? r.findIndex((c) => c.id === e.id && c.type === "text") : -1;
  let o = Lo(r);
  if (e && a >= 0) {
    const c = r[a];
    if ((c == null ? void 0 : c.type) === "text") {
      const u = Math.max(0, Math.min(e.offset, c.text.length));
      if (u > 0 && u < c.text.length) {
        const d = we();
        r = [
          ...r.slice(0, a),
          { type: "text", id: c.id, text: c.text.slice(0, u) },
          { type: "text", id: d, text: c.text.slice(u) },
          ...r.slice(a + 1)
        ], o = a + 1;
      } else u === 0 ? o = a : o = a + 1;
    }
  }
  const l = ze(Ge(To(r, o, i).nodes));
  return { nodes: l, caret: Ut(l, i) };
}
function At(t, e, i) {
  if (!i) {
    const u = ze(Ge(t));
    return { nodes: u, caret: Ut(u, []) };
  }
  const r = e ? t.findIndex((u) => u.id === e.id && u.type === "text") : -1;
  if (!e || r < 0) {
    const u = ze(Ge(t)), d = u.length - 1, f = u[d];
    if ((f == null ? void 0 : f.type) === "text") {
      const h = u.slice(), p = { type: "text", id: f.id, text: f.text + i };
      return h[d] = p, { nodes: h, caret: { id: f.id, offset: p.text.length } };
    }
    return ve(u, null, [{ type: "text", id: we(), text: i }]);
  }
  const a = t[r];
  if ((a == null ? void 0 : a.type) !== "text")
    return ve(t, null, [{ type: "text", id: we(), text: i }]);
  const o = Math.max(0, Math.min(e.offset, a.text.length)), l = t.slice(), c = { type: "text", id: a.id, text: a.text.slice(0, o) + i + a.text.slice(o) };
  return l[r] = c, { nodes: ze(l), caret: { id: a.id, offset: o + i.length } };
}
function Tn(t, e, i) {
  const r = t.findIndex((u) => u.id === e.id && u.type === "text"), a = r >= 0 ? t[r] : void 0;
  if (!a || a.type !== "text")
    return ve(t, null, i);
  const o = a.text.slice(0, e.start), l = a.text.slice(e.end), c = t.map((u, d) => d === r ? { type: "text", id: a.id, text: o + l } : u);
  return ve(c, { id: a.id, offset: o.length }, i);
}
function Fo(t, e) {
  if (!e) return null;
  const i = t.findIndex((d) => d.id === e.id && d.type === "text"), r = i >= 0 ? t[i] : void 0;
  if (!r || r.type !== "text") return null;
  const a = Math.max(0, Math.min(e.offset, r.text.length)), o = r.text.slice(0, a), l = /(?:^|\s)@([^\s@]*)$/.exec(o);
  if (!l) return null;
  const c = l[1] ?? "", u = o.length - c.length - 1;
  return u === 0 && i > 0 ? null : { id: r.id, start: u, end: a, query: c };
}
function Ao(t, e) {
  const i = t.findIndex((u) => u.id === e && u.type !== "text"), r = i >= 0 ? t[i] : void 0;
  if (!r || r.type === "text") return { nodes: t, caret: null };
  const a = t[i - 1], o = r.type === "attachment" ? So(t, e) : Co(t, e), l = ze(o);
  if ((a == null ? void 0 : a.type) === "text")
    return { nodes: l, caret: { id: a.id, offset: a.text.length } };
  const c = l.find((u) => u.type === "text");
  return { nodes: l, caret: (c == null ? void 0 : c.type) === "text" ? { id: c.id, offset: 0 } : null };
}
function Eo(t) {
  const e = [];
  for (const i of t) {
    if (i.type !== "skill") continue;
    const r = Xe(i.id);
    (r == null ? void 0 : r.type) === "domain" && e.push(r.value);
  }
  return e;
}
function gl(t, e) {
  const i = Eo(t);
  if (i.length === e.length && i.every((o, l) => o === e[l]))
    return t;
  const r = t.filter((o) => {
    var l;
    return o.type !== "skill" ? !0 : ((l = Xe(o.id)) == null ? void 0 : l.type) !== "domain";
  }), a = e.map((o) => ({ type: "skill", id: Ce("domain", o) }));
  return ve(r, null, a).nodes;
}
function yl(t) {
  const e = t.filter((r) => r.type === "skill"), i = [{ type: "text", id: we(), text: "" }];
  return ve(i, null, e).nodes;
}
function Nn(t, e, i) {
  const r = Ce(e, i);
  return t.some((a) => a.type === "skill" && a.id === r);
}
function ut(t) {
  return hr.includes(t);
}
function pt(t) {
  return nn.includes(t);
}
function mt(t) {
  return No.includes(t);
}
const Po = {
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".mp4": "audio/mp4",
  ".m4a": "audio/mp4",
  ".webm": "audio/webm"
}, Ro = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif"
}, Qe = {
  ".txt": "text/plain",
  ".log": "text/plain",
  ".md": "text/markdown",
  ".markdown": "text/markdown",
  ".csv": "text/csv",
  ".html": "text/html",
  ".htm": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".cjs": "text/javascript",
  ".ts": "text/plain",
  ".tsx": "text/plain",
  ".jsx": "text/javascript",
  ".json": "application/json",
  ".yaml": "text/yaml",
  ".yml": "text/yaml",
  ".ini": "text/plain",
  ".toml": "application/toml",
  ".xml": "application/xml",
  ".py": "text/x-python",
  ".go": "text/x-go",
  ".java": "text/x-java-source",
  ".sh": "text/x-sh",
  ".bash": "text/x-sh"
}, $o = Object.keys(Qe).join(",");
function rn(t) {
  var o;
  let e = ((o = (t.type ?? "").split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
  if ((e === "video/webm" || e === "audio/webm") && (e = "audio/webm"), (e === "video/mp4" || e === "audio/mp4") && (e = "audio/mp4"), e === "audio/wave" && (e = "audio/wav"), ut(e) || pt(e) || mt(e) || e.startsWith("image/") || e.startsWith("audio/")) return e;
  const i = (t.name ?? "").toLowerCase(), r = i.lastIndexOf(".");
  if (r < 0) return e;
  const a = i.slice(r);
  return Po[a] ?? Ro[a] ?? Qe[a] ?? e;
}
function gr(t) {
  return ut(t) || t.startsWith("image/") ? "image" : pt(t) || t.startsWith("audio/") ? "audio" : mt(t) || Object.values(Qe).includes(t) ? "file" : null;
}
function yr(t, e, i, r) {
  const a = rn(t);
  return ut(a) || a.startsWith("image/") ? r.image_in ? ut(a) ? t.size > Mo ? "image-size" : Lt(e, "image", i) ? null : "image-count" : "image-type" : "image-disabled" : pt(a) || a.startsWith("audio/") ? r.audio_in ? pt(a) ? t.size > fr ? "audio-size" : Lt(e, "audio", i) ? null : "audio-count" : "audio-type" : "audio-disabled" : mt(a) || Object.values(Qe).includes(a) ? !mt(a) && !Object.values(Qe).includes(a) ? "file-type" : t.size > Io ? "file-size" : Lt(e, "file", i) ? null : "file-count" : "unsupported";
}
function In(t, e, i, r) {
  let a = e;
  const o = new Map(i), l = [], c = [];
  return t.forEach((u, d) => {
    const f = yr(u, a, o, r);
    if (f) {
      c.includes(f) || c.push(f);
      return;
    }
    const h = rn(u), p = gr(h) ?? "file", w = `pending-${d}`;
    a = [...a, { type: "attachment", id: w }], o.set(w, p), l.push(u);
  }), { accepted: l, reasons: c };
}
function Do(t, e) {
  const i = e.trim().toLowerCase();
  return i ? t.filter((r) => r.label.toLowerCase().includes(i)) : [...t];
}
function zo(t, e, i) {
  const r = [], a = [], o = [];
  for (const l of t) {
    if (l.type === "text") {
      l.text && r.push({ type: "text", text: l.text });
      continue;
    }
    if (l.type === "attachment") {
      const d = e.find((f) => f.id === l.id);
      if (!(d != null && d.fileId)) continue;
      r.push({
        type: d.kind,
        file_id: d.fileId,
        mime: d.mime,
        name: d.name
      });
      continue;
    }
    const c = Xe(l.id);
    if (!c) continue;
    const u = i(l.id);
    r.push({ type: "skill", skill_type: c.type, id: c.value, name: u }), c.type === "skill" ? a.push(c.value) : o.push(c.value);
  }
  return { parts: r, skillIds: a, domains: o };
}
async function Vo() {
  const t = await navigator.mediaDevices.getDisplayMedia({ video: !0 }), e = document.createElement("video");
  e.srcObject = t, await e.play();
  const i = document.createElement("canvas");
  return i.width = e.videoWidth, i.height = e.videoHeight, i.getContext("2d").drawImage(e, 0, 0), t.getTracks().forEach((r) => r.stop()), i;
}
function Bo(t, e) {
  const i = document.createElement("canvas");
  return i.width = e.w, i.height = e.h, i.getContext("2d").drawImage(t, e.x, e.y, e.w, e.h, 0, 0, e.w, e.h), new Promise((r, a) => {
    i.toBlob((o) => o ? r(o) : a(new Error("Failed to crop screenshot")), "image/png");
  });
}
function _o(t) {
  return t.some((e) => e.type === "text" && e.text.trim().length > 0);
}
function ht(t = typeof window < "u" ? window : {}) {
  return t.isSecureContext ? typeof t.SpeechRecognition == "function" || typeof t.webkitSpeechRecognition == "function" : !1;
}
function br(t) {
  var e;
  return ((e = t.split(";", 1)[0]) == null ? void 0 : e.trim().toLowerCase()) ?? "";
}
function Oo(t) {
  const e = [];
  return t.speechSupported && t.transcript.trim() && e.push("transcribe"), t.audioIn && t.audioFile && t.canAcceptAudio && e.push("send-voice"), e;
}
const Uo = 6e4, Wo = 24e3, Ho = ["audio/webm", "audio/mp4", "audio/wav", "audio/mpeg"];
function Ko() {
  if (!(typeof MediaRecorder > "u" || typeof MediaRecorder.isTypeSupported != "function"))
    return Ho.find((t) => MediaRecorder.isTypeSupported(t));
}
function qo(t) {
  return t.includes("mp4") ? "mp4" : t.includes("mpeg") || t.includes("mp3") ? "mp3" : t.includes("wav") ? "wav" : "webm";
}
function Jo() {
  if (typeof window > "u" || !ht(window)) return null;
  const t = window, e = t.SpeechRecognition || t.webkitSpeechRecognition;
  return e ? new e() : null;
}
function Yo(t, e) {
  if (t.size < 1 || t.size > fr) return null;
  const i = br(t.type || e);
  return nn.includes(i) ? new File([t], `voice.${qo(i)}`, { type: i }) : null;
}
function Go({ audioIn: t, lang: e, onAutoStop: i }) {
  const [r, a] = C(!1), o = R(!1), l = R(null), c = R(null), u = R([]), d = R("audio/webm"), f = R(null), h = R(""), p = R(null), w = R(null), x = R(!1), T = R(i);
  T.current = i;
  const F = R(t);
  F.current = t;
  const b = R(e);
  b.current = e;
  const g = typeof window < "u" && ht(window), j = () => {
    p.current && (clearTimeout(p.current), p.current = null);
  }, L = () => {
    var M, z;
    (M = f.current) == null || M.abort(), f.current = null;
    const k = c.current;
    if (c.current = null, k && k.state !== "inactive")
      try {
        k.stop();
      } catch {
      }
    (z = l.current) == null || z.getTracks().forEach((B) => B.stop()), l.current = null;
  }, $ = ue((k) => {
    j(), o.current = !1, a(!1);
    const M = w.current;
    return w.current = null, M == null || M(k), k;
  }, []), Z = ue(async () => {
    var B, re;
    const k = h.current.trim(), M = c.current;
    let z = null;
    M && M.state !== "inactive" && (z = await new Promise((D) => {
      M.onstop = () => {
        const W = new Blob(u.current, { type: d.current });
        u.current = [], D(Yo(W, d.current));
      };
      try {
        M.stop();
      } catch {
        D(null);
      }
    }));
    try {
      (B = f.current) == null || B.stop();
    } catch {
    }
    return f.current = null, (re = l.current) == null || re.getTracks().forEach((D) => D.stop()), l.current = null, c.current = null, !k && !z ? { transcript: "", audioFile: null, error: "empty" } : { transcript: k, audioFile: z };
  }, []), S = R(!1), I = ue(async () => {
    if (!o.current || S.current)
      return { transcript: "", audioFile: null, error: "empty" };
    S.current = !0, x.current = !1;
    try {
      const k = await Z();
      return $(k);
    } finally {
      S.current = !1;
    }
  }, [Z, $]), X = ue(() => {
    x.current = !0, j(), w.current = null, L(), u.current = [], h.current = "", o.current = !1, a(!1);
  }, []), N = ue(async () => {
    var B, re;
    if (o.current) return;
    x.current = !1, h.current = "", u.current = [];
    const k = F.current, M = ht(window);
    if (!k && !M)
      return;
    let z = null;
    if (k) {
      try {
        z = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0
          }
        });
      } catch {
        const W = { transcript: "", audioFile: null, error: "permission" };
        (B = T.current) == null || B.call(T, W);
        return;
      }
      if (x.current) {
        z.getTracks().forEach((W) => W.stop());
        return;
      }
      l.current = z;
      const D = Ko() ?? "audio/webm";
      d.current = D;
      try {
        const W = { audioBitsPerSecond: Wo };
        MediaRecorder.isTypeSupported(D) && (W.mimeType = D);
        const P = new MediaRecorder(z, W);
        d.current = br(P.mimeType || D), P.ondataavailable = (le) => {
          le.data.size > 0 && u.current.push(le.data);
        }, P.start(250), c.current = P;
      } catch {
        z.getTracks().forEach((P) => P.stop()), l.current = null;
        const W = { transcript: "", audioFile: null, error: "record" };
        (re = T.current) == null || re.call(T, W);
        return;
      }
    }
    if (M) {
      const D = Jo();
      if (D) {
        D.continuous = !0, D.interimResults = !0, D.lang = b.current || "en-US", D.onresult = (W) => {
          var le, ie;
          let P = "";
          for (let de = 0; de < W.results.length; de += 1)
            P += ((ie = (le = W.results[de]) == null ? void 0 : le[0]) == null ? void 0 : ie.transcript) ?? "";
          h.current = P.trim();
        }, D.onerror = () => {
        };
        try {
          D.start(), f.current = D;
        } catch {
          f.current = null;
        }
      }
    }
    o.current = !0, a(!0), j(), p.current = setTimeout(() => {
      (async () => {
        var D;
        if (!(!o.current || S.current)) {
          S.current = !0;
          try {
            const W = await Z(), P = $(W);
            (D = T.current) == null || D.call(T, P);
          } finally {
            S.current = !1;
          }
        }
      })();
    }, Uo);
  }, [Z, $]);
  return ee(() => () => {
    j(), L();
  }, []), {
    supportedSpeech: g,
    recording: r,
    start: N,
    stop: I,
    cancel: X
  };
}
const an = "​", Xo = ce(({ token: t, css: e }) => ({
  shell: e`
    width: 100%;
    border: 1px solid ${t.colorBorder};
    border-radius: ${t.borderRadiusLG}px;
    background: ${t.colorBgContainer};
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    &:focus-within {
      border-color: ${t.colorPrimary};
    }
  `,
  drag: e`
    border-color: ${t.colorPrimary};
    background: ${t.colorPrimaryBg};
  `,
  editorWrap: e`
    position: relative;
  `,
  placeholder: e`
    position: absolute;
    top: 0;
    left: 0;
    color: ${t.colorTextPlaceholder};
    pointer-events: none;
    line-height: 1.6;
  `,
  editor: e`
    min-height: 48px;
    outline: none;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.6;
  `,
  text: e`
    white-space: pre-wrap;
    vertical-align: middle;
  `,
  chip: e`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 1px 6px;
    min-height: 22px;
    border-radius: 999px;
    background: ${t.colorFillSecondary};
    vertical-align: middle;
    line-height: 18px;
    box-sizing: border-box;
    user-select: none;
    &[data-kind='audio'],
    &[data-kind='image'] {
      cursor: pointer;
    }
    &[data-status='error'] {
      background: ${t.colorErrorBg};
      color: ${t.colorError};
    }
  `,
  previewMask: e`
    position: fixed;
    inset: 0;
    z-index: 1100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 0, 0, 0.72);
    cursor: zoom-out;
  `,
  previewImage: e`
    max-width: min(96vw, 1280px);
    max-height: 92vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: ${t.boxShadowSecondary};
    cursor: default;
  `,
  chipLabel: e`
    display: inline-block;
    line-height: 18px;
    font-size: 13px;
  `,
  inlineThumb: e`
    width: 16px;
    height: 16px;
    object-fit: cover;
    border-radius: 3px;
    display: block;
    flex: none;
  `,
  chipButton: e`
    border: 0;
    background: transparent;
    padding: 0 2px;
    cursor: pointer;
    color: inherit;
    line-height: 18px;
    font-size: 13px;
  `,
  menu: e`
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(100% + 4px);
    z-index: 20;
    max-height: 240px;
    overflow: auto;
    margin: 0;
    padding: 4px;
    list-style: none;
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: ${t.borderRadius}px;
    background: ${t.colorBgElevated};
    box-shadow: ${t.boxShadowSecondary};
  `,
  menuItem: e`
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    text-align: start;
    border: 0;
    background: transparent;
    border-radius: ${t.borderRadiusSM}px;
    padding: 6px 8px;
    cursor: pointer;
    color: ${t.colorText};
    &[data-active='true'] {
      background: ${t.colorPrimaryBg};
    }
  `,
  empty: e`
    padding: 6px 8px;
    color: ${t.colorTextSecondary};
  `,
  micRecording: e`
    color: ${t.colorError} !important;
  `,
  voicePanel: e`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 140px;
  `,
  frame: e`
    position: relative;
    overflow: hidden;
    max-height: 60vh;
    cursor: crosshair;
    canvas {
      display: block;
      width: 100%;
      height: auto;
      max-height: 60vh;
    }
  `,
  hint: e`
    margin-bottom: 8px;
    color: ${t.colorTextSecondary};
  `
}));
function Qo(t) {
  const e = Array.from(t.files);
  if (e.length > 0) return e;
  const i = [];
  for (const r of Array.from(t.items)) {
    if (r.kind !== "file") continue;
    const a = r.getAsFile();
    a && i.push(a);
  }
  return i;
}
function Zo(t) {
  const e = [], i = [];
  for (const r of t)
    r.type.startsWith("image/") ? e.push(r) : i.push(r);
  return [...e, ...i];
}
function ft(t) {
  return t.split(an).join("");
}
function on(t) {
  return ft(t.textContent ?? "");
}
function es(t, e) {
  t.textContent = e.length === 0 ? an : e;
}
function Le(t) {
  var c;
  const e = window.getSelection();
  if (!e || e.rangeCount === 0) return null;
  const i = e.getRangeAt(0);
  if (!t.contains(i.startContainer)) return null;
  if (i.startContainer === t) {
    const u = t.childNodes[i.startOffset], d = t.childNodes[i.startOffset - 1], f = ((c = u == null ? void 0 : u.dataset) == null ? void 0 : c.nodeType) === "text" ? u : d;
    return !f || f.nodeType !== Node.ELEMENT_NODE || !f.dataset.nodeId || f.dataset.nodeType !== "text" ? null : {
      id: f.dataset.nodeId,
      offset: f === d ? on(f).length : 0
    };
  }
  const r = i.startContainer.nodeType === Node.ELEMENT_NODE ? i.startContainer : i.startContainer.parentElement, a = r == null ? void 0 : r.closest("[data-node-id]");
  if (!a || !t.contains(a)) return null;
  const o = a.getAttribute("data-node-id");
  if (!o) return null;
  if (a.getAttribute("data-node-type") !== "text") {
    const u = a.nextElementSibling, d = u == null ? void 0 : u.getAttribute("data-node-id");
    return (u == null ? void 0 : u.getAttribute("data-node-type")) === "text" && d ? { id: d, offset: 0 } : null;
  }
  const l = i.cloneRange();
  return l.selectNodeContents(a), l.setEnd(i.startContainer, i.startOffset), { id: o, offset: ft(l.toString()).length };
}
function Mn(t, e) {
  const i = t.querySelector(`[data-node-id="${CSS.escape(e.id)}"]`);
  if (!i) return;
  const r = window.getSelection();
  if (!r) return;
  const a = document.createRange();
  if (i.getAttribute("data-node-type") === "text") {
    const o = i.firstChild;
    if (!o) return;
    const l = o.textContent ?? "";
    let c = 0, u = 0;
    for (; u < l.length && c < e.offset; u += 1)
      l[u] !== an && (c += 1);
    a.setStart(o, u), a.collapse(!0);
  } else
    a.setStartAfter(i), a.collapse(!0);
  r.removeAllRanges(), r.addRange(a);
}
function ts(t, e) {
  if (t.childNodes.length !== e.length) return !1;
  for (let i = 0; i < e.length; i += 1) {
    const r = t.childNodes[i];
    if ((r == null ? void 0 : r.nodeType) !== Node.ELEMENT_NODE) return !1;
    const a = r, o = e[i];
    if (!o || a.dataset.nodeId !== o.id || a.dataset.nodeType !== o.type || o.type === "text" && on(a) !== o.text) return !1;
  }
  return !0;
}
function ns(t, e) {
  var o;
  const i = [];
  let r = "";
  const a = () => {
    r && (i.push({ type: "text", id: we(), text: r }), r = "");
  };
  for (const l of Array.from(t.childNodes)) {
    if (l.nodeType === Node.TEXT_NODE) {
      r += ft(l.textContent ?? "");
      continue;
    }
    if (l.nodeType !== Node.ELEMENT_NODE) continue;
    const c = l, u = c.dataset.nodeType, d = c.dataset.nodeId;
    if ((u === "attachment" || u === "skill") && d) {
      a();
      const f = e.find((h) => h.id === d && h.type === u);
      f && i.push(f);
      continue;
    }
    if (u === "text" && d) {
      a(), i.push({ type: "text", id: d, text: on(c) });
      continue;
    }
    r += ft(c.innerText ?? "");
  }
  return a(), i.length === 0 ? [{ type: "text", id: ((o = e.find((l) => l.type === "text")) == null ? void 0 : o.id) ?? we(), text: "" }] : i;
}
function Ln(t) {
  return t.map((e) => `${e.type}:${e.id}`).join("|");
}
function Fn(t, e, i) {
  return JSON.stringify({
    nodes: t.nodes,
    attachments: t.attachments.map((r) => ({
      id: r.id,
      name: r.name,
      status: r.status,
      error: r.error ?? "",
      kind: r.kind,
      preview: r.previewUrl ?? ""
    })),
    names: e,
    labelMark: i
  });
}
function rs(t, e) {
  if (typeof t == "string" && t) return t;
  if (t instanceof Error && t.message) return t.message;
  if (t && typeof t == "object") {
    const i = t;
    if (typeof i.err == "string" && i.err) return i.err;
    if (typeof i.message == "string" && i.message) return i.message;
  }
  return e;
}
function is(t) {
  return t instanceof DOMException && (t.name === "NotAllowedError" || t.name === "AbortError" || t.name === "NotFoundError");
}
function as(t, e) {
  switch (t) {
    case "image-type":
      return e("chat.imageTypeRejected", { defaultValue: "Only PNG, JPEG, WebP, and GIF images can be added." });
    case "audio-type":
      return e("chat.audioTypeRejected", { defaultValue: "Only WAV, MP3, MP4, and WebM audio can be added." });
    case "audio-size":
      return e("chat.audioSizeRejected", { defaultValue: "Audio files must be 512KB or smaller." });
    case "image-size":
      return e("chat.imageSizeRejected", { defaultValue: "Images must be 8MB or smaller. Choose a smaller image." });
    case "image-count":
      return e("chat.imageCountRejected", { defaultValue: "A message can include at most 4 images." });
    case "audio-count":
      return e("chat.audioCountRejected", { defaultValue: "A message can include at most 1 audio file." });
    case "file-type":
      return e("chat.textFileTypeRejected", {
        defaultValue: "Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."
      });
    case "file-size":
      return e("chat.textFileSizeRejected", { defaultValue: "Text files must be 256KB or smaller." });
    case "file-count":
      return e("chat.textFileCountRejected", { defaultValue: "A message can include at most 4 text files." });
    case "image-disabled":
      return e("chat.imageDisabled", { defaultValue: "This model does not accept images." });
    case "audio-disabled":
      return e("chat.audioDisabled", { defaultValue: "This model does not accept audio." });
    default:
      return e("chat.fileTypeRejected", {
        defaultValue: "This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."
      });
  }
}
const bl = ({
  capabilities: t,
  skills: e,
  domains: i,
  value: r,
  onChange: a,
  onSend: o,
  loading: l,
  onCancel: c,
  className: u
}) => {
  const { t: d, i18n: f } = U("ai"), { styles: h } = Xo(), p = R(null), w = R(null), x = R(null), T = R(null), F = R(null), b = R(null), g = R(r), j = R(""), L = R(null), $ = R(null), Z = R(0), S = R(null), I = R(null), X = R(null), N = R(!1), k = R(!0), M = R(!1);
  g.current = r;
  const [z, B] = C(null), [re, D] = C(!1), [W, P] = C(null), [le, ie] = C(null), [de, _] = C(null), [G, ye] = C(!1), [Pe, Re] = C(!1), [ke, me] = C(null), [te, fe] = C(null), Se = (s) => {
    var y;
    const m = Xe(s);
    return m ? m.type === "domain" ? m.value : ((y = e.find((v) => v.id === m.value)) == null ? void 0 : y.name) ?? m.value : s;
  }, Ne = R(Se);
  Ne.current = Se;
  const A = Be(() => ({
    remove: d("chat.removeAttachment", { defaultValue: "Remove" }),
    play: d("chat.playAudio", { defaultValue: "Play" }),
    pause: d("chat.pauseAudio", { defaultValue: "Pause" }),
    retry: d("chat.retryAttachment", { defaultValue: "Retry" }),
    uploadFailed: d("chat.attachmentUploadFailed", { defaultValue: "Failed to upload the attachment." }),
    missingFile: d("chat.attachmentMissing", { defaultValue: "The attachment file is missing." }),
    screenshotFailed: d("chat.screenshotFailed", { defaultValue: "Could not capture the screen." }),
    cropFailed: d("chat.screenshotCropFailed", { defaultValue: "Could not crop the screenshot." }),
    holdToTalk: d("chat.holdToTalk", { defaultValue: "Hold to talk" }),
    voiceTranscribe: d("chat.voiceTranscribe", { defaultValue: "Transcribe" }),
    voiceSend: d("chat.voiceSend", { defaultValue: "Send voice" }),
    voiceCancel: d("chat.voiceCancel", { defaultValue: "Cancel" }),
    voicePermissionDenied: d("chat.voicePermissionDenied", { defaultValue: "Microphone permission denied." }),
    voiceRecordFailed: d("chat.voiceRecordFailed", { defaultValue: "Could not record audio." }),
    voiceEmpty: d("chat.voiceEmpty", { defaultValue: "No speech detected." }),
    voiceAudioBlocked: d("chat.voiceAudioBlocked", { defaultValue: "Cannot add another audio clip to this message." })
  }), [d]), sn = d("chat.inputPlaceholder"), kr = !r.nodes.some((s) => s.type !== "text") && !xr(r.nodes).trim(), Sr = Cn(r.nodes, r.attachments) && !G, St = ht(), Cr = !_o(r.nodes) && (t.audio_in || St) && !l && !G, ln = `${A.remove}|${A.play}|${A.pause}|${A.retry}`, Ct = Fn(
    r,
    r.nodes.filter((s) => s.type === "skill").map((s) => Se(s.id)),
    ln
  ), Tr = Be(() => {
    const s = [];
    if (t.image_in) {
      const v = d("chat.uploadImage", { defaultValue: "Upload image" });
      s.push({ key: "upload-image", label: v, display: v, run: "image" });
    }
    if (t.audio_in) {
      const v = d("chat.uploadAudio", { defaultValue: "Upload audio" });
      s.push({ key: "upload-audio", label: v, display: v, run: "audio" });
    }
    if (t.image_in) {
      const v = d("chat.screenshot", { defaultValue: "Screenshot" });
      s.push({ key: "screenshot", label: v, display: v, run: "screenshot" });
    }
    {
      const v = d("chat.uploadTextFile", { defaultValue: "Insert text file" });
      s.push({ key: "upload-file", label: v, display: v, run: "file" });
    }
    const m = d("chat.skill", { defaultValue: "Skill" }), y = d("chat.skillDomain", { defaultValue: "Skill domain" });
    for (const v of e)
      s.push({
        key: Ce("skill", v.id),
        label: v.name,
        display: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx(xe, { children: m }),
          v.name
        ] }),
        run: "skill",
        skillType: "skill",
        skillValue: v.id
      });
    for (const v of i)
      s.push({
        key: Ce("domain", v),
        label: v,
        display: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx(xe, { children: y }),
          v
        ] }),
        run: "skill",
        skillType: "domain",
        skillValue: v
      });
    return s;
  }, [t.audio_in, t.image_in, i, e, d]), $e = z ? Do(Tr, z.mention.query) : [], cn = z && $e.length > 0 ? Math.min(z.active, $e.length - 1) : 0;
  ee(() => (k.current = !0, () => {
    var s;
    k.current = !1, (s = S.current) == null || s.pause();
  }), []), ee(() => {
    I.current = le;
  }, [le]), ee(() => {
    if (!de) return;
    const s = (m) => {
      m.key === "Escape" && _(null);
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [de]), ea(() => {
    const s = p.current;
    if (!s) return;
    if (j.current === Ct && s.childNodes.length > 0) {
      L.current && (Mn(s, L.current), L.current = null);
      return;
    }
    const m = s === document.activeElement || s.contains(document.activeElement), y = L.current ?? (m ? Le(s) : null);
    L.current = null, os(s, g.current, Ne.current, h, A), j.current = Ct, y && Mn(s, y);
  }, [A, Ct, h]), ee(() => {
    const s = p.current;
    s && (s.contentEditable = G ? "false" : "true");
  }, [G]), ee(() => {
    if (!z) return;
    const s = (m) => {
      var y;
      (y = w.current) != null && y.contains(m.target) || B(null);
    };
    return document.addEventListener("mousedown", s), () => document.removeEventListener("mousedown", s);
  }, [z]);
  const Ie = (s, m) => {
    L.current = m, j.current = "", a(s);
  }, dn = (s) => {
    const m = p.current, y = Fo(s, m ? Le(m) : null);
    B((v) => y ? v && v.mention.id === y.id && v.mention.start === y.start && v.mention.end === y.end && v.mention.query === y.query ? v : { mention: y, active: 0 } : null);
  }, Nr = (s) => {
    var m;
    s && I.current !== s || ((m = S.current) == null || m.pause(), I.current = null, ie(null));
  }, Ir = (s) => {
    const m = g.current.attachments.find((y) => y.id === s);
    !m || m.kind !== "audio" || (X.current && (clearTimeout(X.current), X.current = null), S.current && I.current === s && (S.current.pause(), S.current.currentTime = 0), I.current = null, ie(null));
  }, Mr = (s) => {
    const m = g.current.attachments.find((y) => y.id === s);
    !m || m.kind !== "image" || !m.previewUrl || _({ src: m.previewUrl, name: m.name });
  }, un = (s) => {
    s != null && s.previewUrl && (URL.revokeObjectURL(s.previewUrl), Nr(s.id));
  }, nt = (s) => {
    if (N.current) return;
    const m = g.current, y = m.attachments.find((O) => O.id === s);
    un(y);
    const v = Ao(m.nodes, s);
    v.nodes !== m.nodes && (Ie({
      nodes: v.nodes,
      attachments: m.attachments.filter((O) => O.id !== s)
    }, v.caret), B(null));
  }, Lr = (s) => {
    var v;
    const m = g.current.attachments.find((O) => O.id === s);
    if (!(m != null && m.previewUrl) || m.kind !== "audio") return;
    if (I.current === s && S.current) {
      S.current.pause(), I.current = null, ie(null);
      return;
    }
    (v = S.current) == null || v.pause();
    const y = new Audio(m.previewUrl);
    S.current = y, I.current = s, ie(s), y.onended = () => {
      I.current === s && (I.current = null, ie(null));
    }, y.play().catch(() => {
      I.current === s && (I.current = null, ie(null));
    });
  }, Fr = (s) => {
    const m = g.current;
    a({
      ...m,
      attachments: m.attachments.map((y) => y.id === s ? { ...y, status: "ready", error: void 0 } : y)
    });
  }, pn = (s) => {
    P(s.length === 0 ? null : s.map((m) => as(m, d)).join(" "));
  }, De = (s, m, y = "") => {
    const v = g.current, O = m ? null : p.current ? Le(p.current) : null, K = In(s, v.nodes, Ft(v.attachments), t);
    pn(K.reasons);
    let q = v.nodes, J = O;
    if (y) {
      const ae = At(q, O, y);
      q = ae.nodes, J = ae.caret;
    }
    if (K.accepted.length === 0) {
      if (!y) return;
      Ie({ ...v, nodes: q }, J), B(null);
      return;
    }
    const oe = K.accepted.map((ae) => {
      const rt = rn(ae), it = gr(rt) ?? "file";
      return {
        id: we(),
        kind: it,
        name: ae.name || (it === "image" ? "image" : it === "audio" ? "audio" : "file"),
        mime: rt,
        file: ae.type === rt ? ae : new File([ae], ae.name, { type: rt }),
        previewUrl: it === "file" ? void 0 : URL.createObjectURL(ae),
        status: "ready"
      };
    }), Q = oe.map((ae) => ({ type: "attachment", id: ae.id })), be = m && !y ? Tn(q, m, Q) : ve(q, J, Q);
    Ie({
      nodes: be.nodes,
      attachments: [...v.attachments, ...oe]
    }, be.caret), B(null);
  }, Ar = (s, m) => {
    const y = g.current, v = Ce(s, m);
    if (Nn(y.nodes, s, m)) {
      nt(v);
      return;
    }
    const O = ve(y.nodes, null, [{ type: "skill", id: v }]);
    Ie({ ...y, nodes: O.nodes }, O.caret);
  }, Er = (s, m, y) => {
    if (Nn(g.current.nodes, m, y)) {
      B(null);
      return;
    }
    const v = Tn(g.current.nodes, s, [{
      type: "skill",
      id: Ce(m, y)
    }]);
    Ie({ ...g.current, nodes: v.nodes }, v.caret), B(null);
  }, Pr = (s, m) => {
    $.current = m;
    const y = s === "image" ? x.current : s === "audio" ? T.current : F.current;
    y && (y.value = "", y.click(), B(null));
  }, Rr = async (s) => {
    B(null);
    try {
      const m = await Vo();
      if (!k.current || m.width < 1 || m.height < 1) return;
      $.current = s, me({ canvas: m, rect: { x: 0, y: 0, w: m.width, h: m.height } });
    } catch (m) {
      $.current = null, !is(m) && k.current && P(A.screenshotFailed);
    }
  }, $r = async () => {
    const s = ke;
    if (!s || s.rect.w < 1 || s.rect.h < 1) return;
    const m = $.current;
    $.current = null;
    try {
      const y = await Bo(s.canvas, s.rect);
      if (!k.current) return;
      me(null);
      const v = new File([y], "screenshot.png", { type: "image/png" });
      De([v], m);
    } catch {
      if (!k.current) return;
      me(null), P(A.cropFailed);
    }
  }, Dr = () => {
    $.current = null, me(null);
  }, mn = ue((s) => {
    if (!k.current || M.current) return;
    if (s.error === "permission") {
      M.current = !0, P(A.voicePermissionDenied), fe(null);
      return;
    }
    if (s.error === "record") {
      M.current = !0, P(A.voiceRecordFailed), fe(null);
      return;
    }
    const m = g.current, y = !!s.audioFile && !yr(s.audioFile, m.nodes, Ft(m.attachments), t), v = Oo({
      speechSupported: St,
      audioIn: t.audio_in,
      transcript: s.transcript,
      audioFile: s.audioFile,
      canAcceptAudio: y
    });
    if (v.length === 0) {
      M.current = !0, s.audioFile && t.audio_in && !y ? P(A.voiceAudioBlocked) : P(A.voiceEmpty), fe(null);
      return;
    }
    M.current = !0, P(null), fe({ actions: v, transcript: s.transcript, audioFile: s.audioFile });
  }, [
    t,
    A.voiceAudioBlocked,
    A.voiceEmpty,
    A.voicePermissionDenied,
    A.voiceRecordFailed,
    St
  ]), We = Go({
    audioIn: t.audio_in,
    lang: f.language || "en-US",
    onAutoStop: mn
  }), Tt = async (s) => {
    if (l || N.current) return;
    const m = s ?? g.current;
    if (!Cn(m.nodes, m.attachments)) return;
    B(null), fe(null);
    const y = m.attachments.filter((K) => !K.fileId);
    let v = m;
    const O = (K, q) => {
      v = {
        ...v,
        attachments: v.attachments.map((J) => J.id === K ? { ...J, ...q } : J)
      }, k.current && a(v);
    };
    for (const K of y)
      if (!K.file) {
        O(K.id, { status: "error", error: A.missingFile });
        return;
      }
    if (y.length > 0) {
      N.current = !0, ye(!0);
      for (const K of y) O(K.id, { status: "uploading", error: void 0 });
      for (const K of y)
        try {
          const q = await Y.ai.uploadChatAttachment({}, K.file);
          if (!(q != null && q.id)) throw new Error(A.uploadFailed);
          O(K.id, { fileId: q.id, status: "ready", error: void 0 });
        } catch (q) {
          O(K.id, { status: "error", error: rs(q, A.uploadFailed) }), N.current = !1, k.current && ye(!1);
          return;
        }
      N.current = !1, k.current && ye(!1);
    }
    k.current && (g.current = v, o(zo(v.nodes, v.attachments, Ne.current)));
  }, Me = () => {
    M.current = !1, fe(null), We.cancel();
  }, zr = () => {
    if (!(te != null && te.transcript.trim())) {
      Me();
      return;
    }
    const s = p.current, m = At(g.current.nodes, s ? Le(s) : null, te.transcript.trim());
    Ie({ ...g.current, nodes: m.nodes }, m.caret), Me();
  }, Vr = async () => {
    const s = te == null ? void 0 : te.audioFile;
    if (!s) {
      Me();
      return;
    }
    const m = g.current, y = In([s], m.nodes, Ft(m.attachments), t);
    if (y.accepted.length === 0) {
      pn(y.reasons), Me();
      return;
    }
    const v = y.accepted[0], O = {
      id: we(),
      kind: "audio",
      name: v.name || "voice",
      mime: v.type,
      file: v,
      previewUrl: URL.createObjectURL(v),
      status: "ready"
    }, K = ve(m.nodes, null, [{ type: "attachment", id: O.id }]), q = {
      nodes: K.nodes,
      attachments: [...m.attachments, O]
    };
    g.current = q, L.current = K.caret, a(q), M.current = !1, fe(null), await Tt(q);
  }, Br = (s) => {
    s.button !== 0 || l || G || We.recording || (s.preventDefault(), M.current = !1, fe(null), s.currentTarget.setPointerCapture(s.pointerId), We.start());
  }, hn = (s) => {
    s.button === 0 && (s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId), !M.current && (async () => {
      const m = await We.stop();
      M.current || mn(m);
    })());
  }, _r = () => {
    const s = p.current;
    if (!s || N.current) return;
    const m = g.current, y = ns(s, m.nodes), v = (J) => J.filter((oe) => oe.type === "skill").map((oe) => Ne.current(oe.id));
    if (Ln(m.nodes) === Ln(y) && ts(s, y)) {
      const J = { nodes: y, attachments: m.attachments };
      j.current = Fn(J, v(y), ln), a(J), dn(y);
      return;
    }
    const O = ve(y, null, []).nodes;
    m.attachments.filter((J) => !O.some((oe) => oe.type === "attachment" && oe.id === J.id)).forEach(un);
    const q = {
      nodes: O,
      attachments: m.attachments.filter((J) => O.some((oe) => oe.type === "attachment" && oe.id === J.id))
    };
    j.current = "", L.current = Le(s), a(q), dn(q.nodes);
  }, Or = (s) => {
    var oe;
    if (!(((oe = p.current) == null ? void 0 : oe.contains(s.target)) === !0)) return;
    if (s.key === "Escape" && te) {
      s.preventDefault(), Me();
      return;
    }
    if (s.key === "Escape" && z) {
      s.preventDefault(), B(null);
      return;
    }
    if (z && (s.key === "ArrowDown" || s.key === "ArrowUp")) {
      s.preventDefault();
      const Q = $e.length;
      if (Q === 0) return;
      const be = s.key === "ArrowDown" ? 1 : -1;
      B((ae) => ae && { ...ae, active: (ae.active + be + Q) % Q });
      return;
    }
    if (s.key === "Enter" && !s.shiftKey) {
      if (s.preventDefault(), z) {
        const Q = $e[cn];
        Q && fn(Q);
        return;
      }
      Tt();
      return;
    }
    if (s.key === "Enter" && s.shiftKey) {
      s.preventDefault();
      const Q = p.current, be = At(g.current.nodes, Q ? Le(Q) : null, `
`);
      Ie({ ...g.current, nodes: be.nodes }, be.caret);
      return;
    }
    const y = window.getSelection();
    if (y && !y.isCollapsed) return;
    const v = p.current;
    if (!v) return;
    const O = Le(v);
    if (!O) return;
    const K = g.current.nodes, q = K.findIndex((Q) => Q.id === O.id), J = K[q];
    if (s.key === "Backspace" && (J == null ? void 0 : J.type) === "text" && O.offset === 0) {
      const Q = K[q - 1];
      Q && Q.type !== "text" && (s.preventDefault(), nt(Q.id));
    }
    if (s.key === "Delete" && (J == null ? void 0 : J.type) === "text" && O.offset === J.text.length) {
      const Q = K[q + 1];
      Q && Q.type !== "text" && (s.preventDefault(), nt(Q.id));
    }
  }, fn = (s) => {
    const m = (z == null ? void 0 : z.mention) ?? null;
    if (s.run === "image" || s.run === "audio" || s.run === "file") {
      Pr(s.run, m);
      return;
    }
    if (s.run === "screenshot") {
      Rr(m);
      return;
    }
    s.skillType && s.skillValue && m && Er(m, s.skillType, s.skillValue);
  }, Ur = (s) => {
    const m = s.clipboardData.getData("text/plain").replace(/\r\n/g, `
`).replace(/\r/g, `
`), y = Zo(Qo(s.clipboardData));
    !m && y.length === 0 || (s.preventDefault(), De(y, null, m));
  }, Wr = (s) => {
    var K, q, J, oe, Q;
    const m = (q = (K = s.target).closest) == null ? void 0 : q.call(K, "[data-action]");
    if (m) {
      const be = (J = m.closest("[data-node-id]")) == null ? void 0 : J.getAttribute("data-node-id");
      if (!be) return;
      const ae = m.dataset.action;
      ae === "remove" ? nt(be) : ae === "retry" && Fr(be);
      return;
    }
    const y = (Q = (oe = s.target).closest) == null ? void 0 : Q.call(oe, '[data-node-type="attachment"]');
    if (!y) return;
    const v = y.getAttribute("data-node-id"), O = y.getAttribute("data-kind");
    !v || O !== "audio" || (X.current && clearTimeout(X.current), X.current = setTimeout(() => {
      X.current = null, Lr(v);
    }, 220));
  }, Hr = (s) => {
    var O, K, q, J;
    const m = (K = (O = s.target).closest) == null ? void 0 : K.call(O, '[data-node-type="attachment"]');
    if (!m || (J = (q = s.target).closest) != null && J.call(q, "[data-action]")) return;
    const y = m.getAttribute("data-node-id"), v = m.getAttribute("data-kind");
    if (!(!y || !v)) {
      if (s.preventDefault(), v === "audio") {
        Ir(y);
        return;
      }
      v === "image" && Mr(y);
    }
  }, xn = r.nodes.filter((s) => s.type === "skill").length, Kr = [
    ...e.map((s) => ({
      key: Ce("skill", s.id),
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(xe, { children: d("chat.skill", { defaultValue: "Skill" }) }),
        s.name
      ] })
    })),
    ...i.map((s) => ({
      key: Ce("domain", s),
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(xe, { children: d("chat.skillDomain", { defaultValue: "Skill domain" }) }),
        s
      ] })
    }))
  ];
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: [h.shell, re ? h.drag : "", u ?? ""].filter(Boolean).join(" "),
      "data-testid": "chat-composer",
      onDragEnter: (s) => {
        Array.from(s.dataTransfer.types).includes("Files") && (s.preventDefault(), Z.current += 1, D(!0));
      },
      onDragOver: (s) => {
        Array.from(s.dataTransfer.types).includes("Files") && (s.preventDefault(), s.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: () => {
        Z.current = Math.max(0, Z.current - 1), Z.current === 0 && D(!1);
      },
      onDrop: (s) => {
        s.preventDefault(), Z.current = 0, D(!1);
        const m = Array.from(s.dataTransfer.files);
        m.length !== 0 && De(m, null);
      },
      onPaste: Ur,
      onKeyDown: Or,
      children: [
        W ? /* @__PURE__ */ n.jsx(
          qe,
          {
            type: "warning",
            showIcon: !0,
            closable: !0,
            message: W,
            onClose: () => P(null)
          }
        ) : null,
        /* @__PURE__ */ n.jsxs("div", { className: h.editorWrap, children: [
          kr ? /* @__PURE__ */ n.jsx("div", { className: h.placeholder, children: sn }) : null,
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: p,
              className: h.editor,
              role: "textbox",
              "aria-multiline": "true",
              "aria-label": sn,
              contentEditable: !G,
              suppressContentEditableWarning: !0,
              onInput: _r,
              onMouseDown: (s) => {
                var m, y;
                (y = (m = s.target).closest) != null && y.call(m, "[data-action]") && s.preventDefault();
              },
              onClick: Wr,
              onDoubleClick: Hr
            }
          ),
          z ? /* @__PURE__ */ n.jsx("div", { ref: w, className: h.menu, role: "listbox", children: $e.length === 0 ? /* @__PURE__ */ n.jsx("div", { className: h.empty, children: d("chat.mentionEmpty", { defaultValue: "No matches" }) }) : $e.map((s, m) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "data-active": m === cn,
              className: h.menuItem,
              onMouseDown: (y) => y.preventDefault(),
              onMouseEnter: () => B((y) => y && { ...y, active: m }),
              onClick: () => fn(s),
              children: s.display
            },
            s.key
          )) }) : null
        ] }),
        /* @__PURE__ */ n.jsxs(lt, { justify: "space-between", align: "center", gap: "small", children: [
          /* @__PURE__ */ n.jsx(
            gt,
            {
              open: Pe,
              onOpenChange: (s, m) => {
                (m.source === "trigger" || s) && Re(s);
              },
              menu: {
                selectedKeys: r.nodes.filter((s) => s.type === "skill").map((s) => s.id),
                onClick: (s) => {
                  const m = Xe(String(s.key));
                  m && Ar(m.type, m.value);
                },
                items: Kr
              },
              children: /* @__PURE__ */ n.jsxs(V, { type: "text", icon: /* @__PURE__ */ n.jsx(qr, {}), children: [
                d("chat.skill", { defaultValue: "Skills" }),
                " ",
                "(",
                xn > 0 ? d("chat.skillsSelected", { defaultValue: "{{count}} selected", count: xn }) : d("chat.skillsOptional", { defaultValue: "optional" }),
                ")"
              ] })
            }
          ),
          /* @__PURE__ */ n.jsxs(lt, { align: "center", gap: "small", children: [
            Cr ? /* @__PURE__ */ n.jsx(
              Pn,
              {
                open: !!te,
                onOpenChange: (s) => {
                  s || Me();
                },
                trigger: [],
                placement: "topRight",
                content: te ? /* @__PURE__ */ n.jsxs("div", { className: h.voicePanel, children: [
                  te.actions.includes("transcribe") ? /* @__PURE__ */ n.jsx(V, { type: "text", block: !0, onClick: zr, children: A.voiceTranscribe }) : null,
                  te.actions.includes("send-voice") ? /* @__PURE__ */ n.jsx(V, { type: "text", block: !0, onClick: () => {
                    Vr();
                  }, children: A.voiceSend }) : null,
                  /* @__PURE__ */ n.jsx(V, { type: "text", block: !0, onClick: Me, children: A.voiceCancel })
                ] }) : null,
                children: /* @__PURE__ */ n.jsx(
                  V,
                  {
                    ref: b,
                    type: "text",
                    shape: "circle",
                    "aria-label": A.holdToTalk,
                    icon: /* @__PURE__ */ n.jsx(Yi, {}),
                    className: We.recording ? h.micRecording : void 0,
                    disabled: G,
                    onPointerDown: Br,
                    onPointerUp: hn,
                    onPointerCancel: hn,
                    onContextMenu: (s) => s.preventDefault()
                  }
                )
              }
            ) : null,
            l ? /* @__PURE__ */ n.jsx(
              V,
              {
                type: "primary",
                shape: "circle",
                "aria-label": d("chat.stopGenerating", { defaultValue: "Stop" }),
                icon: /* @__PURE__ */ n.jsx(On, {}),
                onClick: c
              }
            ) : /* @__PURE__ */ n.jsx(
              V,
              {
                type: "primary",
                shape: "circle",
                "aria-label": d("chat.sendMessage", { defaultValue: "Send" }),
                icon: /* @__PURE__ */ n.jsx(Gi, {}),
                disabled: !Sr,
                loading: G,
                onClick: () => {
                  Tt();
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: x,
            type: "file",
            accept: hr.join(","),
            multiple: !0,
            hidden: !0,
            onChange: (s) => {
              const m = Array.from(s.target.files ?? []);
              s.target.value = "";
              const y = $.current;
              $.current = null, m.length !== 0 && De(m, y);
            }
          }
        ),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: T,
            type: "file",
            accept: [...nn, "video/webm", ".webm", ".wav", ".mp3", ".mp4", ".m4a"].join(","),
            hidden: !0,
            onChange: (s) => {
              const m = Array.from(s.target.files ?? []);
              s.target.value = "";
              const y = $.current;
              $.current = null, m.length !== 0 && De(m, y);
            }
          }
        ),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: F,
            type: "file",
            accept: $o,
            multiple: !0,
            hidden: !0,
            onChange: (s) => {
              const m = Array.from(s.target.files ?? []);
              s.target.value = "";
              const y = $.current;
              $.current = null, m.length !== 0 && De(m, y);
            }
          }
        ),
        de ? /* @__PURE__ */ n.jsx(
          "div",
          {
            className: h.previewMask,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": de.name,
            onClick: () => _(null),
            onKeyDown: (s) => {
              s.key === "Escape" && _(null);
            },
            children: /* @__PURE__ */ n.jsx(
              "img",
              {
                className: h.previewImage,
                src: de.src,
                alt: de.name,
                onClick: (s) => s.stopPropagation()
              }
            )
          }
        ) : null,
        /* @__PURE__ */ n.jsx(
          Ze,
          {
            open: ke !== null,
            title: d("chat.screenshotCrop", { defaultValue: "Crop screenshot" }),
            okText: d("chat.screenshotInsert", { defaultValue: "Insert screenshot" }),
            cancelText: d("chat.screenshotCancel", { defaultValue: "Cancel" }),
            onOk: () => {
              $r();
            },
            onCancel: Dr,
            destroyOnHidden: !0,
            width: 720,
            children: ke ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsx("div", { className: h.hint, children: d("chat.screenshotCropHint", { defaultValue: "Drag to choose an area. Insert uses the whole image unless you drag." }) }),
              /* @__PURE__ */ n.jsx(
                ss,
                {
                  canvas: ke.canvas,
                  rect: ke.rect,
                  className: h.frame,
                  onChange: (s) => me((m) => m && { ...m, rect: s })
                }
              )
            ] }) : null
          }
        )
      ]
    }
  );
};
function os(t, e, i, r, a) {
  t.replaceChildren();
  for (const o of e.nodes) {
    if (o.type === "text") {
      const c = document.createElement("span");
      c.className = r.text, c.dataset.nodeId = o.id, c.dataset.nodeType = "text", es(c, o.text), t.appendChild(c);
      continue;
    }
    const l = document.createElement("span");
    if (l.className = r.chip, l.contentEditable = "false", l.dataset.nodeId = o.id, l.dataset.nodeType = o.type, o.type === "skill")
      l.append(An(i(o.id), r.chipLabel)), l.append(Et("remove", "×", a.remove, r.chipButton));
    else {
      const c = e.attachments.find((u) => u.id === o.id);
      if (l.dataset.status = (c == null ? void 0 : c.status) ?? "ready", l.dataset.kind = (c == null ? void 0 : c.kind) ?? "", c != null && c.error && (l.title = c.error), (c == null ? void 0 : c.kind) === "image" && c.previewUrl) {
        const u = document.createElement("img");
        u.className = r.inlineThumb, u.src = c.previewUrl, u.alt = c.name, u.draggable = !1, l.append(u);
      }
      l.append(An((c == null ? void 0 : c.name) ?? "", r.chipLabel)), (c == null ? void 0 : c.status) === "error" && l.append(Et("retry", a.retry, a.retry, r.chipButton)), l.append(Et("remove", "×", a.remove, r.chipButton));
    }
    t.appendChild(l);
  }
}
function An(t, e) {
  const i = document.createElement("span");
  return i.className = e, i.textContent = t, i;
}
function Et(t, e, i, r) {
  const a = document.createElement("button");
  return a.type = "button", a.dataset.action = t, a.className = r, a.textContent = e, a.setAttribute("aria-label", i), a;
}
const ss = ({ canvas: t, rect: e, className: i, onChange: r }) => {
  const a = R(null), o = R(null);
  ee(() => {
    const c = a.current;
    if (c)
      return t.style.width = "100%", t.style.height = "auto", t.style.display = "block", c.insertBefore(t, c.firstChild), () => {
        t.remove();
      };
  }, [t]);
  const l = (c) => {
    const u = a.current;
    if (!u || t.width < 1 || t.height < 1) return null;
    const d = u.getBoundingClientRect();
    if (d.width < 1 || d.height < 1) return null;
    const f = Math.round((c.clientX - d.left) / d.width * t.width), h = Math.round((c.clientY - d.top) / d.height * t.height);
    return {
      x: Math.max(0, Math.min(t.width, f)),
      y: Math.max(0, Math.min(t.height, h))
    };
  };
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      ref: a,
      className: i,
      onMouseDown: (c) => {
        const u = l(c);
        u && (o.current = u);
      },
      onMouseMove: (c) => {
        const u = o.current;
        if (!u) return;
        const d = l(c);
        if (!d) return;
        const f = Math.abs(d.x - u.x), h = Math.abs(d.y - u.y);
        f < 4 && h < 4 || r({
          x: Math.min(u.x, d.x),
          y: Math.min(u.y, d.y),
          w: f,
          h
        });
      },
      onMouseUp: () => {
        o.current = null;
      },
      onMouseLeave: () => {
        o.current = null;
      },
      children: /* @__PURE__ */ n.jsx(
        "div",
        {
          style: {
            position: "absolute",
            left: `${e.x / t.width * 100}%`,
            top: `${e.y / t.height * 100}%`,
            width: `${e.w / t.width * 100}%`,
            height: `${e.h / t.height * 100}%`,
            outline: "2px solid #1677ff",
            boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.45)",
            pointerEvents: "none",
            zIndex: 1
          }
        }
      )
    }
  );
}, Wt = "ez-file:";
function ls() {
  const t = {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`
  }, e = localStorage.getItem("orgID");
  return e && (t["X-Scope-OrgID"] = e), t;
}
async function wr(t) {
  const e = await fetch(`/api/files/${encodeURIComponent(t)}`, {
    headers: ls()
  });
  if (!e.ok)
    throw new Error("Failed to load file");
  return e.blob();
}
const jr = ({
  fileId: t,
  alt: e,
  className: i
}) => {
  const [r, a] = C(null), [o, l] = C(!1);
  return ee(() => {
    let c = null, u = !1;
    return l(!1), a(null), (async () => {
      try {
        const d = await wr(t);
        if (u) return;
        c = URL.createObjectURL(d), a(c);
      } catch {
        u || l(!0);
      }
    })(), () => {
      u = !0, c && URL.revokeObjectURL(c);
    };
  }, [t]), o ? /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": e || "Image unavailable", children: "Image unavailable" }) : r ? /* @__PURE__ */ n.jsx("img", { src: r, alt: e, className: i, style: { maxWidth: "100%", borderRadius: 8 } }) : /* @__PURE__ */ n.jsx(Oe, { size: "small" });
}, wl = (t) => {
  const { src: e, alt: i, className: r } = t;
  if (typeof e == "string" && e.startsWith(Wt)) {
    const a = e.slice(Wt.length);
    if (a)
      return /* @__PURE__ */ n.jsx(jr, { fileId: a, alt: typeof i == "string" ? i : void 0, className: r });
  }
  return typeof e == "string" ? /* @__PURE__ */ n.jsx("img", { src: e, alt: typeof i == "string" ? i : void 0, className: r, style: { maxWidth: "100%" } }) : null;
}, cs = {
  ALLOWED_URI_REGEXP: new RegExp(
    `^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${Wt.slice(0, -1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,
    "i"
  )
}, vr = ce(({ token: t, css: e }) => ({
  root: e`
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-end;
    width: 100%;
  `,
  text: e`
    width: 100%;
    text-align: inherit;
  `,
  image: e`
    max-width: min(100%, 320px);
    border-radius: 8px;
    overflow: hidden;
  `,
  audioPlayer: e`
    display: flex;
    align-items: center;
    gap: 8px;
    width: min(100%, 240px);
    min-width: 180px;
    padding: 4px 8px 4px 4px;
    border-radius: 8px;
    background: ${t.colorFillQuaternary};
    border: 1px solid ${t.colorBorderSecondary};
  `,
  playButton: e`
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    color: ${t.colorTextLightSolid};
    background: ${t.colorPrimary};
    font-size: 11px;
    transition: opacity 0.15s ease;
    &:hover {
      opacity: 0.88;
    }
    &:disabled {
      cursor: wait;
      opacity: 0.65;
    }
  `,
  audioBody: e`
    flex: 1;
    min-width: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 3px;
  `,
  progressTrack: e`
    position: relative;
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: ${t.colorFillSecondary};
    cursor: pointer;
  `,
  progressFill: e`
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: ${t.colorPrimary};
    pointer-events: none;
  `,
  timeRow: e`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    line-height: 1;
    color: ${t.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,
  timeCurrent: e`
    flex: none;
  `,
  timeDuration: e`
    flex: none;
    margin-left: auto;
  `,
  chip: e`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 0 8px;
    border-radius: 999px;
    background: ${t.colorFillSecondary};
    font-size: 13px;
    user-select: none;
  `
}));
function En(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const e = Math.floor(t), i = Math.floor(e / 60), r = e % 60;
  return `${i}:${r.toString().padStart(2, "0")}`;
}
const ds = ({
  part: t,
  playLabel: e,
  pauseLabel: i
}) => {
  const { styles: r } = vr(), a = R(null), o = R(null), l = R(null), c = R(0), u = R(!1), [d, f] = C(!1), [h, p] = C(!1), [w, x] = C(0), [T, F] = C(0), b = ue((S) => {
    !Number.isFinite(S) || S <= 0 || Math.abs(c.current - S) < 0.01 || (c.current = S, F(S));
  }, []), g = ue((S) => {
    if (Number.isFinite(S.duration) && S.duration > 0) {
      b(S.duration);
      return;
    }
    if (u.current) return;
    u.current = !0;
    const I = () => {
      !Number.isFinite(S.duration) || S.duration === 1 / 0 || (S.removeEventListener("timeupdate", I), b(S.duration), S.currentTime = 0, u.current = !1, x(0));
    };
    S.addEventListener("timeupdate", I);
    try {
      S.currentTime = 1e101;
    } catch {
      u.current = !1, S.removeEventListener("timeupdate", I);
    }
  }, [b]), j = ue(async () => {
    if (a.current && o.current) return a.current;
    const S = await wr(t.file_id);
    o.current = URL.createObjectURL(S);
    const I = new Audio(o.current);
    return I.preload = "metadata", I.ontimeupdate = () => {
      u.current || x(I.currentTime), c.current <= 0 && Number.isFinite(I.duration) && I.duration > 0 && b(I.duration);
    }, I.onloadedmetadata = () => g(I), I.ondurationchange = () => {
      Number.isFinite(I.duration) && I.duration > 0 && b(I.duration);
    }, I.onended = () => {
      b(Math.max(I.duration || 0, I.currentTime, c.current)), f(!1), x(0);
    }, a.current = I, I;
  }, [b, t.file_id, g]);
  ee(() => {
    let S = !1;
    return (async () => {
      try {
        const I = await j();
        if (S) return;
        I.load();
      } catch {
      }
    })(), () => {
      var I;
      S = !0, (I = a.current) == null || I.pause(), o.current && (URL.revokeObjectURL(o.current), o.current = null), a.current = null;
    };
  }, [j]);
  const L = ue(async () => {
    if (d && a.current) {
      a.current.pause(), f(!1);
      return;
    }
    p(!0);
    try {
      await (await j()).play(), f(!0);
    } catch {
      f(!1);
    } finally {
      p(!1);
    }
  }, [j, d]), $ = ue(async (S) => {
    const I = l.current;
    if (!I || T <= 0) return;
    const X = I.getBoundingClientRect();
    if (X.width <= 0) return;
    const k = Math.min(1, Math.max(0, (S.clientX - X.left) / X.width)) * T;
    try {
      const M = await j();
      M.currentTime = k, x(k);
    } catch {
    }
  }, [T, j]), Z = T > 0 ? Math.min(100, w / T * 100) : 0;
  return /* @__PURE__ */ n.jsxs("div", { className: r.audioPlayer, children: [
    /* @__PURE__ */ n.jsx(
      "button",
      {
        type: "button",
        className: r.playButton,
        "aria-label": d ? i : e,
        disabled: h,
        onClick: () => void L(),
        children: d ? /* @__PURE__ */ n.jsx(On, {}) : /* @__PURE__ */ n.jsx(Xi, {})
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { className: r.audioBody, children: [
      /* @__PURE__ */ n.jsx(
        "div",
        {
          ref: l,
          className: r.progressTrack,
          role: "slider",
          "aria-label": t.name,
          "aria-valuemin": 0,
          "aria-valuemax": Math.floor(T) || 0,
          "aria-valuenow": Math.floor(w),
          tabIndex: 0,
          onClick: (S) => {
            $(S);
          },
          children: /* @__PURE__ */ n.jsx("div", { className: r.progressFill, style: { width: `${Z}%` } })
        }
      ),
      /* @__PURE__ */ n.jsxs("div", { className: r.timeRow, children: [
        /* @__PURE__ */ n.jsx("span", { className: r.timeCurrent, children: En(w) }),
        /* @__PURE__ */ n.jsx("span", { className: r.timeDuration, children: T > 0 ? En(T) : "--:--" })
      ] })
    ] })
  ] });
}, jl = ({ parts: t, components: e }) => {
  const { styles: i } = vr(), { t: r } = U("ai"), a = r("chat.playAudio", { defaultValue: "Play" }), o = r("chat.pauseAudio", { defaultValue: "Pause" });
  return /* @__PURE__ */ n.jsx("div", { className: i.root, children: t.map((l, c) => {
    const u = `${l.type}-${c}`;
    switch (l.type) {
      case "text":
        return l.text ? /* @__PURE__ */ n.jsx("div", { className: i.text, children: /* @__PURE__ */ n.jsx(
          la,
          {
            paragraphTag: "div",
            content: l.text,
            components: e,
            config: { breaks: !0 },
            dompurifyConfig: cs
          }
        ) }, u) : null;
      case "image":
        return /* @__PURE__ */ n.jsx("div", { className: i.image, children: /* @__PURE__ */ n.jsx(jr, { fileId: l.file_id, alt: l.name }) }, u);
      case "audio":
        return /* @__PURE__ */ n.jsx(
          ds,
          {
            part: l,
            playLabel: a,
            pauseLabel: o
          },
          u
        );
      case "file":
        return /* @__PURE__ */ n.jsx("span", { className: i.chip, title: l.name, children: l.name }, u);
      case "skill":
        return /* @__PURE__ */ n.jsx("span", { className: i.chip, children: l.name }, u);
      default:
        return null;
    }
  }) });
};
function us(t) {
  if (!t || typeof t != "object")
    return null;
  const e = t;
  switch (e.type) {
    case "text":
      return typeof e.text == "string" ? { type: "text", text: e.text } : null;
    case "image":
      return typeof e.file_id == "string" && e.file_id ? {
        type: "image",
        file_id: e.file_id,
        mime: e.mime ?? "",
        name: e.name ?? "image"
      } : null;
    case "audio":
      return typeof e.file_id == "string" && e.file_id ? {
        type: "audio",
        file_id: e.file_id,
        mime: e.mime ?? "",
        name: e.name ?? "audio"
      } : null;
    case "file":
      return typeof e.file_id == "string" && e.file_id ? {
        type: "file",
        file_id: e.file_id,
        mime: e.mime ?? "",
        name: e.name ?? "file"
      } : null;
    case "skill":
      return typeof e.id == "string" && e.id && typeof e.name == "string" ? {
        type: "skill",
        skill_type: e.skill_type === "domain" ? "domain" : "skill",
        id: e.id,
        name: e.name
      } : null;
    default:
      return null;
  }
}
function vl(t) {
  if (t == null || typeof t != "object")
    return;
  const e = t.parts;
  if (!Array.isArray(e) || e.length === 0)
    return;
  const i = [];
  for (const r of e) {
    const a = us(r);
    a && i.push(a);
  }
  return i.length > 0 ? i : void 0;
}
function kl(t) {
  return ((t == null ? void 0 : t.length) ?? 0) > 0;
}
export {
  wl as $,
  yn as A,
  ro as B,
  Os as C,
  Xs as D,
  cl as E,
  io as F,
  no as G,
  tt as H,
  zs as I,
  rl as J,
  ml as K,
  ct as L,
  qs as M,
  gl as N,
  $s as O,
  Ps as P,
  we as Q,
  Bs as R,
  Qs as S,
  Ks as T,
  dl as U,
  Xe as V,
  Hs as W,
  vl as X,
  yl as Y,
  bl as Z,
  xl as _,
  Us as a,
  cs as a0,
  kl as a1,
  jl as a2,
  fl as a3,
  hl as a4,
  Ra as b,
  Ws as c,
  Ds as d,
  Rs as e,
  Pa as f,
  Vs as g,
  Ys as h,
  Gs as i,
  el as j,
  Zs as k,
  qn as l,
  ha as m,
  il as n,
  tl as o,
  ur as p,
  nl as q,
  Js as r,
  dr as s,
  _s as t,
  al as u,
  ol as v,
  sl as w,
  ll as x,
  ul as y,
  pl as z
};
