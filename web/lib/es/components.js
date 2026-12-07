import { j as n, L as sr } from "./vendor.js";
import { Navigate as Wt, useNavigate as un } from "react-router-dom";
import { u as Ct, a as St, b as Tt, c as ar, d as lr } from "./contexts.js";
import { g as cr, i as dr, a as ur, b as pr, c as fr, f as mr, d as hr } from "./base.js";
import { Spin as rt, Result as yt, Dropdown as It, Avatar as xr, Upload as gr, Modal as it, Popover as pn, List as Se, Image as yr, Divider as fn, Skeleton as br, Progress as wr, Typography as ce, Button as E, Tag as ge, Badge as jr, Space as ie, Tooltip as _e, App as je, Popconfirm as Ge, Input as Y, Table as Ft, Form as P, Alert as ze, Segmented as qt, Steps as vr, QRCode as kr, Empty as mn, Card as bt, Row as Cr, Col as Ne, Select as wt, DatePicker as Sr, InputNumber as dt, Switch as Tr, Flex as Je, Collapse as Ir } from "antd";
import { useTranslation as U } from "react-i18next";
import { createStyles as ye, useThemeMode as Fr } from "antd-style";
import * as Er from "@ant-design/icons";
import { UploadOutlined as Ar, CheckOutlined as Rr, TeamOutlined as Mr, UnorderedListOutlined as Lr, DownloadOutlined as Vr, BellOutlined as Dr, SunOutlined as Kt, MoonOutlined as Xt, MoreOutlined as Pr, PlusOutlined as Nr, ClockCircleFilled as zr, MailOutlined as _r, EyeOutlined as hn, EyeInvisibleOutlined as $r, LaptopOutlined as Or, EnvironmentOutlined as Br, GlobalOutlined as Ur, ClockCircleOutlined as Hr, SearchOutlined as Wr, UndoOutlined as qr, AudioOutlined as Kr, PauseOutlined as xn, ArrowUpOutlined as Xr, CaretRightOutlined as Gr } from "@ant-design/icons";
import Jr, { useState as v, useEffect as ee, useCallback as ne, useRef as I, Suspense as Et, forwardRef as Yr, useImperativeHandle as Zr, lazy as gn, useMemo as Gt, useLayoutEffect as Qr } from "react";
import { a as $ } from "./index.js";
import { useRequest as re } from "ahooks";
import xe from "classnames";
import { createPortal as ei } from "react-dom";
import { b as ut, A as yn } from "./client.js";
import ti from "antd-img-crop";
import ni from "react-infinite-scroll-component";
import { isString as ri } from "lodash-es";
import { XMarkdown as ii } from "@ant-design/x-markdown";
const Ye = ({ style: e, size: t = "large" }) => /* @__PURE__ */ n.jsx("div", { style: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  width: "100%",
  ...e
}, children: /* @__PURE__ */ n.jsx(rt, { size: t }) }), Zo = ({
  element: e,
  requiredPermission: t,
  requiredPermissions: i
}) => {
  const { t: r } = U(), { user: o, loading: a, error: c } = Ct(), { hasPermission: l, hasAllPermissions: d } = St();
  return a ? /* @__PURE__ */ n.jsx(Ye, {}) : c ? c.code === "E4011" ? /* @__PURE__ */ n.jsx(Ye, {}) : /* @__PURE__ */ n.jsx(
    yt,
    {
      status: "500",
      title: "500",
      subTitle: r("login.fetchCurrentUserError", { defaultValue: "Failed to fetch current user: {{error}}", error: (c == null ? void 0 : c.message) || c })
    }
  ) : o ? t && !l(t) ? /* @__PURE__ */ n.jsx(Wt, { to: "/forbidden", replace: !0 }) : i && !d(i) ? /* @__PURE__ */ n.jsx(Wt, { to: "/forbidden", replace: !0 }) : e : (window.location.href = cr("/login?redirect=" + encodeURIComponent(window.location.href)), null);
}, oi = ye(({ token: e, css: t }) => ({
  container: t`
      ${t`
        @media screen and (max-width: ${e.screenXS}px) {
          width: 100% !important;
          > * {
            border-radius: 0 !important;
          }
        }
      `}
    > *{
      background-color: ${e.colorBgElevated};
      border-radius: 4px;
      box-shadow: ${e.boxShadowTertiary};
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
      color: e.colorPrimaryTextHover
    }
  }
})), Ue = ({
  overlayClassName: e,
  overlay: t,
  hidden: i,
  children: r,
  ...o
}) => {
  const { styles: a } = oi();
  return i ? /* @__PURE__ */ n.jsx(n.Fragment, {}) : /* @__PURE__ */ n.jsx(
    It,
    {
      popupRender: t,
      overlayClassName: xe(a.container, e),
      ...o,
      children: /* @__PURE__ */ n.jsx("span", { className: a.iconStyle, children: r })
    }
  );
}, si = () => /* @__PURE__ */ n.jsxs(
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
), ai = ye(() => ({
  menuItemStyle: {
    minWidth: "160px"
  },
  menuItemIconStyle: {
    marginRight: "8px"
  }
})), li = [
  { lang: "en-US", label: "English", icon: "🇺🇸" },
  { lang: "sv-SE", label: "Svenska", icon: "🇸🇪" },
  { lang: "ar-AE", label: "العربية", icon: "🇦🇪" },
  { lang: "de-DE", label: "Deutsch", icon: "🇩🇪" },
  { lang: "es-ES", label: "Español", icon: "🇪🇸" },
  { lang: "fr-FR", label: "Français", icon: "🇫🇷" },
  { lang: "zh-CN", label: "中文", icon: "🇨🇳" }
], Qo = ({
  transformLangConfig: e = (i) => i,
  className: t
}) => {
  const { i18n: i } = U(), { styles: r } = ai(), o = (c) => {
    i.changeLanguage(c);
  }, a = {
    selectedKeys: [i.language],
    onClick: (c) => {
      o(c.key);
    },
    items: e(li).map((c) => ({
      key: c.lang,
      className: r.menuItemStyle,
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": (c == null ? void 0 : c.label) || "en-US", className: r.menuItemIconStyle, children: (c == null ? void 0 : c.icon) || "🌐" }),
        (c == null ? void 0 : c.label) || "en-US"
      ] })
    }))
  };
  return /* @__PURE__ */ n.jsx(
    Ue,
    {
      className: t,
      menu: a,
      children: /* @__PURE__ */ n.jsx(si, {})
    }
  );
}, ci = ye(({ css: e }) => ({
  avatarItem: e`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `
})), At = (e) => ri(e) && e.match(/^[-_a-zA-Z0-9]+$/) ? ut.endsWith("/") ? ut + `files/${e}` : ut + `/files/${e}` : e, es = ({ src: e, fallback: t, ...i }) => /* @__PURE__ */ n.jsx(xr, { src: At(e), icon: t, ...i }), di = ({ onChange: e, shape: t = "square" }) => {
  const [i, r] = v([]), { styles: o } = ci(), [a, c] = v(!1), [l, d] = v(!0), [u, m] = v(0), { run: f, loading: g } = re(() => $.base.listFiles({ current: u + 1, page_size: 40, file_type: "avatar", access: "public", search: "" }), {
    manual: !0,
    onSuccess: ({ data: j }) => {
      console.log(j), r([...i, ...j]), d(j.length === 40), m(u + 1);
    }
  }), x = () => {
    d(!0), m(0), r([]);
  };
  return /* @__PURE__ */ n.jsx(
    pn,
    {
      style: { zIndex: 1e3 },
      onOpenChange: (j) => {
        c(j), j ? f() : x();
      },
      open: a,
      content: /* @__PURE__ */ n.jsx("div", { style: { width: 360, height: 200 }, children: /* @__PURE__ */ n.jsx(
        "div",
        {
          id: "iconsScrollableDiv",
          style: {
            height: "100%",
            overflow: "auto"
          },
          children: /* @__PURE__ */ n.jsx(
            ni,
            {
              dataLength: i.length,
              next: () => {
                f();
              },
              hasMore: l,
              loader: /* @__PURE__ */ n.jsx(br, { avatar: !0, paragraph: { rows: 1 }, active: !0 }),
              endMessage: /* @__PURE__ */ n.jsx(fn, { plain: !0, children: "End" }),
              scrollableTarget: "iconsScrollableDiv",
              children: /* @__PURE__ */ n.jsx(
                Se,
                {
                  grid: { gutter: 16, column: 8 },
                  dataSource: i,
                  style: { margin: "0 8px" },
                  loading: g,
                  renderItem: ({ id: j }) => /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: o.avatarItem,
                      onClick: (S) => {
                        S.stopPropagation(), e == null || e(j), c(!1), x();
                      },
                      children: /* @__PURE__ */ n.jsx(yr, { src: At(j), placeholder: /* @__PURE__ */ n.jsx(rt, { size: "default" }), preview: !1 })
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
        Ar,
        {
          shape: t,
          style: { width: 112, height: 112, placeContent: "center" }
        }
      )
    }
  );
}, ui = ({ value: e, onChange: t, shape: i, ...r }) => {
  const [o, a] = v(void 0), [c, l] = v(!1), [d, u] = v(void 0), m = async (f) => {
    l(!0), u(f.url ?? f.preview);
  };
  return ee(() => {
    a(e ? {
      uid: e,
      name: e,
      url: At(e)
    } : void 0);
  }, [e]), /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      ti,
      {
        beforeCrop: async (f) => {
          if (f.type === "image/svg+xml") {
            const g = await $.base.uploadFile({ type: "avatar" }, f);
            return g.length > 0 && (t == null || t(g[0].id)), !1;
          }
          return !0;
        },
        children: /* @__PURE__ */ n.jsx(
          gr,
          {
            customRequest: async (f) => {
              var x, j;
              const g = await $.base.uploadFile({ type: "avatar", access: "public" }, f.file);
              g.length > 0 ? ((x = f.onSuccess) == null || x.call(f, g[0].id), t == null || t(g[0].id)) : (j = f.onError) == null || j.call(f, new Error("Upload file failed"));
            },
            listType: "picture-card",
            onPreview: m,
            maxCount: 1,
            onChange: ({ file: f }) => {
              switch (f.status) {
                case "removed":
                  t == null || t(void 0);
                  break;
                case "done":
                  break;
                default:
                  a(f);
                  break;
              }
            },
            fileList: o ? [o] : [],
            ...r,
            children: o ? void 0 : /* @__PURE__ */ n.jsx(di, { shape: i, onChange: t })
          }
        )
      }
    ),
    /* @__PURE__ */ n.jsx(it, { getContainer: ".site-layout", open: c, footer: null, onCancel: () => l(!1), children: /* @__PURE__ */ n.jsx("img", { style: { width: "100%" }, src: d }) })
  ] });
}, ts = ({ className: e }) => {
  const { t } = U("common"), { user: i } = Ct(), { currentOrgId: r, setCurrentOrgId: o } = Tt(), a = (i == null ? void 0 : i.organizations) || [], c = (m) => {
    o(m), window.location.reload();
  };
  if (a.length === 0)
    return null;
  const l = a.find((m) => m.id === r), d = l ? l.name : t("organization.global", { defaultValue: "Global" }), u = [
    ...a.map((m) => ({
      key: m.id,
      label: /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ n.jsx("span", { children: m.name }),
        r === m.id && /* @__PURE__ */ n.jsx(Rr, {})
      ] }),
      onClick: () => c(m.id)
    }))
  ];
  return /* @__PURE__ */ n.jsxs(
    Ue,
    {
      className: e,
      menu: {
        items: u,
        selectedKeys: r ? [r] : [""]
      },
      children: [
        /* @__PURE__ */ n.jsx(Mr, { style: { marginRight: 4 } }),
        /* @__PURE__ */ n.jsx("span", { style: { height: "1em", lineHeight: "1em", marginLeft: "5px" }, children: d })
      ]
    }
  );
}, pi = {
  pending: "default",
  running: "processing",
  success: "success",
  failed: "error",
  cancelled: "default"
}, ns = ({ className: e }) => {
  const { t } = U("task"), i = un(), { user: r } = ar(), { tasksDropdownOpen: o, setTasksDropdownOpen: a, tasks: c, setTasks: l } = Tt(), { runAsync: d, loading: u } = re(async () => $.tasks.listUserTasks({}), {
    onSuccess: (g) => {
      dr(c, g, (x, j) => x.id === j.id && x.status === j.status && x.progress === j.progress) || l(g);
    },
    pollingInterval: o ? 3e3 : 6e4,
    ready: !!r,
    refreshDeps: [r]
  });
  ee(() => {
    o && d();
  }, [o]);
  const m = async (g) => {
    const x = await $.base.downloadFile({ fileKey: g }, { params: { method: "sign" } }), j = `/api/files/${g}?signature=${x.signature}&expires=${x.expires}`;
    window.open(j, "_blank");
  }, f = () => /* @__PURE__ */ n.jsxs("div", { style: { width: 520, maxHeight: 500, overflow: "auto", padding: 8 }, children: [
    /* @__PURE__ */ n.jsx(
      Se,
      {
        size: "small",
        dataSource: c,
        loading: u,
        renderItem: (g) => /* @__PURE__ */ n.jsx(
          Se.Item,
          {
            extra: /* @__PURE__ */ n.jsx(ge, { color: pi[g.status], style: { marginLeft: 6 }, children: t(`status.${g.status}`, { defaultValue: g.status }) }),
            actions: [
              g.artifact_file_key && /* @__PURE__ */ n.jsx(
                E,
                {
                  type: "text",
                  size: "small",
                  icon: /* @__PURE__ */ n.jsx(Vr, {}),
                  onClick: () => m(g.artifact_file_key)
                }
              )
            ].filter(Boolean),
            children: /* @__PURE__ */ n.jsx(
              Se.Item.Meta,
              {
                title: /* @__PURE__ */ n.jsx("span", { style: { fontSize: 13 }, children: /* @__PURE__ */ n.jsxs(ce.Text, { ellipsis: { tooltip: !0 }, children: [
                  t(`type.${g.type}`, { defaultValue: g.type }),
                  " ",
                  g.artifact_file_name && `- ${g.artifact_file_name}`
                ] }) }),
                description: (g.status === "running" || g.status === "pending") && /* @__PURE__ */ n.jsx(wr, { percent: g.progress ?? 0, size: "small", style: { marginTop: 4 } })
              }
            )
          },
          g.id
        )
      }
    ),
    /* @__PURE__ */ n.jsx("div", { style: { borderTop: "1px solid #f0f0f0", paddingTop: 8, marginTop: 8, textAlign: "center" }, children: /* @__PURE__ */ n.jsx(E, { type: "link", size: "small", onClick: () => i("/tasks"), children: t("more", { defaultValue: "More" }) }) })
  ] });
  return !c || c.length === 0 ? null : /* @__PURE__ */ n.jsxs(Ue, { className: e, overlay: f, placement: "bottomRight", open: o, onOpenChange: a, children: [
    /* @__PURE__ */ n.jsx(Lr, { style: { marginRight: 4 } }),
    /* @__PURE__ */ n.jsx("span", { style: { height: "1em", lineHeight: "1em", marginLeft: 2 }, children: t("tasks", { defaultValue: "Tasks" }) })
  ] });
}, fi = 20, rs = ({ className: e }) => {
  const { t } = U("inbox"), i = un(), { user: r } = Ct(), { inboxUnreadCount: o, inboxRevision: a, setInboxUnreadCount: c, bumpInboxRevision: l } = Tt(), [d, u] = v(!1), { data: m = [], loading: f, run: g } = re(
    async () => (await $.inbox.listInboxMessages({
      current: 1,
      page_size: fi
    })).data ?? [],
    {
      ready: !!r,
      refreshDeps: [r == null ? void 0 : r.id, a]
    }
  ), x = async (M) => {
    await $.inbox.markInboxMessageRead({ id: M }), l(), g();
  }, j = async () => {
    await $.inbox.markAllInboxMessagesRead(), c(0), l(), g();
  }, S = () => /* @__PURE__ */ n.jsxs("div", { style: { width: 420, maxHeight: 500, overflow: "auto", padding: 8 }, children: [
    /* @__PURE__ */ n.jsx(
      Se,
      {
        size: "small",
        dataSource: m,
        loading: f,
        locale: { emptyText: t("empty", { defaultValue: "No messages" }) },
        renderItem: (M) => {
          const F = ur(M);
          return /* @__PURE__ */ n.jsx(
            Se.Item,
            {
              style: { cursor: F ? "pointer" : "default" },
              onClick: () => {
                F && x(M.id);
              },
              children: /* @__PURE__ */ n.jsx(
                Se.Item.Meta,
                {
                  title: /* @__PURE__ */ n.jsx(ce.Text, { strong: F, ellipsis: { tooltip: !0 }, children: fr(t, M) }),
                  description: /* @__PURE__ */ n.jsxs(ie, { direction: "vertical", size: 0, style: { width: "100%" }, children: [
                    /* @__PURE__ */ n.jsx(ce.Text, { type: "secondary", ellipsis: { tooltip: !0 }, children: pr(t, M) }),
                    /* @__PURE__ */ n.jsx(ce.Text, { type: "secondary", style: { fontSize: 12 }, children: M.created_at ? new Date(M.created_at).toLocaleString() : "" })
                  ] })
                }
              )
            },
            M.id
          );
        }
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { style: { borderTop: "1px solid #f0f0f0", paddingTop: 8, marginTop: 8, display: "flex", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ n.jsx(E, { type: "link", size: "small", disabled: o <= 0, onClick: () => void j(), children: t("markAllRead", { defaultValue: "Mark all as read" }) }),
      /* @__PURE__ */ n.jsx(
        E,
        {
          type: "link",
          size: "small",
          onClick: () => {
            u(!1), i("/inbox");
          },
          children: t("viewAll", { defaultValue: "View all" })
        }
      )
    ] })
  ] });
  return /* @__PURE__ */ n.jsx(Ue, { className: e, overlay: S, placement: "bottomRight", open: d, onOpenChange: u, children: /* @__PURE__ */ n.jsx(jr, { count: o, size: "small", overflowCount: 99, children: /* @__PURE__ */ n.jsx(Dr, { style: { marginRight: 4, height: 18, width: 18, fontSize: 18 } }) }) });
}, mi = ye(({ token: e, css: t }) => ({
  root: t`
    width: 4px;
    align-self: stretch;
    cursor: col-resize;
    position: relative;
    flex-shrink: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${e.controlItemBgHover};
    transition: background-color 0.2s ease;

    &:hover {
      background-color: ${e.controlItemBgActive};
    }
    &:active {
      background-color: ${e.controlItemBgActiveHover};
    }
  `,
  grip: t`
    width: 2px;
    height: 40px;
    border-radius: 2px;
    background-color: ${e.colorFill};
    opacity: 0.85;
    transition: opacity 0.2s ease, background-color 0.2s ease;
    pointer-events: none;
  `,
  gripHover: t`
    background-color: ${e.colorBgContainer};
    opacity: 1;
  `,
  gripDragging: t`
    background-color: ${e.colorTextLightSolid};
    opacity: 1;
  `
})), is = ({
  onResize: e,
  minWidth: t = 300,
  maxWidth: i = window.innerWidth * 0.5,
  rootClassName: r = ""
}) => {
  const { styles: o } = mi(), [a, c] = v(!1), l = ne((m) => {
    m.preventDefault(), c(!0);
  }, []), d = ne(
    (m) => {
      if (!a) return;
      const f = window.innerWidth - m.clientX, g = Math.max(t, Math.min(i, f));
      e(g);
    },
    [a, t, i, e]
  ), u = ne(() => {
    c(!1);
  }, []);
  return ee(() => {
    if (a)
      return document.addEventListener("mousemove", d), document.addEventListener("mouseup", u), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", () => {
        document.removeEventListener("mousemove", d), document.removeEventListener("mouseup", u), document.body.style.cursor = "", document.body.style.userSelect = "";
      };
  }, [a, d, u]), /* @__PURE__ */ n.jsx(
    "div",
    {
      onMouseDown: l,
      className: xe(o.root, r),
      children: /* @__PURE__ */ n.jsx(
        "div",
        {
          className: xe(o.grip)
        }
      )
    }
  );
}, Me = 40, hi = 28, xi = 6, bn = "ai-chat-float-pos", gi = ye(({ token: e, css: t }) => ({
  root: t`
    position: fixed;
    z-index: 1050;
    width: ${Me}px;
    height: ${Me}px;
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
  dragging: t`
    transition: none;
    cursor: grabbing;
    z-index: 1100;
  `,
  docked: t`
    &:hover,
    &:focus-visible {
      transform: translate(0, 0) rotate(0deg) !important;
    }
  `,
  dockLeft: t`
    transform: translateX(calc(-30% - 2px)) rotate(32deg);
  `,
  dockRight: t`
    transform: translateX(calc(30% + 2px)) rotate(-32deg);
  `,
  dockTop: t`
    transform: translateY(calc(-40% - 2px)) rotate(180deg);
  `,
  dockBottom: t`
    transform: translateY(calc(30% + 2px)) rotate(0deg);
  `,
  body: t`
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(145deg, ${e.colorPrimaryHover}, ${e.colorPrimary});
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
  robot: t`
    width: 32px;
    height: 32px;
    display: block;
    padding-bottom: 5px;
    overflow: visible;
  `,
  eye: t`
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
function de(e, t, i) {
  return Math.min(Math.max(e, t), i);
}
function Te() {
  return Math.max(0, window.innerWidth - Me);
}
function Ie() {
  return Math.max(0, window.innerHeight - Me);
}
function pt() {
  const e = Te(), t = Ie();
  return {
    rx: e > 0 ? de((e - 24) / e, 0, 1) : 1,
    ry: t > 0 ? de((t - 24) / t, 0, 1) : 1,
    edge: null
  };
}
function wn(e, t, i) {
  let r = de(e, 0, Te()), o = de(t, 0, Ie());
  return i === "left" && (r = 0), i === "right" && (r = Te()), i === "top" && (o = 0), i === "bottom" && (o = Ie()), { x: r, y: o, edge: i };
}
function jn(e) {
  const t = Te(), i = Ie();
  return {
    rx: t > 0 ? de(e.x / t, 0, 1) : 0,
    ry: i > 0 ? de(e.y / i, 0, 1) : 0,
    edge: e.edge
  };
}
function Jt(e) {
  return wn(e.rx * Te(), e.ry * Ie(), e.edge);
}
function yi() {
  try {
    const e = localStorage.getItem(bn);
    if (!e) return pt();
    const t = JSON.parse(e);
    return typeof t.rx == "number" && typeof t.ry == "number" ? {
      rx: de(t.rx, 0, 1),
      ry: de(t.ry, 0, 1),
      edge: t.edge ?? null
    } : typeof t.x == "number" && typeof t.y == "number" ? jn({
      x: de(t.x, 0, Te()),
      y: de(t.y, 0, Ie()),
      edge: t.edge ?? null
    }) : pt();
  } catch {
    return pt();
  }
}
function Yt(e) {
  localStorage.setItem(bn, JSON.stringify(e));
}
function bi(e, t) {
  const i = e, r = window.innerWidth - (e + Me), o = t, a = window.innerHeight - (t + Me), c = Math.min(i, r, o, a);
  return c > hi ? null : c === i ? "left" : c === r ? "right" : c === o ? "top" : "bottom";
}
const wi = ({
  className: e,
  eyeClassName: t
}) => /* @__PURE__ */ n.jsxs("svg", { className: e, viewBox: "0 0 64 64", "aria-hidden": !0, children: [
  /* @__PURE__ */ n.jsx("circle", { cx: "32", cy: "12", r: "3.2", fill: "rgba(255,255,255,0.9)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "30.4", y: "14", width: "3.2", height: "7", rx: "1.4", fill: "rgba(255,255,255,0.85)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "10", y: "22", width: "44", height: "34", rx: "14", fill: "rgba(255,255,255,0.95)" }),
  /* @__PURE__ */ n.jsx("rect", { x: "16", y: "28", width: "32", height: "18", rx: "9", fill: "rgba(0,0,0,0.12)" }),
  /* @__PURE__ */ n.jsx("ellipse", { className: t, cx: "25", cy: "37", rx: "4.2", ry: "5", fill: "#1f2937" }),
  /* @__PURE__ */ n.jsx("ellipse", { className: t, cx: "39", cy: "37", rx: "4.2", ry: "5", fill: "#1f2937" }),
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
] }), os = ({ icon: e }) => {
  const { styles: t } = gi(), { setVisible: i, visible: r } = lr(), { t: o } = U("common"), a = I(
    typeof window > "u" ? { rx: 1, ry: 1, edge: null } : yi()
  ), [c, l] = v(
    () => typeof window > "u" ? { x: 0, y: 0, edge: null } : Jt(a.current)
  ), [d, u] = v(!1), m = I(null), f = I(c);
  f.current = c;
  const g = !d && c.edge === "left" ? t.dockLeft : !d && c.edge === "right" ? t.dockRight : !d && c.edge === "top" ? t.dockTop : !d && c.edge === "bottom" ? t.dockBottom : void 0, x = ne((w) => {
    const b = jn(w);
    a.current = b, Yt(b), l(w);
  }, []), j = ne(() => {
    m.current || l(Jt(a.current));
  }, []);
  ee(() => (Yt(a.current), window.addEventListener("resize", j), () => window.removeEventListener("resize", j)), [j]);
  const S = (w) => {
    w.button === 0 && (w.currentTarget.setPointerCapture(w.pointerId), m.current = {
      pointerId: w.pointerId,
      startX: w.clientX,
      startY: w.clientY,
      originX: f.current.x,
      originY: f.current.y,
      moved: !1
    }, u(!0));
  }, M = (w) => {
    const b = m.current;
    if (!b || b.pointerId !== w.pointerId) return;
    const T = w.clientX - b.startX, R = w.clientY - b.startY;
    !b.moved && Math.hypot(T, R) > xi && (b.moved = !0), l({
      x: de(b.originX + T, 0, Te()),
      y: de(b.originY + R, 0, Ie()),
      edge: null
    });
  }, F = (w) => {
    const b = m.current;
    if (!b || b.pointerId !== w.pointerId) return;
    try {
      w.currentTarget.releasePointerCapture(w.pointerId);
    } catch {
    }
    const T = !b.moved;
    if (m.current = null, u(!1), T) {
      i(!0);
      return;
    }
    const R = bi(f.current.x, f.current.y);
    x(wn(f.current.x, f.current.y, R));
  };
  return r ? null : ei(
    /* @__PURE__ */ n.jsx(
      _e,
      {
        title: o("ai.openAssistant", { defaultValue: "Open AI Assistant" }),
        placement: "left",
        mouseEnterDelay: 0.4,
        open: d ? !1 : void 0,
        children: /* @__PURE__ */ n.jsx(
          "button",
          {
            type: "button",
            "aria-label": o("ai.openAssistant", { defaultValue: "Open AI Assistant" }),
            className: xe(
              "ai-chat-float-button",
              t.root,
              d && t.dragging,
              !d && c.edge && t.docked,
              g
            ),
            style: { left: c.x, top: c.y },
            onPointerDown: S,
            onPointerMove: M,
            onPointerUp: F,
            onPointerCancel: F,
            children: e ?? /* @__PURE__ */ n.jsx("span", { className: t.body, children: /* @__PURE__ */ n.jsx(wi, { className: t.robot, eyeClassName: t.eye }) })
          }
        )
      }
    ),
    document.body
  );
}, ss = ({
  className: e
}) => {
  const { t } = U("common"), { themeMode: i, setThemeMode: r } = Fr();
  return /* @__PURE__ */ n.jsx(
    Ue,
    {
      className: e,
      menu: {
        items: [
          { key: "light", label: /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(Kt, {}),
            " ",
            t("light", { defaultValue: "Light Mode" })
          ] }) },
          { key: "dark", label: /* @__PURE__ */ n.jsxs("span", { children: [
            /* @__PURE__ */ n.jsx(Xt, {}),
            " ",
            t("dark", { defaultValue: "Dark Mode" })
          ] }) }
        ],
        onClick: ({ key: o }) => {
          r(o);
        },
        selectedKeys: [i]
      },
      children: i === "light" ? /* @__PURE__ */ n.jsx(Kt, {}) : /* @__PURE__ */ n.jsx(Xt, {})
    },
    "theme-switch"
  );
}, vn = ({
  permission: e,
  permissions: t = [],
  checkAll: i = !1,
  fallback: r = null,
  children: o
}) => {
  const { hasPermission: a, hasAnyPermission: c, hasAllPermissions: l, isAdmin: d, loading: u } = St();
  return u ? null : d ? /* @__PURE__ */ n.jsx(n.Fragment, { children: o }) : e ? a(e) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: o }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: r }) : t.length > 0 ? (i ? l(t) : c(t)) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: o }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: r }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: o });
}, as = ({
  fallback: e = null,
  children: t
}) => {
  const { isAdmin: i, loading: r } = St();
  return r ? null : i ? /* @__PURE__ */ n.jsx(n.Fragment, { children: t }) : /* @__PURE__ */ n.jsx(n.Fragment, { children: e });
}, Zt = (e) => {
  const [t, i] = v(!1), { permission: r, icon: o, tooltip: a, onClick: c, confirm: l, label: d, ...u } = e, m = !!u.disabled, [f, g] = v(!1), x = c ? async () => {
    i(!0);
    try {
      await c();
    } finally {
      i(!1), g(!1);
    }
  } : void 0;
  let j = /* @__PURE__ */ n.jsx(
    E,
    {
      type: "link",
      size: "small",
      loading: t,
      icon: o,
      onClick: l && !m ? void 0 : x,
      ...u,
      children: d && /* @__PURE__ */ n.jsx("span", { style: { position: "inherit", top: "-2px" }, children: d })
    }
  );
  if (l && !m) {
    const S = async () => {
      l.onConfirm ? await l.onConfirm() : x && await x();
    };
    j = /* @__PURE__ */ n.jsx(
      Ge,
      {
        title: l.title,
        description: l.description,
        onConfirm: S,
        okText: l.okText,
        cancelText: l.cancelText,
        children: j
      }
    );
  }
  return a && (j = m ? /* @__PURE__ */ n.jsx(_e, { title: a, open: f, onOpenChange: g, children: /* @__PURE__ */ n.jsx("span", { style: { display: "inline-block", cursor: "not-allowed" }, children: j }) }) : /* @__PURE__ */ n.jsx(_e, { title: a, open: f, onOpenChange: g, children: j })), r && (j = /* @__PURE__ */ n.jsx(vn, { permission: r, children: j })), j;
}, ls = ({ actions: e, maxVisibleItems: t }) => {
  const { modal: i } = je.useApp(), r = e.filter((l) => !l.hidden);
  if (!t || r.length <= t)
    return /* @__PURE__ */ n.jsx(n.Fragment, { children: r.map(({ key: l, ...d }) => /* @__PURE__ */ n.jsx(Zt, { ...d }, l)) });
  const o = r.slice(0, t - 1), c = r.slice(t - 1).map((l) => {
    const { key: d, label: u, icon: m, permission: f, onClick: g, confirm: x, disabled: j, tooltip: S } = l, F = {
      key: d,
      label: u,
      icon: m,
      disabled: j,
      onClick: async () => {
        x ? i.confirm({
          title: x.title,
          content: x.description,
          onOk: x.onConfirm || g,
          okText: x.okText,
          cancelText: x.cancelText
        }) : g && await g();
      }
    };
    return f ? {
      ...F,
      label: /* @__PURE__ */ n.jsx(vn, { permission: f, children: /* @__PURE__ */ n.jsx("span", { children: u ?? S }) })
    } : F;
  });
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    o.map(({ key: l, ...d }) => /* @__PURE__ */ n.jsx(Zt, { ...d }, l)),
    /* @__PURE__ */ n.jsx(It, { menu: { items: c }, trigger: ["click"], children: /* @__PURE__ */ n.jsx(E, { type: "text", size: "small", icon: /* @__PURE__ */ n.jsx(Pr, {}) }) })
  ] });
}, ji = Er, vi = (e) => ji[e], cs = ({ iconName: e }) => {
  if (!e)
    return null;
  const t = vi(e);
  return t ? /* @__PURE__ */ n.jsx(Et, { fallback: null, children: /* @__PURE__ */ n.jsx(t, {}) }) : null;
}, ds = ({ onChange: e }) => {
  const [t, i] = v(""), [r, o] = v("");
  return /* @__PURE__ */ n.jsxs(ie.Compact, { children: [
    /* @__PURE__ */ n.jsx(Y, { style: { width: "calc(100% - 80px)" }, value: t, onChange: (a) => i(a.target.value) }),
    /* @__PURE__ */ n.jsx(Y, { style: { width: "40px" }, readOnly: !0, value: "=", tabIndex: -1 }),
    /* @__PURE__ */ n.jsx(Y, { style: { width: "calc(100% - 80px)" }, value: r, onChange: (a) => o(a.target.value) }),
    /* @__PURE__ */ n.jsx(E, { type: "primary", icon: /* @__PURE__ */ n.jsx(Nr, {}), onClick: () => {
      e(t, r);
    } })
  ] });
}, ki = ({ request: e, tableRef: t, ...i }, r) => {
  const [o, a] = v({
    current: 1,
    pageSize: 10
  }), [c, l] = v(0), { data: d, loading: u, refresh: m } = re(async () => {
    const f = await e({
      current: o.current,
      page_size: o.pageSize
    });
    return l(f.total), f.data;
  }, {
    refreshDeps: [o]
  });
  return Zr(r, () => ({
    reload: () => {
      m();
    }
  })), /* @__PURE__ */ n.jsx(
    Ft,
    {
      rowKey: "id",
      loading: u,
      dataSource: d ?? [],
      pagination: {
        ...o,
        total: c,
        onChange: (f, g) => {
          a({ current: f, pageSize: g });
        }
      },
      ...i,
      ref: t
    }
  );
}, us = ({ actionRef: e, ...t }) => {
  const [i, r] = v();
  return ee(() => {
    r(Yr(ki));
  }, []), i ? /* @__PURE__ */ n.jsx(i, { ...t, ref: e }) : null;
}, Ci = gn(() => import("./json-schema-config-form.js").then((e) => ({
  default: e.JsonSchemaConfigForm
}))), Si = gn(() => import("./json-schema-config-form.js").then((e) => ({
  default: e.JsonSchemaConfigFormItem
})));
function ps(e) {
  return /* @__PURE__ */ n.jsx(Et, { fallback: /* @__PURE__ */ n.jsx(Ye, { style: { minHeight: "200px", height: "calc(100vh - 800px)" } }), children: /* @__PURE__ */ n.jsx(Ci, { ...e }) });
}
function fs(e) {
  return /* @__PURE__ */ n.jsx(Et, { fallback: /* @__PURE__ */ n.jsx(Ye, { style: { minHeight: "200px", height: "calc(100vh - 800px)" } }), children: /* @__PURE__ */ n.jsx(Si, { ...e }) });
}
const ms = ({ className: e, onSuccess: t, token: i }) => {
  const { message: r } = je.useApp(), { t: o } = U("authorization"), { t: a } = U("common"), [c] = P.useForm(), { run: l, loading: d } = re(async (u) => $.authorization.changePassword(u, i ? { headers: { Authorization: `Bearer ${i}` } } : {}), {
    manual: !0,
    onSuccess: () => {
      r.success(o("user.passwordChanged")), c.resetFields(), t == null || t();
    },
    onError: (u) => {
      if (u instanceof yn) {
        const m = u.code ?? "normal";
        r.error(o(`user.passwordChangeFailed.${m}`, { error: u.message, defaultValue: "Password change failed: {{error}}" }));
      } else
        r.error(o("user.passwordChangeFailed.normal", { error: u.message, defaultValue: "Password change failed: {{error}}" }));
      console.error("Failed to change password:", u);
    }
  });
  return /* @__PURE__ */ n.jsxs(
    P,
    {
      form: c,
      layout: "vertical",
      onFinish: l,
      style: { maxWidth: 500, margin: "0 auto" },
      className: xe("profile-password", e),
      children: [
        /* @__PURE__ */ n.jsx(
          P.Item,
          {
            name: "old_password",
            label: o("user.oldPassword"),
            rules: [{ required: !0, message: o("validation.oldPasswordRequired") }],
            className: xe("profile-password-item", "profile-password-item-old-password"),
            children: /* @__PURE__ */ n.jsx(Y.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          P.Item,
          {
            name: "new_password",
            label: o("user.newPassword"),
            rules: [
              { required: !0, message: o("validation.newPasswordRequired") },
              { min: 8, message: o("validation.passwordMinLength") }
            ],
            className: xe("profile-password-item", "profile-password-item-new-password"),
            children: /* @__PURE__ */ n.jsx(Y.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(
          P.Item,
          {
            name: "confirm_password",
            label: o("user.confirmPassword"),
            className: xe("profile-password-item", "profile-password-item-confirm-password"),
            rules: [
              { required: !0, message: o("validation.confirmPasswordRequired") },
              ({ getFieldValue: u }) => ({
                validator(m, f) {
                  return !f || u("new_password") === f ? Promise.resolve() : Promise.reject(new Error(o("validation.passwordMismatch")));
                }
              })
            ],
            children: /* @__PURE__ */ n.jsx(Y.Password, {})
          }
        ),
        /* @__PURE__ */ n.jsx(P.Item, { className: xe("profile-password-item", "profile-password-item-submit"), children: /* @__PURE__ */ n.jsx(E, { type: "primary", htmlType: "submit", loading: d, children: a("save") }) })
      ]
    }
  );
}, Ti = ({ open: e, user: t, onClose: i, onSuccess: r }) => {
  const { message: o } = je.useApp(), { t: a } = U("authorization"), { t: c } = U("common"), [l] = P.useForm(), [d, u] = v("edit"), [m, f] = v(""), [g, x] = v(!1), j = (t == null ? void 0 : t.email_change_requires_verification) === !0;
  ee(() => {
    e || (u("edit"), f(""), l.resetFields());
  }, [e, l]);
  const S = (b) => {
    o.error(b instanceof Error ? b.message : c("operationFailed"));
  }, M = async () => {
    const b = l.getFieldValue("email");
    x(!0);
    try {
      const T = await $.authorization.sendCurrentUserEmailCode({ email: b });
      f(T.token), u("code"), o.success(a("profile.codeSent"));
    } catch (T) {
      S(T);
    } finally {
      x(!1);
    }
  }, F = async () => {
    const b = await l.validateFields();
    x(!0);
    try {
      await $.authorization.confirmCurrentUserEmailChange({
        email: b.email,
        token: j ? m : "",
        code: j && b.code || ""
      }), o.success(a("profile.emailChanged")), r(), i();
    } catch (T) {
      if ((T instanceof yn || T instanceof Error ? T.message : "") === "invalid verification code") {
        f(""), u("edit"), l.setFieldsValue({ code: void 0 }), S(T);
        return;
      }
      S(T);
    } finally {
      x(!1);
    }
  }, w = () => {
    l.setFieldsValue({ code: void 0 }), u("edit");
  };
  return /* @__PURE__ */ n.jsx(
    it,
    {
      open: e,
      title: a("profile.changeEmailTitle"),
      onCancel: i,
      footer: null,
      destroyOnClose: !0,
      children: /* @__PURE__ */ n.jsxs(P, { form: l, layout: "vertical", children: [
        /* @__PURE__ */ n.jsx(
          P.Item,
          {
            name: "email",
            label: a("profile.newEmail"),
            rules: [
              { required: !0, message: a("user.emailRequired") },
              { type: "email", message: a("user.emailInvalid") }
            ],
            children: /* @__PURE__ */ n.jsx(Y, { disabled: j && d === "code" })
          }
        ),
        j && d === "code" && /* @__PURE__ */ n.jsx(
          P.Item,
          {
            name: "code",
            label: a("profile.verificationCode"),
            rules: [{ required: !0, message: a("profile.verificationCode") }],
            children: /* @__PURE__ */ n.jsx(Y, {})
          }
        ),
        j && d === "edit" ? /* @__PURE__ */ n.jsx(E, { type: "primary", loading: g, onClick: () => l.validateFields(["email"]).then(M), children: a("profile.sendCode") }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          j && /* @__PURE__ */ n.jsx(E, { style: { marginRight: 8 }, onClick: w, children: a("profile.back") }),
          /* @__PURE__ */ n.jsx(E, { type: "primary", loading: g, onClick: F, children: a("profile.confirmChange") })
        ] })
      ] })
    }
  );
}, hs = ({ user: e, onSuccess: t }) => {
  const { message: i } = je.useApp(), { t: r } = U("authorization"), { t: o } = U("common"), [a] = P.useForm(), [c, l] = v(!1), [d, u] = v(!1);
  Jr.useEffect(() => {
    e && a.setFieldsValue({
      username: e.username,
      email: e.email,
      full_name: e.full_name,
      phone: e.phone || "",
      avatar: e.avatar
    });
  }, [e, a]);
  const m = async (f) => {
    try {
      l(!0), await $.authorization.updateCurrentUser(f), i.success(o("updateSuccess")), t();
    } catch (g) {
      i.error(o("updateFailed")), console.error("Failed to update user information:", g);
    } finally {
      l(!1);
    }
  };
  return /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center" }, children: [
    /* @__PURE__ */ n.jsxs("div", { style: { marginBottom: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ n.jsx("h2", { children: (e == null ? void 0 : e.full_name) || (e == null ? void 0 : e.username) }),
      (e == null ? void 0 : e.roles) && e.roles.length > 0 && /* @__PURE__ */ n.jsxs("div", { children: [
        r("user.roles"),
        ": ",
        e.roles.map((f) => f.name).join(", ")
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs(
      P,
      {
        form: a,
        layout: "vertical",
        onFinish: m,
        style: { width: "100%", maxWidth: 500 },
        children: [
          /* @__PURE__ */ n.jsx(
            P.Item,
            {
              style: { marginBottom: 24, textAlign: "center", justifyItems: "center" },
              name: "avatar",
              children: /* @__PURE__ */ n.jsx(ui, {})
            }
          ),
          /* @__PURE__ */ n.jsx(
            P.Item,
            {
              name: "username",
              label: r("user.username"),
              children: /* @__PURE__ */ n.jsx(Y, { disabled: !0 })
            }
          ),
          /* @__PURE__ */ n.jsx(P.Item, { label: r("user.email"), children: /* @__PURE__ */ n.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
            /* @__PURE__ */ n.jsx(
              P.Item,
              {
                name: "email",
                noStyle: !0,
                rules: [
                  { required: !0, message: r("validation.emailRequired") },
                  { type: "email", message: r("validation.emailInvalid") }
                ],
                children: /* @__PURE__ */ n.jsx(Y, { disabled: !0, style: { flex: 1 } })
              }
            ),
            (e == null ? void 0 : e.source) !== "ldap" && /* @__PURE__ */ n.jsx(E, { onClick: () => u(!0), children: r("profile.changeEmail") })
          ] }) }),
          /* @__PURE__ */ n.jsx(
            P.Item,
            {
              name: "full_name",
              label: r("user.fullName"),
              rules: [{ required: !0, message: r("validation.fullNameRequired") }],
              children: /* @__PURE__ */ n.jsx(Y, {})
            }
          ),
          /* @__PURE__ */ n.jsx(
            P.Item,
            {
              name: "phone",
              label: r("user.phone"),
              children: /* @__PURE__ */ n.jsx(Y, {})
            }
          ),
          /* @__PURE__ */ n.jsx(P.Item, { children: /* @__PURE__ */ n.jsx(E, { type: "primary", htmlType: "submit", loading: c, children: o("save") }) })
        ]
      }
    ),
    /* @__PURE__ */ n.jsx(
      Ti,
      {
        open: d,
        user: e,
        onClose: () => u(!1),
        onSuccess: t
      }
    )
  ] });
}, xs = ({ user: e, onSuccess: t }) => {
  const { message: i } = je.useApp(), { t: r } = U("authorization"), { t: o } = U("common"), [a, c] = v(0), [l, d] = v(!1), [u, m] = v(!0), [f, g] = v(""), [x, j] = v("totp"), [S, M] = v(!1), [F, w] = v("password"), [b, T] = v(""), [R, Z] = v(""), [k, C] = v(""), [te, se] = v(""), [A, D] = v(0);
  ee(() => {
    if (A <= 0) return;
    const L = setTimeout(() => D((X) => X - 1), 1e3);
    return () => clearTimeout(L);
  }, [A]);
  const { run: O, data: H = { secret: "", qr_code: "", token: void 0 } } = re(
    () => $.authorization.enableMfa({ mfa_type: x }),
    {
      manual: !0,
      onSuccess: () => {
        c(1);
      },
      onBefore: () => {
        d(!0);
      },
      onFinally: () => {
        d(!1);
      }
    }
  ), he = async () => {
    if (!f) {
      i.warning(r("mfa.enterVerificationCode"));
      return;
    }
    const L = {
      code: f,
      mfa_type: x
    };
    "token" in H && (L.token = H.token);
    try {
      d(!0), await $.authorization.verifyAndActivateMfa(L), i.success(r("mfa.enableSuccess")), c(2), t();
    } catch (X) {
      i.error(r("mfa.verificationFailed")), console.error("Failed to verify MFA:", X);
    } finally {
      d(!1);
    }
  }, B = () => {
    M(!1), w("password"), T(""), Z(""), C(""), se(""), D(0);
  }, { runAsync: G, loading: q } = re(
    () => $.authorization.sendDisableMfaCode(),
    { manual: !0 }
  ), fe = async () => {
    try {
      const L = await G();
      se((L == null ? void 0 : L.token) ?? ""), C(""), D(60), i.success(r("mfa.codeSent", { defaultValue: "Verification code has been sent to your email" }));
    } catch (L) {
      i.error(L instanceof Error ? L.message : o("operationFailed")), console.error("Failed to send disable-MFA code:", L);
    }
  }, oe = async () => {
    if (F === "email") {
      if (!te) {
        i.warning(r("mfa.sendCodeFirst", { defaultValue: "Please send the verification code first" }));
        return;
      }
      if (!k) {
        i.warning(r("mfa.enterVerificationCode"));
        return;
      }
    } else if (F === "totp") {
      if (!R) {
        i.warning(r("mfa.enterVerificationCode"));
        return;
      }
    } else if (!b) {
      i.warning(r("mfa.enterPassword", { defaultValue: "Enter your password" }));
      return;
    }
    const L = { password: "", mfa_code: "", email_code: "", email_token: "" };
    F === "email" ? (L.email_code = k, L.email_token = te) : F === "totp" ? L.mfa_code = R : L.password = b;
    try {
      d(!0), await $.authorization.disableMfa(L), i.success(r("mfa.disableSuccess")), B(), t();
    } catch (X) {
      i.error(X instanceof Error ? X.message : o("operationFailed")), console.error("Failed to disable MFA:", X), F === "email" && (se(""), C(""), D(0));
    } finally {
      d(!1);
    }
  }, ae = () => {
    if (!e) return null;
    if (e.mfa_enabled)
      return /* @__PURE__ */ n.jsx(
        yt,
        {
          status: "success",
          title: r("mfa.enabled"),
          subTitle: r("mfa.enabledDescription"),
          extra: /* @__PURE__ */ n.jsx(E, { danger: !0, onClick: () => M(!0), children: r("mfa.disable") })
        }
      );
    const L = () => {
      var X;
      switch (a) {
        case 0:
          return /* @__PURE__ */ n.jsxs("div", { style: { textAlign: "center", marginTop: 20 }, children: [
            /* @__PURE__ */ n.jsx(
              ze,
              {
                message: /* @__PURE__ */ n.jsxs("div", { children: [
                  /* @__PURE__ */ n.jsx("p", { children: r("mfa.setupInfo") }),
                  /* @__PURE__ */ n.jsx("p", { children: r(x === "totp" ? "mfa.totpDescription" : "mfa.emailDescription") })
                ] }),
                type: "info",
                showIcon: !0,
                style: { marginBottom: 20 }
              }
            ),
            /* @__PURE__ */ n.jsx(
              E,
              {
                type: "primary",
                onClick: O,
                loading: l,
                children: r("mfa.startSetup")
              }
            )
          ] });
        case 1:
          return /* @__PURE__ */ n.jsxs("div", { style: { textAlign: "center", marginTop: 20 }, children: [
            /* @__PURE__ */ n.jsx(
              ze,
              {
                message: r("mfa.scanQrCode"),
                type: "info",
                showIcon: !0,
                style: { marginBottom: 20, display: x === "totp" ? "block" : "none" }
              }
            ),
            /* @__PURE__ */ n.jsx("div", { style: { display: x === "totp" ? "flex" : "none", justifyContent: "center", marginBottom: 24 }, children: /* @__PURE__ */ n.jsx(kr, { value: H.qr_code ?? "", size: 200 }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 16, display: x === "email" ? "block" : "none" }, children: /* @__PURE__ */ n.jsxs("p", { children: [
              r("user.email"),
              ": ",
              /* @__PURE__ */ n.jsx("strong", { children: e == null ? void 0 : e.email })
            ] }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 16, display: x === "totp" ? "block" : "none" }, children: /* @__PURE__ */ n.jsxs("p", { children: [
              r("mfa.secretKey"),
              ": ",
              /* @__PURE__ */ n.jsx("strong", { children: u ? "*".repeat(((X = H.secret) == null ? void 0 : X.length) ?? 0) : H.secret }),
              /* @__PURE__ */ n.jsx(
                E,
                {
                  type: "link",
                  onClick: () => m(!u),
                  icon: u ? /* @__PURE__ */ n.jsx(hn, {}) : /* @__PURE__ */ n.jsx($r, {})
                }
              )
            ] }) }),
            /* @__PURE__ */ n.jsx("div", { style: { marginBottom: 24 }, children: /* @__PURE__ */ n.jsx(
              Y,
              {
                placeholder: r("mfa.enterCode"),
                style: { width: 200 },
                maxLength: 6,
                value: f,
                onChange: (Le) => g(Le.target.value)
              }
            ) }),
            /* @__PURE__ */ n.jsxs(ie, { children: [
              /* @__PURE__ */ n.jsx(E, { onClick: () => c(0), children: o("previous") }),
              /* @__PURE__ */ n.jsx(
                E,
                {
                  type: "primary",
                  onClick: he,
                  loading: l,
                  children: o("verify")
                }
              )
            ] })
          ] });
        case 2:
          return /* @__PURE__ */ n.jsx(
            yt,
            {
              status: "success",
              title: r("mfa.setupSuccess"),
              subTitle: r("mfa.setupSuccessDescription"),
              extra: /* @__PURE__ */ n.jsx(E, { type: "primary", onClick: () => c(0), children: o("done") })
            }
          );
        default:
          return null;
      }
    };
    return /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsxs("div", { style: { display: a === 2 ? "none" : "unset" }, children: [
        /* @__PURE__ */ n.jsx(
          qt,
          {
            defaultValue: "totp",
            onChange: (X) => {
              j(X), c(0);
            },
            value: x,
            options: [
              { value: "totp", icon: /* @__PURE__ */ n.jsx(zr, {}), label: r("mfa.totp", { defaultValue: "TOTP" }) },
              { value: "email", icon: /* @__PURE__ */ n.jsx(_r, {}), label: r("mfa.email", { defaultValue: "E-Mail" }) }
            ]
          }
        ),
        /* @__PURE__ */ n.jsx(fn, {})
      ] }),
      /* @__PURE__ */ n.jsx(
        vr,
        {
          current: a,
          items: [
            { title: r(x === "totp" ? "mfa.totpStep1" : "mfa.emailStep1"), description: r(x === "totp" ? "mfa.totpStep1Description" : "mfa.emailStep1Description") },
            { title: r(x === "totp" ? "mfa.totpStep2" : "mfa.emailStep2"), description: r(x === "totp" ? "mfa.totpStep2Description" : "mfa.emailStep2Description") },
            { title: r(x === "totp" ? "mfa.totpStep3" : "mfa.emailStep3"), description: r(x === "totp" ? "mfa.totpStep3Description" : "mfa.emailStep3Description") }
          ],
          style: { marginBottom: 30 }
        }
      ),
      L()
    ] });
  };
  return /* @__PURE__ */ n.jsxs("div", { style: { padding: 8 }, children: [
    ae(),
    /* @__PURE__ */ n.jsxs(
      it,
      {
        title: r("mfa.confirmDisable"),
        open: S,
        onOk: oe,
        okText: r("mfa.disable"),
        okButtonProps: { danger: !0, loading: l },
        onCancel: B,
        destroyOnHidden: !0,
        getContainer: ".site-layout",
        children: [
          /* @__PURE__ */ n.jsx(
            ze,
            {
              message: r("mfa.disableWarning"),
              type: "warning",
              showIcon: !0,
              style: { marginBottom: 16 }
            }
          ),
          /* @__PURE__ */ n.jsx("p", { children: r("mfa.disableVerifyDescription", { defaultValue: "For security reasons, please verify your identity with your password or a verification code." }) }),
          /* @__PURE__ */ n.jsx(
            qt,
            {
              block: !0,
              value: F,
              onChange: (L) => w(L),
              options: [
                { value: "password", label: r("mfa.methodPassword", { defaultValue: "Password" }) },
                ...(e == null ? void 0 : e.mfa_type) === "totp" ? [{ value: "totp", label: r("mfa.totp", { defaultValue: "TOTP" }) }] : [],
                { value: "email", label: r("mfa.methodEmailCode", { defaultValue: "Email code" }) }
              ],
              style: { marginBottom: 16 }
            }
          ),
          F === "password" && /* @__PURE__ */ n.jsx(
            Y.Password,
            {
              placeholder: r("mfa.enterPassword", { defaultValue: "Enter your password" }),
              autoComplete: "current-password",
              value: b,
              onChange: (L) => T(L.target.value),
              onPressEnter: oe
            }
          ),
          F === "totp" && /* @__PURE__ */ n.jsx(
            Y,
            {
              placeholder: r("mfa.enterTotpCode", { defaultValue: "Enter the 6-digit code from your authenticator app" }),
              maxLength: 6,
              value: R,
              onChange: (L) => Z(L.target.value),
              onPressEnter: oe
            }
          ),
          F === "email" && /* @__PURE__ */ n.jsxs(ie.Compact, { style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(
              Y,
              {
                placeholder: r("mfa.enterEmailCode", { defaultValue: "Enter the 6-digit code sent to your email" }),
                maxLength: 6,
                value: k,
                onChange: (L) => C(L.target.value),
                onPressEnter: oe
              }
            ),
            /* @__PURE__ */ n.jsx(
              E,
              {
                onClick: fe,
                loading: q,
                disabled: A > 0,
                children: A > 0 ? r("mfa.resendIn", { defaultValue: "Resend ({{seconds}}s)", seconds: A }) : r("mfa.sendCode", { defaultValue: "Send code" })
              }
            )
          ] })
        ]
      }
    )
  ] });
}, { Text: ft } = ce, gs = () => {
  const { message: e } = je.useApp(), { t } = U("authorization"), { t: i } = U("common"), [r, o] = v(null), [a, c] = v(!1), { data: l = [], loading: d, run: u } = re(() => $.authorization.getUserSessions({}), {
    onError: (x) => {
      e.error(t("session.getSessionsFailed", { error: x, defaultValue: "Failed to get session list: {{error}}" }));
    }
  }), { run: m } = re((x) => $.authorization.terminateSession({ id: x }), {
    onSuccess: () => {
      e.success(t("session.terminateSuccess", { defaultValue: "Session terminated successfully" })), u();
    },
    onError: (x) => {
      e.error(t("session.terminateFailed", { error: x, defaultValue: "Failed to terminate session: {{error}}" }));
    },
    onFinally: () => {
      o(null);
    },
    onBefore: ([x]) => {
      o(x);
    },
    manual: !0
  }), { run: f } = re(() => $.authorization.terminateOtherSessions(), {
    onSuccess: () => {
      e.success(t("session.terminateAllSuccess", { defaultValue: "All other sessions terminated successfully" })), u();
    },
    onError: (x) => {
      e.error(t("session.terminateAllFailed", { error: x, defaultValue: "Failed to terminate all other sessions: {{error}}" }));
    },
    onFinally: () => {
      c(!1);
    },
    onBefore: () => {
      c(!0);
    },
    manual: !0
  }), g = [
    {
      title: t("session.device"),
      dataIndex: "user_agent",
      key: "device",
      render: (x, j) => /* @__PURE__ */ n.jsxs(ie, { direction: "vertical", size: 0, children: [
        /* @__PURE__ */ n.jsxs(ie, { children: [
          /* @__PURE__ */ n.jsx(Or, {}),
          /* @__PURE__ */ n.jsx(ft, { strong: !0, children: x })
        ] }),
        /* @__PURE__ */ n.jsxs(ie, { children: [
          /* @__PURE__ */ n.jsx(Br, {}),
          /* @__PURE__ */ n.jsx(ft, { type: "secondary", children: j.location })
        ] })
      ] })
    },
    {
      title: t("session.ipAddress"),
      dataIndex: "ip_address",
      key: "ip_address",
      render: (x) => /* @__PURE__ */ n.jsxs(ie, { children: [
        /* @__PURE__ */ n.jsx(Ur, {}),
        /* @__PURE__ */ n.jsx("span", { children: x })
      ] })
    },
    {
      title: t("session.lastActive"),
      dataIndex: "last_active_at",
      key: "last_active",
      render: (x) => /* @__PURE__ */ n.jsxs(ie, { children: [
        /* @__PURE__ */ n.jsx(Hr, {}),
        /* @__PURE__ */ n.jsx("span", { children: new Date(x).toLocaleString() })
      ] })
    },
    {
      title: t("session.status"),
      key: "status",
      render: (x) => x.is_current ? /* @__PURE__ */ n.jsx(ge, { color: "green", children: t("session.current") }) : /* @__PURE__ */ n.jsx(ge, { color: "blue", children: t("session.active") })
    },
    {
      title: i("actions"),
      key: "action",
      render: (x) => x.is_current ? /* @__PURE__ */ n.jsx(ft, { type: "secondary", children: t("session.currentSession") }) : /* @__PURE__ */ n.jsx(
        Ge,
        {
          title: t("session.confirmTerminate"),
          onConfirm: () => m(x.id),
          okText: i("confirm"),
          cancelText: i("cancel"),
          children: /* @__PURE__ */ n.jsx(
            E,
            {
              type: "link",
              danger: !0,
              loading: r === x.id,
              children: t("session.terminate")
            }
          )
        }
      )
    }
  ];
  return /* @__PURE__ */ n.jsxs(ie, { direction: "vertical", style: { padding: 8, width: "100%" }, children: [
    /* @__PURE__ */ n.jsxs(ie, { direction: "horizontal", style: { float: "right" }, children: [
      l.length > 1 && /* @__PURE__ */ n.jsx(
        Ge,
        {
          title: t("session.confirmTerminateAll"),
          onConfirm: f,
          okText: i("confirm"),
          cancelText: i("cancel"),
          children: /* @__PURE__ */ n.jsx(
            E,
            {
              danger: !0,
              loading: a,
              children: t("session.terminateOthers")
            }
          )
        }
      ),
      /* @__PURE__ */ n.jsx(E, { onClick: () => u(), loading: d, children: i("refresh") })
    ] }),
    !d && l.length === 0 ? /* @__PURE__ */ n.jsx(mn, { description: t("session.noSessions") }) : /* @__PURE__ */ n.jsx(
      Ft,
      {
        columns: g,
        dataSource: l,
        rowKey: "id",
        loading: d,
        pagination: !1
      }
    )
  ] });
}, { RangePicker: Ii } = Sr, { Option: Ae } = wt, Fi = (e) => e || "N/A", Ei = (e, t) => e === "success" ? /* @__PURE__ */ n.jsx(ge, { color: "success", children: t("statuses.success") }) : /* @__PURE__ */ n.jsx(ge, { color: "error", children: t("statuses.failed") }), ys = ({
  userId: e,
  request: t = (r) => e ? $.authorization.getUserLogs({ id: e, ...r }) : $.authorization.getCurrentUserLogs(r),
  columnsFilter: i = (r) => r
}) => {
  const { message: r, modal: o } = je.useApp(), { t: a } = U("authorization"), { t: c } = U("common"), [l, d] = v({
    current: 1,
    pageSize: 10,
    total: 0
  }), [u, m] = v({}), [f] = P.useForm(), { loading: g, run: x, data: { data: j } = {} } = re(async (b = u, T = 1, R = 10) => t({
    ...b,
    current: T ?? 1,
    page_size: R ?? 10
  }), {
    onError(b) {
      r.error(a("auditLog.fetchFailed", { error: b }));
    },
    onSuccess({ total: b }) {
      d((T) => ({
        ...T,
        total: b
      }));
    }
  });
  ee(() => {
    x(u, 1, l.pageSize);
  }, []);
  const S = (b) => {
    d({
      ...l,
      current: b.current || 1,
      pageSize: b.pageSize || 10
    }), x({}, b.current, b.pageSize);
  }, M = (b) => {
    var T, R, Z, k;
    d((C) => ({ ...C, current: 1 })), x({
      ...b,
      start_time: (R = (T = b.dateRange) == null ? void 0 : T[0]) == null ? void 0 : R.toISOString(),
      end_time: (k = (Z = b.dateRange) == null ? void 0 : Z[1]) == null ? void 0 : k.toISOString()
    }, 1, l.pageSize);
  }, F = () => {
    f.resetFields(), m({}), d({ ...l, current: 1 }), x({}, 1, l.pageSize);
  }, w = [
    {
      title: a("auditLog.timestamp"),
      dataIndex: "timestamp",
      key: "timestamp",
      render: (b) => mr(b)
    },
    {
      title: a("auditLog.action"),
      dataIndex: "action",
      key: "action",
      render: (b, T) => b ? a(`action.${b.replace(/:/g, ".")}`, { defaultValue: a(`permission.title.${b.replace(/:/g, ".")}`, { defaultValue: T.action_name }) }) : T.action_name ?? T.action
    },
    {
      title: a("auditLog.user_agent"),
      dataIndex: "user_agent",
      key: "user_agent"
    },
    {
      title: a("auditLog.ip"),
      dataIndex: "ip",
      key: "ip",
      render: (b) => Fi(b)
    },
    {
      title: a("auditLog.status"),
      dataIndex: "status",
      key: "status",
      render: (b) => Ei(b, a)
    },
    {
      title: a("auditLog.details"),
      dataIndex: "details",
      key: "details",
      render: (b) => /* @__PURE__ */ n.jsx(E, { type: "link", icon: /* @__PURE__ */ n.jsx(hn, {}), onClick: () => {
        o.info({
          title: a("auditLog.details"),
          content: JSON.stringify(b)
        });
      } })
    }
  ];
  return /* @__PURE__ */ n.jsxs("div", { children: [
    /* @__PURE__ */ n.jsx(bt, { style: { marginBottom: 16 }, children: /* @__PURE__ */ n.jsx(
      P,
      {
        form: f,
        layout: "horizontal",
        onFinish: M,
        initialValues: u,
        children: /* @__PURE__ */ n.jsxs(Cr, { gutter: [16, 16], children: [
          /* @__PURE__ */ n.jsx(Ne, { xxl: 6, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(P.Item, { name: "search", noStyle: !0, children: /* @__PURE__ */ n.jsx(Y, { placeholder: a("auditLog.searchPlaceholder") }) }) }),
          /* @__PURE__ */ n.jsx(Ne, { xxl: 4, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(P.Item, { name: "action", noStyle: !0, children: /* @__PURE__ */ n.jsxs(wt, { allowClear: !0, placeholder: a("auditLog.selectAction"), style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(Ae, { value: "login", children: a("actions.login") }),
            /* @__PURE__ */ n.jsx(Ae, { value: "logout", children: a("actions.logout") }),
            /* @__PURE__ */ n.jsx(Ae, { value: "password_reset", children: a("actions.passwordReset") }),
            /* @__PURE__ */ n.jsx(Ae, { value: "mfa_change", children: a("actions.mfaChange") })
          ] }) }) }),
          /* @__PURE__ */ n.jsx(Ne, { xxl: 3, xl: 6, lg: 8, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(P.Item, { name: "status", noStyle: !0, children: /* @__PURE__ */ n.jsxs(wt, { allowClear: !0, placeholder: a("auditLog.selectStatus"), style: { width: "100%" }, children: [
            /* @__PURE__ */ n.jsx(Ae, { value: "success", children: a("statuses.success") }),
            /* @__PURE__ */ n.jsx(Ae, { value: "failed", children: a("statuses.failed") })
          ] }) }) }),
          /* @__PURE__ */ n.jsx(Ne, { xxl: 6, xl: 6, lg: 10, md: 12, sm: 12, xs: 24, children: /* @__PURE__ */ n.jsx(P.Item, { name: "dateRange", noStyle: !0, children: /* @__PURE__ */ n.jsx(Ii, { style: { width: "100%" } }) }) }),
          /* @__PURE__ */ n.jsx(Ne, { xxl: 5, xl: 24, lg: 14, md: 24, sm: 24, xs: 24, style: { textAlign: "right" }, children: /* @__PURE__ */ n.jsxs(ie, { children: [
            /* @__PURE__ */ n.jsx(E, { onClick: F, children: c("reset") }),
            /* @__PURE__ */ n.jsx(E, { type: "primary", htmlType: "submit", icon: /* @__PURE__ */ n.jsx(Wr, {}), children: c("search") })
          ] }) })
        ] })
      }
    ) }),
    /* @__PURE__ */ n.jsx(bt, { children: /* @__PURE__ */ n.jsx(
      Ft,
      {
        rowKey: "id",
        columns: i(w),
        dataSource: j,
        pagination: {
          ...l,
          showSizeChanger: !0,
          showTotal: (b) => c("totalItems", { total: b })
        },
        loading: g,
        onChange: S,
        scroll: { x: "max-content" }
      }
    ) })
  ] });
}, { Text: Ai } = ce, bs = ({ kind: e, subjectId: t, readOnly: i }) => {
  const { message: r } = je.useApp(), { t: o } = U("authorization"), { t: a } = U("common"), [c] = P.useForm(), l = e === "user" ? $.authorization.getUserRateLimit : $.authorization.getServiceAccountRateLimit, d = e === "user" ? $.authorization.updateUserRateLimit : $.authorization.updateServiceAccountRateLimit, { data: u, loading: m, refresh: f } = re(() => l({ id: t }), {
    ready: !!t,
    refreshDeps: [t, e],
    onSuccess: (w) => {
      c.setFieldsValue({
        rate: w.rate,
        period: w.period || "1m",
        burst: w.burst,
        quota: w.quota,
        enabled: w.enabled !== !1
      });
    }
  }), { run: g, loading: x } = re(
    async (w) => d({ id: t }, {
      ...w,
      clear: !1,
      inherited: !1,
      enabled: w.enabled !== !1
    }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(o("rateLimit.saveSuccess", { defaultValue: "Rate limit override saved" })), f();
      },
      onError: (w) => {
        r.error(w.message || o("rateLimit.saveFailed", { defaultValue: "Failed to save override" }));
      }
    }
  ), { run: j, loading: S } = re(
    async () => d({ id: t }, {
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
        r.success(o("rateLimit.resetSuccess", { defaultValue: "Override cleared; type default restored" })), f();
      },
      onError: (w) => {
        r.error(w.message);
      }
    }
  ), { run: M, loading: F } = re(
    async () => e === "user" ? $.authorization.resetUserRateLimit({ id: t }) : $.authorization.resetServiceAccountRateLimit({ id: t }),
    {
      manual: !0,
      onSuccess: () => {
        r.success(o("rateLimit.resetCountersSuccess", { defaultValue: "Counters reset" }));
      },
      onError: (w) => {
        r.error(w.message);
      }
    }
  );
  return /* @__PURE__ */ n.jsxs(P, { form: c, layout: "vertical", onFinish: g, disabled: i || m, style: { maxWidth: 480, marginTop: 16 }, children: [
    (u == null ? void 0 : u.inherited) && /* @__PURE__ */ n.jsx(
      ze,
      {
        type: "info",
        showIcon: !0,
        style: { marginBottom: 16 },
        message: o("rateLimit.inherited", { defaultValue: "Using the type default. Save to create a subject-specific override." })
      }
    ),
    /* @__PURE__ */ n.jsx(P.Item, { name: "rate", label: o("rateLimit.rate", { defaultValue: "Rate" }), rules: [{ required: !0 }], children: /* @__PURE__ */ n.jsx(dt, { min: 1, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(P.Item, { name: "period", label: o("rateLimit.period", { defaultValue: "Period" }), extra: o("rateLimit.periodHint", { defaultValue: "Examples: 1s, 1m, 1h" }), children: /* @__PURE__ */ n.jsx(Y, { placeholder: "1m" }) }),
    /* @__PURE__ */ n.jsx(P.Item, { name: "burst", label: o("rateLimit.burst", { defaultValue: "Burst" }), children: /* @__PURE__ */ n.jsx(dt, { min: 1, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(P.Item, { name: "quota", label: o("rateLimit.quota", { defaultValue: "Daily quota (0 = none)" }), children: /* @__PURE__ */ n.jsx(dt, { min: 0, style: { width: "100%" } }) }),
    /* @__PURE__ */ n.jsx(
      P.Item,
      {
        name: "enabled",
        label: o("rateLimit.enabled", { defaultValue: "Enabled" }),
        valuePropName: "checked",
        extra: o("rateLimit.enabledHint", { defaultValue: "Off: this override is ignored and the type default applies. Use Reset to default to delete the override." }),
        children: /* @__PURE__ */ n.jsx(Tr, {})
      }
    ),
    !i && /* @__PURE__ */ n.jsxs(ie, { children: [
      /* @__PURE__ */ n.jsx(E, { type: "primary", htmlType: "submit", loading: x, children: a("save", { defaultValue: "Save" }) }),
      /* @__PURE__ */ n.jsx(
        Ge,
        {
          title: o("rateLimit.resetCountersConfirm", { defaultValue: "Reset rate-limit and quota counters for this subject? They will be able to send requests immediately." }),
          onConfirm: () => M(),
          children: /* @__PURE__ */ n.jsx(E, { htmlType: "button", icon: /* @__PURE__ */ n.jsx(qr, {}), loading: F, children: o("rateLimit.resetCounters", { defaultValue: "Reset counters" }) })
        }
      ),
      !(u != null && u.inherited) && /* @__PURE__ */ n.jsx(E, { onClick: () => j(), loading: S, children: o("rateLimit.resetToDefault", { defaultValue: "Reset to default" }) })
    ] }),
    (u == null ? void 0 : u.inherited) && /* @__PURE__ */ n.jsx(Ai, { type: "secondary", children: o("rateLimit.sourceHint", { defaultValue: "Values shown are inherited." }) })
  ] });
};
function ws({
  value: e,
  onChange: t,
  disabled: i,
  hasSavedSecret: r = !1,
  placeholder: o
}) {
  const { t: a } = U("common"), [c, l] = v(!r || e !== void 0);
  return r && !c ? /* @__PURE__ */ n.jsxs(ie.Compact, { style: { width: "100%" }, children: [
    /* @__PURE__ */ n.jsx(Y.Password, { disabled: !0, value: "********", style: { flex: 1 } }),
    /* @__PURE__ */ n.jsx(
      E,
      {
        disabled: i,
        onClick: () => {
          l(!0), t == null || t("");
        },
        children: a("changeSecret", { defaultValue: "Change" })
      }
    )
  ] }) : /* @__PURE__ */ n.jsxs(ie, { direction: "vertical", style: { width: "100%" }, size: 4, children: [
    /* @__PURE__ */ n.jsx(
      Y.Password,
      {
        disabled: i,
        value: e ?? "",
        placeholder: o,
        autoComplete: "new-password",
        onChange: (d) => t == null ? void 0 : t(d.target.value)
      }
    ),
    r && /* @__PURE__ */ n.jsx(
      ce.Link,
      {
        onClick: () => {
          l(!1), t == null || t(void 0);
        },
        children: a("keepSavedSecret", { defaultValue: "Keep saved secret" })
      }
    )
  ] });
}
const { Text: Qt } = ce, Ri = {
  debug: "default",
  info: "processing",
  warn: "warning",
  error: "error"
}, js = ({ taskId: e, poll: t }) => {
  const { t: i } = U("task"), { data: r = [], loading: o } = re(
    () => e ? $.tasks.getTaskLogs({ id: e }) : Promise.reject(new Error("No task id")),
    {
      refreshDeps: [e],
      ready: !!e,
      pollingInterval: t ? 2e3 : 0
    }
  );
  return /* @__PURE__ */ n.jsx(
    bt,
    {
      title: i("logsTitle", { defaultValue: "Task logs" }),
      size: "small",
      style: { marginTop: 16 },
      children: o && !r.length ? /* @__PURE__ */ n.jsx("div", { style: { textAlign: "center", padding: 24 }, children: /* @__PURE__ */ n.jsx(rt, {}) }) : r.length ? /* @__PURE__ */ n.jsx(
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
          children: r.map((a) => /* @__PURE__ */ n.jsxs("div", { style: { marginBottom: 4 }, children: [
            /* @__PURE__ */ n.jsx(Qt, { type: "secondary", style: { fontSize: 11 }, children: a.created_at }),
            a.level && /* @__PURE__ */ n.jsxs(Qt, { type: Ri[a.level], style: { marginLeft: 8, fontSize: 11 }, children: [
              "[",
              a.level,
              "]"
            ] }),
            /* @__PURE__ */ n.jsx("div", { style: { display: "inline", marginLeft: 8 }, children: a.message })
          ] }, a.id))
        }
      ) : /* @__PURE__ */ n.jsx(mn, { description: i("noLogs", { defaultValue: "No logs yet." }) })
    }
  );
}, Mi = ye(({ token: e, css: t }) => ({
  wrap: t`
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid ${e.colorBorderSecondary};
    border-radius: ${e.borderRadiusLG}px;
    background: ${e.colorFillAlter};
  `,
  header: t`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 8px;
    min-width: 0;
    margin-bottom: 4px;
  `,
  title: t`
    font-weight: 600;
    line-height: 1.4;
    word-break: break-word;
  `,
  description: t`
    font-size: 13px;
    line-height: 1.45;
    color: ${e.colorTextSecondary};
    word-break: break-word;
  `,
  toolName: t`
    font-size: 12px;
    font-weight: 400;
    word-break: break-all;
  `,
  arguments: t`
    .ant-collapse-header {
      padding-inline: 0 !important;
      padding-block: 4px !important;
    }
    .ant-collapse-content-box {
      padding-inline: 0 !important;
      padding-block: 4px 0 !important;
    }
  `,
  argsPre: t`
    margin: 0;
    max-height: 160px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 12px;
    line-height: 1.45;
  `,
  actions: t`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  `,
  action: t`
    height: auto;
    min-height: 32px;
    padding-block: 4px;
    padding-inline: 12px;
    white-space: normal;
    text-align: left;
  `
}));
function Li(e) {
  const t = e.trim();
  if (!t)
    return "";
  try {
    return JSON.stringify(JSON.parse(t), null, 2);
  } catch {
    return t;
  }
}
function Vi(e) {
  const t = e.description;
  if (typeof t == "string" && t.trim())
    return t.trim();
  try {
    const i = JSON.parse(e.arguments || "{}");
    return typeof i.description == "string" ? i.description.trim() : "";
  } catch {
    return "";
  }
}
function kn(e, t) {
  return e ? e.id === "approve" ? t("chat.hitlExecute", { defaultValue: e.label || "Execute" }) : e.id === "reject" ? t("chat.hitlDontExecute", { defaultValue: e.label || "Don't execute" }) : e.label : "";
}
function Di(e, t, i) {
  var o;
  const r = (o = e.options) == null ? void 0 : o.find((a) => a.id === t);
  return kn(r, i) || t || "…";
}
const vs = ({
  card: e,
  submitting: t = !1,
  onSelect: i
}) => {
  var M, F;
  const { t: r } = U("ai"), { styles: o } = Mi(), a = Li(e.arguments || ""), [c, l] = v(e.selected_option_id || "");
  ee(() => {
    l(e.selected_option_id || "");
  }, [e.selected_option_id, e.tool_call_id]);
  const d = c || e.selected_option_id || "", u = ((M = e.title) == null ? void 0 : M.trim()) || e.tool_name, m = !!((F = e.title) != null && F.trim() && e.tool_name && e.title.trim() !== e.tool_name && e.tool_name !== "ui_choose"), f = e.kind === "choice" || e.tool_name === "ui_choose", g = Vi(e), x = !f && !!a, j = e.status === "abandoned" || e.status === "decided";
  let S;
  return e.status === "abandoned" ? S = /* @__PURE__ */ n.jsx(ce.Text, { type: "secondary", children: r("chat.hitlAbandoned", { defaultValue: "You continued without choosing." }) }) : j && d ? S = /* @__PURE__ */ n.jsx(ce.Text, { children: r("chat.hitlChose", {
    defaultValue: "You chose {{label}}.",
    label: Di(e, d, r)
  }) }) : j ? S = /* @__PURE__ */ n.jsx(ce.Text, { children: r("chat.hitlChose", {
    defaultValue: "You chose {{label}}.",
    label: "…"
  }) }) : S = /* @__PURE__ */ n.jsx("div", { className: o.actions, children: (e.options ?? []).map((w) => {
    const b = d === w.id;
    return /* @__PURE__ */ n.jsx(
      E,
      {
        className: o.action,
        type: b ? "primary" : "default",
        loading: t && b,
        disabled: t,
        onClick: () => {
          l(w.id), i == null || i(w.id);
        },
        children: /* @__PURE__ */ n.jsxs(Je, { vertical: !0, align: "flex-start", children: [
          /* @__PURE__ */ n.jsx("span", { children: kn(w, r) }),
          w.description ? /* @__PURE__ */ n.jsx("span", { style: { fontSize: 12, fontWeight: 400, opacity: 0.85 }, children: w.description }) : null
        ] })
      },
      w.id
    );
  }) }), /* @__PURE__ */ n.jsxs("div", { className: o.wrap, children: [
    /* @__PURE__ */ n.jsxs("div", { className: o.header, children: [
      /* @__PURE__ */ n.jsx("span", { className: o.title, children: u }),
      m ? /* @__PURE__ */ n.jsx(ce.Text, { className: o.toolName, type: "secondary", code: !0, children: e.tool_name }) : null
    ] }),
    /* @__PURE__ */ n.jsxs(Je, { vertical: !0, gap: 8, children: [
      g ? /* @__PURE__ */ n.jsx("div", { className: o.description, children: g }) : null,
      x ? /* @__PURE__ */ n.jsx(
        Ir,
        {
          className: o.arguments,
          ghost: !0,
          size: "small",
          items: [{
            key: "arguments",
            label: r("chat.hitlArguments", { defaultValue: "Arguments" }),
            children: /* @__PURE__ */ n.jsx("pre", { className: o.argsPre, children: a })
          }]
        }
      ) : null,
      S
    ] })
  ] });
};
function Pi(e) {
  try {
    return JSON.stringify(JSON.parse(e), null, 2);
  } catch {
    return e;
  }
}
const ot = ye(({ token: e, css: t }) => ({
  root: t`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    width: 100%;
    margin-top: 2px;
  `,
  rootEnd: t`
    align-items: flex-end;
  `,
  actions: t`
    display: flex;
    align-items: center;
    gap: 2px;
    width: fit-content;
  `,
  action: t`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${e.colorTextSecondary};
    cursor: pointer;
    &:hover {
      background: ${e.colorPrimaryBg};
      color: ${e.colorText};
    }
  `,
  chevron: t`
    transform: rotate(0deg);
    transition: transform 0.15s ease;
  `,
  chevronOpen: t`
    transform: rotate(90deg);
  `,
  rows: t`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    width: 100%;
    &[hidden] {
      display: none;
    }
  `,
  run: t`
    width: 100%;
    margin: 0;
    color: ${e.colorTextSecondary};
    font-size: 12px;
  `,
  summary: t`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    cursor: pointer;
  `,
  line: t`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    margin: 0;
  `,
  name: t`
    flex: 0 0 auto;
    color: ${e.colorTextSecondary};
    font-family: ${e.fontFamilyCode};
    font-size: 11px;
  `,
  title: t`
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    color: ${e.colorText};
    font-weight: 650;
    font-size: 12px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  status: t`
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 6px;
    color: ${e.colorTextSecondary};
    font-size: 11px;
    &::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${e.colorPrimary};
    }
  `,
  statusRunning: t`
    color: ${e.colorPrimary};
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
  statusFailed: t`
    color: ${e.colorError};
    &::before {
      background: ${e.colorError};
    }
  `,
  pre: t`
    margin: 4px 0 0;
    white-space: pre-wrap;
    color: ${e.colorText};
    font-size: 12px;
    font-family: ${e.fontFamilyCode};
  `
}));
function Ni({ open: e }) {
  const { styles: t, cx: i } = ot();
  return /* @__PURE__ */ n.jsx("svg", { className: i(t.chevron, e && t.chevronOpen), width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M6 4.5 10 8 6 11.5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function zi() {
  return /* @__PURE__ */ n.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: [
    /* @__PURE__ */ n.jsx("rect", { x: "6", y: "6", width: "7", height: "7", rx: "1.4", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
    /* @__PURE__ */ n.jsx("path", { d: "M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" })
  ] });
}
function _i() {
  return /* @__PURE__ */ n.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M3.5 8.2 6.4 11 12.5 5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function en({ call: e }) {
  var d;
  const { styles: t, cx: i } = ot(), { t: r } = U("ai"), o = e.status === "running" || e.status === "pending", a = e.status === "failed", c = a ? r("chat.toolFailed", { defaultValue: "Failed" }) : o ? r("chat.toolRunning", { defaultValue: "Running" }) : r("chat.toolDone", { defaultValue: "Done" }), l = (d = e.title) == null ? void 0 : d.trim();
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("code", { className: t.name, children: e.name }),
    l ? /* @__PURE__ */ n.jsx("span", { className: t.title, title: l, children: l }) : null,
    /* @__PURE__ */ n.jsx("span", { className: i(t.status, o && t.statusRunning, a && t.statusFailed), children: c })
  ] });
}
function $i({ call: e }) {
  const { styles: t } = ot(), i = e.status === "running" || e.status === "pending";
  return e.arguments ? /* @__PURE__ */ n.jsx("section", { className: t.run, "aria-busy": i, children: /* @__PURE__ */ n.jsxs("details", { className: t.run, children: [
    /* @__PURE__ */ n.jsx("summary", { className: t.summary, children: /* @__PURE__ */ n.jsx(en, { call: e }) }),
    /* @__PURE__ */ n.jsx("pre", { className: t.pre, children: Pi(e.arguments) })
  ] }) }) : /* @__PURE__ */ n.jsx("section", { className: t.run, "aria-busy": i, children: /* @__PURE__ */ n.jsx("p", { className: t.line, children: /* @__PURE__ */ n.jsx(en, { call: e }) }) });
}
function ks({
  text: e,
  tools: t = [],
  live: i = !1,
  align: r = "start"
}) {
  const { styles: o, cx: a } = ot(), { t: c } = U("ai"), [l, d] = v(i), [u, m] = v(!1), f = u ? c("chat.copied", { defaultValue: "Copied" }) : c("chat.copyMessage", { defaultValue: "Copy message" }), g = l ? c("chat.hideToolCalls", { defaultValue: "Hide tool calls" }) : c("chat.showToolCalls", { defaultValue: "Show tool calls" });
  async function x() {
    try {
      await hr(e), m(!0), window.setTimeout(() => m(!1), 1200);
    } catch {
      m(!1);
    }
  }
  return !e && t.length === 0 ? null : /* @__PURE__ */ n.jsxs("div", { className: a("chat-message-actions", o.root, r === "end" && o.rootEnd, l && t.length > 0 && "has-tools"), children: [
    /* @__PURE__ */ n.jsxs("div", { className: o.actions, children: [
      e ? /* @__PURE__ */ n.jsx(_e, { title: f, placement: "bottom", children: /* @__PURE__ */ n.jsx("button", { type: "button", className: o.action, "aria-label": f, onClick: () => void x(), children: u ? /* @__PURE__ */ n.jsx(_i, {}) : /* @__PURE__ */ n.jsx(zi, {}) }) }) : null,
      t.length > 0 ? /* @__PURE__ */ n.jsx(_e, { title: g, placement: "bottom", children: /* @__PURE__ */ n.jsx(
        "button",
        {
          type: "button",
          className: o.action,
          "aria-expanded": l,
          "aria-label": g,
          onClick: () => d((j) => !j),
          children: /* @__PURE__ */ n.jsx(Ni, { open: l })
        }
      ) }) : null
    ] }),
    t.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: a("chat-tool-log", o.rows), hidden: !l, children: t.map((j) => /* @__PURE__ */ n.jsx($i, { call: j }, j.id)) }) : null
  ] });
}
const Oi = 4, Bi = 1, Ui = 4;
function Hi(e, t) {
  return Cn(e, t, "attachment");
}
function Wi(e, t) {
  return Cn(e, t, "skill");
}
function Cn(e, t, i) {
  let r = !1;
  const o = [];
  for (const a of e) {
    if (a.type === i && a.id === t) {
      r = !0;
      continue;
    }
    o.push(a);
  }
  return r ? $e(o) : e;
}
function Cs(e, t, i) {
  let r = "";
  for (const o of e)
    o.type === "text" ? r += o.text : o.type === "skill" && (r += i(o.id));
  return r;
}
function qi(e, t, i) {
  const r = t < 0 || t > e.length ? e.length : t;
  return {
    nodes: e.slice(0, r).concat(i, e.slice(r)),
    caret: r + i.length
  };
}
function mt(e, t, i) {
  let r = 0;
  for (const a of e)
    a.type === "attachment" && i.get(a.id) === t && (r += 1);
  return r < (t === "image" ? Oi : t === "audio" ? Bi : Ui);
}
function $e(e) {
  const t = [];
  for (const i of e) {
    const r = t[t.length - 1];
    if (i.type === "text" && (r == null ? void 0 : r.type) === "text") {
      t[t.length - 1] = {
        type: "text",
        id: r.id,
        text: r.text + i.text
      };
      continue;
    }
    t.push(i);
  }
  return t;
}
const Sn = ["image/png", "image/jpeg", "image/webp", "image/gif"], Rt = ["audio/wav", "audio/mpeg", "audio/mp4", "audio/webm"], Ki = [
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
], Tn = 512 * 1024, Xi = 256 * 1024, Gi = 8 * 1024 * 1024 - 64 * 1024, Xe = "skill:", jt = "domain:";
function pe() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function we(e, t) {
  return `${e === "skill" ? Xe : jt}${encodeURIComponent(t)}`;
}
function Oe(e) {
  const t = e.startsWith(Xe) ? Xe : e.startsWith(jt) ? jt : "";
  if (!t) return null;
  try {
    return {
      type: t === Xe ? "skill" : "domain",
      value: decodeURIComponent(e.slice(t.length))
    };
  } catch {
    return null;
  }
}
function In(e) {
  let t = "";
  for (const i of e)
    i.type === "text" && (t += i.text);
  return t;
}
function tn(e, t) {
  return t.some((i) => i.status === "uploading" || i.status === "error") ? !1 : In(e).trim() ? !0 : t.length > 0;
}
function ht(e) {
  return new Map(e.map((t) => [t.id, t.kind]));
}
function Re(e) {
  var r;
  let t = e;
  (t.length === 0 || ((r = t[0]) == null ? void 0 : r.type) !== "text") && (t = [{ type: "text", id: pe(), text: "" }, ...t]);
  const i = t[t.length - 1];
  return (!i || i.type !== "text") && (t = [...t, { type: "text", id: pe(), text: "" }]), t;
}
function Ji(e) {
  if (e.length === 0) return 0;
  const t = e[e.length - 1];
  return (t == null ? void 0 : t.type) === "text" && t.text === "" && e.length > 1 ? e.length - 1 : e.length;
}
function vt(e, t) {
  const i = t[t.length - 1];
  if (i) {
    const a = e.findIndex((l) => l.id === i.id), c = a >= 0 ? e[a + 1] : void 0;
    if ((c == null ? void 0 : c.type) === "text") return { id: c.id, offset: 0 };
  }
  const r = [...e].reverse().find((a) => a.type === "text");
  if ((r == null ? void 0 : r.type) === "text") return { id: r.id, offset: r.text.length };
  const o = e.find((a) => a.type === "text");
  return { id: (o == null ? void 0 : o.type) === "text" ? o.id : pe(), offset: 0 };
}
function me(e, t, i) {
  let r = $e(e);
  if (i.length === 0) {
    const l = Re(r);
    return { nodes: l, caret: vt(l, []) };
  }
  const o = t ? r.findIndex((l) => l.id === t.id && l.type === "text") : -1;
  let a = Ji(r);
  if (t && o >= 0) {
    const l = r[o];
    if ((l == null ? void 0 : l.type) === "text") {
      const d = Math.max(0, Math.min(t.offset, l.text.length));
      if (d > 0 && d < l.text.length) {
        const u = pe();
        r = [
          ...r.slice(0, o),
          { type: "text", id: l.id, text: l.text.slice(0, d) },
          { type: "text", id: u, text: l.text.slice(d) },
          ...r.slice(o + 1)
        ], a = o + 1;
      } else d === 0 ? a = o : a = o + 1;
    }
  }
  const c = Re($e(qi(r, a, i).nodes));
  return { nodes: c, caret: vt(c, i) };
}
function xt(e, t, i) {
  if (!i) {
    const d = Re($e(e));
    return { nodes: d, caret: vt(d, []) };
  }
  const r = t ? e.findIndex((d) => d.id === t.id && d.type === "text") : -1;
  if (!t || r < 0) {
    const d = Re($e(e)), u = d.length - 1, m = d[u];
    if ((m == null ? void 0 : m.type) === "text") {
      const f = d.slice(), g = { type: "text", id: m.id, text: m.text + i };
      return f[u] = g, { nodes: f, caret: { id: m.id, offset: g.text.length } };
    }
    return me(d, null, [{ type: "text", id: pe(), text: i }]);
  }
  const o = e[r];
  if ((o == null ? void 0 : o.type) !== "text")
    return me(e, null, [{ type: "text", id: pe(), text: i }]);
  const a = Math.max(0, Math.min(t.offset, o.text.length)), c = e.slice(), l = { type: "text", id: o.id, text: o.text.slice(0, a) + i + o.text.slice(a) };
  return c[r] = l, { nodes: Re(c), caret: { id: o.id, offset: a + i.length } };
}
function nn(e, t, i) {
  const r = e.findIndex((d) => d.id === t.id && d.type === "text"), o = r >= 0 ? e[r] : void 0;
  if (!o || o.type !== "text")
    return me(e, null, i);
  const a = o.text.slice(0, t.start), c = o.text.slice(t.end), l = e.map((d, u) => u === r ? { type: "text", id: o.id, text: a + c } : d);
  return me(l, { id: o.id, offset: a.length }, i);
}
function Yi(e, t) {
  if (!t) return null;
  const i = e.findIndex((u) => u.id === t.id && u.type === "text"), r = i >= 0 ? e[i] : void 0;
  if (!r || r.type !== "text") return null;
  const o = Math.max(0, Math.min(t.offset, r.text.length)), a = r.text.slice(0, o), c = /(?:^|\s)@([^\s@]*)$/.exec(a);
  if (!c) return null;
  const l = c[1] ?? "", d = a.length - l.length - 1;
  return d === 0 && i > 0 ? null : { id: r.id, start: d, end: o, query: l };
}
function Zi(e, t) {
  const i = e.findIndex((d) => d.id === t && d.type !== "text"), r = i >= 0 ? e[i] : void 0;
  if (!r || r.type === "text") return { nodes: e, caret: null };
  const o = e[i - 1], a = r.type === "attachment" ? Hi(e, t) : Wi(e, t), c = Re(a);
  if ((o == null ? void 0 : o.type) === "text")
    return { nodes: c, caret: { id: o.id, offset: o.text.length } };
  const l = c.find((d) => d.type === "text");
  return { nodes: c, caret: (l == null ? void 0 : l.type) === "text" ? { id: l.id, offset: 0 } : null };
}
function Qi(e) {
  const t = [];
  for (const i of e) {
    if (i.type !== "skill") continue;
    const r = Oe(i.id);
    (r == null ? void 0 : r.type) === "domain" && t.push(r.value);
  }
  return t;
}
function Ss(e, t) {
  const i = Qi(e);
  if (i.length === t.length && i.every((a, c) => a === t[c]))
    return e;
  const r = e.filter((a) => {
    var c;
    return a.type !== "skill" ? !0 : ((c = Oe(a.id)) == null ? void 0 : c.type) !== "domain";
  }), o = t.map((a) => ({ type: "skill", id: we("domain", a) }));
  return me(r, null, o).nodes;
}
function Ts(e) {
  const t = e.filter((r) => r.type === "skill"), i = [{ type: "text", id: pe(), text: "" }];
  return me(i, null, t).nodes;
}
function rn(e, t, i) {
  const r = we(t, i);
  return e.some((o) => o.type === "skill" && o.id === r);
}
function Ze(e) {
  return Sn.includes(e);
}
function Qe(e) {
  return Rt.includes(e);
}
function et(e) {
  return Ki.includes(e);
}
const eo = {
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".mp4": "audio/mp4",
  ".m4a": "audio/mp4",
  ".webm": "audio/webm"
}, to = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif"
}, Be = {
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
}, no = Object.keys(Be).join(",");
function Mt(e) {
  var a;
  let t = ((a = (e.type ?? "").split(";", 1)[0]) == null ? void 0 : a.trim().toLowerCase()) ?? "";
  if ((t === "video/webm" || t === "audio/webm") && (t = "audio/webm"), (t === "video/mp4" || t === "audio/mp4") && (t = "audio/mp4"), t === "audio/wave" && (t = "audio/wav"), Ze(t) || Qe(t) || et(t) || t.startsWith("image/") || t.startsWith("audio/")) return t;
  const i = (e.name ?? "").toLowerCase(), r = i.lastIndexOf(".");
  if (r < 0) return t;
  const o = i.slice(r);
  return eo[o] ?? to[o] ?? Be[o] ?? t;
}
function Fn(e) {
  return Ze(e) || e.startsWith("image/") ? "image" : Qe(e) || e.startsWith("audio/") ? "audio" : et(e) || Object.values(Be).includes(e) ? "file" : null;
}
function En(e, t, i, r) {
  const o = Mt(e);
  return Ze(o) || o.startsWith("image/") ? r.image_in ? Ze(o) ? e.size > Gi ? "image-size" : mt(t, "image", i) ? null : "image-count" : "image-type" : "image-disabled" : Qe(o) || o.startsWith("audio/") ? r.audio_in ? Qe(o) ? e.size > Tn ? "audio-size" : mt(t, "audio", i) ? null : "audio-count" : "audio-type" : "audio-disabled" : et(o) || Object.values(Be).includes(o) ? !et(o) && !Object.values(Be).includes(o) ? "file-type" : e.size > Xi ? "file-size" : mt(t, "file", i) ? null : "file-count" : "unsupported";
}
function on(e, t, i, r) {
  let o = t;
  const a = new Map(i), c = [], l = [];
  return e.forEach((d, u) => {
    const m = En(d, o, a, r);
    if (m) {
      l.includes(m) || l.push(m);
      return;
    }
    const f = Mt(d), g = Fn(f) ?? "file", x = `pending-${u}`;
    o = [...o, { type: "attachment", id: x }], a.set(x, g), c.push(d);
  }), { accepted: c, reasons: l };
}
function ro(e, t) {
  const i = t.trim().toLowerCase();
  return i ? e.filter((r) => r.label.toLowerCase().includes(i)) : [...e];
}
function io(e, t, i) {
  const r = [], o = [], a = [];
  for (const c of e) {
    if (c.type === "text") {
      c.text && r.push({ type: "text", text: c.text });
      continue;
    }
    if (c.type === "attachment") {
      const u = t.find((m) => m.id === c.id);
      if (!(u != null && u.fileId)) continue;
      r.push({
        type: u.kind,
        file_id: u.fileId,
        mime: u.mime,
        name: u.name
      });
      continue;
    }
    const l = Oe(c.id);
    if (!l) continue;
    const d = i(c.id);
    r.push({ type: "skill", skill_type: l.type, id: l.value, name: d }), l.type === "skill" ? o.push(l.value) : a.push(l.value);
  }
  return { parts: r, skillIds: o, domains: a };
}
async function oo() {
  const e = await navigator.mediaDevices.getDisplayMedia({ video: !0 }), t = document.createElement("video");
  t.srcObject = e, await t.play();
  const i = document.createElement("canvas");
  return i.width = t.videoWidth, i.height = t.videoHeight, i.getContext("2d").drawImage(t, 0, 0), e.getTracks().forEach((r) => r.stop()), i;
}
function so(e, t) {
  const i = document.createElement("canvas");
  return i.width = t.w, i.height = t.h, i.getContext("2d").drawImage(e, t.x, t.y, t.w, t.h, 0, 0, t.w, t.h), new Promise((r, o) => {
    i.toBlob((a) => a ? r(a) : o(new Error("Failed to crop screenshot")), "image/png");
  });
}
function ao(e) {
  return e.some((t) => t.type === "text" && t.text.trim().length > 0);
}
function tt(e = typeof window < "u" ? window : {}) {
  return e.isSecureContext ? typeof e.SpeechRecognition == "function" || typeof e.webkitSpeechRecognition == "function" : !1;
}
function An(e) {
  var t;
  return ((t = e.split(";", 1)[0]) == null ? void 0 : t.trim().toLowerCase()) ?? "";
}
function lo(e) {
  const t = [];
  return e.speechSupported && e.transcript.trim() && t.push("transcribe"), e.audioIn && e.audioFile && e.canAcceptAudio && t.push("send-voice"), t;
}
const co = 6e4, uo = 24e3, po = ["audio/webm", "audio/mp4", "audio/wav", "audio/mpeg"];
function fo() {
  if (!(typeof MediaRecorder > "u" || typeof MediaRecorder.isTypeSupported != "function"))
    return po.find((e) => MediaRecorder.isTypeSupported(e));
}
function mo(e) {
  return e.includes("mp4") ? "mp4" : e.includes("mpeg") || e.includes("mp3") ? "mp3" : e.includes("wav") ? "wav" : "webm";
}
function ho() {
  if (typeof window > "u" || !tt(window)) return null;
  const e = window, t = e.SpeechRecognition || e.webkitSpeechRecognition;
  return t ? new t() : null;
}
function xo(e, t) {
  if (e.size < 1 || e.size > Tn) return null;
  const i = An(e.type || t);
  return Rt.includes(i) ? new File([e], `voice.${mo(i)}`, { type: i }) : null;
}
function go({ audioIn: e, lang: t, onAutoStop: i }) {
  const [r, o] = v(!1), a = I(!1), c = I(null), l = I(null), d = I([]), u = I("audio/webm"), m = I(null), f = I(""), g = I(null), x = I(null), j = I(!1), S = I(i);
  S.current = i;
  const M = I(e);
  M.current = e;
  const F = I(t);
  F.current = t;
  const w = typeof window < "u" && tt(window), b = () => {
    g.current && (clearTimeout(g.current), g.current = null);
  }, T = () => {
    var D, O;
    (D = m.current) == null || D.abort(), m.current = null;
    const A = l.current;
    if (l.current = null, A && A.state !== "inactive")
      try {
        A.stop();
      } catch {
      }
    (O = c.current) == null || O.getTracks().forEach((H) => H.stop()), c.current = null;
  }, R = ne((A) => {
    b(), a.current = !1, o(!1);
    const D = x.current;
    return x.current = null, D == null || D(A), A;
  }, []), Z = ne(async () => {
    var H, he;
    const A = f.current.trim(), D = l.current;
    let O = null;
    D && D.state !== "inactive" && (O = await new Promise((B) => {
      D.onstop = () => {
        const G = new Blob(d.current, { type: u.current });
        d.current = [], B(xo(G, u.current));
      };
      try {
        D.stop();
      } catch {
        B(null);
      }
    }));
    try {
      (H = m.current) == null || H.stop();
    } catch {
    }
    return m.current = null, (he = c.current) == null || he.getTracks().forEach((B) => B.stop()), c.current = null, l.current = null, !A && !O ? { transcript: "", audioFile: null, error: "empty" } : { transcript: A, audioFile: O };
  }, []), k = I(!1), C = ne(async () => {
    if (!a.current || k.current)
      return { transcript: "", audioFile: null, error: "empty" };
    k.current = !0, j.current = !1;
    try {
      const A = await Z();
      return R(A);
    } finally {
      k.current = !1;
    }
  }, [Z, R]), te = ne(() => {
    j.current = !0, b(), x.current = null, T(), d.current = [], f.current = "", a.current = !1, o(!1);
  }, []), se = ne(async () => {
    var H, he;
    if (a.current) return;
    j.current = !1, f.current = "", d.current = [];
    const A = M.current, D = tt(window);
    if (!A && !D)
      return;
    let O = null;
    if (A) {
      try {
        O = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0
          }
        });
      } catch {
        const G = { transcript: "", audioFile: null, error: "permission" };
        (H = S.current) == null || H.call(S, G);
        return;
      }
      if (j.current) {
        O.getTracks().forEach((G) => G.stop());
        return;
      }
      c.current = O;
      const B = fo() ?? "audio/webm";
      u.current = B;
      try {
        const G = { audioBitsPerSecond: uo };
        MediaRecorder.isTypeSupported(B) && (G.mimeType = B);
        const q = new MediaRecorder(O, G);
        u.current = An(q.mimeType || B), q.ondataavailable = (fe) => {
          fe.data.size > 0 && d.current.push(fe.data);
        }, q.start(250), l.current = q;
      } catch {
        O.getTracks().forEach((q) => q.stop()), c.current = null;
        const G = { transcript: "", audioFile: null, error: "record" };
        (he = S.current) == null || he.call(S, G);
        return;
      }
    }
    if (D) {
      const B = ho();
      if (B) {
        B.continuous = !0, B.interimResults = !0, B.lang = F.current || "en-US", B.onresult = (G) => {
          var fe, oe;
          let q = "";
          for (let ae = 0; ae < G.results.length; ae += 1)
            q += ((oe = (fe = G.results[ae]) == null ? void 0 : fe[0]) == null ? void 0 : oe.transcript) ?? "";
          f.current = q.trim();
        }, B.onerror = () => {
        };
        try {
          B.start(), m.current = B;
        } catch {
          m.current = null;
        }
      }
    }
    a.current = !0, o(!0), b(), g.current = setTimeout(() => {
      (async () => {
        var B;
        if (!(!a.current || k.current)) {
          k.current = !0;
          try {
            const G = await Z(), q = R(G);
            (B = S.current) == null || B.call(S, q);
          } finally {
            k.current = !1;
          }
        }
      })();
    }, co);
  }, [Z, R]);
  return ee(() => () => {
    b(), T();
  }, []), {
    supportedSpeech: w,
    recording: r,
    start: se,
    stop: C,
    cancel: te
  };
}
const Lt = "​", yo = ye(({ token: e, css: t }) => ({
  shell: t`
    width: 100%;
    border: 1px solid ${e.colorBorder};
    border-radius: ${e.borderRadiusLG}px;
    background: ${e.colorBgContainer};
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    &:focus-within {
      border-color: ${e.colorPrimary};
    }
  `,
  drag: t`
    border-color: ${e.colorPrimary};
    background: ${e.colorPrimaryBg};
  `,
  editorWrap: t`
    position: relative;
  `,
  placeholder: t`
    position: absolute;
    top: 0;
    left: 0;
    color: ${e.colorTextPlaceholder};
    pointer-events: none;
    line-height: 1.6;
  `,
  editor: t`
    min-height: 48px;
    outline: none;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.6;
  `,
  text: t`
    white-space: pre-wrap;
    vertical-align: middle;
  `,
  chip: t`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 1px 6px;
    min-height: 22px;
    border-radius: 999px;
    background: ${e.colorFillSecondary};
    vertical-align: middle;
    line-height: 18px;
    box-sizing: border-box;
    user-select: none;
    &[data-kind='audio'],
    &[data-kind='image'] {
      cursor: pointer;
    }
    &[data-status='error'] {
      background: ${e.colorErrorBg};
      color: ${e.colorError};
    }
  `,
  previewMask: t`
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
  previewImage: t`
    max-width: min(96vw, 1280px);
    max-height: 92vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: ${e.boxShadowSecondary};
    cursor: default;
  `,
  chipLabel: t`
    display: inline-block;
    line-height: 18px;
    font-size: 13px;
  `,
  inlineThumb: t`
    width: 16px;
    height: 16px;
    object-fit: cover;
    border-radius: 3px;
    display: block;
    flex: none;
  `,
  chipButton: t`
    border: 0;
    background: transparent;
    padding: 0 2px;
    cursor: pointer;
    color: inherit;
    line-height: 18px;
    font-size: 13px;
  `,
  menu: t`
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
    border: 1px solid ${e.colorBorderSecondary};
    border-radius: ${e.borderRadius}px;
    background: ${e.colorBgElevated};
    box-shadow: ${e.boxShadowSecondary};
  `,
  menuItem: t`
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    text-align: start;
    border: 0;
    background: transparent;
    border-radius: ${e.borderRadiusSM}px;
    padding: 6px 8px;
    cursor: pointer;
    color: ${e.colorText};
    &[data-active='true'] {
      background: ${e.colorPrimaryBg};
    }
  `,
  empty: t`
    padding: 6px 8px;
    color: ${e.colorTextSecondary};
  `,
  micRecording: t`
    color: ${e.colorError} !important;
  `,
  voicePanel: t`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 140px;
  `,
  frame: t`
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
  hint: t`
    margin-bottom: 8px;
    color: ${e.colorTextSecondary};
  `
}));
function bo(e) {
  const t = Array.from(e.files);
  if (t.length > 0) return t;
  const i = [];
  for (const r of Array.from(e.items)) {
    if (r.kind !== "file") continue;
    const o = r.getAsFile();
    o && i.push(o);
  }
  return i;
}
function wo(e) {
  const t = [], i = [];
  for (const r of e)
    r.type.startsWith("image/") ? t.push(r) : i.push(r);
  return [...t, ...i];
}
function nt(e) {
  return e.split(Lt).join("");
}
function Vt(e) {
  return nt(e.textContent ?? "");
}
function jo(e, t) {
  e.textContent = t.length === 0 ? Lt : t;
}
function Ce(e) {
  var l;
  const t = window.getSelection();
  if (!t || t.rangeCount === 0) return null;
  const i = t.getRangeAt(0);
  if (!e.contains(i.startContainer)) return null;
  if (i.startContainer === e) {
    const d = e.childNodes[i.startOffset], u = e.childNodes[i.startOffset - 1], m = ((l = d == null ? void 0 : d.dataset) == null ? void 0 : l.nodeType) === "text" ? d : u;
    return !m || m.nodeType !== Node.ELEMENT_NODE || !m.dataset.nodeId || m.dataset.nodeType !== "text" ? null : {
      id: m.dataset.nodeId,
      offset: m === u ? Vt(m).length : 0
    };
  }
  const r = i.startContainer.nodeType === Node.ELEMENT_NODE ? i.startContainer : i.startContainer.parentElement, o = r == null ? void 0 : r.closest("[data-node-id]");
  if (!o || !e.contains(o)) return null;
  const a = o.getAttribute("data-node-id");
  if (!a) return null;
  if (o.getAttribute("data-node-type") !== "text") {
    const d = o.nextElementSibling, u = d == null ? void 0 : d.getAttribute("data-node-id");
    return (d == null ? void 0 : d.getAttribute("data-node-type")) === "text" && u ? { id: u, offset: 0 } : null;
  }
  const c = i.cloneRange();
  return c.selectNodeContents(o), c.setEnd(i.startContainer, i.startOffset), { id: a, offset: nt(c.toString()).length };
}
function sn(e, t) {
  const i = e.querySelector(`[data-node-id="${CSS.escape(t.id)}"]`);
  if (!i) return;
  const r = window.getSelection();
  if (!r) return;
  const o = document.createRange();
  if (i.getAttribute("data-node-type") === "text") {
    const a = i.firstChild;
    if (!a) return;
    const c = a.textContent ?? "";
    let l = 0, d = 0;
    for (; d < c.length && l < t.offset; d += 1)
      c[d] !== Lt && (l += 1);
    o.setStart(a, d), o.collapse(!0);
  } else
    o.setStartAfter(i), o.collapse(!0);
  r.removeAllRanges(), r.addRange(o);
}
function vo(e, t) {
  if (e.childNodes.length !== t.length) return !1;
  for (let i = 0; i < t.length; i += 1) {
    const r = e.childNodes[i];
    if ((r == null ? void 0 : r.nodeType) !== Node.ELEMENT_NODE) return !1;
    const o = r, a = t[i];
    if (!a || o.dataset.nodeId !== a.id || o.dataset.nodeType !== a.type || a.type === "text" && Vt(o) !== a.text) return !1;
  }
  return !0;
}
function ko(e, t) {
  var a;
  const i = [];
  let r = "";
  const o = () => {
    r && (i.push({ type: "text", id: pe(), text: r }), r = "");
  };
  for (const c of Array.from(e.childNodes)) {
    if (c.nodeType === Node.TEXT_NODE) {
      r += nt(c.textContent ?? "");
      continue;
    }
    if (c.nodeType !== Node.ELEMENT_NODE) continue;
    const l = c, d = l.dataset.nodeType, u = l.dataset.nodeId;
    if ((d === "attachment" || d === "skill") && u) {
      o();
      const m = t.find((f) => f.id === u && f.type === d);
      m && i.push(m);
      continue;
    }
    if (d === "text" && u) {
      o(), i.push({ type: "text", id: u, text: Vt(l) });
      continue;
    }
    r += nt(l.innerText ?? "");
  }
  return o(), i.length === 0 ? [{ type: "text", id: ((a = t.find((c) => c.type === "text")) == null ? void 0 : a.id) ?? pe(), text: "" }] : i;
}
function an(e) {
  return e.map((t) => `${t.type}:${t.id}`).join("|");
}
function ln(e, t, i) {
  return JSON.stringify({
    nodes: e.nodes,
    attachments: e.attachments.map((r) => ({
      id: r.id,
      name: r.name,
      status: r.status,
      error: r.error ?? "",
      kind: r.kind,
      preview: r.previewUrl ?? ""
    })),
    names: t,
    labelMark: i
  });
}
function Co(e, t) {
  if (typeof e == "string" && e) return e;
  if (e instanceof Error && e.message) return e.message;
  if (e && typeof e == "object") {
    const i = e;
    if (typeof i.err == "string" && i.err) return i.err;
    if (typeof i.message == "string" && i.message) return i.message;
  }
  return t;
}
function So(e) {
  return e instanceof DOMException && (e.name === "NotAllowedError" || e.name === "AbortError" || e.name === "NotFoundError");
}
function To(e, t) {
  switch (e) {
    case "image-type":
      return t("chat.imageTypeRejected", { defaultValue: "Only PNG, JPEG, WebP, and GIF images can be added." });
    case "audio-type":
      return t("chat.audioTypeRejected", { defaultValue: "Only WAV, MP3, MP4, and WebM audio can be added." });
    case "audio-size":
      return t("chat.audioSizeRejected", { defaultValue: "Audio files must be 512KB or smaller." });
    case "image-size":
      return t("chat.imageSizeRejected", { defaultValue: "Images must be 8MB or smaller. Choose a smaller image." });
    case "image-count":
      return t("chat.imageCountRejected", { defaultValue: "A message can include at most 4 images." });
    case "audio-count":
      return t("chat.audioCountRejected", { defaultValue: "A message can include at most 1 audio file." });
    case "file-type":
      return t("chat.textFileTypeRejected", {
        defaultValue: "Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."
      });
    case "file-size":
      return t("chat.textFileSizeRejected", { defaultValue: "Text files must be 256KB or smaller." });
    case "file-count":
      return t("chat.textFileCountRejected", { defaultValue: "A message can include at most 4 text files." });
    case "image-disabled":
      return t("chat.imageDisabled", { defaultValue: "This model does not accept images." });
    case "audio-disabled":
      return t("chat.audioDisabled", { defaultValue: "This model does not accept audio." });
    default:
      return t("chat.fileTypeRejected", {
        defaultValue: "This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."
      });
  }
}
const Is = ({
  capabilities: e,
  skills: t,
  domains: i,
  value: r,
  onChange: o,
  onSend: a,
  loading: c,
  onCancel: l,
  className: d
}) => {
  const { t: u, i18n: m } = U("ai"), { styles: f } = yo(), g = I(null), x = I(null), j = I(null), S = I(null), M = I(null), F = I(null), w = I(r), b = I(""), T = I(null), R = I(null), Z = I(0), k = I(null), C = I(null), te = I(null), se = I(!1), A = I(!0), D = I(!1);
  w.current = r;
  const [O, H] = v(null), [he, B] = v(!1), [G, q] = v(null), [fe, oe] = v(null), [ae, L] = v(null), [X, Le] = v(!1), [Vn, Dn] = v(!1), [Ve, De] = v(null), [le, be] = v(null), st = (s) => {
    var h;
    const p = Oe(s);
    return p ? p.type === "domain" ? p.value : ((h = t.find((y) => y.id === p.value)) == null ? void 0 : h.name) ?? p.value : s;
  }, He = I(st);
  He.current = st;
  const K = Gt(() => ({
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
  }), [u]), Dt = u("chat.inputPlaceholder"), Pn = !r.nodes.some((s) => s.type !== "text") && !In(r.nodes).trim(), Nn = tn(r.nodes, r.attachments) && !X, at = tt(), zn = !ao(r.nodes) && (e.audio_in || at) && !c && !X, Pt = `${K.remove}|${K.play}|${K.pause}|${K.retry}`, lt = ln(
    r,
    r.nodes.filter((s) => s.type === "skill").map((s) => st(s.id)),
    Pt
  ), _n = Gt(() => {
    const s = [];
    if (e.image_in) {
      const y = u("chat.uploadImage", { defaultValue: "Upload image" });
      s.push({ key: "upload-image", label: y, display: y, run: "image" });
    }
    if (e.audio_in) {
      const y = u("chat.uploadAudio", { defaultValue: "Upload audio" });
      s.push({ key: "upload-audio", label: y, display: y, run: "audio" });
    }
    if (e.image_in) {
      const y = u("chat.screenshot", { defaultValue: "Screenshot" });
      s.push({ key: "screenshot", label: y, display: y, run: "screenshot" });
    }
    {
      const y = u("chat.uploadTextFile", { defaultValue: "Insert text file" });
      s.push({ key: "upload-file", label: y, display: y, run: "file" });
    }
    const p = u("chat.skill", { defaultValue: "Skill" }), h = u("chat.skillDomain", { defaultValue: "Skill domain" });
    for (const y of t)
      s.push({
        key: we("skill", y.id),
        label: y.name,
        display: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx(ge, { children: p }),
          y.name
        ] }),
        run: "skill",
        skillType: "skill",
        skillValue: y.id
      });
    for (const y of i)
      s.push({
        key: we("domain", y),
        label: y,
        display: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
          /* @__PURE__ */ n.jsx(ge, { children: h }),
          y
        ] }),
        run: "skill",
        skillType: "domain",
        skillValue: y
      });
    return s;
  }, [e.audio_in, e.image_in, i, t, u]), Fe = O ? ro(_n, O.mention.query) : [], Nt = O && Fe.length > 0 ? Math.min(O.active, Fe.length - 1) : 0;
  ee(() => (A.current = !0, () => {
    var s;
    A.current = !1, (s = k.current) == null || s.pause();
  }), []), ee(() => {
    C.current = fe;
  }, [fe]), ee(() => {
    if (!ae) return;
    const s = (p) => {
      p.key === "Escape" && L(null);
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [ae]), Qr(() => {
    const s = g.current;
    if (!s) return;
    if (b.current === lt && s.childNodes.length > 0) {
      T.current && (sn(s, T.current), T.current = null);
      return;
    }
    const p = s === document.activeElement || s.contains(document.activeElement), h = T.current ?? (p ? Ce(s) : null);
    T.current = null, Io(s, w.current, He.current, f, K), b.current = lt, h && sn(s, h);
  }, [K, lt, f]), ee(() => {
    const s = g.current;
    s && (s.contentEditable = X ? "false" : "true");
  }, [X]), ee(() => {
    if (!O) return;
    const s = (p) => {
      var h;
      (h = x.current) != null && h.contains(p.target) || H(null);
    };
    return document.addEventListener("mousedown", s), () => document.removeEventListener("mousedown", s);
  }, [O]);
  const ve = (s, p) => {
    T.current = p, b.current = "", o(s);
  }, zt = (s) => {
    const p = g.current, h = Yi(s, p ? Ce(p) : null);
    H((y) => h ? y && y.mention.id === h.id && y.mention.start === h.start && y.mention.end === h.end && y.mention.query === h.query ? y : { mention: h, active: 0 } : null);
  }, $n = (s) => {
    var p;
    s && C.current !== s || ((p = k.current) == null || p.pause(), C.current = null, oe(null));
  }, On = (s) => {
    const p = w.current.attachments.find((h) => h.id === s);
    !p || p.kind !== "audio" || (te.current && (clearTimeout(te.current), te.current = null), k.current && C.current === s && (k.current.pause(), k.current.currentTime = 0), C.current = null, oe(null));
  }, Bn = (s) => {
    const p = w.current.attachments.find((h) => h.id === s);
    !p || p.kind !== "image" || !p.previewUrl || L({ src: p.previewUrl, name: p.name });
  }, _t = (s) => {
    s != null && s.previewUrl && (URL.revokeObjectURL(s.previewUrl), $n(s.id));
  }, We = (s) => {
    if (se.current) return;
    const p = w.current, h = p.attachments.find((V) => V.id === s);
    _t(h);
    const y = Zi(p.nodes, s);
    y.nodes !== p.nodes && (ve({
      nodes: y.nodes,
      attachments: p.attachments.filter((V) => V.id !== s)
    }, y.caret), H(null));
  }, Un = (s) => {
    var y;
    const p = w.current.attachments.find((V) => V.id === s);
    if (!(p != null && p.previewUrl) || p.kind !== "audio") return;
    if (C.current === s && k.current) {
      k.current.pause(), C.current = null, oe(null);
      return;
    }
    (y = k.current) == null || y.pause();
    const h = new Audio(p.previewUrl);
    k.current = h, C.current = s, oe(s), h.onended = () => {
      C.current === s && (C.current = null, oe(null));
    }, h.play().catch(() => {
      C.current === s && (C.current = null, oe(null));
    });
  }, Hn = (s) => {
    const p = w.current;
    o({
      ...p,
      attachments: p.attachments.map((h) => h.id === s ? { ...h, status: "ready", error: void 0 } : h)
    });
  }, $t = (s) => {
    q(s.length === 0 ? null : s.map((p) => To(p, u)).join(" "));
  }, Ee = (s, p, h = "") => {
    const y = w.current, V = p ? null : g.current ? Ce(g.current) : null, N = on(s, y.nodes, ht(y.attachments), e);
    $t(N.reasons);
    let z = y.nodes, _ = V;
    if (h) {
      const J = xt(z, V, h);
      z = J.nodes, _ = J.caret;
    }
    if (N.accepted.length === 0) {
      if (!h) return;
      ve({ ...y, nodes: z }, _), H(null);
      return;
    }
    const Q = N.accepted.map((J) => {
      const qe = Mt(J), Ke = Fn(qe) ?? "file";
      return {
        id: pe(),
        kind: Ke,
        name: J.name || (Ke === "image" ? "image" : Ke === "audio" ? "audio" : "file"),
        mime: qe,
        file: J.type === qe ? J : new File([J], J.name, { type: qe }),
        previewUrl: Ke === "file" ? void 0 : URL.createObjectURL(J),
        status: "ready"
      };
    }), W = Q.map((J) => ({ type: "attachment", id: J.id })), ue = p && !h ? nn(z, p, W) : me(z, _, W);
    ve({
      nodes: ue.nodes,
      attachments: [...y.attachments, ...Q]
    }, ue.caret), H(null);
  }, Wn = (s, p) => {
    const h = w.current, y = we(s, p);
    if (rn(h.nodes, s, p)) {
      We(y);
      return;
    }
    const V = me(h.nodes, null, [{ type: "skill", id: y }]);
    ve({ ...h, nodes: V.nodes }, V.caret);
  }, qn = (s, p, h) => {
    if (rn(w.current.nodes, p, h)) {
      H(null);
      return;
    }
    const y = nn(w.current.nodes, s, [{
      type: "skill",
      id: we(p, h)
    }]);
    ve({ ...w.current, nodes: y.nodes }, y.caret), H(null);
  }, Kn = (s, p) => {
    R.current = p;
    const h = s === "image" ? j.current : s === "audio" ? S.current : M.current;
    h && (h.value = "", h.click(), H(null));
  }, Xn = async (s) => {
    H(null);
    try {
      const p = await oo();
      if (!A.current || p.width < 1 || p.height < 1) return;
      R.current = s, De({ canvas: p, rect: { x: 0, y: 0, w: p.width, h: p.height } });
    } catch (p) {
      R.current = null, !So(p) && A.current && q(K.screenshotFailed);
    }
  }, Gn = async () => {
    const s = Ve;
    if (!s || s.rect.w < 1 || s.rect.h < 1) return;
    const p = R.current;
    R.current = null;
    try {
      const h = await so(s.canvas, s.rect);
      if (!A.current) return;
      De(null);
      const y = new File([h], "screenshot.png", { type: "image/png" });
      Ee([y], p);
    } catch {
      if (!A.current) return;
      De(null), q(K.cropFailed);
    }
  }, Jn = () => {
    R.current = null, De(null);
  }, Ot = ne((s) => {
    if (!A.current || D.current) return;
    if (s.error === "permission") {
      D.current = !0, q(K.voicePermissionDenied), be(null);
      return;
    }
    if (s.error === "record") {
      D.current = !0, q(K.voiceRecordFailed), be(null);
      return;
    }
    const p = w.current, h = !!s.audioFile && !En(s.audioFile, p.nodes, ht(p.attachments), e), y = lo({
      speechSupported: at,
      audioIn: e.audio_in,
      transcript: s.transcript,
      audioFile: s.audioFile,
      canAcceptAudio: h
    });
    if (y.length === 0) {
      D.current = !0, s.audioFile && e.audio_in && !h ? q(K.voiceAudioBlocked) : q(K.voiceEmpty), be(null);
      return;
    }
    D.current = !0, q(null), be({ actions: y, transcript: s.transcript, audioFile: s.audioFile });
  }, [
    e,
    K.voiceAudioBlocked,
    K.voiceEmpty,
    K.voicePermissionDenied,
    K.voiceRecordFailed,
    at
  ]), Pe = go({
    audioIn: e.audio_in,
    lang: m.language || "en-US",
    onAutoStop: Ot
  }), ct = async (s) => {
    if (c || se.current) return;
    const p = s ?? w.current;
    if (!tn(p.nodes, p.attachments)) return;
    H(null), be(null);
    const h = p.attachments.filter((N) => !N.fileId);
    let y = p;
    const V = (N, z) => {
      y = {
        ...y,
        attachments: y.attachments.map((_) => _.id === N ? { ..._, ...z } : _)
      }, A.current && o(y);
    };
    for (const N of h)
      if (!N.file) {
        V(N.id, { status: "error", error: K.missingFile });
        return;
      }
    if (h.length > 0) {
      se.current = !0, Le(!0);
      for (const N of h) V(N.id, { status: "uploading", error: void 0 });
      for (const N of h)
        try {
          const z = await $.ai.uploadChatAttachment({}, N.file);
          if (!(z != null && z.id)) throw new Error(K.uploadFailed);
          V(N.id, { fileId: z.id, status: "ready", error: void 0 });
        } catch (z) {
          V(N.id, { status: "error", error: Co(z, K.uploadFailed) }), se.current = !1, A.current && Le(!1);
          return;
        }
      se.current = !1, A.current && Le(!1);
    }
    A.current && (w.current = y, a(io(y.nodes, y.attachments, He.current)));
  }, ke = () => {
    D.current = !1, be(null), Pe.cancel();
  }, Yn = () => {
    if (!(le != null && le.transcript.trim())) {
      ke();
      return;
    }
    const s = g.current, p = xt(w.current.nodes, s ? Ce(s) : null, le.transcript.trim());
    ve({ ...w.current, nodes: p.nodes }, p.caret), ke();
  }, Zn = async () => {
    const s = le == null ? void 0 : le.audioFile;
    if (!s) {
      ke();
      return;
    }
    const p = w.current, h = on([s], p.nodes, ht(p.attachments), e);
    if (h.accepted.length === 0) {
      $t(h.reasons), ke();
      return;
    }
    const y = h.accepted[0], V = {
      id: pe(),
      kind: "audio",
      name: y.name || "voice",
      mime: y.type,
      file: y,
      previewUrl: URL.createObjectURL(y),
      status: "ready"
    }, N = me(p.nodes, null, [{ type: "attachment", id: V.id }]), z = {
      nodes: N.nodes,
      attachments: [...p.attachments, V]
    };
    w.current = z, T.current = N.caret, o(z), D.current = !1, be(null), await ct(z);
  }, Qn = (s) => {
    s.button !== 0 || c || X || Pe.recording || (s.preventDefault(), D.current = !1, be(null), s.currentTarget.setPointerCapture(s.pointerId), Pe.start());
  }, Bt = (s) => {
    s.button === 0 && (s.currentTarget.hasPointerCapture(s.pointerId) && s.currentTarget.releasePointerCapture(s.pointerId), !D.current && (async () => {
      const p = await Pe.stop();
      D.current || Ot(p);
    })());
  }, er = () => {
    const s = g.current;
    if (!s || se.current) return;
    const p = w.current, h = ko(s, p.nodes), y = (_) => _.filter((Q) => Q.type === "skill").map((Q) => He.current(Q.id));
    if (an(p.nodes) === an(h) && vo(s, h)) {
      const _ = { nodes: h, attachments: p.attachments };
      b.current = ln(_, y(h), Pt), o(_), zt(h);
      return;
    }
    const V = me(h, null, []).nodes;
    p.attachments.filter((_) => !V.some((Q) => Q.type === "attachment" && Q.id === _.id)).forEach(_t);
    const z = {
      nodes: V,
      attachments: p.attachments.filter((_) => V.some((Q) => Q.type === "attachment" && Q.id === _.id))
    };
    b.current = "", T.current = Ce(s), o(z), zt(z.nodes);
  }, tr = (s) => {
    var Q;
    if (!(((Q = g.current) == null ? void 0 : Q.contains(s.target)) === !0)) return;
    if (s.key === "Escape" && le) {
      s.preventDefault(), ke();
      return;
    }
    if (s.key === "Escape" && O) {
      s.preventDefault(), H(null);
      return;
    }
    if (O && (s.key === "ArrowDown" || s.key === "ArrowUp")) {
      s.preventDefault();
      const W = Fe.length;
      if (W === 0) return;
      const ue = s.key === "ArrowDown" ? 1 : -1;
      H((J) => J && { ...J, active: (J.active + ue + W) % W });
      return;
    }
    if (s.key === "Enter" && !s.shiftKey) {
      if (s.preventDefault(), O) {
        const W = Fe[Nt];
        W && Ut(W);
        return;
      }
      ct();
      return;
    }
    if (s.key === "Enter" && s.shiftKey) {
      s.preventDefault();
      const W = g.current, ue = xt(w.current.nodes, W ? Ce(W) : null, `
`);
      ve({ ...w.current, nodes: ue.nodes }, ue.caret);
      return;
    }
    const h = window.getSelection();
    if (h && !h.isCollapsed) return;
    const y = g.current;
    if (!y) return;
    const V = Ce(y);
    if (!V) return;
    const N = w.current.nodes, z = N.findIndex((W) => W.id === V.id), _ = N[z];
    if (s.key === "Backspace" && (_ == null ? void 0 : _.type) === "text" && V.offset === 0) {
      const W = N[z - 1];
      W && W.type !== "text" && (s.preventDefault(), We(W.id));
    }
    if (s.key === "Delete" && (_ == null ? void 0 : _.type) === "text" && V.offset === _.text.length) {
      const W = N[z + 1];
      W && W.type !== "text" && (s.preventDefault(), We(W.id));
    }
  }, Ut = (s) => {
    const p = (O == null ? void 0 : O.mention) ?? null;
    if (s.run === "image" || s.run === "audio" || s.run === "file") {
      Kn(s.run, p);
      return;
    }
    if (s.run === "screenshot") {
      Xn(p);
      return;
    }
    s.skillType && s.skillValue && p && qn(p, s.skillType, s.skillValue);
  }, nr = (s) => {
    const p = s.clipboardData.getData("text/plain").replace(/\r\n/g, `
`).replace(/\r/g, `
`), h = wo(bo(s.clipboardData));
    !p && h.length === 0 || (s.preventDefault(), Ee(h, null, p));
  }, rr = (s) => {
    var N, z, _, Q, W;
    const p = (z = (N = s.target).closest) == null ? void 0 : z.call(N, "[data-action]");
    if (p) {
      const ue = (_ = p.closest("[data-node-id]")) == null ? void 0 : _.getAttribute("data-node-id");
      if (!ue) return;
      const J = p.dataset.action;
      J === "remove" ? We(ue) : J === "retry" && Hn(ue);
      return;
    }
    const h = (W = (Q = s.target).closest) == null ? void 0 : W.call(Q, '[data-node-type="attachment"]');
    if (!h) return;
    const y = h.getAttribute("data-node-id"), V = h.getAttribute("data-kind");
    !y || V !== "audio" || (te.current && clearTimeout(te.current), te.current = setTimeout(() => {
      te.current = null, Un(y);
    }, 220));
  }, ir = (s) => {
    var V, N, z, _;
    const p = (N = (V = s.target).closest) == null ? void 0 : N.call(V, '[data-node-type="attachment"]');
    if (!p || (_ = (z = s.target).closest) != null && _.call(z, "[data-action]")) return;
    const h = p.getAttribute("data-node-id"), y = p.getAttribute("data-kind");
    if (!(!h || !y)) {
      if (s.preventDefault(), y === "audio") {
        On(h);
        return;
      }
      y === "image" && Bn(h);
    }
  }, Ht = r.nodes.filter((s) => s.type === "skill").length, or = [
    ...t.map((s) => ({
      key: we("skill", s.id),
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(ge, { children: u("chat.skill", { defaultValue: "Skill" }) }),
        s.name
      ] })
    })),
    ...i.map((s) => ({
      key: we("domain", s),
      label: /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
        /* @__PURE__ */ n.jsx(ge, { children: u("chat.skillDomain", { defaultValue: "Skill domain" }) }),
        s
      ] })
    }))
  ];
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: [f.shell, he ? f.drag : "", d ?? ""].filter(Boolean).join(" "),
      "data-testid": "chat-composer",
      onDragEnter: (s) => {
        Array.from(s.dataTransfer.types).includes("Files") && (s.preventDefault(), Z.current += 1, B(!0));
      },
      onDragOver: (s) => {
        Array.from(s.dataTransfer.types).includes("Files") && (s.preventDefault(), s.dataTransfer.dropEffect = "copy");
      },
      onDragLeave: () => {
        Z.current = Math.max(0, Z.current - 1), Z.current === 0 && B(!1);
      },
      onDrop: (s) => {
        s.preventDefault(), Z.current = 0, B(!1);
        const p = Array.from(s.dataTransfer.files);
        p.length !== 0 && Ee(p, null);
      },
      onPaste: nr,
      onKeyDown: tr,
      children: [
        G ? /* @__PURE__ */ n.jsx(
          ze,
          {
            type: "warning",
            showIcon: !0,
            closable: !0,
            message: G,
            onClose: () => q(null)
          }
        ) : null,
        /* @__PURE__ */ n.jsxs("div", { className: f.editorWrap, children: [
          Pn ? /* @__PURE__ */ n.jsx("div", { className: f.placeholder, children: Dt }) : null,
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: g,
              className: f.editor,
              role: "textbox",
              "aria-multiline": "true",
              "aria-label": Dt,
              contentEditable: !X,
              suppressContentEditableWarning: !0,
              onInput: er,
              onMouseDown: (s) => {
                var p, h;
                (h = (p = s.target).closest) != null && h.call(p, "[data-action]") && s.preventDefault();
              },
              onClick: rr,
              onDoubleClick: ir
            }
          ),
          O ? /* @__PURE__ */ n.jsx("div", { ref: x, className: f.menu, role: "listbox", children: Fe.length === 0 ? /* @__PURE__ */ n.jsx("div", { className: f.empty, children: u("chat.mentionEmpty", { defaultValue: "No matches" }) }) : Fe.map((s, p) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              role: "option",
              "data-active": p === Nt,
              className: f.menuItem,
              onMouseDown: (h) => h.preventDefault(),
              onMouseEnter: () => H((h) => h && { ...h, active: p }),
              onClick: () => Ut(s),
              children: s.display
            },
            s.key
          )) }) : null
        ] }),
        /* @__PURE__ */ n.jsxs(Je, { justify: "space-between", align: "center", gap: "small", children: [
          /* @__PURE__ */ n.jsx(
            It,
            {
              open: Vn,
              onOpenChange: (s, p) => {
                (p.source === "trigger" || s) && Dn(s);
              },
              menu: {
                selectedKeys: r.nodes.filter((s) => s.type === "skill").map((s) => s.id),
                onClick: (s) => {
                  const p = Oe(String(s.key));
                  p && Wn(p.type, p.value);
                },
                items: or
              },
              children: /* @__PURE__ */ n.jsxs(E, { type: "text", icon: /* @__PURE__ */ n.jsx(sr, {}), children: [
                u("chat.skill", { defaultValue: "Skills" }),
                " ",
                "(",
                Ht > 0 ? u("chat.skillsSelected", { defaultValue: "{{count}} selected", count: Ht }) : u("chat.skillsOptional", { defaultValue: "optional" }),
                ")"
              ] })
            }
          ),
          /* @__PURE__ */ n.jsxs(Je, { align: "center", gap: "small", children: [
            zn ? /* @__PURE__ */ n.jsx(
              pn,
              {
                open: !!le,
                onOpenChange: (s) => {
                  s || ke();
                },
                trigger: [],
                placement: "topRight",
                content: le ? /* @__PURE__ */ n.jsxs("div", { className: f.voicePanel, children: [
                  le.actions.includes("transcribe") ? /* @__PURE__ */ n.jsx(E, { type: "text", block: !0, onClick: Yn, children: K.voiceTranscribe }) : null,
                  le.actions.includes("send-voice") ? /* @__PURE__ */ n.jsx(E, { type: "text", block: !0, onClick: () => {
                    Zn();
                  }, children: K.voiceSend }) : null,
                  /* @__PURE__ */ n.jsx(E, { type: "text", block: !0, onClick: ke, children: K.voiceCancel })
                ] }) : null,
                children: /* @__PURE__ */ n.jsx(
                  E,
                  {
                    ref: F,
                    type: "text",
                    shape: "circle",
                    "aria-label": K.holdToTalk,
                    icon: /* @__PURE__ */ n.jsx(Kr, {}),
                    className: Pe.recording ? f.micRecording : void 0,
                    disabled: X,
                    onPointerDown: Qn,
                    onPointerUp: Bt,
                    onPointerCancel: Bt,
                    onContextMenu: (s) => s.preventDefault()
                  }
                )
              }
            ) : null,
            c ? /* @__PURE__ */ n.jsx(
              E,
              {
                type: "primary",
                shape: "circle",
                "aria-label": u("chat.stopGenerating", { defaultValue: "Stop" }),
                icon: /* @__PURE__ */ n.jsx(xn, {}),
                onClick: l
              }
            ) : /* @__PURE__ */ n.jsx(
              E,
              {
                type: "primary",
                shape: "circle",
                "aria-label": u("chat.sendMessage", { defaultValue: "Send" }),
                icon: /* @__PURE__ */ n.jsx(Xr, {}),
                disabled: !Nn,
                loading: X,
                onClick: () => {
                  ct();
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: j,
            type: "file",
            accept: Sn.join(","),
            multiple: !0,
            hidden: !0,
            onChange: (s) => {
              const p = Array.from(s.target.files ?? []);
              s.target.value = "";
              const h = R.current;
              R.current = null, p.length !== 0 && Ee(p, h);
            }
          }
        ),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: S,
            type: "file",
            accept: [...Rt, "video/webm", ".webm", ".wav", ".mp3", ".mp4", ".m4a"].join(","),
            hidden: !0,
            onChange: (s) => {
              const p = Array.from(s.target.files ?? []);
              s.target.value = "";
              const h = R.current;
              R.current = null, p.length !== 0 && Ee(p, h);
            }
          }
        ),
        /* @__PURE__ */ n.jsx(
          "input",
          {
            ref: M,
            type: "file",
            accept: no,
            multiple: !0,
            hidden: !0,
            onChange: (s) => {
              const p = Array.from(s.target.files ?? []);
              s.target.value = "";
              const h = R.current;
              R.current = null, p.length !== 0 && Ee(p, h);
            }
          }
        ),
        ae ? /* @__PURE__ */ n.jsx(
          "div",
          {
            className: f.previewMask,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": ae.name,
            onClick: () => L(null),
            onKeyDown: (s) => {
              s.key === "Escape" && L(null);
            },
            children: /* @__PURE__ */ n.jsx(
              "img",
              {
                className: f.previewImage,
                src: ae.src,
                alt: ae.name,
                onClick: (s) => s.stopPropagation()
              }
            )
          }
        ) : null,
        /* @__PURE__ */ n.jsx(
          it,
          {
            open: Ve !== null,
            title: u("chat.screenshotCrop", { defaultValue: "Crop screenshot" }),
            okText: u("chat.screenshotInsert", { defaultValue: "Insert screenshot" }),
            cancelText: u("chat.screenshotCancel", { defaultValue: "Cancel" }),
            onOk: () => {
              Gn();
            },
            onCancel: Jn,
            destroyOnHidden: !0,
            width: 720,
            children: Ve ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
              /* @__PURE__ */ n.jsx("div", { className: f.hint, children: u("chat.screenshotCropHint", { defaultValue: "Drag to choose an area. Insert uses the whole image unless you drag." }) }),
              /* @__PURE__ */ n.jsx(
                Fo,
                {
                  canvas: Ve.canvas,
                  rect: Ve.rect,
                  className: f.frame,
                  onChange: (s) => De((p) => p && { ...p, rect: s })
                }
              )
            ] }) : null
          }
        )
      ]
    }
  );
};
function Io(e, t, i, r, o) {
  e.replaceChildren();
  for (const a of t.nodes) {
    if (a.type === "text") {
      const l = document.createElement("span");
      l.className = r.text, l.dataset.nodeId = a.id, l.dataset.nodeType = "text", jo(l, a.text), e.appendChild(l);
      continue;
    }
    const c = document.createElement("span");
    if (c.className = r.chip, c.contentEditable = "false", c.dataset.nodeId = a.id, c.dataset.nodeType = a.type, a.type === "skill")
      c.append(cn(i(a.id), r.chipLabel)), c.append(gt("remove", "×", o.remove, r.chipButton));
    else {
      const l = t.attachments.find((d) => d.id === a.id);
      if (c.dataset.status = (l == null ? void 0 : l.status) ?? "ready", c.dataset.kind = (l == null ? void 0 : l.kind) ?? "", l != null && l.error && (c.title = l.error), (l == null ? void 0 : l.kind) === "image" && l.previewUrl) {
        const d = document.createElement("img");
        d.className = r.inlineThumb, d.src = l.previewUrl, d.alt = l.name, d.draggable = !1, c.append(d);
      }
      c.append(cn((l == null ? void 0 : l.name) ?? "", r.chipLabel)), (l == null ? void 0 : l.status) === "error" && c.append(gt("retry", o.retry, o.retry, r.chipButton)), c.append(gt("remove", "×", o.remove, r.chipButton));
    }
    e.appendChild(c);
  }
}
function cn(e, t) {
  const i = document.createElement("span");
  return i.className = t, i.textContent = e, i;
}
function gt(e, t, i, r) {
  const o = document.createElement("button");
  return o.type = "button", o.dataset.action = e, o.className = r, o.textContent = t, o.setAttribute("aria-label", i), o;
}
const Fo = ({ canvas: e, rect: t, className: i, onChange: r }) => {
  const o = I(null), a = I(null);
  ee(() => {
    const l = o.current;
    if (l)
      return e.style.width = "100%", e.style.height = "auto", e.style.display = "block", l.insertBefore(e, l.firstChild), () => {
        e.remove();
      };
  }, [e]);
  const c = (l) => {
    const d = o.current;
    if (!d || e.width < 1 || e.height < 1) return null;
    const u = d.getBoundingClientRect();
    if (u.width < 1 || u.height < 1) return null;
    const m = Math.round((l.clientX - u.left) / u.width * e.width), f = Math.round((l.clientY - u.top) / u.height * e.height);
    return {
      x: Math.max(0, Math.min(e.width, m)),
      y: Math.max(0, Math.min(e.height, f))
    };
  };
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      ref: o,
      className: i,
      onMouseDown: (l) => {
        const d = c(l);
        d && (a.current = d);
      },
      onMouseMove: (l) => {
        const d = a.current;
        if (!d) return;
        const u = c(l);
        if (!u) return;
        const m = Math.abs(u.x - d.x), f = Math.abs(u.y - d.y);
        m < 4 && f < 4 || r({
          x: Math.min(d.x, u.x),
          y: Math.min(d.y, u.y),
          w: m,
          h: f
        });
      },
      onMouseUp: () => {
        a.current = null;
      },
      onMouseLeave: () => {
        a.current = null;
      },
      children: /* @__PURE__ */ n.jsx(
        "div",
        {
          style: {
            position: "absolute",
            left: `${t.x / e.width * 100}%`,
            top: `${t.y / e.height * 100}%`,
            width: `${t.w / e.width * 100}%`,
            height: `${t.h / e.height * 100}%`,
            outline: "2px solid #1677ff",
            boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.45)",
            pointerEvents: "none",
            zIndex: 1
          }
        }
      )
    }
  );
}, kt = "ez-file:";
function Eo() {
  const e = {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`
  }, t = localStorage.getItem("orgID");
  return t && (e["X-Scope-OrgID"] = t), e;
}
async function Rn(e) {
  const t = await fetch(`/api/files/${encodeURIComponent(e)}`, {
    headers: Eo()
  });
  if (!t.ok)
    throw new Error("Failed to load file");
  return t.blob();
}
const Mn = ({
  fileId: e,
  alt: t,
  className: i
}) => {
  const [r, o] = v(null), [a, c] = v(!1);
  return ee(() => {
    let l = null, d = !1;
    return c(!1), o(null), (async () => {
      try {
        const u = await Rn(e);
        if (d) return;
        l = URL.createObjectURL(u), o(l);
      } catch {
        d || c(!0);
      }
    })(), () => {
      d = !0, l && URL.revokeObjectURL(l);
    };
  }, [e]), a ? /* @__PURE__ */ n.jsx("span", { role: "img", "aria-label": t || "Image unavailable", children: "Image unavailable" }) : r ? /* @__PURE__ */ n.jsx("img", { src: r, alt: t, className: i, style: { maxWidth: "100%", borderRadius: 8 } }) : /* @__PURE__ */ n.jsx(rt, { size: "small" });
}, Fs = (e) => {
  const { src: t, alt: i, className: r } = e;
  if (typeof t == "string" && t.startsWith(kt)) {
    const o = t.slice(kt.length);
    if (o)
      return /* @__PURE__ */ n.jsx(Mn, { fileId: o, alt: typeof i == "string" ? i : void 0, className: r });
  }
  return typeof t == "string" ? /* @__PURE__ */ n.jsx("img", { src: t, alt: typeof i == "string" ? i : void 0, className: r, style: { maxWidth: "100%" } }) : null;
}, Ao = {
  ALLOWED_URI_REGEXP: new RegExp(
    `^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${kt.slice(0, -1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,
    "i"
  )
}, Ln = ye(({ token: e, css: t }) => ({
  root: t`
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-end;
    width: 100%;
  `,
  text: t`
    width: 100%;
    text-align: inherit;
  `,
  image: t`
    max-width: min(100%, 320px);
    border-radius: 8px;
    overflow: hidden;
  `,
  audioPlayer: t`
    display: flex;
    align-items: center;
    gap: 8px;
    width: min(100%, 240px);
    min-width: 180px;
    padding: 4px 8px 4px 4px;
    border-radius: 8px;
    background: ${e.colorFillQuaternary};
    border: 1px solid ${e.colorBorderSecondary};
  `,
  playButton: t`
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    color: ${e.colorTextLightSolid};
    background: ${e.colorPrimary};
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
  audioBody: t`
    flex: 1;
    min-width: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 3px;
  `,
  progressTrack: t`
    position: relative;
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: ${e.colorFillSecondary};
    cursor: pointer;
  `,
  progressFill: t`
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: ${e.colorPrimary};
    pointer-events: none;
  `,
  timeRow: t`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    line-height: 1;
    color: ${e.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,
  timeCurrent: t`
    flex: none;
  `,
  timeDuration: t`
    flex: none;
    margin-left: auto;
  `,
  chip: t`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 0 8px;
    border-radius: 999px;
    background: ${e.colorFillSecondary};
    font-size: 13px;
    user-select: none;
  `
}));
function dn(e) {
  if (!Number.isFinite(e) || e < 0) return "0:00";
  const t = Math.floor(e), i = Math.floor(t / 60), r = t % 60;
  return `${i}:${r.toString().padStart(2, "0")}`;
}
const Ro = ({
  part: e,
  playLabel: t,
  pauseLabel: i
}) => {
  const { styles: r } = Ln(), o = I(null), a = I(null), c = I(null), l = I(0), d = I(!1), [u, m] = v(!1), [f, g] = v(!1), [x, j] = v(0), [S, M] = v(0), F = ne((k) => {
    !Number.isFinite(k) || k <= 0 || Math.abs(l.current - k) < 0.01 || (l.current = k, M(k));
  }, []), w = ne((k) => {
    if (Number.isFinite(k.duration) && k.duration > 0) {
      F(k.duration);
      return;
    }
    if (d.current) return;
    d.current = !0;
    const C = () => {
      !Number.isFinite(k.duration) || k.duration === 1 / 0 || (k.removeEventListener("timeupdate", C), F(k.duration), k.currentTime = 0, d.current = !1, j(0));
    };
    k.addEventListener("timeupdate", C);
    try {
      k.currentTime = 1e101;
    } catch {
      d.current = !1, k.removeEventListener("timeupdate", C);
    }
  }, [F]), b = ne(async () => {
    if (o.current && a.current) return o.current;
    const k = await Rn(e.file_id);
    a.current = URL.createObjectURL(k);
    const C = new Audio(a.current);
    return C.preload = "metadata", C.ontimeupdate = () => {
      d.current || j(C.currentTime), l.current <= 0 && Number.isFinite(C.duration) && C.duration > 0 && F(C.duration);
    }, C.onloadedmetadata = () => w(C), C.ondurationchange = () => {
      Number.isFinite(C.duration) && C.duration > 0 && F(C.duration);
    }, C.onended = () => {
      F(Math.max(C.duration || 0, C.currentTime, l.current)), m(!1), j(0);
    }, o.current = C, C;
  }, [F, e.file_id, w]);
  ee(() => {
    let k = !1;
    return (async () => {
      try {
        const C = await b();
        if (k) return;
        C.load();
      } catch {
      }
    })(), () => {
      var C;
      k = !0, (C = o.current) == null || C.pause(), a.current && (URL.revokeObjectURL(a.current), a.current = null), o.current = null;
    };
  }, [b]);
  const T = ne(async () => {
    if (u && o.current) {
      o.current.pause(), m(!1);
      return;
    }
    g(!0);
    try {
      await (await b()).play(), m(!0);
    } catch {
      m(!1);
    } finally {
      g(!1);
    }
  }, [b, u]), R = ne(async (k) => {
    const C = c.current;
    if (!C || S <= 0) return;
    const te = C.getBoundingClientRect();
    if (te.width <= 0) return;
    const A = Math.min(1, Math.max(0, (k.clientX - te.left) / te.width)) * S;
    try {
      const D = await b();
      D.currentTime = A, j(A);
    } catch {
    }
  }, [S, b]), Z = S > 0 ? Math.min(100, x / S * 100) : 0;
  return /* @__PURE__ */ n.jsxs("div", { className: r.audioPlayer, children: [
    /* @__PURE__ */ n.jsx(
      "button",
      {
        type: "button",
        className: r.playButton,
        "aria-label": u ? i : t,
        disabled: f,
        onClick: () => void T(),
        children: u ? /* @__PURE__ */ n.jsx(xn, {}) : /* @__PURE__ */ n.jsx(Gr, {})
      }
    ),
    /* @__PURE__ */ n.jsxs("div", { className: r.audioBody, children: [
      /* @__PURE__ */ n.jsx(
        "div",
        {
          ref: c,
          className: r.progressTrack,
          role: "slider",
          "aria-label": e.name,
          "aria-valuemin": 0,
          "aria-valuemax": Math.floor(S) || 0,
          "aria-valuenow": Math.floor(x),
          tabIndex: 0,
          onClick: (k) => {
            R(k);
          },
          children: /* @__PURE__ */ n.jsx("div", { className: r.progressFill, style: { width: `${Z}%` } })
        }
      ),
      /* @__PURE__ */ n.jsxs("div", { className: r.timeRow, children: [
        /* @__PURE__ */ n.jsx("span", { className: r.timeCurrent, children: dn(x) }),
        /* @__PURE__ */ n.jsx("span", { className: r.timeDuration, children: S > 0 ? dn(S) : "--:--" })
      ] })
    ] })
  ] });
}, Es = ({ parts: e, components: t }) => {
  const { styles: i } = Ln(), { t: r } = U("ai"), o = r("chat.playAudio", { defaultValue: "Play" }), a = r("chat.pauseAudio", { defaultValue: "Pause" });
  return /* @__PURE__ */ n.jsx("div", { className: i.root, children: e.map((c, l) => {
    const d = `${c.type}-${l}`;
    switch (c.type) {
      case "text":
        return c.text ? /* @__PURE__ */ n.jsx("div", { className: i.text, children: /* @__PURE__ */ n.jsx(
          ii,
          {
            paragraphTag: "div",
            content: c.text,
            components: t,
            config: { breaks: !0 },
            dompurifyConfig: Ao
          }
        ) }, d) : null;
      case "image":
        return /* @__PURE__ */ n.jsx("div", { className: i.image, children: /* @__PURE__ */ n.jsx(Mn, { fileId: c.file_id, alt: c.name }) }, d);
      case "audio":
        return /* @__PURE__ */ n.jsx(
          Ro,
          {
            part: c,
            playLabel: o,
            pauseLabel: a
          },
          d
        );
      case "file":
        return /* @__PURE__ */ n.jsx("span", { className: i.chip, title: c.name, children: c.name }, d);
      case "skill":
        return /* @__PURE__ */ n.jsx("span", { className: i.chip, children: c.name }, d);
      default:
        return null;
    }
  }) });
};
function Mo(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e;
  switch (t.type) {
    case "text":
      return typeof t.text == "string" ? { type: "text", text: t.text } : null;
    case "image":
      return typeof t.file_id == "string" && t.file_id ? {
        type: "image",
        file_id: t.file_id,
        mime: t.mime ?? "",
        name: t.name ?? "image"
      } : null;
    case "audio":
      return typeof t.file_id == "string" && t.file_id ? {
        type: "audio",
        file_id: t.file_id,
        mime: t.mime ?? "",
        name: t.name ?? "audio"
      } : null;
    case "file":
      return typeof t.file_id == "string" && t.file_id ? {
        type: "file",
        file_id: t.file_id,
        mime: t.mime ?? "",
        name: t.name ?? "file"
      } : null;
    case "skill":
      return typeof t.id == "string" && t.id && typeof t.name == "string" ? {
        type: "skill",
        skill_type: t.skill_type === "domain" ? "domain" : "skill",
        id: t.id,
        name: t.name
      } : null;
    default:
      return null;
  }
}
function As(e) {
  if (e == null || typeof e != "object")
    return;
  const t = e.parts;
  if (!Array.isArray(t) || t.length === 0)
    return;
  const i = [];
  for (const r of t) {
    const o = Mo(r);
    o && i.push(o);
  }
  return i.length > 0 ? i : void 0;
}
function Rs(e) {
  return ((e == null ? void 0 : e.length) ?? 0) > 0;
}
export {
  es as A,
  Es as B,
  Is as C,
  cs as D,
  Fs as E,
  ks as F,
  vs as G,
  Ue as H,
  rs as I,
  ps as J,
  Ye as L,
  ts as O,
  Zo as P,
  is as R,
  ws as S,
  ns as T,
  ys as U,
  Qo as a,
  ss as b,
  ls as c,
  as as d,
  li as e,
  ui as f,
  fs as g,
  ds as h,
  vn as i,
  us as j,
  vi as k,
  os as l,
  ms as m,
  hs as n,
  xs as o,
  gs as p,
  bs as q,
  js as r,
  Ss as s,
  pe as t,
  Oe as u,
  As as v,
  Ts as w,
  Cs as x,
  Ao as y,
  Rs as z
};
