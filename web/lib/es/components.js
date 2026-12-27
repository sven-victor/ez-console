import { j as n, L as _r } from "./vendor.js";
import { Navigate as fn, useNavigate as Ut, Link as Ve, useLocation as Or } from "react-router-dom";
import { u as Ht, a as Wt, b as Kt, c as Ur, d as Hr } from "./contexts.js";
import { g as Wr, i as Kr, a as qr, b as Jr, f as ft, c as Yr, t as Xr, d as Gr, e as Zr, A as je, h as Qr, j as ei, r as ti, k as ni } from "./base.js";
import { Spin as _e, Result as At, Dropdown as xt, Avatar as ri, Upload as ii, Modal as Qe, Popover as An, List as Fe, Image as ai, Divider as En, Skeleton as oi, Progress as si, Typography as he, Button as V, Tag as be, Badge as li, Space as se, Tooltip as qe, Layout as Oe, Breadcrumb as ci, Menu as Je, App as Te, Popconfirm as qt, Input as ae, Table as Jt, Form as H, Alert as Ke, Segmented as Et, Steps as di, QRCode as ui, Empty as Pn, Checkbox as pi, Drawer as mi, Card as Pt, Row as hi, Col as He, AutoComplete as fi, Select as Rn, DatePicker as xi, InputNumber as Ct, Switch as gi, Flex as st, Collapse as yi } from "antd";
import { useTranslation as q } from "react-i18next";
import * as bi from "@ant-design/icons";
import { UploadOutlined as wi, CheckOutlined as ji, TeamOutlined as vi, UnorderedListOutlined as ki, DownloadOutlined as Si, BellOutlined as Ci, SunOutlined as Rt, MoonOutlined as Dt, MenuUnfoldOutlined as Dn, MenuFoldOutlined as zn, UserOutlined as Ti, RightOutlined as Ii, AppstoreOutlined as Ni, MoreOutlined as Mi, PlusOutlined as Li, ClockCircleFilled as Fi, MailOutlined as Ai, EyeOutlined as $n, EyeInvisibleOutlined as Ei, ApiOutlined as Pi, LaptopOutlined as Ri, EnvironmentOutlined as Di, GlobalOutlined as zi, ClockCircleOutlined as $i, AlignLeftOutlined as Vi, CodeOutlined as Bi, SearchOutlined as _i, UndoOutlined as Oi, AudioOutlined as Ui, PauseOutlined as Vn, ArrowUpOutlined as Hi, CaretRightOutlined as Wi } from "@ant-design/icons";
import zt, { useState as C, useEffect as te, useCallback as de, useRef as R, useMemo as Ye, Suspense as Yt, forwardRef as Ki, useImperativeHandle as qi, lazy as Bn, useLayoutEffect as Ji } from "react";
import { a as Y } from "./index.js";
import { useRequest as ue } from "ahooks";
import { createStyles as me, useThemeMode as et } from "antd-style";
import P from "classnames";
import { createPortal as Yi } from "react-dom";
import { A as Xi, a as Gi } from "./ai-chat-layout.js";
import { b as Tt, A as _n } from "./client.js";
import Zi from "antd-img-crop";
import Qi from "react-infinite-scroll-component";
import { isString as ea } from "lodash-es";
import ta from "@uiw/react-json-view";
import { XMarkdown as na } from "@ant-design/x-markdown";
const lt = ({ style: t, size: e = "large" }) => /* @__PURE__ */ n.jsx("div", { style: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  width: "100%",
  ...t
}, children: /* @__PURE__ */ n.jsx(_e, { size: e }) }), Cs = ({
  element: t,
  requiredPermission: e,
  requiredPermissions: i
}) => {
  const { t: r } = q(), { user: a, loading: o, error: l } = Ht(), { hasPermission: c, hasAllPermissions: d } = Wt();
  return o ? /* @__PURE__ */ n.jsx(lt, {}) : l ? l.code === "E4011" ? /* @__PURE__ */ n.jsx(lt, {}) : /* @__PURE__ */ n.jsx(
    At,
    {
      status: "500",
      title: "500",
      subTitle: r("login.fetchCurrentUserError", { defaultValue: "Failed to fetch current user: {{error}}", error: (l == null ? void 0 : l.message) || l })
    }
  ) : a ? e && !c(e) ? /* @__PURE__ */ n.jsx(fn, { to: "/forbidden", replace: !0 }) : i && !d(i) ? /* @__PURE__ */ n.jsx(fn, { to: "/forbidden", replace: !0 }) : t : (window.location.href = Wr("/login?redirect=" + encodeURIComponent(window.location.href)), null);
}, ra = me(({ token: t, css: e }) => ({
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
  const { styles: o } = ra();
  return i ? /* @__PURE__ */ n.jsx(n.Fragment, {}) : /* @__PURE__ */ n.jsx(
    xt,
    {
      popupRender: e,
      overlayClassName: P(o.container, t),
      ...a,
      children: /* @__PURE__ */ n.jsx("span", { className: o.iconStyle, children: r })
    }
  );
}, ia = () => /* @__PURE__ */ n.jsxs(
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
), aa = me(() => ({
  menuItemStyle: {
    minWidth: "160px"
  },
  menuItemIconStyle: {
    marginRight: "8px"
  }
})), On = [
  { lang: "en-US", label: "English", icon: "🇺🇸" },
  { lang: "sv-SE", label: "Svenska", icon: "🇸🇪" },
  { lang: "ar-AE", label: "العربية", icon: "🇦🇪" },
  { lang: "de-DE", label: "Deutsch", icon: "🇩🇪" },
  { lang: "es-ES", label: "Español", icon: "🇪🇸" },
  { lang: "fr-FR", label: "Français", icon: "🇫🇷" },
  { lang: "zh-CN", label: "中文", icon: "🇨🇳" }
], Ts = ({
  transformLangConfig: t = (i) => i,
  className: e
}) => {
  const { i18n: i } = q(), { styles: r } = aa(), a = (l) => {
    i.changeLanguage(l);
  }, o = {
    selectedKeys: [i.language],
    onClick: (l) => {
      a(l.key);
    },
    items: t(On).map((l) => ({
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
      children: /* @__PURE__ */ n.jsx(ia, {})
    }
  );
}, oa = me(({ css: t }) => ({
  avatarItem: t`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `
})), Xt = (t) => ea(t) && t.match(/^[-_a-zA-Z0-9]+$/) ? Tt.endsWith("/") ? Tt + `files/${t}` : Tt + `/files/${t}` : t, xn = ({ src: t, fallback: e, ...i }) => /* @__PURE__ */ n.jsx(ri, { src: Xt(t), icon: e, ...i }), sa = ({ onChange: t, shape: e = "square" }) => {
  const [i, r] = C([]), { styles: a } = oa(), [o, l] = C(!1), [c, d] = C(!0), [u, f] = C(0), { run: h, loading: p } = ue(() => Y.base.listFiles({ current: u + 1, page_size: 40, file_type: "avatar", access: "public", search: "" }), {
    manual: !0,
    onSuccess: ({ data: x }) => {
      console.log(x), r([...i, ...x]), d(x.length === 40), f(u + 1);
    }
  }), b = () => {
    d(!0), f(0), r([]);
  };
  return /* @__PURE__ */ n.jsx(
    An,
    {
      style: { zIndex: 1e3 },
      onOpenChange: (x) => {
        l(x), x ? h() : b();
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
            Qi,
            {
              dataLength: i.length,
              next: () => {
                h();
              },
              hasMore: c,
              loader: /* @__PURE__ */ n.jsx(oi, { avatar: !0, paragraph: { rows: 1 }, active: !0 }),
              endMessage: /* @__PURE__ */ n.jsx(En, { plain: !0, children: "End" }),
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
                      onClick: (I) => {
                        I.stopPropagation(), t == null || t(x), l(!1), b();
                      },
                      children: /* @__PURE__ */ n.jsx(ai, { src: Xt(x), placeholder: /* @__PURE__ */ n.jsx(_e, { size: "default" }), preview: !1 })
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
        wi,
        {
          shape: e,
          style: { width: 112, height: 112, placeContent: "center" }
        }
      )
    }
  );
}, la = ({ value: t, onChange: e, shape: i, ...r }) => {
  const [a, o] = C(void 0), [l, c] = C(!1), [d, u] = C(void 0), f = async (h) => {
    c(!0), u(h.url ?? h.preview);
  };
  return te(() => {
    o(t ? {
      uid: t,
      name: t,
      url: Xt(t)
    } : void 0);
  }, [t]), /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      Zi,
      {
        beforeCrop: async (h) => {
          if (h.type === "image/svg+xml") {
            const p = await Y.base.uploadFile({ type: "avatar" }, h);
            return p.length > 0 && (e == null || e(p[0].id)), !1;
          }
          return !0;
        },
        children: /* @__PURE__ */ n.jsx(
          ii,
          {
            customRequest: async (h) => {
              var b, x;
              const p = await Y.base.uploadFile({ type: "avatar", access: "public" }, h.file);
              p.length > 0 ? ((b = h.onSuccess) == null || b.call(h, p[0].id), e == null || e(p[0].id)) : (x = h.onError) == null || x.call(h, new Error("Upload file failed"));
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
            children: a ? void 0 : /* @__PURE__ */ n.jsx(sa, { shape: i, onChange: e })
          }
        )
      }
    ),
    /* @__PURE__ */ n.jsx(Qe, { getContainer: ".site-layout", open: l, footer: null, onCancel: () => c(!1), children: /* @__PURE__ */ n.jsx("img", { style: { width: "100%" }, src: d }) })
  ] });
}, Is = ({
  className: t,
  align: e,
  getPopupContainer: i
}) => {
  const { t: r } = q("common"), { user: a } = Ht(), { currentOrgId: o, setCurrentOrgId: l } = Kt(), c = (a == null ? void 0 : a.organizations) || [], d = (p) => {
    l(p), window.location.reload();
  };
  if (c.length === 0)
    return null;
  const u = c.find((p) => p.id === o), f = u ? u.name : r("organization.global", { defaultValue: "Global" }), h = [
    ...c.map((p) => ({
      key: p.id,
      label: /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ n.jsx("span", { children: p.name }),
        o === p.id && /* @__PURE__ */ n.jsx(ji, {})
      ] }),
      onClick: () => d(p.id)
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
        /* @__PURE__ */ n.jsx(vi, { style: { marginRight: 4 } }),
        /* @__PURE__ */ n.jsx("span", { style: { height: "1em", lineHeight: "1em", marginLeft: "5px" }, children: f })
      ]
    }
  );
}, ca = {
  pending: "default",
  running: "processing",
  success: "success",
  failed: "error",
  cancelled: "default"
}, Ns = ({ className: t }) => {
  const { t: e } = q("task"), i = Ut(), { user: r } = Ur(), { tasksDropdownOpen: a, setTasksDropdownOpen: o, tasks: l, setTasks: c } = Kt(), { runAsync: d, loading: u } = ue(async () => Y.tasks.listUserTasks({}), {
    onSuccess: (p) => {
      Kr(l, p, (b, x) => b.id === x.id && b.status === x.status && b.progress === x.progress) || c(p);
    },
    pollingInterval: a ? 3e3 : 6e4,
    ready: !!r,
    refreshDeps: [r]
  });
  te(() => {
    a && d();
  }, [a]);
  const f = async (p) => {
    const b = await Y.base.downloadFile({ fileKey: p }, { params: { method: "sign" } }), x = `/api/files/${p}?signature=${b.signature}&expires=${b.expires}`;
    window.open(x, "_blank");
  }, h = () => /* @__PURE__ */ n.jsxs("div", { style: { width: 520, maxHeight: 500, overflow: "auto", padding: 8 }, children: [
    /* @__PURE__ */ n.jsx(
      Fe,
      {
        size: "small",
        dataSource: l,
        loading: u,
        renderItem: (p) => /* @__PURE__ */ n.jsx(
          Fe.Item,
          {
            extra: /* @__PURE__ */ n.jsx(be, { color: ca[p.status], style: { marginLeft: 6 }, children: e(`status.${p.status}`, { defaultValue: p.status }) }),
            actions: [
              p.artifact_file_key && /* @__PURE__ */ n.jsx(
                V,
                {
                  type: "text",
                  size: "small",
                  icon: /* @__PURE__ */ n.jsx(Si, {}),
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
                description: (p.status === "running" || p.status === "pending") && /* @__PURE__ */ n.jsx(si, { percent: p.progress ?? 0, size: "small", style: { marginTop: 4 } })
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
    /* @__PURE__ */ n.jsx(ki, { style: { marginRight: 4 } }),
    /* @__PURE__ */ n.jsx("span", { style: { height: "1em", lineHeight: "1em", marginLeft: 2 }, children: e("tasks", { defaultValue: "Tasks" }) })
  ] });
}, da = 20, Ms = ({ className: t }) => {
  const { t: e } = q("inbox"), i = Ut(), { user: r } = Ht(), { inboxUnreadCount: a, inboxRevision: o, setInboxUnreadCount: l, bumpInboxRevision: c } = Kt(), [d, u] = C(!1), { data: f = [], loading: h, run: p } = ue(
    async () => (await Y.inbox.listInboxMessages({
      current: 1,
      page_size: da
    })).data ?? [],
    {
      ready: !!r,
      refreshDeps: [r == null ? void 0 : r.id, o]
    }
  ), b = async (A) => {
    await Y.inbox.markInboxMessageRead({ id: A }), c(), p();
  }, x = async () => {
    await Y.inbox.markAllInboxMessagesRead(), l(0), c(), p();
  }, I = () => /* @__PURE__ */ n.jsxs("div", { style: { width: 420, maxHeight: 500, overflow: "auto", padding: 8 }, children: [
    /* @__PURE__ */ n.jsx(
      Fe,
      {
        size: "small",
        dataSource: f,
        loading: h,
        locale: { emptyText: e("empty", { defaultValue: "No messages" }) },
        renderItem: (A) => {
          const j = qr(A);
          return /* @__PURE__ */ n.jsx(
            Fe.Item,
            {
              style: { cursor: j ? "pointer" : "default" },
              onClick: () => {
                j && b(A.id);
              },
              children: /* @__PURE__ */ n.jsx(
                Fe.Item.Meta,
                {
                  title: /* @__PURE__ */ n.jsx(he.Text, { strong: j, ellipsis: { tooltip: !0 }, children: Yr(e, A) }),
                  description: /* @__PURE__ */ n.jsxs(se, { direction: "vertical", size: 0, style: { width: "100%" }, children: [
                    /* @__PURE__ */ n.jsx(he.Text, { type: "secondary", ellipsis: { tooltip: !0 }, children: Jr(e, A) }),
                    /* @__PURE__ */ n.jsx(he.Text, { type: "secondary", style: { fontSize: 12 }, children: A.created_at ? ft(A.created_at) : "" })
                  ] })
                }
              )
            },
            A.id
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
            u(!1), i("/inbox");
          },
          children: e("viewAll", { defaultValue: "View all" })
        }
      )
    ] })
  ] });
  return /* @__PURE__ */ n.jsx(tt, { className: t, overlay: I, placement: "bottomRight", open: d, onOpenChange: u, children: /* @__PURE__ */ n.jsx(li, { count: a, size: "small", overflowCount: 99, children: /* @__PURE__ */ n.jsx(Ci, { style: { marginRight: 4, height: 18, width: 18, fontSize: 18 } }) }) });
}, Ls = ({
  className: t
}) => {
  const { t: e } = q("common"), { themeMode: i, setThemeMode: r } = et();
  return /* @__PURE__ */ n.jsx(
    tt,
    {
      className: t,
      menu: {
        items: [
          { key: "light", label: /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(Rt, {}),
            " ",
            e("light", { defaultValue: "Light Mode" })
          ] }) },
          { key: "dark", label: /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(Dt, {}),
            " ",
            e("dark", { defaultValue: "Dark Mode" })
          ] }) }
        ],
        onClick: ({ key: a }) => {
          r(a);
        },
        selectedKeys: [i]
      },
      children: i === "light" ? /* @__PURE__ */ n.jsx(Rt, {}) : /* @__PURE__ */ n.jsx(Dt, {})
    },
    "theme-switch"
  );
}, ua = me(({ token: t, css: e }) => ({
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
})), Fs = ({
  onResize: t,
  minWidth: e = 300,
  maxWidth: i = window.innerWidth * 0.5,
  rootClassName: r = ""
}) => {
  const { styles: a } = ua(), [o, l] = C(!1), c = de((f) => {
    f.preventDefault(), l(!0);
  }, []), d = de(
    (f) => {
      if (!o) return;
      const h = window.innerWidth - f.clientX, p = Math.max(e, Math.min(i, h));
      t(p);
    },
    [o, e, i, t]
  ), u = de(() => {
    l(!1);
  }, []);
  return te(() => {
    if (o)
      return document.addEventListener("mousemove", d), document.addEventListener("mouseup", u), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", () => {
        document.removeEventListener("mousemove", d), document.removeEventListener("mouseup", u), document.body.style.cursor = "", document.body.style.userSelect = "";
      };
  }, [o, d, u]), /* @__PURE__ */ n.jsx(
    "div",
    {
      onMouseDown: c,
      className: P(a.root, r),
      children: /* @__PURE__ */ n.jsx(
        "div",
        {
          className: P(a.grip)
        }
      )
    }
  );
}, Be = 40, pa = 28, ma = 6, Un = "ai-chat-float-pos", ha = me(({ token: t, css: e }) => ({
  root: e`
    position: fixed;
    z-index: 1050;
    width: ${Be}px;
    height: ${Be}px;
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
function xe(t, e, i) {
  return Math.min(Math.max(t, e), i);
}
function Ae() {
  return Math.max(0, window.innerWidth - Be);
}
function Ee() {
  return Math.max(0, window.innerHeight - Be);
}
function It() {
  const t = Ae(), e = Ee();
  return {
    rx: t > 0 ? xe((t - 24) / t, 0, 1) : 1,
    ry: e > 0 ? xe((e - 24) / e, 0, 1) : 1,
    edge: null
  };
}
function Hn(t, e, i) {
  let r = xe(t, 0, Ae()), a = xe(e, 0, Ee());
  return i === "left" && (r = 0), i === "right" && (r = Ae()), i === "top" && (a = 0), i === "bottom" && (a = Ee()), { x: r, y: a, edge: i };
}
function Wn(t) {
  const e = Ae(), i = Ee();
  return {
    rx: e > 0 ? xe(t.x / e, 0, 1) : 0,
    ry: i > 0 ? xe(t.y / i, 0, 1) : 0,
    edge: t.edge
  };
}
function gn(t) {
  return Hn(t.rx * Ae(), t.ry * Ee(), t.edge);
}
function fa() {
  try {
    const t = localStorage.getItem(Un);
    if (!t) return It();
    const e = JSON.parse(t);
    return typeof e.rx == "number" && typeof e.ry == "number" ? {
      rx: xe(e.rx, 0, 1),
      ry: xe(e.ry, 0, 1),
      edge: e.edge ?? null
    } : typeof e.x == "number" && typeof e.y == "number" ? Wn({
      x: xe(e.x, 0, Ae()),
      y: xe(e.y, 0, Ee()),
      edge: e.edge ?? null
    }) : It();
  } catch {
    return It();
  }
}
function yn(t) {
  localStorage.setItem(Un, JSON.stringify(t));
}
function xa(t, e) {
  const i = t, r = window.innerWidth - (t + Be), a = e, o = window.innerHeight - (e + Be), l = Math.min(i, r, a, o);
  return l > pa ? null : l === i ? "left" : l === r ? "right" : l === a ? "top" : "bottom";
}
const ga = ({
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
] }), As = ({ icon: t }) => {
  const { styles: e } = ha(), { setVisible: i, visible: r } = Hr(), { t: a } = q("common"), o = R(
    typeof window > "u" ? { rx: 1, ry: 1, edge: null } : fa()
  ), [l, c] = C(
    () => typeof window > "u" ? { x: 0, y: 0, edge: null } : gn(o.current)
  ), [d, u] = C(!1), f = R(null), h = R(l);
  h.current = l;
  const p = !d && l.edge === "left" ? e.dockLeft : !d && l.edge === "right" ? e.dockRight : !d && l.edge === "top" ? e.dockTop : !d && l.edge === "bottom" ? e.dockBottom : void 0, b = de((y) => {
    const k = Wn(y);
    o.current = k, yn(k), c(y);
  }, []), x = de(() => {
    f.current || c(gn(o.current));
  }, []);
  te(() => (yn(o.current), window.addEventListener("resize", x), () => window.removeEventListener("resize", x)), [x]);
  const I = (y) => {
    y.button === 0 && (y.currentTarget.setPointerCapture(y.pointerId), f.current = {
      pointerId: y.pointerId,
      startX: y.clientX,
      startY: y.clientY,
      originX: h.current.x,
      originY: h.current.y,
      moved: !1
    }, u(!0));
  }, A = (y) => {
    const k = f.current;
    if (!k || k.pointerId !== y.pointerId) return;
    const F = y.clientX - k.startX, $ = y.clientY - k.startY;
    !k.moved && Math.hypot(F, $) > ma && (k.moved = !0), c({
      x: xe(k.originX + F, 0, Ae()),
      y: xe(k.originY + $, 0, Ee()),
      edge: null
    });
  }, j = (y) => {
    const k = f.current;
    if (!k || k.pointerId !== y.pointerId) return;
    try {
      y.currentTarget.releasePointerCapture(y.pointerId);
    } catch {
    }
    const F = !k.moved;
    if (f.current = null, u(!1), F) {
      i(!0);
      return;
    }
    const $ = xa(h.current.x, h.current.y);
    b(Hn(h.current.x, h.current.y, $));
  };
  return r ? null : Yi(
    /* @__PURE__ */ n.jsx(
      qe,
      {
        title: a("ai.openAssistant", { defaultValue: "Open AI Assistant" }),
        placement: "left",
        mouseEnterDelay: 0.4,
        open: d ? !1 : void 0,
        children: /* @__PURE__ */ n.jsx(
          "button",
          {
            type: "button",
            "aria-label": a("ai.openAssistant", { defaultValue: "Open AI Assistant" }),
            className: P(
              "ai-chat-float-button",
              e.root,
              d && e.dragging,
              !d && l.edge && e.docked,
              p
            ),
            style: { left: l.x, top: l.y },
            onPointerDown: I,
            onPointerMove: A,
            onPointerUp: j,
            onPointerCancel: j,
            children: t ?? /* @__PURE__ */ n.jsx("span", { className: e.body, children: /* @__PURE__ */ n.jsx(ga, { className: e.robot, eyeClassName: e.eye }) })
          }
        )
      }
    ),
    document.body
  );
}, $t = { background: "#001529", text: "rgba(255, 255, 255, 0.85)" };
function gt({ preset: t, menuStyle: e, isDarkMode: i, siderTheme: r, menuTheme: a }) {
  const o = i ? "light" : e ?? (t === "classic" ? "dark" : "light"), l = r ?? o;
  return {
    sider: l,
    siderMenu: a ?? l,
    header: a ?? o
  };
}
const { Header: ya, Content: ba, Footer: wa } = Oe, Kn = me(({ token: t, css: e }) => ({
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
})), qn = me(({ css: t }) => ({
  headerDark: t`
    && {
      background: ${$t.background};
      color: ${$t.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `
})), yt = ({
  header: t,
  headerClassName: e,
  className: i,
  content: r,
  footer: a,
  contentWrapper: o
}) => {
  const { styles: l } = Kn(), c = o === !1 ? r : /* @__PURE__ */ n.jsx(
    "div",
    {
      className: P("site-content-container", l.contentContainer, o == null ? void 0 : o.className),
      style: o == null ? void 0 : o.style,
      children: r
    }
  );
  return /* @__PURE__ */ n.jsxs(Oe, { className: P("site-layout", "main-layout", l.mainLayout, i), children: [
    t != null && t !== !1 && /* @__PURE__ */ n.jsx(ya, { className: P("site-header", l.header, e), children: t }),
    /* @__PURE__ */ n.jsx(ba, { className: P("site-content", l.content), children: c }),
    a != null && a !== !1 && /* @__PURE__ */ n.jsx(wa, { className: P("site-footer", l.footer), children: a })
  ] });
}, bt = ({
  pageClassName: t,
  className: e,
  canUseAIChat: i,
  aiChatProps: r,
  children: a
}) => {
  const { styles: o } = Kn();
  return /* @__PURE__ */ n.jsxs(Oe, { className: P("main-layout", o.layout, e, { [`page-${t}`]: t }), children: [
    a,
    i && /* @__PURE__ */ n.jsx(Xi, { icon: r == null ? void 0 : r.floatButtonIcon }),
    i && /* @__PURE__ */ n.jsx(Gi, { ...r })
  ] });
}, ct = { onDark: "rgba(255, 255, 255, 0.92)", onLight: "rgba(0, 0, 0, 0.88)" };
function Jn(t) {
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
function ja(t, e) {
  return t ? /* @__PURE__ */ n.jsx("img", { src: t, alt: "logo", className: e }) : /* @__PURE__ */ n.jsx(_e, {});
}
function wt(t) {
  const e = ja(t.siteIconUrl, t.logoClassName);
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
const { Sider: va } = Oe, ka = me(({ token: t, css: e }) => ({
  breadcrumb: e`
      margin-left: 8px;
    `,
  headerItems: e`
      margin-right: 20px;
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
      ${Jn(t.fontSizeLG + 2)}
      color: ${ct.onLight};
    `,
  layoutLogoNameDark: e`
      && {
        color: ${ct.onDark};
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
})), Sa = (t) => {
  const e = t.href || t.path;
  return e ? /* @__PURE__ */ n.jsx(Ve, { to: e, children: t.title }) : /* @__PURE__ */ n.jsx("span", { children: t.title });
}, Es = ({
  ctx: t,
  layoutConfig: e,
  siderWidth: i = 250,
  menuStyle: r,
  siteName: a,
  selectedMenuKeys: o,
  defaultOpenKeys: l,
  pageClassName: c,
  canUseAIChat: d,
  aiChatProps: u,
  onSiderCollapse: f
}) => {
  const { isDarkMode: h } = et(), { styles: p } = ka(), b = (e == null ? void 0 : e.siderProps) ?? {}, {
    className: x,
    width: I,
    theme: A,
    collapsible: j,
    breakpoint: y = "xxl"
  } = b, k = { ...b };
  delete k.className, delete k.width, delete k.theme, delete k.collapsed, delete k.defaultCollapsed, delete k.onCollapse, delete k.collapsible, delete k.breakpoint;
  const {
    className: F,
    theme: $,
    ...Q
  } = (e == null ? void 0 : e.menuProps) ?? {}, S = j ?? !0, N = t.collapsed, G = gt({ preset: "classic", menuStyle: r, isDarkMode: h, siderTheme: A, menuTheme: $ }), T = e == null ? void 0 : e.logo, v = e == null ? void 0 : e.breadcrumb, M = e == null ? void 0 : e.footer, z = e == null ? void 0 : e.contentWrapper;
  let B = null;
  if (T !== !1) {
    const E = wt({
      logoConfig: T,
      collapsed: N,
      siteIconUrl: t.siteIconUrl,
      siteName: a,
      theme: h ? "dark" : "light",
      layout: t.preset,
      logoClassName: p.layoutLogoImage,
      brandClassName: p.layoutLogoBrand,
      nameClassName: P(p.layoutLogoName, (h || G.sider === "dark") && p.layoutLogoNameDark),
      showNameWhenExpanded: !0
    });
    B = /* @__PURE__ */ n.jsx("div", { className: P("logo", p.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: P("layout-logo-container", p.layoutLogoContainer), children: E }) });
  }
  const ne = v === !1 ? null : /* @__PURE__ */ n.jsx(
    ci,
    {
      className: P("site-breadcrumb", p.breadcrumb, v == null ? void 0 : v.className),
      style: v == null ? void 0 : v.style,
      itemRender: (v == null ? void 0 : v.itemRender) ?? Sa,
      items: t.breadcrumbs
    }
  ), D = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs(se, { children: [
      S && /* @__PURE__ */ n.jsx(
        V,
        {
          type: "text",
          icon: N ? /* @__PURE__ */ n.jsx(Dn, {}) : /* @__PURE__ */ n.jsx(zn, {}),
          onClick: () => f(!N, "clickTrigger"),
          className: P("layout-menu-toggle", p.menuToggleButton)
        }
      ),
      ne
    ] }),
    /* @__PURE__ */ n.jsx("div", { className: P("header-items", p.headerItems), children: t.headerItems })
  ] }), U = M !== !1 ? M === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    a
  ] }) : M : void 0;
  return /* @__PURE__ */ n.jsxs(bt, { pageClassName: c, canUseAIChat: d, aiChatProps: u, children: [
    /* @__PURE__ */ n.jsxs(
      va,
      {
        ...k,
        width: I ?? i,
        breakpoint: y,
        collapsible: S,
        collapsed: N,
        onCollapse: f,
        className: P(p.menuSider, "layout-menu-sider", x),
        theme: G.sider,
        children: [
          B,
          /* @__PURE__ */ n.jsx(
            Je,
            {
              defaultOpenKeys: l,
              defaultSelectedKeys: ["1"],
              mode: "inline",
              ...Q,
              className: P("layout-menu", p.menu, F),
              theme: G.siderMenu,
              selectedKeys: [o],
              items: t.menuItems
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      yt,
      {
        header: D,
        content: t.content,
        footer: U,
        contentWrapper: z
      }
    )
  ] });
};
function Yn(t) {
  return t.replace(/_/g, " ").split(" ").map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function Ca(t, e) {
  return !t.permissions || t.permissions.length === 0 ? !0 : t.permissions.some((i) => e(i));
}
function Ta(t, e) {
  return {
    key: t.path ?? t.name,
    name: t.name,
    path: t.path,
    icon: t.icon,
    children: e && e.length > 0 ? e : void 0
  };
}
function Ia(t, e, i) {
  if (t.hideInMenu || !t.name || !Ca(t, e))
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
    }] : [Ta(t, r)];
  }
  return t.path ? [{
    key: t.path,
    name: t.name,
    path: t.path,
    icon: t.icon
  }] : [];
}
function Na(t, e) {
  return t.flatMap((i) => i.children && !i.name ? i.children : [i]).flatMap((i) => Ia(i, e, Na));
}
function Xn(t, e, i) {
  for (const r of e) {
    const a = t(r, { defaultValue: "" });
    if (a) return a;
  }
  return i;
}
function Gt(t, e, i) {
  const r = `menu.${[...e, t.name].join(".")}`, a = e.length > 0 ? [r, `menu.${t.name}`] : [r];
  return Xn(i, a, Yn(t.name));
}
function Zt(t, e, i) {
  const r = `menu.${[...e, t.name, t.name].join(".")}`;
  return Xn(i, [r, `menu.${t.name}`], Yn(t.name));
}
function Qt(t, e, i) {
  return t.children && t.children.length > 0 ? {
    key: t.key,
    icon: t.icon,
    label: Zt(t, e, i),
    children: t.children.map((r) => Qt(r, [...e, t.name], i))
  } : {
    key: t.path ?? t.key,
    icon: t.icon,
    label: Gt(t, e, i)
  };
}
function Ma(t, e) {
  return t.map((i) => Qt(i, [], e));
}
function Vt(t, e, i) {
  return t.flatMap((r) => r.children && r.children.length > 0 ? Vt(r.children, [...e, r.name], i) : r.path ? [{
    key: r.path,
    icon: r.icon,
    label: Gt(r, e, i)
  }] : []);
}
function Ps(t, e) {
  return t.flatMap((i) => i.children && i.children.length > 0 ? [{
    key: i.key,
    icon: i.icon,
    label: Zt(i, [], e),
    children: Vt(i.children, [i.name], e)
  }] : Vt([i], [], e));
}
function La(t, e) {
  return t.map((i) => i && !("icon" in i && i.icon) ? { ...i, icon: e } : i);
}
function Fa(t) {
  return t.flatMap((e) => !e || !("children" in e) || !e.children || !("key" in e) || e.key == null ? [] : [String(e.key)]);
}
function Rs(t, e) {
  return Ma(t, e);
}
function Aa(t, e) {
  return t.map((i) => ({
    key: i.path ?? i.name,
    icon: i.icon,
    label: i.children && i.children.length > 0 ? Zt(i, [], e) : Gt(i, [], e)
  }));
}
function Gn(t, e) {
  let i = -1;
  t.path && (e === t.path || t.path !== "/" && e.startsWith(t.path + "/")) && (i = t.path.length);
  for (const r of t.children ?? [])
    i = Math.max(i, Gn(r, e));
  return i;
}
function Zn(t, e) {
  let i, r = -1;
  for (const a of t) {
    const o = Gn(a, e);
    o > r && (i = a, r = o);
  }
  return r >= 0 ? i : void 0;
}
function Ea(t, e, i) {
  const r = Zn(t, e);
  return !(r != null && r.children) || r.children.length === 0 ? [] : r.children.map((a) => Qt(a, [r.name], i));
}
function Qn(t) {
  if (t.children && t.children.length > 0)
    for (const e of t.children) {
      const i = Qn(e);
      if (i) return i;
    }
  return t.path;
}
const { Sider: Pa } = Oe, at = 40, er = 4, Ra = me(({ token: t, css: e }, { collapsedWidth: i }) => ({
  collapsedPopup: e`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(i - at) / 2 + er}px;
      }
    `,
  headerItems: e`
      margin-right: 20px;
      display: flex;
      align-items: center;
      height: 46.08px;
      line-height: 46.08px;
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
      color: ${$t.text};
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
      ${Jn(t.fontSizeLG + 2)}
      color: ${ct.onLight};
    `,
  layoutLogoNameDark: e`
      && {
        color: ${ct.onDark};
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
function tr(t) {
  return t.map((e) => e && ("children" in e && e.children ? {
    ...e,
    children: tr(e.children)
  } : "key" in e && typeof e.key == "string" && e.key.startsWith("/") && "label" in e ? {
    ...e,
    label: /* @__PURE__ */ n.jsx(Ve, { to: e.key, children: e.label })
  } : e));
}
const Ds = ({
  ctx: t,
  layoutConfig: e,
  siderWidth: i = 250,
  menuStyle: r,
  siteName: a,
  selectedMenuKeys: o,
  pageClassName: l,
  canUseAIChat: c,
  aiChatProps: d,
  onSiderCollapse: u,
  user: f,
  onLogout: h,
  transformLangConfig: p = (b) => b
}) => {
  var Ie;
  const b = Number(((Ie = e == null ? void 0 : e.siderProps) == null ? void 0 : Ie.collapsedWidth) ?? 80), { styles: x, theme: I } = Ra({ collapsedWidth: b }), A = (b - at) / 2 + er - I.sizePopupArrow / 2 - I.marginXXS, { themeMode: j, setThemeMode: y, isDarkMode: k } = et(), { t: F, i18n: $ } = q("common"), Q = (e == null ? void 0 : e.siderProps) ?? {}, {
    className: S,
    width: N,
    theme: G,
    collapsible: T,
    breakpoint: v = "xxl"
  } = Q, M = { ...Q };
  delete M.className, delete M.width, delete M.theme, delete M.collapsed, delete M.defaultCollapsed, delete M.onCollapse, delete M.collapsible, delete M.breakpoint;
  const {
    className: z,
    theme: B,
    ...ne
  } = (e == null ? void 0 : e.menuProps) ?? {}, D = T ?? !0, U = gt({ preset: "workspace", menuStyle: r, isDarkMode: k, siderTheme: G, menuTheme: B }), E = t.collapsed, le = Ye(() => Fa(t.menuItems), [t.menuItems]), re = La(t.menuItems, /* @__PURE__ */ n.jsx(Ni, {})), ce = E ? re.map((L) => L && "children" in L ? { ...L, popupClassName: x.collapsedPopup } : L) : re, _ = E && zt.isValidElement(t.organizationSwitcher) ? zt.cloneElement(t.organizationSwitcher, {
    align: {
      points: ["tl", "tr"],
      offset: [5, 0],
      overflow: { adjustX: !0, adjustY: !0 }
    },
    getPopupContainer: () => document.body
  }) : t.organizationSwitcher, X = e == null ? void 0 : e.logo, ge = e == null ? void 0 : e.footer, Pe = e == null ? void 0 : e.contentWrapper;
  let Re = null;
  if (X !== !1) {
    const L = wt({
      logoConfig: X,
      collapsed: E,
      siteIconUrl: t.siteIconUrl,
      siteName: a,
      theme: k ? "dark" : "light",
      layout: t.preset,
      logoClassName: x.layoutLogoImage,
      brandClassName: x.layoutLogoBrand,
      nameClassName: P(x.layoutLogoName, (k || U.sider === "dark") && x.layoutLogoNameDark),
      showNameWhenExpanded: !0
    });
    Re = /* @__PURE__ */ n.jsx("div", { className: P("logo", x.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: P("layout-logo-container", x.layoutLogoContainer), children: L }) });
  }
  const ke = /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(se, { children: D && /* @__PURE__ */ n.jsx(
      V,
      {
        type: "text",
        icon: E ? /* @__PURE__ */ n.jsx(Dn, {}) : /* @__PURE__ */ n.jsx(zn, {}),
        onClick: () => u(!E, "clickTrigger"),
        className: P("layout-menu-toggle", x.menuToggleButton)
      }
    ) }),
    /* @__PURE__ */ n.jsx("div", { className: P("header-items", x.headerItems), children: t.headerItems })
  ] }), pe = ge !== !1 ? ge === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    a
  ] }) : ge : void 0, ee = (f == null ? void 0 : f.full_name) || (f == null ? void 0 : f.username), fe = [
    {
      key: "profile",
      label: /* @__PURE__ */ n.jsx(Ve, { to: "/profile", children: F("profile") })
    },
    ...f != null && f.disable_change_password ? [] : [{
      key: "change-password",
      label: /* @__PURE__ */ n.jsx(Ve, { to: "/profile#password", children: F("changePassword") })
    }],
    {
      key: "theme",
      label: F("theme", { defaultValue: "Theme" }),
      children: [
        { key: "theme-light", icon: /* @__PURE__ */ n.jsx(Rt, {}), label: F("light", { defaultValue: "Light Mode" }) },
        { key: "theme-dark", icon: /* @__PURE__ */ n.jsx(Dt, {}), label: F("dark", { defaultValue: "Dark Mode" }) }
      ]
    },
    {
      key: "language",
      label: F("languageLabel", { defaultValue: "Language" }),
      children: p(On).map((L) => ({
        key: `lang-${L.lang}`,
        label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": (L == null ? void 0 : L.label) || "en-US", style: { marginRight: 8 }, children: (L == null ? void 0 : L.icon) || "🌐" }),
          (L == null ? void 0 : L.label) || "en-US"
        ] })
      }))
    },
    {
      key: "logout",
      label: F("logout")
    }
  ], Se = ({ key: L }) => {
    if (L === "theme-light" || L === "theme-dark") {
      y(L === "theme-light" ? "light" : "dark");
      return;
    }
    if (L.startsWith("lang-")) {
      $.changeLanguage(L.slice(5));
      return;
    }
    L === "logout" && h();
  };
  return /* @__PURE__ */ n.jsxs(bt, { pageClassName: l, className: x.workspaceShell, canUseAIChat: c, aiChatProps: d, children: [
    /* @__PURE__ */ n.jsxs(
      Pa,
      {
        ...M,
        width: N ?? i,
        breakpoint: v,
        collapsible: D,
        collapsed: E,
        onCollapse: u,
        trigger: null,
        className: P(x.menuSider, U.sider === "dark" ? x.siderDark : x.siderLight, "layout-menu-sider", S),
        theme: U.sider,
        children: [
          E && /* @__PURE__ */ n.jsx("style", { children: `
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${A}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${A}px; }
          ` }),
          Re,
          t.organizationSwitcher != null && /* @__PURE__ */ n.jsx("div", { className: P(x.orgSwitcher, { [x.orgSwitcherCollapsed]: E }), children: _ }),
          /* @__PURE__ */ n.jsx("div", { className: x.menuPane, children: /* @__PURE__ */ n.jsx(
            Je,
            {
              defaultSelectedKeys: ["1"],
              defaultOpenKeys: E ? [] : le,
              mode: "inline",
              inlineCollapsed: E,
              expandIcon: ({ isOpen: L }) => /* @__PURE__ */ n.jsx("span", { className: P("section-chevron", x.sectionChevron, { [x.sectionChevronOpen]: L }) }),
              ...ne,
              className: P("layout-menu", x.menu, { [x.menuLight]: U.siderMenu === "light", [x.menuCollapsed]: E }, z),
              theme: U.siderMenu,
              selectedKeys: [o],
              items: tr(ce)
            },
            E ? "collapsed" : "expanded"
          ) }),
          /* @__PURE__ */ n.jsx("div", { className: P(x.userBar, { [x.userBarCollapsed]: E }), children: /* @__PURE__ */ n.jsx(
            xt,
            {
              trigger: ["click"],
              align: {
                points: ["bl", "br"],
                offset: [E ? 13 : 20, 0],
                overflow: { adjustX: !0, adjustY: !0 }
              },
              getPopupContainer: () => document.body,
              menu: {
                items: fe,
                className: x.userMenu,
                inlineCollapsed: !1,
                selectedKeys: [
                  j === "dark" ? "theme-dark" : "theme-light",
                  `lang-${$.language}`
                ],
                onClick: Se
              },
              children: /* @__PURE__ */ n.jsxs(
                "button",
                {
                  type: "button",
                  className: P(x.userTrigger, { [x.userTriggerCollapsed]: E }),
                  children: [
                    f != null && f.avatar ? /* @__PURE__ */ n.jsx(xn, { src: f.avatar, size: "small" }) : /* @__PURE__ */ n.jsx(xn, { icon: /* @__PURE__ */ n.jsx(Ti, {}), size: "small" }),
                    !E && /* @__PURE__ */ n.jsx("span", { className: x.userName, children: ee }),
                    !E && /* @__PURE__ */ n.jsx(Ii, { className: x.userArrow })
                  ]
                }
              )
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      yt,
      {
        className: x.workspaceContent,
        header: ke,
        headerClassName: x.compactHeader,
        content: t.content,
        footer: pe,
        contentWrapper: Pe
      }
    )
  ] });
}, Da = me(({ token: t, css: e }) => ({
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
function nr(t) {
  return t.map((e) => e && ("children" in e && e.children ? {
    ...e,
    children: nr(e.children)
  } : "key" in e && typeof e.key == "string" && e.key.startsWith("/") && "label" in e ? {
    ...e,
    label: /* @__PURE__ */ n.jsx(Ve, { to: e.key, children: e.label })
  } : e));
}
const zs = ({
  ctx: t,
  layoutConfig: e,
  menuStyle: i,
  siteName: r,
  selectedMenuKeys: a,
  pageClassName: o,
  canUseAIChat: l,
  aiChatProps: c
}) => {
  const { isDarkMode: d } = et(), { styles: u } = Da(), { styles: f } = qn(), {
    className: h,
    theme: p,
    ...b
  } = (e == null ? void 0 : e.menuProps) ?? {}, x = gt({ preset: "topnav", menuStyle: i, isDarkMode: d, menuTheme: p }), I = e == null ? void 0 : e.logo, A = e == null ? void 0 : e.footer, j = e == null ? void 0 : e.contentWrapper;
  let y = null;
  if (I !== !1) {
    const $ = wt({
      logoConfig: I,
      collapsed: !1,
      siteIconUrl: t.siteIconUrl,
      siteName: r,
      theme: d ? "dark" : "light",
      layout: t.preset,
      logoClassName: u.layoutLogoImage
    });
    y = /* @__PURE__ */ n.jsx("div", { className: P("logo", u.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: P("layout-logo-container", u.layoutLogoContainer), children: $ }) });
  }
  const k = /* @__PURE__ */ n.jsxs("div", { className: u.headerBar, children: [
    y,
    /* @__PURE__ */ n.jsx("div", { className: u.menuWrapper, children: /* @__PURE__ */ n.jsx(
      Je,
      {
        defaultSelectedKeys: ["1"],
        mode: "horizontal",
        ...b,
        className: P("layout-menu", u.menu, h),
        theme: x.header,
        selectedKeys: [a],
        items: nr(t.menuItems)
      }
    ) }),
    /* @__PURE__ */ n.jsx("div", { className: P("header-items", u.headerItems), children: t.headerItems })
  ] }), F = A !== !1 ? A === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    r
  ] }) : A : void 0;
  return /* @__PURE__ */ n.jsx(bt, { pageClassName: o, canUseAIChat: l, aiChatProps: c, children: /* @__PURE__ */ n.jsx(
    yt,
    {
      header: k,
      headerClassName: P({ [f.headerDark]: x.header === "dark" }),
      content: t.content,
      footer: F,
      contentWrapper: j
    }
  ) });
}, { Header: za, Sider: $a } = Oe, Va = me(({ token: t, css: e }) => ({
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
function rr(t) {
  return t.map((e) => e && ("children" in e && e.children ? {
    ...e,
    children: rr(e.children)
  } : "key" in e && typeof e.key == "string" && e.key.startsWith("/") && "label" in e ? {
    ...e,
    label: /* @__PURE__ */ n.jsx(Ve, { to: e.key, children: e.label })
  } : e));
}
function ir(t) {
  return t.flatMap((e) => !e || !("children" in e) || !e.children ? [] : [..."key" in e && e.key != null ? [String(e.key)] : [], ...ir(e.children)]);
}
const $s = ({
  ctx: t,
  layoutConfig: e,
  siderWidth: i = 250,
  menuStyle: r,
  siteName: a,
  selectedMenuKeys: o,
  pageClassName: l,
  canUseAIChat: c,
  aiChatProps: d,
  onSiderCollapse: u,
  menuRoutes: f
}) => {
  const { isDarkMode: h } = et(), { styles: p } = Va(), { styles: b } = qn(), { t: x } = q(), I = Or(), A = Ut(), j = (e == null ? void 0 : e.siderProps) ?? {}, {
    className: y,
    width: k,
    theme: F,
    collapsible: $,
    breakpoint: Q = "xxl"
  } = j, S = { ...j };
  delete S.className, delete S.width, delete S.theme, delete S.collapsed, delete S.defaultCollapsed, delete S.onCollapse, delete S.collapsible, delete S.breakpoint;
  const {
    className: N,
    theme: G,
    ...T
  } = (e == null ? void 0 : e.menuProps) ?? {}, v = $ ?? !0, M = gt({ preset: "mix", menuStyle: r, isDarkMode: h, siderTheme: F, menuTheme: G }), z = t.collapsed, B = Aa(f, x), ne = Ea(f, I.pathname, x), D = ne.length > 0, U = Zn(f, I.pathname), E = U ? U.path ?? U.name : void 0, le = R(!1), re = R(!D);
  D && re.current && (le.current = !0), re.current = !D, te(() => {
    le.current = !1;
  }, [D]);
  const ce = (pe, ee) => {
    if (le.current && ee === "responsive") {
      le.current = !1, pe && u(pe, ee);
      return;
    }
    u(pe, ee);
  }, _ = e == null ? void 0 : e.logo, X = e == null ? void 0 : e.footer, ge = e == null ? void 0 : e.contentWrapper;
  let Pe = null;
  if (_ !== !1) {
    const pe = wt({
      logoConfig: _,
      collapsed: D ? z : !1,
      siteIconUrl: t.siteIconUrl,
      siteName: a,
      theme: h ? "dark" : "light",
      layout: t.preset,
      logoClassName: p.layoutLogoImage
    });
    Pe = /* @__PURE__ */ n.jsx("div", { className: P("logo", p.layoutLogo), children: /* @__PURE__ */ n.jsx("div", { className: P("layout-logo-container", p.layoutLogoContainer), children: pe }) });
  }
  const Re = /* @__PURE__ */ n.jsxs("div", { className: p.headerBar, children: [
    Pe,
    /* @__PURE__ */ n.jsx("div", { className: p.menuWrapper, children: /* @__PURE__ */ n.jsx(
      Je,
      {
        defaultSelectedKeys: ["1"],
        mode: "horizontal",
        ...T,
        className: P("layout-menu", p.headerMenu, N),
        theme: M.header,
        selectedKeys: E ? [E] : [],
        items: B,
        onClick: ({ key: pe }) => {
          const ee = f.find((Se) => (Se.path ?? Se.name) === String(pe));
          if (!ee) return;
          const fe = Qn(ee);
          fe && A(fe);
        }
      }
    ) }),
    /* @__PURE__ */ n.jsx("div", { className: P("header-items", p.headerItems), children: t.headerItems })
  ] }), ke = X !== !1 ? X === void 0 ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    " ©",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " ",
    a
  ] }) : X : void 0;
  return /* @__PURE__ */ n.jsx(bt, { pageClassName: l, canUseAIChat: c, aiChatProps: d, children: /* @__PURE__ */ n.jsxs("div", { className: p.mixFrame, children: [
    /* @__PURE__ */ n.jsx(za, { className: P("site-header", p.mixHeader, { [b.headerDark]: M.header === "dark" }), children: Re }),
    /* @__PURE__ */ n.jsxs("div", { className: p.mixBody, children: [
      D && /* @__PURE__ */ n.jsx(
        $a,
        {
          ...S,
          width: k ?? i,
          breakpoint: Q,
          collapsible: v,
          collapsed: z,
          onCollapse: ce,
          className: P(p.menuSider, { [p.siderLight]: M.sider === "light" }, "layout-menu-sider", y),
          theme: M.sider,
          children: /* @__PURE__ */ n.jsx(
            Je,
            {
              defaultOpenKeys: ir(ne),
              defaultSelectedKeys: ["1"],
              mode: "inline",
              inlineCollapsed: z,
              ...T,
              className: P("layout-menu", p.siderMenu, { [p.siderMenuLight]: M.siderMenu === "light" }, N),
              theme: M.siderMenu,
              selectedKeys: [o],
              items: rr(ne)
            }
          )
        }
      ),
      /* @__PURE__ */ n.jsx(
        yt,
        {
          className: p.mixPageColumn,
          content: t.content,
          footer: ke,
          contentWrapper: ge
        }
      )
    ] })
  ] }) });
}, Ba = ["classic", "workspace", "topnav", "mix"];
function Vs(t) {
  return t && Ba.includes(t) ? t : "classic";
}
const _a = [
  "navigation",
  "organization",
  "inbox",
  "tasks",
  "user",
  "language",
  "theme"
];
function Bs(t) {
  return t === "workspace" ? ["inbox", "tasks"] : _a;
}
const ar = ({
  permission: t,
  permissions: e = [],
  checkAll: i = !1,
  fallback: r = null,
  children: a
}) => {
  const { hasPermission: o, hasAnyPermission: l, hasAllPermissions: c, isAdmin: d, loading: u } = Wt();
  return u ? null : d ? /* @__PURE__ */ n.jsx(n.Fragment, { children: a }) : t ? o(t) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: a }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: r }) : e.length > 0 ? (i ? c(e) : l(e)) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: a }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: r }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: a });
}, _s = ({
  fallback: t = null,
  children: e
}) => {
  const { isAdmin: i, loading: r } = Wt();
  return r ? null : i ? /* @__PURE__ */ n.jsx(n.Fragment, { children: e }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: t });
}, bn = (t) => {
  const [e, i] = C(!1), { permission: r, icon: a, tooltip: o, onClick: l, confirm: c, label: d, ...u } = t, f = !!u.disabled, [h, p] = C(!1), b = l ? async () => {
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
      onClick: c && !f ? void 0 : b,
      ...u,
      children: d && /* @__PURE__ */ n.jsx("span", { style: { position: "inherit", top: "-2px" }, children: d })
    }
  );
  if (c && !f) {
    const I = async () => {
      c.onConfirm ? await c.onConfirm() : b && await b();
    };
    x = /* @__PURE__ */ n.jsx(
      qt,
      {
        title: c.title,
        description: c.description,
        onConfirm: I,
        okText: c.okText,
        cancelText: c.cancelText,
        children: x
      }
    );
  }
  return o && (x = f ? /* @__PURE__ */ n.jsx(qe, { title: o, open: h, onOpenChange: p, children: /* @__PURE__ */ n.jsx("span", { style: { display: "inline-block", cursor: "not-allowed" }, children: x }) }) : /* @__PURE__ */ n.jsx(qe, { title: o, open: h, onOpenChange: p, children: x })), r && (x = /* @__PURE__ */ n.jsx(ar, { permission: r, children: x })), x;
}, Os = ({ actions: t, maxVisibleItems: e }) => {
  const { modal: i } = Te.useApp(), r = t.filter((c) => !c.hidden);
  if (!e || r.length <= e)
    return /* @__PURE__ */ n.jsx(n.Fragment, { children: r.map(({ key: c, ...d }) => /* @__PURE__ */ n.jsx(bn, { ...d }, c)) });
  const a = r.slice(0, e - 1), l = r.slice(e - 1).map((c) => {
    const { key: d, label: u, icon: f, permission: h, onClick: p, confirm: b, disabled: x, tooltip: I } = c, j = {
      key: d,
      label: u,
      icon: f,
      disabled: x,
      onClick: async () => {
        b ? i.confirm({
          title: b.title,
          content: b.description,
          onOk: b.onConfirm || p,
          okText: b.okText,
          cancelText: b.cancelText
        }) : p && await p();
      }
    };
    return h ? {
      ...j,
      label: /* @__PURE__ */ n.jsx(ar, { permission: h, children: /* @__PURE__ */ n.jsx("span", { children: u ?? I }) })
    } : j;
  });
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    a.map(({ key: c, ...d }) => /* @__PURE__ */ n.jsx(bn, { ...d }, c)),
    /* @__PURE__ */ n.jsx(xt, { menu: { items: l }, trigger: ["click"], children: /* @__PURE__ */ n.jsx(V, { type: "text", size: "small", icon: /* @__PURE__ */ n.jsx(Mi, {}) }) })
  ] });
}, Oa = bi, Ua = (t) => Oa[t], Us = ({ iconName: t }) => {
  if (!t)
    return null;
  const e = Ua(t);
  return e ? /* @__PURE__ */ n.jsx(Yt, { fallback: null, children: /* @__PURE__ */ n.jsx(e, {}) }) : null;
}, Hs = ({ onChange: t }) => {
  const [e, i] = C(""), [r, a] = C("");
  return /* @__PURE__ */ n.jsxs(se.Compact, { children: [
    /* @__PURE__ */ n.jsx(ae, { style: { width: "calc(100% - 80px)" }, value: e, onChange: (o) => i(o.target.value) }),
    /* @__PURE__ */ n.jsx(ae, { style: { width: "40px" }, readOnly: !0, value: "=", tabIndex: -1 }),
    /* @__PURE__ */ n.jsx(ae, { style: { width: "calc(100% - 80px)" }, value: r, onChange: (o) => a(o.target.value) }),
    /* @__PURE__ */ n.jsx(V, { type: "primary", icon: /* @__PURE__ */ n.jsx(Li, {}), onClick: () => {
      t(e, r);
    } })
  ] });
}, Ha = ({ request: t, tableRef: e, ...i }, r) => {
  const [a, o] = C({
    current: 1,
    pageSize: 10
  }), [l, c] = C(0), { data: d, loading: u, refresh: f } = ue(async () => {
    const h = await t({
      current: a.current,
      page_size: a.pageSize
    });
    return c(h.total), h.data;
  }, {
    refreshDeps: [a]
  });
  return qi(r, () => ({
    reload: () => {
      f();
    }
  })), /* @__PURE__ */ n.jsx(
    Jt,
    {
      rowKey: "id",
      loading: u,
      dataSource: d ?? [],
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
}, Ws = ({ actionRef: t, ...e }) => {
  const [i, r] = C();
  return te(() => {
    r(Ki(Ha));
  }, []), i ? /* @__PURE__ */ n.jsx(i, { ...e, ref: t }) : null;
}, Wa = Bn(() => import("./json-schema-config-form.js").then((t) => ({
  default: t.JsonSchemaConfigForm
}))), Ka = Bn(() => import("./json-schema-config-form.js").then((t) => ({
  default: t.JsonSchemaConfigFormItem
})));
function Ks(t) {
  return /* @__PURE__ */ n.jsx(Yt, { fallback: /* @__PURE__ */ n.jsx(lt, { style: { minHeight: "200px", height: "calc(100vh - 800px)" } }), children: /* @__PURE__ */ n.jsx(Wa, { ...t }) });
}
function qs(t) {
  return /* @__PURE__ */ n.jsx(Yt, { fallback: /* @__PURE__ */ n.jsx(lt, { style: { minHeight: "200px", height: "calc(100vh - 800px)" } }), children: /* @__PURE__ */ n.jsx(Ka, { ...t }) });
}
const Js = ({ className: t, onSuccess: e, token: i }) => {
  const { message: r } = Te.useApp(), { t: a } = q("authorization"), { t: o } = q("common"), [l] = H.useForm(), { run: c, loading: d } = ue(async (u) => Y.authorization.changePassword(u, i ? { headers: { Authorization: `Bearer ${i}` } } : {}), {
    manual: !0,
    onSuccess: () => {
      r.success(a("user.passwordChanged")), l.resetFields(), e == null || e();
    },
    onError: (u) => {
      if (u instanceof _n) {
        const f = u.code ?? "normal";
        r.error(a(`user.passwordChangeFailed.${f}`, { error: u.message, defaultValue: "Password change failed: {{error}}" }));
      } else
        r.error(a("user.passwordChangeFailed.normal", { error: u.message, defaultValue: "Password change failed: {{error}}" }));
      console.error("Failed to change password:", u);
    }
  });
  return /* @__PURE__ */ n.jsxs(
    H,
    {
      form: l,
      layout: "vertical",
      onFinish: c,
      style: { maxWidth: 500, margin: "0 auto" },
      className: P("profile-password", t),
      children: [
        /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "old_password",
            label: a("user.oldPassword"),
            rules: [{ required: !0, message: a("validation.oldPasswordRequired") }],
            className: P("profile-password-item", "profile-password-item-old-password"),
            children: /* @__PURE__ */ n.jsx(ae.Password, {})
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
            className: P("profile-password-item", "profile-password-item-new-password"),
            children: /* @__PURE__ */ n.jsx(ae.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "confirm_password",
            label: a("user.confirmPassword"),
            className: P("profile-password-item", "profile-password-item-confirm-password"),
            rules: [
              { required: !0, message: a("validation.confirmPasswordRequired") },
              ({ getFieldValue: u }) => ({
                validator(f, h) {
                  return !h || u("new_password") === h ? Promise.resolve() : Promise.reject(new Error(a("validation.passwordMismatch")));
                }
              })
            ],
            children: /* @__PURE__ */ n.jsx(ae.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(H.Item, { className: P("profile-password-item", "profile-password-item-submit"), children: /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", loading: d, children: o("save") }) })
      ]
    }
  );
}, Ys = ({ user: t, onSuccess: e }) => {
  const { message: i } = Te.useApp(), { t: r } = q("authorization"), { t: a } = q("common"), [o, l] = C(0), [c, d] = C(!1), [u, f] = C(!0), [h, p] = C(""), [b, x] = C("totp"), [I, A] = C(!1), [j, y] = C("password"), [k, F] = C(""), [$, Q] = C(""), [S, N] = C(""), [G, T] = C(""), [v, M] = C(0);
  te(() => {
    if (v <= 0) return;
    const _ = setTimeout(() => M((X) => X - 1), 1e3);
    return () => clearTimeout(_);
  }, [v]);
  const { run: z, data: B = { secret: "", qr_code: "", token: void 0 } } = ue(
    () => Y.authorization.enableMfa({ mfa_type: b }),
    {
      manual: !0,
      onSuccess: () => {
        l(1);
      },
      onBefore: () => {
        d(!0);
      },
      onFinally: () => {
        d(!1);
      }
    }
  ), ne = async () => {
    if (!h) {
      i.warning(r("mfa.enterVerificationCode"));
      return;
    }
    const _ = {
      code: h,
      mfa_type: b
    };
    "token" in B && (_.token = B.token);
    try {
      d(!0), await Y.authorization.verifyAndActivateMfa(_), i.success(r("mfa.enableSuccess")), l(2), e();
    } catch (X) {
      i.error(r("mfa.verificationFailed")), console.error("Failed to verify MFA:", X);
    } finally {
      d(!1);
    }
  }, D = () => {
    A(!1), y("password"), F(""), Q(""), N(""), T(""), M(0);
  }, { runAsync: U, loading: E } = ue(
    () => Y.authorization.sendDisableMfaCode(),
    { manual: !0 }
  ), le = async () => {
    try {
      const _ = await U();
      T((_ == null ? void 0 : _.token) ?? ""), N(""), M(60), i.success(r("mfa.codeSent", { defaultValue: "Verification code has been sent to your email" }));
    } catch (_) {
      i.error(_ instanceof Error ? _.message : a("operationFailed")), console.error("Failed to send disable-MFA code:", _);
    }
  }, re = async () => {
    if (j === "email") {
      if (!G) {
        i.warning(r("mfa.sendCodeFirst", { defaultValue: "Please send the verification code first" }));
        return;
      }
      if (!S) {
        i.warning(r("mfa.enterVerificationCode"));
        return;
      }
    } else if (j === "totp") {
      if (!$) {
        i.warning(r("mfa.enterVerificationCode"));
        return;
      }
    } else if (!k) {
      i.warning(r("mfa.enterPassword", { defaultValue: "Enter your password" }));
      return;
    }
    const _ = { password: "", mfa_code: "", email_code: "", email_token: "" };
    j === "email" ? (_.email_code = S, _.email_token = G) : j === "totp" ? _.mfa_code = $ : _.password = k;
    try {
      d(!0), await Y.authorization.disableMfa(_), i.success(r("mfa.disableSuccess")), D(), e();
    } catch (X) {
      i.error(X instanceof Error ? X.message : a("operationFailed")), console.error("Failed to disable MFA:", X), j === "email" && (T(""), N(""), M(0));
    } finally {
      d(!1);
    }
  }, ce = () => {
    if (!t) return null;
    if (t.mfa_enabled)
      return /* @__PURE__ */ n.jsx(
        At,
        {
          status: "success",
          title: r("mfa.enabled"),
          subTitle: r("mfa.enabledDescription"),
          extra: /* @__PURE__ */ n.jsx(V, { danger: !0, onClick: () => A(!0), children: r("mfa.disable") })
        }
      );
    const _ = () => {
      var X;
      switch (o) {
        case 0:
          return /* @__PURE__ */ n.jsxs("div", { style: { textAlign: "center", marginTop: 20 }, children: [
            /* @__PURE__ */ n.jsx(
              Ke,
              {
                message: /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("p", { children: r("mfa.setupInfo") }),
                  /* @__PURE__ */ n.jsx("p", { children: r(b === "totp" ? "mfa.totpDescription" : "mfa.emailDescription") })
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
              Ke,
              {
                message: r("mfa.scanQrCode"),
                type: "info",
                showIcon: !0,
                style: { marginBottom: 20, display: b === "totp" ? "block" : "none" }
              }
            ),
            /* @__PURE__ */ n.jsx("div", { style: { display: b === "totp" ? "flex" : "none", justifyContent: "center", marginBottom: 24 }, children: /* @__PURE__ */ n.jsx(ui, { value: B.qr_code ?? "", size: 200 }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 16, display: b === "email" ? "block" : "none" }, children: /* @__PURE__ */ n.jsxs("p", { children: [
              r("user.email"),
              ": ",
              /* @__PURE__ */ n.jsx("strong", { children: t == null ? void 0 : t.email })
            ] }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 16, display: b === "totp" ? "block" : "none" }, children: /* @__PURE__ */ n.jsxs("p", { children: [
              r("mfa.secretKey"),
              ": ",
              /* @__PURE__ */ n.jsx("strong", { children: u ? "*".repeat(((X = B.secret) == null ? void 0 : X.length) ?? 0) : B.secret }),
              /* @__PURE__ */ n.jsx(
                V,
                {
                  type: "link",
                  onClick: () => f(!u),
                  icon: u ? /* @__PURE__ */ n.jsx($n, {}) : /* @__PURE__ */ n.jsx(Ei, {})
                }
              )
            ] }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 24 }, children: /* @__PURE__ */ n.jsx(
              ae,
              {
                placeholder: r("mfa.enterCode"),
                style: { width: 200 },
                maxLength: 6,
                value: h,
                onChange: (ge) => p(ge.target.value)
              }
            ) }),
            /* @__PURE__ */ n.jsxs(se, { children: [
              /* @__PURE__ */ n.jsx(V, { onClick: () => l(0), children: a("previous") }),
              /* @__PURE__ */ n.jsx(
                V,
                {
                  type: "primary",
                  onClick: ne,
                  loading: c,
                  children: a("verify")
                }
              )
            ] })
          ] });
        case 2:
          return /* @__PURE__ */ n.jsx(
            At,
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
          Et,
          {
            defaultValue: "totp",
            onChange: (X) => {
              x(X), l(0);
            },
            value: b,
            options: [
              { value: "totp", icon: /* @__PURE__ */ n.jsx(Fi, {}), label: r("mfa.totp", { defaultValue: "TOTP" }) },
              { value: "email", icon: /* @__PURE__ */ n.jsx(Ai, {}), label: r("mfa.email", { defaultValue: "E-Mail" }) }
            ]
          }
        ),
        /* @__PURE__ */ n.jsx(En, {})
      ] }),
      /* @__PURE__ */ n.jsx(
        di,
        {
          current: o,
          items: [
            { title: r(b === "totp" ? "mfa.totpStep1" : "mfa.emailStep1"), description: r(b === "totp" ? "mfa.totpStep1Description" : "mfa.emailStep1Description") },
            { title: r(b === "totp" ? "mfa.totpStep2" : "mfa.emailStep2"), description: r(b === "totp" ? "mfa.totpStep2Description" : "mfa.emailStep2Description") },
            { title: r(b === "totp" ? "mfa.totpStep3" : "mfa.emailStep3"), description: r(b === "totp" ? "mfa.totpStep3Description" : "mfa.emailStep3Description") }
          ],
          style: { marginBottom: 30 }
        }
      ),
      _()
    ] });
  };
  return /* @__PURE__ */ n.jsxs("div", { style: { padding: 8 }, children: [
    ce(),
    /* @__PURE__ */ n.jsxs(
      Qe,
      {
        title: r("mfa.confirmDisable"),
        open: I,
        onOk: re,
        okText: r("mfa.disable"),
        okButtonProps: { danger: !0, loading: c },
        onCancel: D,
        destroyOnHidden: !0,
        getContainer: ".site-layout",
        children: [
          /* @__PURE__ */ n.jsx(
            Ke,
            {
              message: r("mfa.disableWarning"),
              type: "warning",
              showIcon: !0,
              style: { marginBottom: 16 }
            }
          ),
          /* @__PURE__ */ n.jsx("p", { children: r("mfa.disableVerifyDescription", { defaultValue: "For security reasons, please verify your identity with your password or a verification code." }) }),
          /* @__PURE__ */ n.jsx(
            Et,
            {
              block: !0,
              value: j,
              onChange: (_) => y(_),
              options: [
                { value: "password", label: r("mfa.methodPassword", { defaultValue: "Password" }) },
                ...(t == null ? void 0 : t.mfa_type) === "totp" ? [{ value: "totp", label: r("mfa.totp", { defaultValue: "TOTP" }) }] : [],
                { value: "email", label: r("mfa.methodEmailCode", { defaultValue: "Email code" }) }
              ],
              style: { marginBottom: 16 }
            }
          ),
          j === "password" && /* @__PURE__ */ n.jsx(
            ae.Password,
            {
              placeholder: r("mfa.enterPassword", { defaultValue: "Enter your password" }),
              autoComplete: "current-password",
              value: k,
              onChange: (_) => F(_.target.value),
              onPressEnter: re
            }
          ),
          j === "totp" && /* @__PURE__ */ n.jsx(
            ae,
            {
              placeholder: r("mfa.enterTotpCode", { defaultValue: "Enter the 6-digit code from your authenticator app" }),
              maxLength: 6,
              value: $,
              onChange: (_) => Q(_.target.value),
              onPressEnter: re
            }
          ),
          j === "email" && /* @__PURE__ */ n.jsxs(se.Compact, { style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(
              ae,
              {
                placeholder: r("mfa.enterEmailCode", { defaultValue: "Enter the 6-digit code sent to your email" }),
                maxLength: 6,
                value: S,
                onChange: (_) => N(_.target.value),
                onPressEnter: re
              }
            ),
            /* @__PURE__ */ n.jsx(
              V,
              {
                onClick: le,
                loading: E,
                disabled: v > 0,
                children: v > 0 ? r("mfa.resendIn", { defaultValue: "Resend ({{seconds}}s)", seconds: v }) : r("mfa.sendCode", { defaultValue: "Send code" })
              }
            )
          ] })
        ]
      }
    )
  ] });
}, qa = ({ open: t, user: e, onClose: i, onSuccess: r }) => {
  const { message: a } = Te.useApp(), { t: o } = q("authorization"), { t: l } = q("common"), [c] = H.useForm(), [d, u] = C("edit"), [f, h] = C(""), [p, b] = C(!1), x = (e == null ? void 0 : e.email_change_requires_verification) === !0;
  te(() => {
    t || (u("edit"), h(""), c.resetFields());
  }, [t, c]);
  const I = (k) => {
    a.error(k instanceof Error ? k.message : l("operationFailed"));
  }, A = async () => {
    const k = c.getFieldValue("email");
    b(!0);
    try {
      const F = await Y.authorization.sendCurrentUserEmailCode({ email: k });
      h(F.token), u("code"), a.success(o("profile.codeSent"));
    } catch (F) {
      I(F);
    } finally {
      b(!1);
    }
  }, j = async () => {
    const k = await c.validateFields();
    b(!0);
    try {
      await Y.authorization.confirmCurrentUserEmailChange({
        email: k.email,
        token: x ? f : "",
        code: x && k.code || ""
      }), a.success(o("profile.emailChanged")), r(), i();
    } catch (F) {
      if ((F instanceof _n || F instanceof Error ? F.message : "") === "invalid verification code") {
        h(""), u("edit"), c.setFieldsValue({ code: void 0 }), I(F);
        return;
      }
      I(F);
    } finally {
      b(!1);
    }
  }, y = () => {
    c.setFieldsValue({ code: void 0 }), u("edit");
  };
  return /* @__PURE__ */ n.jsx(
    Qe,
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
            children: /* @__PURE__ */ n.jsx(ae, { disabled: x && d === "code" })
          }
        ),
        x && d === "code" && /* @__PURE__ */ n.jsx(
          H.Item,
          {
            name: "code",
            label: o("profile.verificationCode"),
            rules: [{ required: !0, message: o("profile.verificationCode") }],
            children: /* @__PURE__ */ n.jsx(ae, {})
          }
        ),
        x && d === "edit" ? /* @__PURE__ */ n.jsx(V, { type: "primary", loading: p, onClick: () => c.validateFields(["email"]).then(A), children: o("profile.sendCode") }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          x && /* @__PURE__ */ n.jsx(V, { style: { marginRight: 8 }, onClick: y, children: o("profile.back") }),
          /* @__PURE__ */ n.jsx(V, { type: "primary", loading: p, onClick: j, children: o("profile.confirmChange") })
        ] })
      ] })
    }
  );
}, Xs = ({ user: t, onSuccess: e }) => {
  const { message: i } = Te.useApp(), { t: r } = q("authorization"), { t: a } = q("common"), [o] = H.useForm(), [l, c] = C(!1), [d, u] = C(!1);
  zt.useEffect(() => {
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
              children: /* @__PURE__ */ n.jsx(la, {})
            }
          ),
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              name: "username",
              label: r("user.username"),
              children: /* @__PURE__ */ n.jsx(ae, { disabled: !0 })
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
                children: /* @__PURE__ */ n.jsx(ae, { disabled: !0, style: { flex: 1 } })
              }
            ),
            (t == null ? void 0 : t.source) !== "ldap" && /* @__PURE__ */ n.jsx(V, { onClick: () => u(!0), children: r("profile.changeEmail") })
          ] }) }),
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              name: "full_name",
              label: r("user.fullName"),
              rules: [{ required: !0, message: r("validation.fullNameRequired") }],
              children: /* @__PURE__ */ n.jsx(ae, {})
            }
          ),
          /* @__PURE__ */ n.jsx(
            H.Item,
            {
              name: "phone",
              label: r("user.phone"),
              children: /* @__PURE__ */ n.jsx(ae, {})
            }
          ),
          /* @__PURE__ */ n.jsx(H.Item, { children: /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", loading: l, children: a("save") }) })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      qa,
      {
        open: d,
        user: t,
        onClose: () => u(!1),
        onSuccess: e
      }
    )
  ] });
}, { Text: We } = he, Gs = () => {
  const { message: t } = Te.useApp(), { t: e } = q("authorization"), { t: i } = q("common"), [r, a] = C(null), [o, l] = C(!1), [c, d] = C(!1), [u, f] = C(!1), { data: h = [], loading: p, run: b } = ue(() => Y.authorization.getUserSessions({}), {
    onError: (j) => {
      t.error(e("session.getSessionsFailed", { error: j, defaultValue: "Failed to get session list: {{error}}" }));
    }
  }), { run: x } = ue((j) => Y.authorization.terminateSession({ id: j }), {
    onSuccess: () => {
      t.success(e("session.terminateSuccess", { defaultValue: "Session terminated successfully" })), b();
    },
    onError: (j) => {
      t.error(e("session.terminateFailed", { error: j, defaultValue: "Failed to terminate session: {{error}}" }));
    },
    onFinally: () => {
      a(null);
    },
    onBefore: ([j]) => {
      a(j);
    },
    manual: !0
  }), { run: I } = ue(() => Y.authorization.terminateOtherSessions({ include_mcp: u }), {
    onSuccess: () => {
      t.success(e("session.terminateAllSuccess", { defaultValue: "All other sessions terminated successfully" })), b();
    },
    onError: (j) => {
      t.error(e("session.terminateAllFailed", { error: j, defaultValue: "Failed to terminate all other sessions: {{error}}" }));
    },
    onFinally: () => {
      l(!1), d(!1), f(!1);
    },
    onBefore: () => {
      l(!0);
    },
    manual: !0
  }), A = [
    {
      title: e("session.type", { defaultValue: "Type" }),
      dataIndex: "type",
      key: "type",
      render: (j) => j === "mcp" ? /* @__PURE__ */ n.jsx(be, { color: "purple", children: e("session.typeMCP", { defaultValue: "MCP" }) }) : /* @__PURE__ */ n.jsx(be, { children: e("session.typeConsole", { defaultValue: "Console" }) })
    },
    {
      title: e("session.device"),
      dataIndex: "user_agent",
      key: "device",
      render: (j, y) => /* @__PURE__ */ n.jsxs(se, { direction: "vertical", size: 0, children: [
        /* @__PURE__ */ n.jsxs(se, { children: [
          y.type === "mcp" ? /* @__PURE__ */ n.jsx(Pi, {}) : /* @__PURE__ */ n.jsx(Ri, {}),
          /* @__PURE__ */ n.jsx(We, { strong: !0, children: y.client_name || j })
        ] }),
        y.type === "mcp" ? /* @__PURE__ */ n.jsx(We, { type: "secondary", children: y.organization_name || y.organization_id }) : /* @__PURE__ */ n.jsxs(se, { children: [
          /* @__PURE__ */ n.jsx(Di, {}),
          /* @__PURE__ */ n.jsx(We, { type: "secondary", children: y.location })
        ] })
      ] })
    },
    {
      title: e("session.ipAddress"),
      dataIndex: "ip_address",
      key: "ip_address",
      render: (j) => j ? /* @__PURE__ */ n.jsxs(se, { children: [
        /* @__PURE__ */ n.jsx(zi, {}),
        /* @__PURE__ */ n.jsx("span", { children: j })
      ] }) : /* @__PURE__ */ n.jsx(We, { type: "secondary", children: "-" })
    },
    {
      title: e("session.lastActive"),
      dataIndex: "last_active_at",
      key: "last_active",
      render: (j) => /* @__PURE__ */ n.jsxs(se, { children: [
        /* @__PURE__ */ n.jsx($i, {}),
        /* @__PURE__ */ n.jsx("span", { children: ft(j) })
      ] })
    },
    {
      title: e("session.status"),
      key: "status",
      render: (j) => j.is_current ? /* @__PURE__ */ n.jsx(be, { color: "green", children: e("session.current") }) : /* @__PURE__ */ n.jsx(be, { color: "blue", children: e("session.active") })
    },
    {
      title: i("actions"),
      key: "action",
      render: (j) => j.is_current ? /* @__PURE__ */ n.jsx(We, { type: "secondary", children: e("session.currentSession") }) : /* @__PURE__ */ n.jsx(
        qt,
        {
          title: e("session.confirmTerminate"),
          onConfirm: () => x(j.id),
          okText: i("confirm"),
          cancelText: i("cancel"),
          children: /* @__PURE__ */ n.jsx(
            V,
            {
              type: "link",
              danger: !0,
              loading: r === j.id,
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
            f(!1), d(!0);
          },
          children: e("session.terminateOthers")
        }
      ),
      /* @__PURE__ */ n.jsx(V, { onClick: () => b(), loading: p, children: i("refresh") })
    ] }),
    !p && h.length === 0 ? /* @__PURE__ */ n.jsx(Pn, { description: e("session.noSessions") }) : /* @__PURE__ */ n.jsx(
      Jt,
      {
        columns: A,
        dataSource: h,
        rowKey: "id",
        loading: p,
        pagination: !1
      }
    ),
    /* @__PURE__ */ n.jsx(
      Qe,
      {
        title: e("session.terminateOthers"),
        open: c,
        onCancel: () => {
          d(!1), f(!1);
        },
        onOk: () => I(),
        confirmLoading: o,
        okText: i("confirm"),
        cancelText: i("cancel"),
        okButtonProps: { danger: !0 },
        children: /* @__PURE__ */ n.jsxs(se, { direction: "vertical", children: [
          /* @__PURE__ */ n.jsx("span", { children: e("session.confirmTerminateAll") }),
          /* @__PURE__ */ n.jsx(
            pi,
            {
              checked: u,
              onChange: (j) => f(j.target.checked),
              children: e("session.includeMCP", { defaultValue: "Also terminate MCP sessions" })
            }
          )
        ] })
      }
    )
  ] });
};
function Ja(t) {
  const { parsed: e, isJSON: i } = Xr(t);
  return i && typeof e == "object" && e !== null ? { text: t, value: e } : { text: t };
}
function Zs(t) {
  if (typeof t == "string") return { text: t };
  const e = JSON.stringify(t, null, 2);
  return typeof t == "object" && t !== null ? { text: e, value: t } : { text: e };
}
const Ya = ({ children: t, fallback: e }) => {
  const [i, r] = C(!1);
  return te(() => {
    let a = 0;
    const o = window.requestAnimationFrame(() => {
      a = window.requestAnimationFrame(() => r(!0));
    });
    return () => {
      window.cancelAnimationFrame(o), window.cancelAnimationFrame(a);
    };
  }, []), i ? /* @__PURE__ */ n.jsx(n.Fragment, { children: t }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: e ?? /* @__PURE__ */ n.jsx("div", { style: { textAlign: "center", padding: "16px 0" }, children: /* @__PURE__ */ n.jsx(_e, { size: "small" }) }) });
}, Xa = ({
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
      Et,
      {
        size: "small",
        value: i,
        onChange: (o) => r(o),
        options: [
          { value: "raw", icon: /* @__PURE__ */ n.jsx(Vi, {}), title: "Raw" },
          { value: "json", icon: /* @__PURE__ */ n.jsx(Bi, {}), title: "JSON" }
        ]
      }
    ) }),
    i === "json" ? /* @__PURE__ */ n.jsx(Ya, { children: /* @__PURE__ */ n.jsx(
      ta,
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
}, Ga = ({
  open: t,
  details: e,
  onClose: i
}) => {
  const { t: r } = q("authorization"), a = Ye(
    () => Ja(Gr(e)),
    [e]
  );
  return /* @__PURE__ */ n.jsx(
    mi,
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
      children: /* @__PURE__ */ n.jsx("div", { style: { paddingRight: 24 }, children: /* @__PURE__ */ n.jsx(Xa, { payload: a, maxHeight: "calc(100vh - 160px)" }) })
    }
  );
}, { RangePicker: Za } = xi, { Option: wn } = Rn, Qa = (t) => t || "N/A", eo = (t, e) => t === "success" ? /* @__PURE__ */ n.jsx(be, { color: "success", children: e("statuses.success") }) : /* @__PURE__ */ n.jsx(be, { color: "error", children: e("statuses.failed") }), Qs = ({
  userId: t,
  request: e = (r) => t ? Y.authorization.getUserLogs({ id: t, ...r }) : Y.authorization.getCurrentUserLogs(r),
  columnsFilter: i = (r) => r
}) => {
  const { message: r } = Te.useApp(), { t: a, i18n: o } = q("authorization"), { t: l } = q("common"), [c, d] = C([]), u = Ye(() => Zr(c, a), [c, a]), [f, h] = C(null), [p, b] = C({
    current: 1,
    pageSize: 10,
    total: 0
  }), [x, I] = C({}), [A] = H.useForm(), { loading: j, run: y, data: { data: k } = {} } = ue(async (T = x, v = 1, M = 10) => e({
    ...T,
    current: v ?? 1,
    page_size: M ?? 10
  }), {
    onError(T) {
      r.error(a("auditLog.fetchFailed", { error: T }));
    },
    onSuccess({ total: T }) {
      b((v) => ({
        ...v,
        total: T
      }));
    }
  });
  te(() => {
    y(x, 1, p.pageSize);
  }, []), te(() => {
    Y.authorization.listPermissions().then((T) => {
      d(T ?? []);
    }).catch(() => {
      d([]);
    });
  }, []);
  const F = (T) => {
    b({
      ...p,
      current: T.current || 1,
      pageSize: T.pageSize || 10
    }), y(x, T.current, T.pageSize);
  }, $ = (T) => {
    var M, z, B, ne;
    const v = {
      search: T.search,
      action: ti(T.action, u),
      status: T.status,
      start_time: (z = (M = T.dateRange) == null ? void 0 : M[0]) == null ? void 0 : z.toISOString(),
      end_time: (ne = (B = T.dateRange) == null ? void 0 : B[1]) == null ? void 0 : ne.toISOString()
    };
    I(v), b((D) => ({ ...D, current: 1 })), y(v, 1, p.pageSize);
  }, Q = () => {
    A.resetFields(), I({}), b({ ...p, current: 1 }), y({}, 1, p.pageSize);
  }, S = [
    {
      title: a("auditLog.timestamp"),
      dataIndex: "timestamp",
      key: "timestamp",
      width: je.timestamp.width,
      render: (T) => ft(T)
    },
    {
      title: a("auditLog.action"),
      dataIndex: "action",
      key: "action",
      onCell: () => ({ style: { minWidth: je.operation.minWidth } }),
      render: (T, v) => Qr(v, a, o.language)
    },
    {
      title: a("auditLog.user_agent"),
      dataIndex: "user_agent",
      key: "user_agent",
      width: je.userAgent.width,
      ellipsis: je.userAgent.ellipsis,
      render: (T) => /* @__PURE__ */ n.jsx(he.Text, { ellipsis: { tooltip: T || "N/A" }, children: T || "N/A" })
    },
    {
      title: a("auditLog.ip"),
      dataIndex: "ip",
      key: "ip",
      width: je.ip.width,
      ellipsis: je.ip.ellipsis,
      render: (T) => Qa(T)
    },
    {
      title: a("auditLog.status"),
      dataIndex: "status",
      key: "status",
      width: je.status.width,
      render: (T) => eo(T, a)
    },
    {
      title: a("auditLog.details"),
      dataIndex: "details",
      key: "details",
      width: je.details.width,
      render: (T, v) => /* @__PURE__ */ n.jsx(V, { type: "link", icon: /* @__PURE__ */ n.jsx($n, {}), onClick: () => h(v) })
    }
  ], N = i(S).map((T) => T.key !== "username" ? T : {
    ...T,
    width: T.width ?? je.username.width,
    ellipsis: T.ellipsis ?? je.username.ellipsis,
    render: T.render ?? ((v) => /* @__PURE__ */ n.jsx(he.Text, { ellipsis: { tooltip: v }, children: v }))
  }), G = N.some((T) => T.key === "username");
  return /* @__PURE__ */ n.jsxs("div", { children: [
    /* @__PURE__ */ n.jsx(Pt, { style: { marginBottom: 16 }, children: /* @__PURE__ */ n.jsx(
      H,
      {
        form: A,
        layout: "horizontal",
        onFinish: $,
        initialValues: x,
        children: /* @__PURE__ */ n.jsxs(hi, { gutter: [16, 16], children: [
          /* @__PURE__ */ n.jsx(He, { xxl: 6, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "search", noStyle: !0, children: /* @__PURE__ */ n.jsx(ae, { placeholder: a("auditLog.searchPlaceholder") }) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 4, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "action", noStyle: !0, children: /* @__PURE__ */ n.jsx(
            fi,
            {
              allowClear: !0,
              options: u,
              placeholder: a("auditLog.selectAction"),
              style: { width: "100%" },
              filterOption: (T, v) => {
                const M = T.trim().toLowerCase();
                if (!M)
                  return !0;
                const z = String((v == null ? void 0 : v.value) ?? "").toLowerCase(), B = String((v == null ? void 0 : v.label) ?? "").toLowerCase();
                return z.includes(M) || B.includes(M);
              }
            }
          ) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 3, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "status", noStyle: !0, children: /* @__PURE__ */ n.jsxs(Rn, { allowClear: !0, placeholder: a("auditLog.selectStatus"), style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(wn, { value: "success", children: a("statuses.success") }),
            /* @__PURE__ */ n.jsx(wn, { value: "failed", children: a("statuses.failed") })
          ] }) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 6, xl: 6, lg: 10, md: 12, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(H.Item, { name: "dateRange", noStyle: !0, children: /* @__PURE__ */ n.jsx(Za, { style: { width: "100%" } }) }) }),
          /* @__PURE__ */ n.jsx(He, { xxl: 5, xl: 24, lg: 14, md: 24, sm: 24, xs: 24, style: { textAlign: "right" }, children: /* @__PURE__ */ n.jsxs(se, { children: [
            /* @__PURE__ */ n.jsx(V, { onClick: Q, children: l("reset") }),
            /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", icon: /* @__PURE__ */ n.jsx(_i, {}), children: l("search") })
          ] }) })
        ] })
      }
    ) }),
    /* @__PURE__ */ n.jsx(Pt, { children: /* @__PURE__ */ n.jsx(
      Jt,
      {
        rowKey: "id",
        columns: N,
        dataSource: k,
        tableLayout: "fixed",
        pagination: {
          ...p,
          showSizeChanger: !0,
          showTotal: (T) => l("totalItems", { total: T })
        },
        loading: j,
        onChange: F,
        scroll: { x: ei(G) }
      }
    ) }),
    /* @__PURE__ */ n.jsx(
      Ga,
      {
        open: !!f,
        details: f == null ? void 0 : f.details,
        onClose: () => h(null)
      }
    )
  ] });
}, { Text: to } = he, el = ({ kind: t, subjectId: e, readOnly: i }) => {
  const { message: r } = Te.useApp(), { t: a } = q("authorization"), { t: o } = q("common"), [l] = H.useForm(), c = t === "user" ? Y.authorization.getUserRateLimit : Y.authorization.getServiceAccountRateLimit, d = t === "user" ? Y.authorization.updateUserRateLimit : Y.authorization.updateServiceAccountRateLimit, { data: u, loading: f, refresh: h } = ue(() => c({ id: e }), {
    ready: !!e,
    refreshDeps: [e, t],
    onSuccess: (y) => {
      l.setFieldsValue({
        rate: y.rate,
        period: y.period || "1m",
        burst: y.burst,
        quota: y.quota,
        enabled: y.enabled !== !1
      });
    }
  }), { run: p, loading: b } = ue(
    async (y) => d({ id: e }, {
      ...y,
      clear: !1,
      inherited: !1,
      enabled: y.enabled !== !1
    }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(a("rateLimit.saveSuccess", { defaultValue: "Rate limit override saved" })), h();
      },
      onError: (y) => {
        r.error(y.message || a("rateLimit.saveFailed", { defaultValue: "Failed to save override" }));
      }
    }
  ), { run: x, loading: I } = ue(
    async () => d({ id: e }, {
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
      onError: (y) => {
        r.error(y.message);
      }
    }
  ), { run: A, loading: j } = ue(
    async () => t === "user" ? Y.authorization.resetUserRateLimit({ id: e }) : Y.authorization.resetServiceAccountRateLimit({ id: e }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(a("rateLimit.resetCountersSuccess", { defaultValue: "Counters reset" }));
      },
      onError: (y) => {
        r.error(y.message);
      }
    }
  );
  return /* @__PURE__ */ n.jsxs(H, { form: l, layout: "vertical", onFinish: p, disabled: i || f, style: { maxWidth: 480, marginTop: 16 }, children: [
    (u == null ? void 0 : u.inherited) && /* @__PURE__ */ n.jsx(
      Ke,
      {
        type: "info",
        showIcon: !0,
        style: { marginBottom: 16 },
        message: a("rateLimit.inherited", { defaultValue: "Using the type default. Save to create a subject-specific override." })
      }
    ),
    /* @__PURE__ */ n.jsx(H.Item, { name: "rate", label: a("rateLimit.rate", { defaultValue: "Rate" }), rules: [{ required: !0 }], children: /* @__PURE__ */ n.jsx(Ct, { min: 1, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(H.Item, { name: "period", label: a("rateLimit.period", { defaultValue: "Period" }), extra: a("rateLimit.periodHint", { defaultValue: "Examples: 1s, 1m, 1h" }), children: /* @__PURE__ */ n.jsx(ae, { placeholder: "1m" }) }),
    /* @__PURE__ */ n.jsx(H.Item, { name: "burst", label: a("rateLimit.burst", { defaultValue: "Burst" }), children: /* @__PURE__ */ n.jsx(Ct, { min: 1, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(H.Item, { name: "quota", label: a("rateLimit.quota", { defaultValue: "Daily quota (0 = none)" }), children: /* @__PURE__ */ n.jsx(Ct, { min: 0, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(
      H.Item,
      {
        name: "enabled",
        label: a("rateLimit.enabled", { defaultValue: "Enabled" }),
        valuePropName: "checked",
        extra: a("rateLimit.enabledHint", { defaultValue: "Off: this override is ignored and the type default applies. Use Reset to default to delete the override." }),
        children: /* @__PURE__ */ n.jsx(gi, {})
      }
    ),
    !i && /* @__PURE__ */ n.jsxs(se, { children: [
      /* @__PURE__ */ n.jsx(V, { type: "primary", htmlType: "submit", loading: b, children: o("save", { defaultValue: "Save" }) }),
      /* @__PURE__ */ n.jsx(
        qt,
        {
          title: a("rateLimit.resetCountersConfirm", { defaultValue: "Reset rate-limit and quota counters for this subject? They will be able to send requests immediately." }),
          onConfirm: () => A(),
          children: /* @__PURE__ */ n.jsx(V, { htmlType: "button", icon: /* @__PURE__ */ n.jsx(Oi, {}), loading: j, children: a("rateLimit.resetCounters", { defaultValue: "Reset counters" }) })
        }
      ),
      !(u != null && u.inherited) && /* @__PURE__ */ n.jsx(V, { onClick: () => x(), loading: I, children: a("rateLimit.resetToDefault", { defaultValue: "Reset to default" }) })
    ] }),
    (u == null ? void 0 : u.inherited) && /* @__PURE__ */ n.jsx(to, { type: "secondary", children: a("rateLimit.sourceHint", { defaultValue: "Values shown are inherited." }) })
  ] });
};
function tl({
  value: t,
  onChange: e,
  disabled: i,
  hasSavedSecret: r = !1,
  placeholder: a
}) {
  const { t: o } = q("common"), [l, c] = C(!r || t !== void 0);
  return r && !l ? /* @__PURE__ */ n.jsxs(se.Compact, { style: { width: "100%" }, children: [
    /* @__PURE__ */ n.jsx(ae.Password, { disabled: !0, value: "********", style: { flex: 1 } }),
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
      ae.Password,
      {
        disabled: i,
        value: t ?? "",
        placeholder: a,
        autoComplete: "new-password",
        onChange: (d) => e == null ? void 0 : e(d.target.value)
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
const { Text: jn } = he, no = {
  debug: "default",
  info: "processing",
  warn: "warning",
  error: "error"
}, nl = ({ taskId: t, poll: e }) => {
  const { t: i } = q("task"), { data: r = [], loading: a } = ue(
    () => t ? Y.tasks.getTaskLogs({ id: t }) : Promise.reject(new Error("No task id")),
    {
      refreshDeps: [t],
      ready: !!t,
      pollingInterval: e ? 2e3 : 0
    }
  );
  return /* @__PURE__ */ n.jsx(
    Pt,
    {
      title: i("logsTitle", { defaultValue: "Task logs" }),
      size: "small",
      style: { marginTop: 16 },
      children: a && !r.length ? /* @__PURE__ */ n.jsx("div", { style: { textAlign: "center", padding: 24 }, children: /* @__PURE__ */ n.jsx(_e, {}) }) : r.length ? /* @__PURE__ */ n.jsx(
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
            /* @__PURE__ */ n.jsx(jn, { type: "secondary", style: { fontSize: 11 }, children: o.created_at ? ft(o.created_at) : "" }),
            o.level && /* @__PURE__ */ n.jsxs(jn, { type: no[o.level], style: { marginLeft: 8, fontSize: 11 }, children: [
              "[",
              o.level,
              "]"
            ] }),
            /* @__PURE__ */ n.jsx("div", { style: { display: "inline", marginLeft: 8 }, children: o.message })
          ] }, o.id))
        }
      ) : /* @__PURE__ */ n.jsx(Pn, { description: i("noLogs", { defaultValue: "No logs yet." }) })
    }
  );
}, ro = me(({ token: t, css: e }) => ({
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
function io(t) {
  const e = t.trim();
  if (!e)
    return "";
  try {
    return JSON.stringify(JSON.parse(e), null, 2);
  } catch {
    return e;
  }
}
function ao(t) {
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
function or(t, e) {
  return t ? t.id === "approve" ? e("chat.hitlExecute", { defaultValue: t.label || "Execute" }) : t.id === "reject" ? e("chat.hitlDontExecute", { defaultValue: t.label || "Don't execute" }) : t.label : "";
}
function oo(t, e, i) {
  var a;
  const r = (a = t.options) == null ? void 0 : a.find((o) => o.id === e);
  return or(r, i) || e || "…";
}
const rl = ({
  card: t,
  submitting: e = !1,
  onSelect: i
}) => {
  var A, j;
  const { t: r } = q("ai"), { styles: a } = ro(), o = io(t.arguments || ""), [l, c] = C(t.selected_option_id || "");
  te(() => {
    c(t.selected_option_id || "");
  }, [t.selected_option_id, t.tool_call_id]);
  const d = l || t.selected_option_id || "", u = ((A = t.title) == null ? void 0 : A.trim()) || t.tool_name, f = !!((j = t.title) != null && j.trim() && t.tool_name && t.title.trim() !== t.tool_name && t.tool_name !== "ui_choose"), h = t.kind === "choice" || t.tool_name === "ui_choose", p = ao(t), b = !h && !!o, x = t.status === "abandoned" || t.status === "decided";
  let I;
  return t.status === "abandoned" ? I = /* @__PURE__ */ n.jsx(he.Text, { type: "secondary", children: r("chat.hitlAbandoned", { defaultValue: "You continued without choosing." }) }) : x && d ? I = /* @__PURE__ */ n.jsx(he.Text, { children: r("chat.hitlChose", {
    defaultValue: "You chose {{label}}.",
    label: oo(t, d, r)
  }) }) : x ? I = /* @__PURE__ */ n.jsx(he.Text, { children: r("chat.hitlChose", {
    defaultValue: "You chose {{label}}.",
    label: "…"
  }) }) : I = /* @__PURE__ */ n.jsx("div", { className: a.actions, children: (t.options ?? []).map((y) => {
    const k = d === y.id;
    return /* @__PURE__ */ n.jsx(
      V,
      {
        className: a.action,
        type: k ? "primary" : "default",
        loading: e && k,
        disabled: e,
        onClick: () => {
          c(y.id), i == null || i(y.id);
        },
        children: /* @__PURE__ */ n.jsxs(st, { vertical: !0, align: "flex-start", children: [
          /* @__PURE__ */ n.jsx("span", { children: or(y, r) }),
          y.description ? /* @__PURE__ */ n.jsx("span", { style: { fontSize: 12, fontWeight: 400, opacity: 0.85 }, children: y.description }) : null
        ] })
      },
      y.id
    );
  }) }), /* @__PURE__ */ n.jsxs("div", { className: a.wrap, children: [
    /* @__PURE__ */ n.jsxs("div", { className: a.header, children: [
      /* @__PURE__ */ n.jsx("span", { className: a.title, children: u }),
      f ? /* @__PURE__ */ n.jsx(he.Text, { className: a.toolName, type: "secondary", code: !0, children: t.tool_name }) : null
    ] }),
    /* @__PURE__ */ n.jsxs(st, { vertical: !0, gap: 8, children: [
      p ? /* @__PURE__ */ n.jsx("div", { className: a.description, children: p }) : null,
      b ? /* @__PURE__ */ n.jsx(
        yi,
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
      I
    ] })
  ] });
};
function so(t) {
  try {
    return JSON.stringify(JSON.parse(t), null, 2);
  } catch {
    return t;
  }
}
const jt = me(({ token: t, css: e }) => ({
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
function lo({ open: t }) {
  const { styles: e, cx: i } = jt();
  return /* @__PURE__ */ n.jsx("svg", { className: i(e.chevron, t && e.chevronOpen), width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M6 4.5 10 8 6 11.5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function co() {
  return /* @__PURE__ */ n.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsx("rect", { x: "6", y: "6", width: "7", height: "7", rx: "1.4", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
    /* @__PURE__ */ n.jsx("path", { d: "M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
  ] });
}
function uo() {
  return /* @__PURE__ */ n.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M3.5 8.2 6.4 11 12.5 5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function vn({ call: t }) {
  var d;
  const { styles: e, cx: i } = jt(), { t: r } = q("ai"), a = t.status === "running" || t.status === "pending", o = t.status === "failed", l = o ? r("chat.toolFailed", { defaultValue: "Failed" }) : a ? r("chat.toolRunning", { defaultValue: "Running" }) : r("chat.toolDone", { defaultValue: "Done" }), c = (d = t.title) == null ? void 0 : d.trim();
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("code", { className: e.name, children: t.name }),
    c ? /* @__PURE__ */ n.jsx("span", { className: e.title, title: c, children: c }) : null,
    /* @__PURE__ */ n.jsx("span", { className: i(e.status, a && e.statusRunning, o && e.statusFailed), children: l })
  ] });
}
function po({ call: t }) {
  const { styles: e } = jt(), i = t.status === "running" || t.status === "pending";
  return t.arguments ? /* @__PURE__ */ n.jsx("section", { className: e.run, "aria-busy": i, children: /* @__PURE__ */ n.jsxs("details", { className: e.run, children: [
    /* @__PURE__ */ n.jsx("summary", { className: e.summary, children: /* @__PURE__ */ n.jsx(vn, { call: t }) }),
    /* @__PURE__ */ n.jsx("pre", { className: e.pre, children: so(t.arguments) })
  ] }) }) : /* @__PURE__ */ n.jsx("section", { className: e.run, "aria-busy": i, children: /* @__PURE__ */ n.jsx("p", { className: e.line, children: /* @__PURE__ */ n.jsx(vn, { call: t }) }) });
}
function il({
  text: t,
  tools: e = [],
  live: i = !1,
  align: r = "start"
}) {
  const { styles: a, cx: o } = jt(), { t: l } = q("ai"), [c, d] = C(i), [u, f] = C(!1), h = u ? l("chat.copied", { defaultValue: "Copied" }) : l("chat.copyMessage", { defaultValue: "Copy message" }), p = c ? l("chat.hideToolCalls", { defaultValue: "Hide tool calls" }) : l("chat.showToolCalls", { defaultValue: "Show tool calls" });
  async function b() {
    try {
      await ni(t), f(!0), window.setTimeout(() => f(!1), 1200);
    } catch {
      f(!1);
    }
  }
  return !t && e.length === 0 ? null : /* @__PURE__ */ n.jsxs("div", { className: o("chat-message-actions", a.root, r === "end" && a.rootEnd, c && e.length > 0 && "has-tools"), children: [
    /* @__PURE__ */ n.jsxs("div", { className: a.actions, children: [
      t ? /* @__PURE__ */ n.jsx(qe, { title: h, placement: "bottom", children: /* @__PURE__ */ n.jsx("button", { type: "button", className: a.action, "aria-label": h, onClick: () => void b(), children: u ? /* @__PURE__ */ n.jsx(uo, {}) : /* @__PURE__ */ n.jsx(co, {}) }) }) : null,
      e.length > 0 ? /* @__PURE__ */ n.jsx(qe, { title: p, placement: "bottom", children: /* @__PURE__ */ n.jsx(
        "button",
        {
          type: "button",
          className: a.action,
          "aria-expanded": c,
          "aria-label": p,
          onClick: () => d((x) => !x),
          children: /* @__PURE__ */ n.jsx(lo, { open: c })
        }
      ) }) : null
    ] }),
    e.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: o("chat-tool-log", a.rows), hidden: !c, children: e.map((x) => /* @__PURE__ */ n.jsx(po, { call: x }, x.id)) }) : null
  ] });
}
const mo = 4, ho = 1, fo = 4;
function xo(t, e) {
  return sr(t, e, "attachment");
}
function go(t, e) {
  return sr(t, e, "skill");
}
function sr(t, e, i) {
  let r = !1;
  const a = [];
  for (const o of t) {
    if (o.type === i && o.id === e) {
      r = !0;
      continue;
    }
    a.push(o);
  }
  return r ? Xe(a) : t;
}
function al(t, e, i) {
  let r = "";
  for (const a of t)
    a.type === "text" ? r += a.text : a.type === "skill" && (r += i(a.id));
  return r;
}
function yo(t, e, i) {
  const r = e < 0 || e > t.length ? t.length : e;
  return {
    nodes: t.slice(0, r).concat(i, t.slice(r)),
    caret: r + i.length
  };
}
function Nt(t, e, i) {
  let r = 0;
  for (const o of t)
    o.type === "attachment" && i.get(o.id) === e && (r += 1);
  return r < (e === "image" ? mo : e === "audio" ? ho : fo);
}
function Xe(t) {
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
const lr = ["image/png", "image/jpeg", "image/webp", "image/gif"], en = ["audio/wav", "audio/mpeg", "audio/mp4", "audio/webm"], bo = [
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
], cr = 512 * 1024, wo = 256 * 1024, jo = 8 * 1024 * 1024 - 64 * 1024, ot = "skill:", Bt = "domain:";
function we() {
  const t = globalThis.crypto;
  return t && typeof t.randomUUID == "function" ? t.randomUUID() : `n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function Ce(t, e) {
  return `${t === "skill" ? ot : Bt}${encodeURIComponent(e)}`;
}
function Ge(t) {
  const e = t.startsWith(ot) ? ot : t.startsWith(Bt) ? Bt : "";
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
function dr(t) {
  let e = "";
  for (const i of t)
    i.type === "text" && (e += i.text);
  return e;
}
function kn(t, e) {
  return e.some((i) => i.status === "uploading" || i.status === "error") ? !1 : dr(t).trim() ? !0 : e.length > 0;
}
function Mt(t) {
  return new Map(t.map((e) => [e.id, e.kind]));
}
function $e(t) {
  var r;
  let e = t;
  (e.length === 0 || ((r = e[0]) == null ? void 0 : r.type) !== "text") && (e = [{ type: "text", id: we(), text: "" }, ...e]);
  const i = e[e.length - 1];
  return (!i || i.type !== "text") && (e = [...e, { type: "text", id: we(), text: "" }]), e;
}
function vo(t) {
  if (t.length === 0) return 0;
  const e = t[t.length - 1];
  return (e == null ? void 0 : e.type) === "text" && e.text === "" && t.length > 1 ? t.length - 1 : t.length;
}
function _t(t, e) {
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
  let r = Xe(t);
  if (i.length === 0) {
    const c = $e(r);
    return { nodes: c, caret: _t(c, []) };
  }
  const a = e ? r.findIndex((c) => c.id === e.id && c.type === "text") : -1;
  let o = vo(r);
  if (e && a >= 0) {
    const c = r[a];
    if ((c == null ? void 0 : c.type) === "text") {
      const d = Math.max(0, Math.min(e.offset, c.text.length));
      if (d > 0 && d < c.text.length) {
        const u = we();
        r = [
          ...r.slice(0, a),
          { type: "text", id: c.id, text: c.text.slice(0, d) },
          { type: "text", id: u, text: c.text.slice(d) },
          ...r.slice(a + 1)
        ], o = a + 1;
      } else d === 0 ? o = a : o = a + 1;
    }
  }
  const l = $e(Xe(yo(r, o, i).nodes));
  return { nodes: l, caret: _t(l, i) };
}
function Lt(t, e, i) {
  if (!i) {
    const d = $e(Xe(t));
    return { nodes: d, caret: _t(d, []) };
  }
  const r = e ? t.findIndex((d) => d.id === e.id && d.type === "text") : -1;
  if (!e || r < 0) {
    const d = $e(Xe(t)), u = d.length - 1, f = d[u];
    if ((f == null ? void 0 : f.type) === "text") {
      const h = d.slice(), p = { type: "text", id: f.id, text: f.text + i };
      return h[u] = p, { nodes: h, caret: { id: f.id, offset: p.text.length } };
    }
    return ve(d, null, [{ type: "text", id: we(), text: i }]);
  }
  const a = t[r];
  if ((a == null ? void 0 : a.type) !== "text")
    return ve(t, null, [{ type: "text", id: we(), text: i }]);
  const o = Math.max(0, Math.min(e.offset, a.text.length)), l = t.slice(), c = { type: "text", id: a.id, text: a.text.slice(0, o) + i + a.text.slice(o) };
  return l[r] = c, { nodes: $e(l), caret: { id: a.id, offset: o + i.length } };
}
function Sn(t, e, i) {
  const r = t.findIndex((d) => d.id === e.id && d.type === "text"), a = r >= 0 ? t[r] : void 0;
  if (!a || a.type !== "text")
    return ve(t, null, i);
  const o = a.text.slice(0, e.start), l = a.text.slice(e.end), c = t.map((d, u) => u === r ? { type: "text", id: a.id, text: o + l } : d);
  return ve(c, { id: a.id, offset: o.length }, i);
}
function ko(t, e) {
  if (!e) return null;
  const i = t.findIndex((u) => u.id === e.id && u.type === "text"), r = i >= 0 ? t[i] : void 0;
  if (!r || r.type !== "text") return null;
  const a = Math.max(0, Math.min(e.offset, r.text.length)), o = r.text.slice(0, a), l = /(?:^|\s)@([^\s@]*)$/.exec(o);
  if (!l) return null;
  const c = l[1] ?? "", d = o.length - c.length - 1;
  return d === 0 && i > 0 ? null : { id: r.id, start: d, end: a, query: c };
}
function So(t, e) {
  const i = t.findIndex((d) => d.id === e && d.type !== "text"), r = i >= 0 ? t[i] : void 0;
  if (!r || r.type === "text") return { nodes: t, caret: null };
  const a = t[i - 1], o = r.type === "attachment" ? xo(t, e) : go(t, e), l = $e(o);
  if ((a == null ? void 0 : a.type) === "text")
    return { nodes: l, caret: { id: a.id, offset: a.text.length } };
  const c = l.find((d) => d.type === "text");
  return { nodes: l, caret: (c == null ? void 0 : c.type) === "text" ? { id: c.id, offset: 0 } : null };
}
function Co(t) {
  const e = [];
  for (const i of t) {
    if (i.type !== "skill") continue;
    const r = Ge(i.id);
    (r == null ? void 0 : r.type) === "domain" && e.push(r.value);
  }
  return e;
}
function ol(t, e) {
  const i = Co(t);
  if (i.length === e.length && i.every((o, l) => o === e[l]))
    return t;
  const r = t.filter((o) => {
    var l;
    return o.type !== "skill" ? !0 : ((l = Ge(o.id)) == null ? void 0 : l.type) !== "domain";
  }), a = e.map((o) => ({ type: "skill", id: Ce("domain", o) }));
  return ve(r, null, a).nodes;
}
function sl(t) {
  const e = t.filter((r) => r.type === "skill"), i = [{ type: "text", id: we(), text: "" }];
  return ve(i, null, e).nodes;
}
function Cn(t, e, i) {
  const r = Ce(e, i);
  return t.some((a) => a.type === "skill" && a.id === r);
}
function dt(t) {
  return lr.includes(t);
}
function ut(t) {
  return en.includes(t);
}
function pt(t) {
  return bo.includes(t);
}
const To = {
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".mp4": "audio/mp4",
  ".m4a": "audio/mp4",
  ".webm": "audio/webm"
}, Io = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif"
}, Ze = {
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
}, No = Object.keys(Ze).join(",");
function tn(t) {
  var o;
  let e = ((o = (t.type ?? "").split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
  if ((e === "video/webm" || e === "audio/webm") && (e = "audio/webm"), (e === "video/mp4" || e === "audio/mp4") && (e = "audio/mp4"), e === "audio/wave" && (e = "audio/wav"), dt(e) || ut(e) || pt(e) || e.startsWith("image/") || e.startsWith("audio/")) return e;
  const i = (t.name ?? "").toLowerCase(), r = i.lastIndexOf(".");
  if (r < 0) return e;
  const a = i.slice(r);
  return To[a] ?? Io[a] ?? Ze[a] ?? e;
}
function ur(t) {
  return dt(t) || t.startsWith("image/") ? "image" : ut(t) || t.startsWith("audio/") ? "audio" : pt(t) || Object.values(Ze).includes(t) ? "file" : null;
}
function pr(t, e, i, r) {
  const a = tn(t);
  return dt(a) || a.startsWith("image/") ? r.image_in ? dt(a) ? t.size > jo ? "image-size" : Nt(e, "image", i) ? null : "image-count" : "image-type" : "image-disabled" : ut(a) || a.startsWith("audio/") ? r.audio_in ? ut(a) ? t.size > cr ? "audio-size" : Nt(e, "audio", i) ? null : "audio-count" : "audio-type" : "audio-disabled" : pt(a) || Object.values(Ze).includes(a) ? !pt(a) && !Object.values(Ze).includes(a) ? "file-type" : t.size > wo ? "file-size" : Nt(e, "file", i) ? null : "file-count" : "unsupported";
}
function Tn(t, e, i, r) {
  let a = e;
  const o = new Map(i), l = [], c = [];
  return t.forEach((d, u) => {
    const f = pr(d, a, o, r);
    if (f) {
      c.includes(f) || c.push(f);
      return;
    }
    const h = tn(d), p = ur(h) ?? "file", b = `pending-${u}`;
    a = [...a, { type: "attachment", id: b }], o.set(b, p), l.push(d);
  }), { accepted: l, reasons: c };
}
function Mo(t, e) {
  const i = e.trim().toLowerCase();
  return i ? t.filter((r) => r.label.toLowerCase().includes(i)) : [...t];
}
function Lo(t, e, i) {
  const r = [], a = [], o = [];
  for (const l of t) {
    if (l.type === "text") {
      l.text && r.push({ type: "text", text: l.text });
      continue;
    }
    if (l.type === "attachment") {
      const u = e.find((f) => f.id === l.id);
      if (!(u != null && u.fileId)) continue;
      r.push({
        type: u.kind,
        file_id: u.fileId,
        mime: u.mime,
        name: u.name
      });
      continue;
    }
    const c = Ge(l.id);
    if (!c) continue;
    const d = i(l.id);
    r.push({ type: "skill", skill_type: c.type, id: c.value, name: d }), c.type === "skill" ? a.push(c.value) : o.push(c.value);
  }
  return { parts: r, skillIds: a, domains: o };
}
async function Fo() {
  const t = await navigator.mediaDevices.getDisplayMedia({ video: !0 }), e = document.createElement("video");
  e.srcObject = t, await e.play();
  const i = document.createElement("canvas");
  return i.width = e.videoWidth, i.height = e.videoHeight, i.getContext("2d").drawImage(e, 0, 0), t.getTracks().forEach((r) => r.stop()), i;
}
function Ao(t, e) {
  const i = document.createElement("canvas");
  return i.width = e.w, i.height = e.h, i.getContext("2d").drawImage(t, e.x, e.y, e.w, e.h, 0, 0, e.w, e.h), new Promise((r, a) => {
    i.toBlob((o) => o ? r(o) : a(new Error("Failed to crop screenshot")), "image/png");
  });
}
function Eo(t) {
  return t.some((e) => e.type === "text" && e.text.trim().length > 0);
}
function mt(t = typeof window < "u" ? window : {}) {
  return t.isSecureContext ? typeof t.SpeechRecognition == "function" || typeof t.webkitSpeechRecognition == "function" : !1;
}
function mr(t) {
  var e;
  return ((e = t.split(";", 1)[0]) == null ? void 0 : e.trim().toLowerCase()) ?? "";
}
function Po(t) {
  const e = [];
  return t.speechSupported && t.transcript.trim() && e.push("transcribe"), t.audioIn && t.audioFile && t.canAcceptAudio && e.push("send-voice"), e;
}
const Ro = 6e4, Do = 24e3, zo = ["audio/webm", "audio/mp4", "audio/wav", "audio/mpeg"];
function $o() {
  if (!(typeof MediaRecorder > "u" || typeof MediaRecorder.isTypeSupported != "function"))
    return zo.find((t) => MediaRecorder.isTypeSupported(t));
}
function Vo(t) {
  return t.includes("mp4") ? "mp4" : t.includes("mpeg") || t.includes("mp3") ? "mp3" : t.includes("wav") ? "wav" : "webm";
}
function Bo() {
  if (typeof window > "u" || !mt(window)) return null;
  const t = window, e = t.SpeechRecognition || t.webkitSpeechRecognition;
  return e ? new e() : null;
}
function _o(t, e) {
  if (t.size < 1 || t.size > cr) return null;
  const i = mr(t.type || e);
  return en.includes(i) ? new File([t], `voice.${Vo(i)}`, { type: i }) : null;
}
function Oo({ audioIn: t, lang: e, onAutoStop: i }) {
  const [r, a] = C(!1), o = R(!1), l = R(null), c = R(null), d = R([]), u = R("audio/webm"), f = R(null), h = R(""), p = R(null), b = R(null), x = R(!1), I = R(i);
  I.current = i;
  const A = R(t);
  A.current = t;
  const j = R(e);
  j.current = e;
  const y = typeof window < "u" && mt(window), k = () => {
    p.current && (clearTimeout(p.current), p.current = null);
  }, F = () => {
    var M, z;
    (M = f.current) == null || M.abort(), f.current = null;
    const v = c.current;
    if (c.current = null, v && v.state !== "inactive")
      try {
        v.stop();
      } catch {
      }
    (z = l.current) == null || z.getTracks().forEach((B) => B.stop()), l.current = null;
  }, $ = de((v) => {
    k(), o.current = !1, a(!1);
    const M = b.current;
    return b.current = null, M == null || M(v), v;
  }, []), Q = de(async () => {
    var B, ne;
    const v = h.current.trim(), M = c.current;
    let z = null;
    M && M.state !== "inactive" && (z = await new Promise((D) => {
      M.onstop = () => {
        const U = new Blob(d.current, { type: u.current });
        d.current = [], D(_o(U, u.current));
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
    return f.current = null, (ne = l.current) == null || ne.getTracks().forEach((D) => D.stop()), l.current = null, c.current = null, !v && !z ? { transcript: "", audioFile: null, error: "empty" } : { transcript: v, audioFile: z };
  }, []), S = R(!1), N = de(async () => {
    if (!o.current || S.current)
      return { transcript: "", audioFile: null, error: "empty" };
    S.current = !0, x.current = !1;
    try {
      const v = await Q();
      return $(v);
    } finally {
      S.current = !1;
    }
  }, [Q, $]), G = de(() => {
    x.current = !0, k(), b.current = null, F(), d.current = [], h.current = "", o.current = !1, a(!1);
  }, []), T = de(async () => {
    var B, ne;
    if (o.current) return;
    x.current = !1, h.current = "", d.current = [];
    const v = A.current, M = mt(window);
    if (!v && !M)
      return;
    let z = null;
    if (v) {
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
        const U = { transcript: "", audioFile: null, error: "permission" };
        (B = I.current) == null || B.call(I, U);
        return;
      }
      if (x.current) {
        z.getTracks().forEach((U) => U.stop());
        return;
      }
      l.current = z;
      const D = $o() ?? "audio/webm";
      u.current = D;
      try {
        const U = { audioBitsPerSecond: Do };
        MediaRecorder.isTypeSupported(D) && (U.mimeType = D);
        const E = new MediaRecorder(z, U);
        u.current = mr(E.mimeType || D), E.ondataavailable = (le) => {
          le.data.size > 0 && d.current.push(le.data);
        }, E.start(250), c.current = E;
      } catch {
        z.getTracks().forEach((E) => E.stop()), l.current = null;
        const U = { transcript: "", audioFile: null, error: "record" };
        (ne = I.current) == null || ne.call(I, U);
        return;
      }
    }
    if (M) {
      const D = Bo();
      if (D) {
        D.continuous = !0, D.interimResults = !0, D.lang = j.current || "en-US", D.onresult = (U) => {
          var le, re;
          let E = "";
          for (let ce = 0; ce < U.results.length; ce += 1)
            E += ((re = (le = U.results[ce]) == null ? void 0 : le[0]) == null ? void 0 : re.transcript) ?? "";
          h.current = E.trim();
        }, D.onerror = () => {
        };
        try {
          D.start(), f.current = D;
        } catch {
          f.current = null;
        }
      }
    }
    o.current = !0, a(!0), k(), p.current = setTimeout(() => {
      (async () => {
        var D;
        if (!(!o.current || S.current)) {
          S.current = !0;
          try {
            const U = await Q(), E = $(U);
            (D = I.current) == null || D.call(I, E);
          } finally {
            S.current = !1;
          }
        }
      })();
    }, Ro);
  }, [Q, $]);
  return te(() => () => {
    k(), F();
  }, []), {
    supportedSpeech: y,
    recording: r,
    start: T,
    stop: N,
    cancel: G
  };
}
const nn = "​", Uo = me(({ token: t, css: e }) => ({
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
function Ho(t) {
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
function Wo(t) {
  const e = [], i = [];
  for (const r of t)
    r.type.startsWith("image/") ? e.push(r) : i.push(r);
  return [...e, ...i];
}
function ht(t) {
  return t.split(nn).join("");
}
function rn(t) {
  return ht(t.textContent ?? "");
}
function Ko(t, e) {
  t.textContent = e.length === 0 ? nn : e;
}
function Le(t) {
  var c;
  const e = window.getSelection();
  if (!e || e.rangeCount === 0) return null;
  const i = e.getRangeAt(0);
  if (!t.contains(i.startContainer)) return null;
  if (i.startContainer === t) {
    const d = t.childNodes[i.startOffset], u = t.childNodes[i.startOffset - 1], f = ((c = d == null ? void 0 : d.dataset) == null ? void 0 : c.nodeType) === "text" ? d : u;
    return !f || f.nodeType !== Node.ELEMENT_NODE || !f.dataset.nodeId || f.dataset.nodeType !== "text" ? null : {
      id: f.dataset.nodeId,
      offset: f === u ? rn(f).length : 0
    };
  }
  const r = i.startContainer.nodeType === Node.ELEMENT_NODE ? i.startContainer : i.startContainer.parentElement, a = r == null ? void 0 : r.closest("[data-node-id]");
  if (!a || !t.contains(a)) return null;
  const o = a.getAttribute("data-node-id");
  if (!o) return null;
  if (a.getAttribute("data-node-type") !== "text") {
    const d = a.nextElementSibling, u = d == null ? void 0 : d.getAttribute("data-node-id");
    return (d == null ? void 0 : d.getAttribute("data-node-type")) === "text" && u ? { id: u, offset: 0 } : null;
  }
  const l = i.cloneRange();
  return l.selectNodeContents(a), l.setEnd(i.startContainer, i.startOffset), { id: o, offset: ht(l.toString()).length };
}
function In(t, e) {
  const i = t.querySelector(`[data-node-id="${CSS.escape(e.id)}"]`);
  if (!i) return;
  const r = window.getSelection();
  if (!r) return;
  const a = document.createRange();
  if (i.getAttribute("data-node-type") === "text") {
    const o = i.firstChild;
    if (!o) return;
    const l = o.textContent ?? "";
    let c = 0, d = 0;
    for (; d < l.length && c < e.offset; d += 1)
      l[d] !== nn && (c += 1);
    a.setStart(o, d), a.collapse(!0);
  } else
    a.setStartAfter(i), a.collapse(!0);
  r.removeAllRanges(), r.addRange(a);
}
function qo(t, e) {
  if (t.childNodes.length !== e.length) return !1;
  for (let i = 0; i < e.length; i += 1) {
    const r = t.childNodes[i];
    if ((r == null ? void 0 : r.nodeType) !== Node.ELEMENT_NODE) return !1;
    const a = r, o = e[i];
    if (!o || a.dataset.nodeId !== o.id || a.dataset.nodeType !== o.type || o.type === "text" && rn(a) !== o.text) return !1;
  }
  return !0;
}
function Jo(t, e) {
  var o;
  const i = [];
  let r = "";
  const a = () => {
    r && (i.push({ type: "text", id: we(), text: r }), r = "");
  };
  for (const l of Array.from(t.childNodes)) {
    if (l.nodeType === Node.TEXT_NODE) {
      r += ht(l.textContent ?? "");
      continue;
    }
    if (l.nodeType !== Node.ELEMENT_NODE) continue;
    const c = l, d = c.dataset.nodeType, u = c.dataset.nodeId;
    if ((d === "attachment" || d === "skill") && u) {
      a();
      const f = e.find((h) => h.id === u && h.type === d);
      f && i.push(f);
      continue;
    }
    if (d === "text" && u) {
      a(), i.push({ type: "text", id: u, text: rn(c) });
      continue;
    }
    r += ht(c.innerText ?? "");
  }
  return a(), i.length === 0 ? [{ type: "text", id: ((o = e.find((l) => l.type === "text")) == null ? void 0 : o.id) ?? we(), text: "" }] : i;
}
function Nn(t) {
  return t.map((e) => `${e.type}:${e.id}`).join("|");
}
function Mn(t, e, i) {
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
function Yo(t, e) {
  if (typeof t == "string" && t) return t;
  if (t instanceof Error && t.message) return t.message;
  if (t && typeof t == "object") {
    const i = t;
    if (typeof i.err == "string" && i.err) return i.err;
    if (typeof i.message == "string" && i.message) return i.message;
  }
  return e;
}
function Xo(t) {
  return t instanceof DOMException && (t.name === "NotAllowedError" || t.name === "AbortError" || t.name === "NotFoundError");
}
function Go(t, e) {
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
const ll = ({
  capabilities: t,
  skills: e,
  domains: i,
  value: r,
  onChange: a,
  onSend: o,
  loading: l,
  onCancel: c,
  className: d
}) => {
  const { t: u, i18n: f } = q("ai"), { styles: h } = Uo(), p = R(null), b = R(null), x = R(null), I = R(null), A = R(null), j = R(null), y = R(r), k = R(""), F = R(null), $ = R(null), Q = R(0), S = R(null), N = R(null), G = R(null), T = R(!1), v = R(!0), M = R(!1);
  y.current = r;
  const [z, B] = C(null), [ne, D] = C(!1), [U, E] = C(null), [le, re] = C(null), [ce, _] = C(null), [X, ge] = C(!1), [Pe, Re] = C(!1), [ke, pe] = C(null), [ee, fe] = C(null), Se = (s) => {
    var g;
    const m = Ge(s);
    return m ? m.type === "domain" ? m.value : ((g = e.find((w) => w.id === m.value)) == null ? void 0 : g.name) ?? m.value : s;
  }, Ie = R(Se);
  Ie.current = Se;
  const L = Ye(() => ({
    remove: u("chat.removeAttachment", { defaultValue: "Remove" }),
    play: u("chat.playAudio", { defaultValue: "Play" }),
    pause: u("chat.pauseAudio", { defaultValue: "Pause" }),
    retry: u("chat.retryAttachment", { defaultValue: "Retry" }),
    uploadFailed: u("chat.attachmentUploadFailed", { defaultValue: "Failed to upload the attachment." }),
    missingFile: u("chat.attachmentMissing", { defaultValue: "The attachment file is missing." }),
    screenshotFailed: u("chat.screenshotFailed", { defaultValue: "Could not capture the screen." }),
    cropFailed: u("chat.screenshotCropFailed", { defaultValue: "Could not crop the screenshot." }),
    holdToTalk: u("chat.holdToTalk", { defaultValue: "Hold to talk" }),
    voiceTranscribe: u("chat.voiceTranscribe", { defaultValue: "Transcribe" }),
    voiceSend: u("chat.voiceSend", { defaultValue: "Send voice" }),
    voiceCancel: u("chat.voiceCancel", { defaultValue: "Cancel" }),
    voicePermissionDenied: u("chat.voicePermissionDenied", { defaultValue: "Microphone permission denied." }),
    voiceRecordFailed: u("chat.voiceRecordFailed", { defaultValue: "Could not record audio." }),
    voiceEmpty: u("chat.voiceEmpty", { defaultValue: "No speech detected." }),
    voiceAudioBlocked: u("chat.voiceAudioBlocked", { defaultValue: "Cannot add another audio clip to this message." })
  }), [u]), an = u("chat.inputPlaceholder"), gr = !r.nodes.some((s) => s.type !== "text") && !dr(r.nodes).trim(), yr = kn(r.nodes, r.attachments) && !X, vt = mt(), br = !Eo(r.nodes) && (t.audio_in || vt) && !l && !X, on = `${L.remove}|${L.play}|${L.pause}|${L.retry}`, kt = Mn(
    r,
    r.nodes.filter((s) => s.type === "skill").map((s) => Se(s.id)),
    on
  ), wr = Ye(() => {
    const s = [];
    if (t.image_in) {
      const w = u("chat.uploadImage", { defaultValue: "Upload image" });
      s.push({ key: "upload-image", label: w, display: w, run: "image" });
    }
    if (t.audio_in) {
      const w = u("chat.uploadAudio", { defaultValue: "Upload audio" });
      s.push({ key: "upload-audio", label: w, display: w, run: "audio" });
    }
    if (t.image_in) {
      const w = u("chat.screenshot", { defaultValue: "Screenshot" });
      s.push({ key: "screenshot", label: w, display: w, run: "screenshot" });
    }
    {
      const w = u("chat.uploadTextFile", { defaultValue: "Insert text file" });
      s.push({ key: "upload-file", label: w, display: w, run: "file" });
    }
    const m = u("chat.skill", { defaultValue: "Skill" }), g = u("chat.skillDomain", { defaultValue: "Skill domain" });
    for (const w of e)
      s.push({
        key: Ce("skill", w.id),
        label: w.name,
        display: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx(be, { children: m }),
          w.name
        ] }),
        run: "skill",
        skillType: "skill",
        skillValue: w.id
      });
    for (const w of i)
      s.push({
        key: Ce("domain", w),
        label: w,
        display: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx(be, { children: g }),
          w
        ] }),
        run: "skill",
        skillType: "domain",
        skillValue: w
      });
    return s;
  }, [t.audio_in, t.image_in, i, e, u]), De = z ? Mo(wr, z.mention.query) : [], sn = z && De.length > 0 ? Math.min(z.active, De.length - 1) : 0;
  te(() => (v.current = !0, () => {
    var s;
    v.current = !1, (s = S.current) == null || s.pause();
  }), []), te(() => {
    N.current = le;
  }, [le]), te(() => {
    if (!ce) return;
    const s = (m) => {
      m.key === "Escape" && _(null);
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [ce]), Ji(() => {
    const s = p.current;
    if (!s) return;
    if (k.current === kt && s.childNodes.length > 0) {
      F.current && (In(s, F.current), F.current = null);
      return;
    }
    const m = s === document.activeElement || s.contains(document.activeElement), g = F.current ?? (m ? Le(s) : null);
    F.current = null, Zo(s, y.current, Ie.current, h, L), k.current = kt, g && In(s, g);
  }, [L, kt, h]), te(() => {
    const s = p.current;
    s && (s.contentEditable = X ? "false" : "true");
  }, [X]), te(() => {
    if (!z) return;
    const s = (m) => {
      var g;
      (g = b.current) != null && g.contains(m.target) || B(null);
    };
    return document.addEventListener("mousedown", s), () => document.removeEventListener("mousedown", s);
  }, [z]);
  const Ne = (s, m) => {
    F.current = m, k.current = "", a(s);
  }, ln = (s) => {
    const m = p.current, g = ko(s, m ? Le(m) : null);
    B((w) => g ? w && w.mention.id === g.id && w.mention.start === g.start && w.mention.end === g.end && w.mention.query === g.query ? w : { mention: g, active: 0 } : null);
  }, jr = (s) => {
    var m;
    s && N.current !== s || ((m = S.current) == null || m.pause(), N.current = null, re(null));
  }, vr = (s) => {
    const m = y.current.attachments.find((g) => g.id === s);
    !m || m.kind !== "audio" || (G.current && (clearTimeout(G.current), G.current = null), S.current && N.current === s && (S.current.pause(), S.current.currentTime = 0), N.current = null, re(null));
  }, kr = (s) => {
    const m = y.current.attachments.find((g) => g.id === s);
    !m || m.kind !== "image" || !m.previewUrl || _({ src: m.previewUrl, name: m.name });
  }, cn = (s) => {
    s != null && s.previewUrl && (URL.revokeObjectURL(s.previewUrl), jr(s.id));
  }, nt = (s) => {
    if (T.current) return;
    const m = y.current, g = m.attachments.find((O) => O.id === s);
    cn(g);
    const w = So(m.nodes, s);
    w.nodes !== m.nodes && (Ne({
      nodes: w.nodes,
      attachments: m.attachments.filter((O) => O.id !== s)
    }, w.caret), B(null));
  }, Sr = (s) => {
    var w;
    const m = y.current.attachments.find((O) => O.id === s);
    if (!(m != null && m.previewUrl) || m.kind !== "audio") return;
    if (N.current === s && S.current) {
      S.current.pause(), N.current = null, re(null);
      return;
    }
    (w = S.current) == null || w.pause();
    const g = new Audio(m.previewUrl);
    S.current = g, N.current = s, re(s), g.onended = () => {
      N.current === s && (N.current = null, re(null));
    }, g.play().catch(() => {
      N.current === s && (N.current = null, re(null));
    });
  }, Cr = (s) => {
    const m = y.current;
    a({
      ...m,
      attachments: m.attachments.map((g) => g.id === s ? { ...g, status: "ready", error: void 0 } : g)
    });
  }, dn = (s) => {
    E(s.length === 0 ? null : s.map((m) => Go(m, u)).join(" "));
  }, ze = (s, m, g = "") => {
    const w = y.current, O = m ? null : p.current ? Le(p.current) : null, W = Tn(s, w.nodes, Mt(w.attachments), t);
    dn(W.reasons);
    let K = w.nodes, J = O;
    if (g) {
      const ie = Lt(K, O, g);
      K = ie.nodes, J = ie.caret;
    }
    if (W.accepted.length === 0) {
      if (!g) return;
      Ne({ ...w, nodes: K }, J), B(null);
      return;
    }
    const oe = W.accepted.map((ie) => {
      const rt = tn(ie), it = ur(rt) ?? "file";
      return {
        id: we(),
        kind: it,
        name: ie.name || (it === "image" ? "image" : it === "audio" ? "audio" : "file"),
        mime: rt,
        file: ie.type === rt ? ie : new File([ie], ie.name, { type: rt }),
        previewUrl: it === "file" ? void 0 : URL.createObjectURL(ie),
        status: "ready"
      };
    }), Z = oe.map((ie) => ({ type: "attachment", id: ie.id })), ye = m && !g ? Sn(K, m, Z) : ve(K, J, Z);
    Ne({
      nodes: ye.nodes,
      attachments: [...w.attachments, ...oe]
    }, ye.caret), B(null);
  }, Tr = (s, m) => {
    const g = y.current, w = Ce(s, m);
    if (Cn(g.nodes, s, m)) {
      nt(w);
      return;
    }
    const O = ve(g.nodes, null, [{ type: "skill", id: w }]);
    Ne({ ...g, nodes: O.nodes }, O.caret);
  }, Ir = (s, m, g) => {
    if (Cn(y.current.nodes, m, g)) {
      B(null);
      return;
    }
    const w = Sn(y.current.nodes, s, [{
      type: "skill",
      id: Ce(m, g)
    }]);
    Ne({ ...y.current, nodes: w.nodes }, w.caret), B(null);
  }, Nr = (s, m) => {
    $.current = m;
    const g = s === "image" ? x.current : s === "audio" ? I.current : A.current;
    g && (g.value = "", g.click(), B(null));
  }, Mr = async (s) => {
    B(null);
    try {
      const m = await Fo();
      if (!v.current || m.width < 1 || m.height < 1) return;
      $.current = s, pe({ canvas: m, rect: { x: 0, y: 0, w: m.width, h: m.height } });
    } catch (m) {
      $.current = null, !Xo(m) && v.current && E(L.screenshotFailed);
    }
  }, Lr = async () => {
    const s = ke;
    if (!s || s.rect.w < 1 || s.rect.h < 1) return;
    const m = $.current;
    $.current = null;
    try {
      const g = await Ao(s.canvas, s.rect);
      if (!v.current) return;
      pe(null);
      const w = new File([g], "screenshot.png", { type: "image/png" });
      ze([w], m);
    } catch {
      if (!v.current) return;
      pe(null), E(L.cropFailed);
    }
  }, Fr = () => {
    $.current = null, pe(null);
  }, un = de((s) => {
    if (!v.current || M.current) return;
    if (s.error === "permission") {
      M.current = !0, E(L.voicePermissionDenied), fe(null);
      return;
    }
    if (s.error === "record") {
      M.current = !0, E(L.voiceRecordFailed), fe(null);
      return;
    }
    const m = y.current, g = !!s.audioFile && !pr(s.audioFile, m.nodes, Mt(m.attachments), t), w = Po({
      speechSupported: vt,
      audioIn: t.audio_in,
      transcript: s.transcript,
      audioFile: s.audioFile,
      canAcceptAudio: g
    });
    if (w.length === 0) {
      M.current = !0, s.audioFile && t.audio_in && !g ? E(L.voiceAudioBlocked) : E(L.voiceEmpty), fe(null);
      return;
    }
    M.current = !0, E(null), fe({ actions: w, transcript: s.transcript, audioFile: s.audioFile });
  }, [
    t,
    L.voiceAudioBlocked,
    L.voiceEmpty,
    L.voicePermissionDenied,
    L.voiceRecordFailed,
    vt
  ]), Ue = Oo({
    audioIn: t.audio_in,
    lang: f.language || "en-US",
    onAutoStop: un
  }), St = async (s) => {
    if (l || T.current) return;
    const m = s ?? y.current;
    if (!kn(m.nodes, m.attachments)) return;
    B(null), fe(null);
    const g = m.attachments.filter((W) => !W.fileId);
    let w = m;
    const O = (W, K) => {
      w = {
        ...w,
        attachments: w.attachments.map((J) => J.id === W ? { ...J, ...K } : J)
      }, v.current && a(w);
    };
    for (const W of g)
      if (!W.file) {
        O(W.id, { status: "error", error: L.missingFile });
        return;
      }
    if (g.length > 0) {
      T.current = !0, ge(!0);
      for (const W of g) O(W.id, { status: "uploading", error: void 0 });
      for (const W of g)
        try {
          const K = await Y.ai.uploadChatAttachment({}, W.file);
          if (!(K != null && K.id)) throw new Error(L.uploadFailed);
          O(W.id, { fileId: K.id, status: "ready", error: void 0 });
        } catch (K) {
          O(W.id, { status: "error", error: Yo(K, L.uploadFailed) }), T.current = !1, v.current && ge(!1);
          return;
        }
      T.current = !1, v.current && ge(!1);
    }
    v.current && (y.current = w, o(Lo(w.nodes, w.attachments, Ie.current)));
  }, Me = () => {
    M.current = !1, fe(null), Ue.cancel();
  }, Ar = () => {
    if (!(ee != null && ee.transcript.trim())) {
      Me();
      return;
    }
    const s = p.current, m = Lt(y.current.nodes, s ? Le(s) : null, ee.transcript.trim());
    Ne({ ...y.current, nodes: m.nodes }, m.caret), Me();
  }, Er = async () => {
    const s = ee == null ? void 0 : ee.audioFile;
    if (!s) {
      Me();
      return;
    }
    const m = y.current, g = Tn([s], m.nodes, Mt(m.attachments), t);
    if (g.accepted.length === 0) {
      dn(g.reasons), Me();
      return;
    }
    const w = g.accepted[0], O = {
      id: we(),
      kind: "audio",
      name: w.name || "voice",
      mime: w.type,
      file: w,
      previewUrl: URL.createObjectURL(w),
      status: "ready"
    }, W = ve(m.nodes, null, [{ type: "attachment", id: O.id }]), K = {
      nodes: W.nodes,
      attachments: [...m.attachments, O]
    };
    y.current = K, F.current = W.caret, a(K), M.current = !1, fe(null), await St(K);
  }, Pr = (s) => {
    s.button !== 0 || l || X || Ue.recording || (s.preventDefault(), M.current = !1, fe(null), s.currentTarget.setPointerCapture(s.pointerId), Ue.start());
  }, pn = (s) => {
    s.button === 0 && (s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId), !M.current && (async () => {
      const m = await Ue.stop();
      M.current || un(m);
    })());
  }, Rr = () => {
    const s = p.current;
    if (!s || T.current) return;
    const m = y.current, g = Jo(s, m.nodes), w = (J) => J.filter((oe) => oe.type === "skill").map((oe) => Ie.current(oe.id));
    if (Nn(m.nodes) === Nn(g) && qo(s, g)) {
      const J = { nodes: g, attachments: m.attachments };
      k.current = Mn(J, w(g), on), a(J), ln(g);
      return;
    }
    const O = ve(g, null, []).nodes;
    m.attachments.filter((J) => !O.some((oe) => oe.type === "attachment" && oe.id === J.id)).forEach(cn);
    const K = {
      nodes: O,
      attachments: m.attachments.filter((J) => O.some((oe) => oe.type === "attachment" && oe.id === J.id))
    };
    k.current = "", F.current = Le(s), a(K), ln(K.nodes);
  }, Dr = (s) => {
    var oe;
    if (!(((oe = p.current) == null ? void 0 : oe.contains(s.target)) === !0)) return;
    if (s.key === "Escape" && ee) {
      s.preventDefault(), Me();
      return;
    }
    if (s.key === "Escape" && z) {
      s.preventDefault(), B(null);
      return;
    }
    if (z && (s.key === "ArrowDown" || s.key === "ArrowUp")) {
      s.preventDefault();
      const Z = De.length;
      if (Z === 0) return;
      const ye = s.key === "ArrowDown" ? 1 : -1;
      B((ie) => ie && { ...ie, active: (ie.active + ye + Z) % Z });
      return;
    }
    if (s.key === "Enter" && !s.shiftKey) {
      if (s.preventDefault(), z) {
        const Z = De[sn];
        Z && mn(Z);
        return;
      }
      St();
      return;
    }
    if (s.key === "Enter" && s.shiftKey) {
      s.preventDefault();
      const Z = p.current, ye = Lt(y.current.nodes, Z ? Le(Z) : null, `
`);
      Ne({ ...y.current, nodes: ye.nodes }, ye.caret);
      return;
    }
    const g = window.getSelection();
    if (g && !g.isCollapsed) return;
    const w = p.current;
    if (!w) return;
    const O = Le(w);
    if (!O) return;
    const W = y.current.nodes, K = W.findIndex((Z) => Z.id === O.id), J = W[K];
    if (s.key === "Backspace" && (J == null ? void 0 : J.type) === "text" && O.offset === 0) {
      const Z = W[K - 1];
      Z && Z.type !== "text" && (s.preventDefault(), nt(Z.id));
    }
    if (s.key === "Delete" && (J == null ? void 0 : J.type) === "text" && O.offset === J.text.length) {
      const Z = W[K + 1];
      Z && Z.type !== "text" && (s.preventDefault(), nt(Z.id));
    }
  }, mn = (s) => {
    const m = (z == null ? void 0 : z.mention) ?? null;
    if (s.run === "image" || s.run === "audio" || s.run === "file") {
      Nr(s.run, m);
      return;
    }
    if (s.run === "screenshot") {
      Mr(m);
      return;
    }
    s.skillType && s.skillValue && m && Ir(m, s.skillType, s.skillValue);
  }, zr = (s) => {
    const m = s.clipboardData.getData("text/plain").replace(/\r\n/g, `
`).replace(/\r/g, `
`), g = Wo(Ho(s.clipboardData));
    !m && g.length === 0 || (s.preventDefault(), ze(g, null, m));
  }, $r = (s) => {
    var W, K, J, oe, Z;
    const m = (K = (W = s.target).closest) == null ? void 0 : K.call(W, "[data-action]");
    if (m) {
      const ye = (J = m.closest("[data-node-id]")) == null ? void 0 : J.getAttribute("data-node-id");
      if (!ye) return;
      const ie = m.dataset.action;
      ie === "remove" ? nt(ye) : ie === "retry" && Cr(ye);
      return;
    }
    const g = (Z = (oe = s.target).closest) == null ? void 0 : Z.call(oe, '[data-node-type="attachment"]');
    if (!g) return;
    const w = g.getAttribute("data-node-id"), O = g.getAttribute("data-kind");
    !w || O !== "audio" || (G.current && clearTimeout(G.current), G.current = setTimeout(() => {
      G.current = null, Sr(w);
    }, 220));
  }, Vr = (s) => {
    var O, W, K, J;
    const m = (W = (O = s.target).closest) == null ? void 0 : W.call(O, '[data-node-type="attachment"]');
    if (!m || (J = (K = s.target).closest) != null && J.call(K, "[data-action]")) return;
    const g = m.getAttribute("data-node-id"), w = m.getAttribute("data-kind");
    if (!(!g || !w)) {
      if (s.preventDefault(), w === "audio") {
        vr(g);
        return;
      }
      w === "image" && kr(g);
    }
  }, hn = r.nodes.filter((s) => s.type === "skill").length, Br = [
    ...e.map((s) => ({
      key: Ce("skill", s.id),
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(be, { children: u("chat.skill", { defaultValue: "Skill" }) }),
        s.name
      ] })
    })),
    ...i.map((s) => ({
      key: Ce("domain", s),
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(be, { children: u("chat.skillDomain", { defaultValue: "Skill domain" }) }),
        s
      ] })
    }))
  ];
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: [h.shell, ne ? h.drag : "", d ?? ""].filter(Boolean).join(" "),
      "data-testid": "chat-composer",
      onDragEnter: (s) => {
        Array.from(s.dataTransfer.types).includes("Files") && (s.preventDefault(), Q.current += 1, D(!0));
      },
      onDragOver: (s) => {
        Array.from(s.dataTransfer.types).includes("Files") && (s.preventDefault(), s.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: () => {
        Q.current = Math.max(0, Q.current - 1), Q.current === 0 && D(!1);
      },
      onDrop: (s) => {
        s.preventDefault(), Q.current = 0, D(!1);
        const m = Array.from(s.dataTransfer.files);
        m.length !== 0 && ze(m, null);
      },
      onPaste: zr,
      onKeyDown: Dr,
      children: [
        U ? /* @__PURE__ */ n.jsx(
          Ke,
          {
            type: "warning",
            showIcon: !0,
            closable: !0,
            message: U,
            onClose: () => E(null)
          }
        ) : null,
        /* @__PURE__ */ n.jsxs("div", { className: h.editorWrap, children: [
          gr ? /* @__PURE__ */ n.jsx("div", { className: h.placeholder, children: an }) : null,
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: p,
              className: h.editor,
              role: "textbox",
              "aria-multiline": "true",
              "aria-label": an,
              contentEditable: !X,
              suppressContentEditableWarning: !0,
              onInput: Rr,
              onMouseDown: (s) => {
                var m, g;
                (g = (m = s.target).closest) != null && g.call(m, "[data-action]") && s.preventDefault();
              },
              onClick: $r,
              onDoubleClick: Vr
            }
          ),
          z ? /* @__PURE__ */ n.jsx("div", { ref: b, className: h.menu, role: "listbox", children: De.length === 0 ? /* @__PURE__ */ n.jsx("div", { className: h.empty, children: u("chat.mentionEmpty", { defaultValue: "No matches" }) }) : De.map((s, m) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "data-active": m === sn,
              className: h.menuItem,
              onMouseDown: (g) => g.preventDefault(),
              onMouseEnter: () => B((g) => g && { ...g, active: m }),
              onClick: () => mn(s),
              children: s.display
            },
            s.key
          )) }) : null
        ] }),
        /* @__PURE__ */ n.jsxs(st, { justify: "space-between", align: "center", gap: "small", children: [
          /* @__PURE__ */ n.jsx(
            xt,
            {
              open: Pe,
              onOpenChange: (s, m) => {
                (m.source === "trigger" || s) && Re(s);
              },
              menu: {
                selectedKeys: r.nodes.filter((s) => s.type === "skill").map((s) => s.id),
                onClick: (s) => {
                  const m = Ge(String(s.key));
                  m && Tr(m.type, m.value);
                },
                items: Br
              },
              children: /* @__PURE__ */ n.jsxs(V, { type: "text", icon: /* @__PURE__ */ n.jsx(_r, {}), children: [
                u("chat.skill", { defaultValue: "Skills" }),
                " ",
                "(",
                hn > 0 ? u("chat.skillsSelected", { defaultValue: "{{count}} selected", count: hn }) : u("chat.skillsOptional", { defaultValue: "optional" }),
                ")"
              ] })
            }
          ),
          /* @__PURE__ */ n.jsxs(st, { align: "center", gap: "small", children: [
            br ? /* @__PURE__ */ n.jsx(
              An,
              {
                open: !!ee,
                onOpenChange: (s) => {
                  s || Me();
                },
                trigger: [],
                placement: "topRight",
                content: ee ? /* @__PURE__ */ n.jsxs("div", { className: h.voicePanel, children: [
                  ee.actions.includes("transcribe") ? /* @__PURE__ */ n.jsx(V, { type: "text", block: !0, onClick: Ar, children: L.voiceTranscribe }) : null,
                  ee.actions.includes("send-voice") ? /* @__PURE__ */ n.jsx(V, { type: "text", block: !0, onClick: () => {
                    Er();
                  }, children: L.voiceSend }) : null,
                  /* @__PURE__ */ n.jsx(V, { type: "text", block: !0, onClick: Me, children: L.voiceCancel })
                ] }) : null,
                children: /* @__PURE__ */ n.jsx(
                  V,
                  {
                    ref: j,
                    type: "text",
                    shape: "circle",
                    "aria-label": L.holdToTalk,
                    icon: /* @__PURE__ */ n.jsx(Ui, {}),
                    className: Ue.recording ? h.micRecording : void 0,
                    disabled: X,
                    onPointerDown: Pr,
                    onPointerUp: pn,
                    onPointerCancel: pn,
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
                "aria-label": u("chat.stopGenerating", { defaultValue: "Stop" }),
                icon: /* @__PURE__ */ n.jsx(Vn, {}),
                onClick: c
              }
            ) : /* @__PURE__ */ n.jsx(
              V,
              {
                type: "primary",
                shape: "circle",
                "aria-label": u("chat.sendMessage", { defaultValue: "Send" }),
                icon: /* @__PURE__ */ n.jsx(Hi, {}),
                disabled: !yr,
                loading: X,
                onClick: () => {
                  St();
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
            accept: lr.join(","),
            multiple: !0,
            hidden: !0,
            onChange: (s) => {
              const m = Array.from(s.target.files ?? []);
              s.target.value = "";
              const g = $.current;
              $.current = null, m.length !== 0 && ze(m, g);
            }
          }
        ),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: I,
            type: "file",
            accept: [...en, "video/webm", ".webm", ".wav", ".mp3", ".mp4", ".m4a"].join(","),
            hidden: !0,
            onChange: (s) => {
              const m = Array.from(s.target.files ?? []);
              s.target.value = "";
              const g = $.current;
              $.current = null, m.length !== 0 && ze(m, g);
            }
          }
        ),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: A,
            type: "file",
            accept: No,
            multiple: !0,
            hidden: !0,
            onChange: (s) => {
              const m = Array.from(s.target.files ?? []);
              s.target.value = "";
              const g = $.current;
              $.current = null, m.length !== 0 && ze(m, g);
            }
          }
        ),
        ce ? /* @__PURE__ */ n.jsx(
          "div",
          {
            className: h.previewMask,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": ce.name,
            onClick: () => _(null),
            onKeyDown: (s) => {
              s.key === "Escape" && _(null);
            },
            children: /* @__PURE__ */ n.jsx(
              "img",
              {
                className: h.previewImage,
                src: ce.src,
                alt: ce.name,
                onClick: (s) => s.stopPropagation()
              }
            )
          }
        ) : null,
        /* @__PURE__ */ n.jsx(
          Qe,
          {
            open: ke !== null,
            title: u("chat.screenshotCrop", { defaultValue: "Crop screenshot" }),
            okText: u("chat.screenshotInsert", { defaultValue: "Insert screenshot" }),
            cancelText: u("chat.screenshotCancel", { defaultValue: "Cancel" }),
            onOk: () => {
              Lr();
            },
            onCancel: Fr,
            destroyOnHidden: !0,
            width: 720,
            children: ke ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsx("div", { className: h.hint, children: u("chat.screenshotCropHint", { defaultValue: "Drag to choose an area. Insert uses the whole image unless you drag." }) }),
              /* @__PURE__ */ n.jsx(
                Qo,
                {
                  canvas: ke.canvas,
                  rect: ke.rect,
                  className: h.frame,
                  onChange: (s) => pe((m) => m && { ...m, rect: s })
                }
              )
            ] }) : null
          }
        )
      ]
    }
  );
};
function Zo(t, e, i, r, a) {
  t.replaceChildren();
  for (const o of e.nodes) {
    if (o.type === "text") {
      const c = document.createElement("span");
      c.className = r.text, c.dataset.nodeId = o.id, c.dataset.nodeType = "text", Ko(c, o.text), t.appendChild(c);
      continue;
    }
    const l = document.createElement("span");
    if (l.className = r.chip, l.contentEditable = "false", l.dataset.nodeId = o.id, l.dataset.nodeType = o.type, o.type === "skill")
      l.append(Ln(i(o.id), r.chipLabel)), l.append(Ft("remove", "×", a.remove, r.chipButton));
    else {
      const c = e.attachments.find((d) => d.id === o.id);
      if (l.dataset.status = (c == null ? void 0 : c.status) ?? "ready", l.dataset.kind = (c == null ? void 0 : c.kind) ?? "", c != null && c.error && (l.title = c.error), (c == null ? void 0 : c.kind) === "image" && c.previewUrl) {
        const d = document.createElement("img");
        d.className = r.inlineThumb, d.src = c.previewUrl, d.alt = c.name, d.draggable = !1, l.append(d);
      }
      l.append(Ln((c == null ? void 0 : c.name) ?? "", r.chipLabel)), (c == null ? void 0 : c.status) === "error" && l.append(Ft("retry", a.retry, a.retry, r.chipButton)), l.append(Ft("remove", "×", a.remove, r.chipButton));
    }
    t.appendChild(l);
  }
}
function Ln(t, e) {
  const i = document.createElement("span");
  return i.className = e, i.textContent = t, i;
}
function Ft(t, e, i, r) {
  const a = document.createElement("button");
  return a.type = "button", a.dataset.action = t, a.className = r, a.textContent = e, a.setAttribute("aria-label", i), a;
}
const Qo = ({ canvas: t, rect: e, className: i, onChange: r }) => {
  const a = R(null), o = R(null);
  te(() => {
    const c = a.current;
    if (c)
      return t.style.width = "100%", t.style.height = "auto", t.style.display = "block", c.insertBefore(t, c.firstChild), () => {
        t.remove();
      };
  }, [t]);
  const l = (c) => {
    const d = a.current;
    if (!d || t.width < 1 || t.height < 1) return null;
    const u = d.getBoundingClientRect();
    if (u.width < 1 || u.height < 1) return null;
    const f = Math.round((c.clientX - u.left) / u.width * t.width), h = Math.round((c.clientY - u.top) / u.height * t.height);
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
        const d = l(c);
        d && (o.current = d);
      },
      onMouseMove: (c) => {
        const d = o.current;
        if (!d) return;
        const u = l(c);
        if (!u) return;
        const f = Math.abs(u.x - d.x), h = Math.abs(u.y - d.y);
        f < 4 && h < 4 || r({
          x: Math.min(d.x, u.x),
          y: Math.min(d.y, u.y),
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
}, Ot = "ez-file:";
function es() {
  const t = {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`
  }, e = localStorage.getItem("orgID");
  return e && (t["X-Scope-OrgID"] = e), t;
}
async function hr(t) {
  const e = await fetch(`/api/files/${encodeURIComponent(t)}`, {
    headers: es()
  });
  if (!e.ok)
    throw new Error("Failed to load file");
  return e.blob();
}
const fr = ({
  fileId: t,
  alt: e,
  className: i
}) => {
  const [r, a] = C(null), [o, l] = C(!1);
  return te(() => {
    let c = null, d = !1;
    return l(!1), a(null), (async () => {
      try {
        const u = await hr(t);
        if (d) return;
        c = URL.createObjectURL(u), a(c);
      } catch {
        d || l(!0);
      }
    })(), () => {
      d = !0, c && URL.revokeObjectURL(c);
    };
  }, [t]), o ? /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": e || "Image unavailable", children: "Image unavailable" }) : r ? /* @__PURE__ */ n.jsx("img", { src: r, alt: e, className: i, style: { maxWidth: "100%", borderRadius: 8 } }) : /* @__PURE__ */ n.jsx(_e, { size: "small" });
}, cl = (t) => {
  const { src: e, alt: i, className: r } = t;
  if (typeof e == "string" && e.startsWith(Ot)) {
    const a = e.slice(Ot.length);
    if (a)
      return /* @__PURE__ */ n.jsx(fr, { fileId: a, alt: typeof i == "string" ? i : void 0, className: r });
  }
  return typeof e == "string" ? /* @__PURE__ */ n.jsx("img", { src: e, alt: typeof i == "string" ? i : void 0, className: r, style: { maxWidth: "100%" } }) : null;
}, ts = {
  ALLOWED_URI_REGEXP: new RegExp(
    `^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${Ot.slice(0, -1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,
    "i"
  )
}, xr = me(({ token: t, css: e }) => ({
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
function Fn(t) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const e = Math.floor(t), i = Math.floor(e / 60), r = e % 60;
  return `${i}:${r.toString().padStart(2, "0")}`;
}
const ns = ({
  part: t,
  playLabel: e,
  pauseLabel: i
}) => {
  const { styles: r } = xr(), a = R(null), o = R(null), l = R(null), c = R(0), d = R(!1), [u, f] = C(!1), [h, p] = C(!1), [b, x] = C(0), [I, A] = C(0), j = de((S) => {
    !Number.isFinite(S) || S <= 0 || Math.abs(c.current - S) < 0.01 || (c.current = S, A(S));
  }, []), y = de((S) => {
    if (Number.isFinite(S.duration) && S.duration > 0) {
      j(S.duration);
      return;
    }
    if (d.current) return;
    d.current = !0;
    const N = () => {
      !Number.isFinite(S.duration) || S.duration === 1 / 0 || (S.removeEventListener("timeupdate", N), j(S.duration), S.currentTime = 0, d.current = !1, x(0));
    };
    S.addEventListener("timeupdate", N);
    try {
      S.currentTime = 1e101;
    } catch {
      d.current = !1, S.removeEventListener("timeupdate", N);
    }
  }, [j]), k = de(async () => {
    if (a.current && o.current) return a.current;
    const S = await hr(t.file_id);
    o.current = URL.createObjectURL(S);
    const N = new Audio(o.current);
    return N.preload = "metadata", N.ontimeupdate = () => {
      d.current || x(N.currentTime), c.current <= 0 && Number.isFinite(N.duration) && N.duration > 0 && j(N.duration);
    }, N.onloadedmetadata = () => y(N), N.ondurationchange = () => {
      Number.isFinite(N.duration) && N.duration > 0 && j(N.duration);
    }, N.onended = () => {
      j(Math.max(N.duration || 0, N.currentTime, c.current)), f(!1), x(0);
    }, a.current = N, N;
  }, [j, t.file_id, y]);
  te(() => {
    let S = !1;
    return (async () => {
      try {
        const N = await k();
        if (S) return;
        N.load();
      } catch {
      }
    })(), () => {
      var N;
      S = !0, (N = a.current) == null || N.pause(), o.current && (URL.revokeObjectURL(o.current), o.current = null), a.current = null;
    };
  }, [k]);
  const F = de(async () => {
    if (u && a.current) {
      a.current.pause(), f(!1);
      return;
    }
    p(!0);
    try {
      await (await k()).play(), f(!0);
    } catch {
      f(!1);
    } finally {
      p(!1);
    }
  }, [k, u]), $ = de(async (S) => {
    const N = l.current;
    if (!N || I <= 0) return;
    const G = N.getBoundingClientRect();
    if (G.width <= 0) return;
    const v = Math.min(1, Math.max(0, (S.clientX - G.left) / G.width)) * I;
    try {
      const M = await k();
      M.currentTime = v, x(v);
    } catch {
    }
  }, [I, k]), Q = I > 0 ? Math.min(100, b / I * 100) : 0;
  return /* @__PURE__ */ n.jsxs("div", { className: r.audioPlayer, children: [
    /* @__PURE__ */ n.jsx(
      "button",
      {
        type: "button",
        className: r.playButton,
        "aria-label": u ? i : e,
        disabled: h,
        onClick: () => void F(),
        children: u ? /* @__PURE__ */ n.jsx(Vn, {}) : /* @__PURE__ */ n.jsx(Wi, {})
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
          "aria-valuemax": Math.floor(I) || 0,
          "aria-valuenow": Math.floor(b),
          tabIndex: 0,
          onClick: (S) => {
            $(S);
          },
          children: /* @__PURE__ */ n.jsx("div", { className: r.progressFill, style: { width: `${Q}%` } })
        }
      ),
      /* @__PURE__ */ n.jsxs("div", { className: r.timeRow, children: [
        /* @__PURE__ */ n.jsx("span", { className: r.timeCurrent, children: Fn(b) }),
        /* @__PURE__ */ n.jsx("span", { className: r.timeDuration, children: I > 0 ? Fn(I) : "--:--" })
      ] })
    ] })
  ] });
}, dl = ({ parts: t, components: e }) => {
  const { styles: i } = xr(), { t: r } = q("ai"), a = r("chat.playAudio", { defaultValue: "Play" }), o = r("chat.pauseAudio", { defaultValue: "Pause" });
  return /* @__PURE__ */ n.jsx("div", { className: i.root, children: t.map((l, c) => {
    const d = `${l.type}-${c}`;
    switch (l.type) {
      case "text":
        return l.text ? /* @__PURE__ */ n.jsx("div", { className: i.text, children: /* @__PURE__ */ n.jsx(
          na,
          {
            paragraphTag: "div",
            content: l.text,
            components: e,
            config: { breaks: !0 },
            dompurifyConfig: ts
          }
        ) }, d) : null;
      case "image":
        return /* @__PURE__ */ n.jsx("div", { className: i.image, children: /* @__PURE__ */ n.jsx(fr, { fileId: l.file_id, alt: l.name }) }, d);
      case "audio":
        return /* @__PURE__ */ n.jsx(
          ns,
          {
            part: l,
            playLabel: a,
            pauseLabel: o
          },
          d
        );
      case "file":
        return /* @__PURE__ */ n.jsx("span", { className: i.chip, title: l.name, children: l.name }, d);
      case "skill":
        return /* @__PURE__ */ n.jsx("span", { className: i.chip, children: l.name }, d);
      default:
        return null;
    }
  }) });
};
function rs(t) {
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
function ul(t) {
  if (t == null || typeof t != "object")
    return;
  const e = t.parts;
  if (!Array.isArray(e) || e.length === 0)
    return;
  const i = [];
  for (const r of e) {
    const a = rs(r);
    a && i.push(a);
  }
  return i.length > 0 ? i : void 0;
}
function pl(t) {
  return ((t == null ? void 0 : t.length) ?? 0) > 0;
}
export {
  pl as $,
  xn as A,
  Xa as B,
  Es as C,
  Us as D,
  Ja as E,
  nl as F,
  ol as G,
  tt as H,
  Ms as I,
  Ks as J,
  we as K,
  lt as L,
  $s as M,
  Ge as N,
  Is as O,
  Cs as P,
  ul as Q,
  Fs as R,
  tl as S,
  zs as T,
  Qs as U,
  sl as V,
  Ds as W,
  ll as X,
  al as Y,
  cl as Z,
  ts as _,
  Ps as a,
  dl as a0,
  il as a1,
  rl as a2,
  Ma as b,
  Rs as c,
  Ns as d,
  Ts as e,
  Na as f,
  Ls as g,
  Bs as h,
  Os as i,
  _s as j,
  On as k,
  la as l,
  qs as m,
  Hs as n,
  ar as o,
  Ws as p,
  Ua as q,
  Vs as r,
  As as s,
  Js as t,
  Ys as u,
  Xs as v,
  Gs as w,
  el as x,
  Ya as y,
  Zs as z
};
