var Bt = Object.defineProperty;
var Nt = (r, s, d) => s in r ? Bt(r, s, { enumerable: !0, configurable: !0, writable: !0, value: d }) : r[s] = d;
var ke = (r, s, d) => Nt(r, typeof s != "symbol" ? s + "" : s, d);
import { j as m, l as Et, m as qt, n as Ot } from "./vendor.js";
import { a as V } from "./index.js";
import { PlusOutlined as ot, ReloadOutlined as Kt, DeleteOutlined as Vt, HistoryOutlined as Ut, CloseOutlined as Gt } from "@ant-design/icons";
import { Conversations as Jt, XProvider as Wt, Bubble as Xt, Mermaid as Yt, CodeHighlighter as Qt } from "@ant-design/x";
import { useXConversations as Zt, useXChat as en, XRequest as tn, AbstractChatProvider as nn } from "@ant-design/x-sdk";
import { XMarkdown as at } from "@ant-design/x-markdown";
import { useRequest as X } from "ahooks";
import { App as sn, Button as je, Spin as be, Space as rt, Radio as on, Tooltip as Ee, Dropdown as an, Flex as it } from "antd";
import { createStyles as rn, useThemeMode as ln } from "antd-style";
import cn, { useEffect as k, useMemo as U, useState as ge, useRef as T, useCallback as j } from "react";
import { useTranslation as lt } from "react-i18next";
import qe from "dayjs";
import { d as dn, b as un, n as fn } from "./contexts.js";
import ct from "classnames";
import { s as Oe, t as mn, u as dt, v as pn, w as gn, C as hn, x as bn, E as yn, y as ut, z as ft, B as _n, F as xn, G as vn } from "./components.js";
import { o as Cn, a as Sn } from "./highlighter.js";
const bt = rn(({ token: r, css: s }) => ({
  layoutSelector: s`
      flex: none;
    `,
  layoutSelectorDraggable: s`
      cursor: grab;
      touch-action: none;
    `,
  siderLayout: s`
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      background: ${r.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${r.fontFamily}, sans-serif;
    `,
  classicLayout: s`
      width: 100%;
      height: 70vh;
      display: flex;
      background: ${r.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${r.fontFamily}, sans-serif;
    `,
  sider: s`
      background: ${r.colorBgLayout}80;
      width: 280px;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 0 12px;
      box-sizing: border-box;
    `,
  logo: s`
      display: flex;
      align-items: center;
      justify-content: start;
      padding: 0 24px;
      box-sizing: border-box;
      gap: 8px;
      margin: 24px 0;

      span {
        font-weight: bold;
        color: ${r.colorText};
        font-size: 16px;
      }
    `,
  addBtn: s`
      background: #1677ff0f;
      border: 1px solid #1677ff34;
      height: 40px;
    `,
  conversationsSpin: s`
      height: 100%;
      overflow-y: auto;
    `,
  conversations: s`
      flex: 1;
      overflow-y: auto;
      margin-top: 12px;
      padding: 0;

      .ant-conversations-list {
        padding-inline-start: 0;
      }
    `,
  siderFooter: s`
      border-top: 1px solid ${r.colorBorderSecondary};
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    `,
  chat: s`
      height: 100%;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding-block: ${r.paddingSM}px ${r.paddingLG}px;
      gap: 16px;
    `,
  chatPrompt: s`
      .ant-prompts-label {
        color: #000000e0 !important;
      }
      .ant-prompts-desc {
        color: #000000a6 !important;
        width: 100%;
      }
      .ant-prompts-icon {
        color: #000000a6 !important;
      }
    `,
  chatList: s`
      flex: 1;
      overflow: auto;
      .ant-spin-nested-loading{
        height: 100%;
        .ant-spin-container{
          height: 100%;
        }
      }
      .ant-bubble-list{
        .ant-bubble.ant-bubble-start{
          padding-inline-end: 10%;
        }
        /* Live SSE bubbles shrink to text. Stretch the body when HITL cards are in the footer. */
        .ant-bubble.ant-bubble-start:has(.hitl-card-stack) .ant-bubble-body {
          width: 100%;
          max-width: 100%;
        }
        .ant-bubble.ant-bubble-start .ant-bubble-footer:has(.hitl-card-stack),
        .ant-bubble.ant-bubble-start:has(.chat-message-actions.has-tools) .ant-bubble-body,
        .ant-bubble.ant-bubble-start .ant-bubble-footer:has(.chat-message-actions.has-tools) {
          width: 100%;
          max-width: 100%;
        }
        .ant-bubble-end .ant-bubble-footer {
          display: flex;
          justify-content: flex-end;
        }
        .ant-bubble .ant-bubble-footer {
          margin-block-start: 0;
        }
        .ant-bubble{
          padding-block: 8px;
        }
      }
      .ant-bubble-content > .x-markdown > pre{
        margin-top: 16px;
        margin-bottom: 11px;
        code{
          padding: 0px;
        }
      }
      .ant-bubble-end{
        .ant-bubble-content{
          background-color: rgb(22 119 255 / 15%);
        }
      }
      .ant-bubble-list-autoscroll{
        flex-direction: column-reverse;
      }
      .ant-bubble-content-updating {
        background-image: linear-gradient(90deg, #ff6b23 0%, #af3cb8 31%, #53b6ff 89%);
        background-size: 200% 2px;
        background-repeat: no-repeat;
        background-position: 0% 100%;
        animation: loading-line 2s linear infinite;
      }

      @keyframes loading-line {
        from {
          background-position: 0% 100%;
        }
        to {
          background-position: 100% 100%;
        }
      }
    `,
  loadingMessage: s`
      background-image: linear-gradient(90deg, #ff6b23 0%, #af3cb8 31%, #53b6ff 89%);
      background-size: 100% 2px;
      background-repeat: no-repeat;
      background-position: bottom;
    `,
  placeholder: s`
      padding-top: 32px;
    `,
  skillsSelect: s`
      width: 100%;
      max-width: min(95%, 700px);
      margin: 0 20px;
    `,
  sender: s`
      width: 100%;
      max-width: min(90%, 700px);
      margin: 0 auto;
    `,
  speechButton: s`
      font-size: 18px;
      color: ${r.colorText} !important;
    `,
  senderPrompt: s`
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
      color: ${r.colorText};
    `
}));
function wn(r) {
  if (r == null || typeof r != "object")
    return;
  const s = r;
  if (typeof s.tool_call_id != "string" || s.tool_call_id === "" || s.kind !== "approval" && s.kind !== "choice" || s.status !== "pending" && s.status !== "decided" && s.status !== "abandoned" || typeof s.title != "string" || typeof s.tool_name != "string" || !Array.isArray(s.options))
    return;
  const d = [];
  for (const i of s.options) {
    if (i == null || typeof i != "object")
      continue;
    const c = i;
    typeof c.id != "string" || typeof c.label != "string" || d.push({
      id: c.id,
      label: c.label,
      description: typeof c.description == "string" ? c.description : "",
      primary: c.primary === !0
    });
  }
  let o = "";
  if (typeof s.arguments == "string")
    o = s.arguments;
  else if (s.arguments != null)
    try {
      o = JSON.stringify(s.arguments);
    } catch {
      o = "";
    }
  return {
    tool_call_id: s.tool_call_id,
    kind: s.kind,
    title: s.title,
    tool_name: s.tool_name,
    arguments: o,
    description: "",
    options: d,
    status: s.status,
    selected_option_id: typeof s.selected_option_id == "string" ? s.selected_option_id : ""
  };
}
function mt(r) {
  const s = r;
  if (s == null || typeof s != "object")
    return;
  const d = s.hitl_cards;
  if (!Array.isArray(d))
    return;
  const o = [];
  for (const i of d) {
    const c = wn(i);
    c && o.push(c);
  }
  return o.length > 0 ? o : void 0;
}
function yt(r) {
  return !!(r != null && r.some((s) => s.status === "pending"));
}
function Ae(r) {
  return (r ?? []).filter((s) => s.status === "pending");
}
function In(r, s) {
  var i;
  if (!yt(s))
    return;
  const d = new Set(s.map((c) => c.tool_call_id)), o = [];
  for (const c of r ?? []) {
    const p = (i = c == null ? void 0 : c.function) == null ? void 0 : i.name;
    !(c != null && c.id) || !p || !p.startsWith("ui_") || p === "ui_choose" || d.has(c.id) || o.push({
      id: c.id,
      name: p,
      arguments: typeof c.function.arguments == "string" ? c.function.arguments : "",
      hitlFromHistory: !0
    });
  }
  return o.length > 0 ? o : void 0;
}
function _t(r) {
  return !!r && (r === "ui_choose" || r.startsWith("ui_"));
}
function xt(r) {
  return !!r && r.kind === "approval" && r.status === "decided" && r.selected_option_id === "approve";
}
function pt(r, s) {
  const d = new Set(s), o = [];
  for (const i of r ?? [])
    !d.has(i.tool_call_id) || !xt(i) || !i.tool_name || o.push({
      id: i.tool_call_id,
      name: i.tool_name,
      arguments: i.arguments || "",
      status: "completed"
    });
  return o;
}
function kn(r, s) {
  var i, c;
  const d = new Map((s ?? []).map((p) => [p.tool_call_id, p])), o = [];
  for (const p of r ?? []) {
    const v = (i = p == null ? void 0 : p.function) == null ? void 0 : i.name;
    if (!(p != null && p.id) || !v || _t(v))
      continue;
    const Y = d.get(p.id);
    Y && !xt(Y) || o.push({
      id: p.id,
      name: v,
      arguments: typeof ((c = p.function) == null ? void 0 : c.arguments) == "string" ? p.function.arguments : "",
      status: "completed",
      title: p.title || void 0
    });
  }
  return o;
}
function jn(r) {
  var d, o;
  const s = [];
  for (const i of r ?? []) {
    const c = (d = i == null ? void 0 : i.function) == null ? void 0 : d.name;
    if (!(i != null && i.id) || !c || _t(c))
      continue;
    const p = i.status === "pending" || i.status === "running" || i.status === "failed" || i.status === "completed" ? i.status : "running";
    s.push({
      id: i.id,
      name: c,
      arguments: typeof ((o = i.function) == null ? void 0 : o.arguments) == "string" ? i.function.arguments : "",
      status: p,
      title: i.title || void 0
    });
  }
  return s;
}
function Te(r, s) {
  const d = [...r ?? []];
  for (const o of s) {
    const i = d.findIndex((c) => c.id === o.id);
    i >= 0 ? d[i] = {
      ...d[i],
      ...o,
      arguments: o.arguments || d[i].arguments,
      title: o.title || d[i].title
    } : d.push(o);
  }
  return d;
}
function Rn(r, s) {
  if (!(r != null && r.length) || !(s != null && s.length))
    return r;
  const d = new Set(s.map((i) => i.tool_call_id)), o = r.filter((i) => !d.has(i.id));
  return o.length > 0 ? o : void 0;
}
function Tn(r) {
  return {
    nodes: r.nodes.map((s) => ({ ...s })),
    attachments: r.attachments.map((s) => ({ ...s }))
  };
}
function gt(r) {
  if (r)
    for (const s of r.attachments)
      s.previewUrl && URL.revokeObjectURL(s.previewUrl);
}
let he = !1;
const vt = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onChunk: (r) => {
  }
};
function An(r, s, d) {
  r(s, (o) => {
    var i;
    return {
      message: {
        ...o.message,
        hitlCards: (i = o.message.hitlCards) == null ? void 0 : i.map((c) => d.includes(c.tool_call_id) && c.status !== "abandoned" ? { ...c, status: "pending", selected_option_id: "" } : c)
      }
    };
  });
}
class Ct extends Error {
  constructor(d, o, i) {
    super(d);
    ke(this, "buffer");
    ke(this, "code");
    this.buffer = o, this.code = i;
  }
}
function Ln(r) {
  if (r == null || typeof r != "object")
    return !1;
  const s = r;
  if (s.name === "AbortError")
    return !0;
  const d = typeof s.message == "string" ? s.message : "";
  return /aborted/i.test(d) || /BodyStreamBuffer/i.test(d);
}
class Fn extends nn {
  constructor() {
    super(...arguments);
    ke(this, "conversationKey", "");
  }
  transformParams(d, o) {
    if (typeof d != "object")
      throw new Error("requestParams must be an object");
    return {
      ...(o == null ? void 0 : o.params) || {},
      ...d || {}
    };
  }
  transformLocalMessage({ content: d, parts: o }) {
    return {
      content: d ?? "",
      role: "user",
      ...o && o.length > 0 ? { parts: o } : {}
    };
  }
  transformMessage(d) {
    const { originMessage: o, chunk: i, status: c } = d || {};
    if (!i)
      return {
        ...o,
        content: (o == null ? void 0 : o.content) || "",
        role: "assistant",
        status: c
      };
    c === "updating" && vt.onChunk(this.conversationKey);
    let p;
    try {
      p = JSON.parse(i.data);
    } catch {
      return {
        ...o,
        content: (o == null ? void 0 : o.content) || "",
        role: "assistant",
        status: c
      };
    }
    const v = p.message_id === (o == null ? void 0 : o.messageId) ? `${(o == null ? void 0 : o.content) || ""}${p.content || ""}` : p.content || "";
    switch (p.event_type) {
      case "tool_call":
        return {
          ...o,
          content: v,
          role: "assistant",
          messageId: p.message_id,
          toolCalls: he ? Te(o == null ? void 0 : o.toolCalls, jn(p.tool_calls)) : o == null ? void 0 : o.toolCalls,
          status: c
        };
      case "content":
        return {
          ...o,
          content: v,
          role: "assistant",
          messageId: p.message_id,
          status: c
        };
      case "error":
        return {
          ...o,
          content: v,
          role: "assistant",
          error: p.content,
          messageId: p.message_id,
          status: c
        };
      case "client_tool_pending":
        return {
          ...o,
          content: v || "",
          role: "assistant",
          pendingClientToolCalls: p.client_tool_calls,
          messageId: p.message_id,
          status: c
        };
      case "hitl_pending":
        return {
          ...o,
          content: v || "",
          role: "assistant",
          pendingClientToolCalls: p.client_tool_calls,
          hitlCards: p.hitl_cards,
          toolCalls: Rn(o == null ? void 0 : o.toolCalls, p.hitl_cards),
          messageId: p.message_id,
          status: c
        };
      default:
        return {
          ...o,
          content: v || (o == null ? void 0 : o.content) || "",
          role: "assistant",
          messageId: p.message_id || (o == null ? void 0 : o.messageId),
          status: c
        };
    }
  }
}
const ht = /* @__PURE__ */ new Map(), Dn = (r) => {
  let s = ht.get(r);
  return s || (s = new Fn({
    request: tn(
      `/api/ai/chat/sessions/${r}`,
      {
        manual: !0,
        middlewares: {
          onRequest: async (d, o) => {
            const i = localStorage.getItem("orgID"), { sessionId: c } = o.params ?? {}, p = {
              ...o.headers,
              "Accept-Language": localStorage.getItem("i18nextLng") || "en-US",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              ...i ? { "X-Scope-OrgID": i } : {}
            };
            return [c ? `/api/ai/chat/sessions/${c}` : d, { ...o, headers: p }];
          },
          onResponse: async (d) => {
            if (d.ok)
              return d;
            let o = `Fetch failed with status ${d.status}`, i;
            try {
              const c = await d.clone().json();
              typeof c.err == "string" && c.err && (o = c.err), typeof c.code == "string" && (i = c.code);
            } catch {
            }
            throw i === "E4001" ? new Ct(o, [], i) : new Error(o);
          }
        }
      }
    )
  }), ht.set(r, s)), s.conversationKey = r, s;
}, Hn = (r) => {
  var p;
  const { className: s, children: d } = r, o = ((p = s == null ? void 0 : s.match(/language-(\w+)/)) == null ? void 0 : p[1]) || "", { isDarkMode: i } = ln(), c = i ? Cn : Sn;
  return typeof d != "string" ? null : o === "mermaid" ? /* @__PURE__ */ m.jsx(Yt, { children: d }) : /* @__PURE__ */ m.jsx(Qt, { highlightProps: {
    style: {
      ...c,
      'pre[class*="language-"]': {
        ...c['pre[class*="language-"]'],
        margin: 0,
        borderRadius: 0
      }
    }
  }, lang: o, children: d });
}, Pn = cn.createContext({});
function Re(r) {
  if (!r || r.length === 0)
    return [];
  const s = /* @__PURE__ */ new Set(), d = [];
  for (const o of r) {
    const i = o.trim();
    !i || s.has(i) || (s.add(i), d.push(i));
  }
  return d;
}
const Mn = ({
  bubble: r = {},
  messages: s,
  loading: d,
  layout: o = "classic",
  onSendMessage: i,
  hitlSubmitting: c,
  onHITLSelect: p,
  showToolCalls: v = !1
}) => {
  const { styles: Y } = bt(), [ye, C] = ge({}), Q = U(() => {
    const g = { code: Hn, img: yn };
    if (!r.components) return g;
    const w = { ...g };
    for (const S in r.components) {
      const I = r.components[S];
      if (typeof I == "string") {
        w[S] = I;
        continue;
      }
      w[S] = (O) => /* @__PURE__ */ m.jsx(
        I,
        {
          ...O,
          onSendMessage: i
        }
      );
    }
    return w;
  }, [i, r.components]), {
    contentRender: ne = (g, w, S, I) => w.role === "user" && ft(I == null ? void 0 : I.parts) ? /* @__PURE__ */ m.jsx(_n, { parts: I.parts, components: Q }) : g ? /* @__PURE__ */ m.jsx(
      at,
      {
        paragraphTag: "div",
        content: g,
        components: Q,
        dompurifyConfig: ut,
        ...w.role === "user" ? { config: { breaks: !0 } } : {}
      }
    ) : null,
    footerRender: M = ({ message: g }) => {
      if (g.error)
        return /* @__PURE__ */ m.jsx("div", { children: /* @__PURE__ */ m.jsx(at, { content: g.error, components: Q, dompurifyConfig: ut }) });
    }
  } = r, _e = U(() => (s || []).map((g) => {
    const w = Ae(g.message.hitlCards);
    return {
      ...g.message,
      key: g.id,
      // Stretch the bubble so live SSE cards match history width. Hide an empty content shell.
      ...w.length ? {
        variant: "borderless",
        styles: {
          ...g.message.content ? {} : { content: { display: "none" } },
          body: { width: "100%", maxWidth: "100%" },
          footer: { width: "100%" }
        }
      } : {},
      contentRender: (S, I) => ne(S, { ...I, role: g.message.role }, i, g.message),
      footer: (S, I) => {
        const O = M == null ? void 0 : M(g, I, i), G = v && g.message.role === "assistant" ? g.message.toolCalls ?? [] : [], se = g.message.content || "", h = g.status === "loading" || g.status === "updating", J = se || G.length > 0 ? /* @__PURE__ */ m.jsx(
          xn,
          {
            text: se,
            tools: G,
            live: h,
            align: g.message.role === "user" ? "end" : "start"
          },
          h ? "live" : "settled"
        ) : null;
        if (!w.length)
          return !J && !O ? void 0 : /* @__PURE__ */ m.jsxs(it, { vertical: !0, gap: 8, style: { width: G.length > 0 ? "100%" : void 0 }, children: [
            J,
            O
          ] });
        const xe = (c == null ? void 0 : c.messageId) === g.id;
        return /* @__PURE__ */ m.jsxs(it, { className: "hitl-card-stack", vertical: !0, gap: 8, style: { width: "100%" }, children: [
          J,
          O || null,
          w.map(($) => {
            const Z = `${g.id}:${$.tool_call_id}`, z = ye[Z] || $.selected_option_id;
            return /* @__PURE__ */ m.jsx(
              vn,
              {
                card: z && z !== $.selected_option_id ? { ...$, selected_option_id: z } : $,
                submitting: xe,
                onSelect: xe ? void 0 : (ve) => {
                  C((Le) => ({ ...Le, [Z]: ve })), p == null || p(g.id, $.tool_call_id, ve);
                }
              },
              $.tool_call_id
            );
          })
        ] });
      }
    };
  }).filter((g) => {
    var w;
    return g.content || ft(g.parts) || Ae(g.hitlCards).length || v && (((w = g.toolCalls) == null ? void 0 : w.length) ?? 0) > 0;
  }), [s, ne, M, i, c, p, ye, v]);
  return /* @__PURE__ */ m.jsx("div", { className: Y.chatList, children: /* @__PURE__ */ m.jsx(be, { spinning: d, children: /* @__PURE__ */ m.jsx(
    Xt.List,
    {
      items: _e,
      style: {
        height: "100%",
        paddingInline: o === "classic" ? "16px" : o === "float-sidebar" ? "0px" : "16px"
      },
      roles: {
        assistant: {
          placement: "start",
          loadingRender: () => /* @__PURE__ */ m.jsx(be, { size: "small" })
        },
        user: {
          placement: "end"
        }
      },
      role: {
        assistant: {
          placement: "start",
          loadingRender: () => /* @__PURE__ */ m.jsx(be, { size: "small" })
        },
        user: {
          placement: "end"
        }
      }
    }
  ) }) });
}, es = ({
  bubble: r = {},
  ephemeralSystemPrompts: s,
  clientTools: d,
  defaultSkillDomains: o
}) => {
  var tt, nt, st;
  const {
    layout: i,
    setVisible: c,
    setLayout: p,
    onCallAI: v,
    activeConversationKey: Y,
    setActiveConversationKey: ye,
    conversations: C,
    fetchConversationsLoading: Q,
    getEphemeralSystemPrompts: ne,
    getClientTools: M,
    registerGlobalAI: _e
  } = dn(), { t: g } = lt("ai"), { t: w } = lt("common"), { styles: S } = bt(), { siteConfig: I } = un(), O = (I == null ? void 0 : I.show_tool_calls) ?? !1;
  he = O;
  const G = (e) => ({
    key: e.id,
    label: e.title,
    group: qe(e.start_time).isSame(qe(), "day") ? g("chat.today") : qe(e.start_time).format("YYYY-MM-DD")
  }), {
    conversations: se,
    activeConversationKey: h,
    setActiveConversationKey: J,
    addConversation: xe,
    setConversations: $,
    getConversation: Z,
    setConversation: z,
    removeConversation: ve,
    getMessages: Le
  } = Zt({
    defaultActiveConversationKey: Y,
    defaultConversations: (C == null ? void 0 : C.map((e) => G(e))) || []
  });
  k(() => {
    ye(h);
  }, [h]);
  const { message: ee } = sn.useApp(), Fe = (o == null ? void 0 : o.join("\0")) ?? "", oe = U(
    () => Re(Fe ? Fe.split("\0") : []),
    [Fe]
  ), De = (s == null ? void 0 : s.join("\0")) ?? "", He = U(
    () => Re(De ? De.split("\0") : []),
    [De]
  );
  k(() => {
    if (!(He.length === 0 && !(d != null && d.length)))
      return _e({
        ephemeralSystemPrompts: He,
        tools: d
      });
  }, [He, d, _e]);
  const [ae, te] = ge(() => ({
    nodes: Oe([{ type: "text", id: mn(), text: "" }], oe),
    attachments: []
  }));
  k(() => {
    te((e) => {
      const t = Oe(e.nodes, oe);
      return t === e.nodes ? e : { ...e, nodes: t };
    });
  }, [oe]);
  const re = U(() => {
    const e = [];
    for (const t of ae.nodes) {
      if (t.type !== "skill") continue;
      const n = dt(t.id);
      n && e.push({ type: n.type, value: n.value });
    }
    return e;
  }, [ae.nodes]), { data: Ke } = X(() => V.system.listSkillDomains()), { data: W } = X(
    () => V.system.listSkills({ current: 1, page_size: 500 })
  ), St = U(
    () => ((W == null ? void 0 : W.data) ?? []).map((e) => ({ id: e.id, name: e.name })),
    [W]
  ), wt = U(() => {
    const e = /* @__PURE__ */ new Set();
    for (const t of Ke ?? [])
      t && e.add(t);
    for (const t of oe) e.add(t);
    for (const t of re)
      t.type === "domain" && t.value && e.add(t.value);
    return [...e];
  }, [Ke, oe, re]), [Ve, Ue] = ge({});
  k(() => {
    C != null && C.length && Ue((e) => {
      let t = !1;
      const n = { ...e };
      for (const a of C)
        !a.id || !a.model_id || n[a.id] === a.model_id || (n[a.id] = a.model_id, t = !0);
      return t ? n : e;
    });
  }, [C]);
  const Ce = U(() => {
    var e;
    return h ? Ve[h] ?? ((e = C == null ? void 0 : C.find((t) => t.id === h)) == null ? void 0 : e.model_id) ?? "" : "";
  }, [h, Ve, C]), { data: ie } = X(
    () => V.ai.getAiModel({ id: Ce }),
    { ready: Ce !== "", refreshDeps: [Ce] }
  ), It = ie && ie.id === Ce ? {
    image_in: ((tt = ie.capabilities) == null ? void 0 : tt.image_in) === !0,
    audio_in: ((nt = ie.capabilities) == null ? void 0 : nt.audio_in) === !0,
    document_in: ((st = ie.capabilities) == null ? void 0 : st.document_in) === !0
  } : { image_in: !1, audio_in: !1, document_in: !1 }, [le, Ge] = ge(), D = T(null), { onRequest: B, messages: b, isRequesting: ce, abort: kt, onReload: jt, setMessages: de, setMessage: N } = en({
    provider: Dn(h),
    // every conversation has its own provider
    conversationKey: h,
    defaultMessages: [],
    requestPlaceholder: () => ({
      content: w("loading"),
      role: "assistant"
    }),
    requestFallback: (e, { error: t }) => {
      if (Ln(t))
        return {
          content: "",
          role: "assistant"
        };
      if (t instanceof Ct) {
        const n = D.current;
        return n && t.code === "E4001" && (n.earlyError = t.message), {
          content: t.buffer.join(""),
          role: "assistant",
          // TODO: show error in message list
          error: t.message
        };
      }
      return {
        content: `${t}`,
        role: "assistant"
      };
    }
  }), E = j(() => {
    const e = {
      domains: re.filter((a) => a.type === "domain").map((a) => a.value),
      skill_ids: re.filter((a) => a.type === "skill").map((a) => a.value)
    }, t = Re(ne());
    t.length > 0 && (e.ephemeral_system_prompts = t);
    const n = M();
    return n.length > 0 && (e.client_tools = n.map((a) => ({
      name: a.name,
      description: a.description,
      parameters: a.parameters
    }))), e;
  }, [re, ne, M]), Rt = T(/* @__PURE__ */ new Map()), Pe = T(/* @__PURE__ */ new Map()), ue = T(h);
  ue.current = h;
  const A = T(!1), K = T(!1), Me = T(0), R = T(null), F = T(null), Je = T(() => {
  }), fe = T(null), [q, H] = ge(null);
  vt.onChunk = (e) => {
    const t = F.current;
    t && t.conversationId === e && (t.streamStarted = !0);
    const n = fe.current;
    n && n.conversationId === e && (n.streamStarted = !0);
    const a = D.current;
    a && a.conversationId === e && (a.streamStarted = !0);
  };
  const Se = j(async (e) => {
    const t = [], n = M();
    for (const a of e) {
      if (a.name === "ui_choose")
        continue;
      const u = n.find((l) => l.name === a.name);
      if (!u) {
        t.push({
          tool_call_id: a.id,
          content: JSON.stringify({
            error: `Client tool "${a.name}" is not available on the current page`,
            available_tools: n.map((l) => l.name)
          })
        });
        continue;
      }
      try {
        const l = await Promise.resolve(u.handler(a.arguments));
        t.push({ tool_call_id: a.id, content: l != null && l.trim() ? l : JSON.stringify({ ok: !0 }) });
      } catch (l) {
        const f = l instanceof Error ? l.message : String(l);
        t.push({
          tool_call_id: a.id,
          content: JSON.stringify({ error: f })
        });
      }
    }
    return t;
  }, [M]), we = j((e, t) => {
    const n = Pe.current.get(e);
    if (n && n.calls === t)
      return n.promise;
    const a = Se(t);
    return Pe.current.set(e, { calls: t, promise: a }), a;
  }, [Se]), Ie = j((e) => {
    e && Pe.current.delete(e);
  }, []), We = j(async (e) => {
    if (e.filter((a) => a.name !== "ui_choose").length === 0)
      return;
    const n = await Se(e);
    B({
      content: "",
      client_tool_results: n,
      ...E()
    });
  }, [Se, B, E]), $e = j(() => {
    const e = R.current;
    !e || e.streamRequested || e.posted || (Me.current += 1, R.current = null, A.current = !1, K.current = !1, F.current = null, H(null), e.revert());
  }, []), Xe = j(async (e, t, n, a) => {
    if (A.current)
      return;
    const u = ++Me.current, l = ue.current;
    if (!l) {
      H(null);
      return;
    }
    const f = n.map((x) => x.tool_call_id), y = () => An(N, e, f), _ = { generation: u, streamRequested: !1, posted: !1, revert: y };
    R.current = _, A.current = !0;
    try {
      let x = [];
      if (t != null && t.length && (x = await we(l, t)), Me.current !== u || ue.current !== l) {
        R.current === _ && (R.current = null, A.current = !1, K.current = !1, F.current = null, H(null), y());
        return;
      }
      F.current = {
        conversationId: l,
        messageId: e,
        decisionIDs: f,
        streamStarted: !1,
        reconciling: !1,
        submit: a
      }, _.posted = !0, B({
        content: "",
        ...x.length > 0 ? { client_tool_results: x } : {},
        hitl_decisions: n,
        ...E()
      });
    } catch {
      const x = F.current;
      if (_.posted && x && R.current === _) {
        x.reconciling || (x.reconciling = !0, Je.current(x));
        return;
      }
      F.current = null, R.current === _ && (R.current = null), A.current = !1, K.current = !1, H(null), y();
    }
  }, [we, B, E, N]), me = j(() => {
    const e = ue.current, t = de;
    let n = [], a;
    if (t((u) => {
      var y;
      n = [], a = (y = u[u.length - 1]) == null ? void 0 : y.id;
      let l = !1;
      const f = u.map((_) => {
        const x = _.message.hitlCards;
        return x != null && x.some((P) => P.status === "pending") ? (l = !0, n.push({ id: _.id, cards: x }), {
          ..._,
          message: {
            ..._.message,
            hitlCards: x.map((P) => P.status === "pending" ? { ...P, status: "abandoned" } : P)
          }
        }) : _;
      });
      return l ? f : u;
    }), e && n.length > 0) {
      const u = n;
      fe.current = {
        conversationId: e,
        afterMessageId: a,
        streamStarted: !1,
        restore: () => {
          t((l) => l.map((f) => {
            const y = u.find((_) => _.id === f.id);
            return y ? {
              ...f,
              message: { ...f.message, hitlCards: y.cards }
            } : f;
          }));
        }
      };
    }
    H(null);
  }, [de]), Tt = j((e, t, n) => {
    if (q || A.current)
      return;
    let a;
    if (!N(e, (f) => {
      const y = f.message.hitlCards, _ = y == null ? void 0 : y.find((L) => L.tool_call_id === t);
      if (!y || !_ || _.status !== "pending")
        return {};
      const x = y.map((L) => L.tool_call_id === t ? { ...L, selected_option_id: n } : L), P = x.filter((L) => L.status === "pending");
      return P.length > 0 && P.every((L) => L.selected_option_id) && (a = {
        calls: f.message.pendingClientToolCalls,
        decisions: P.map((L) => ({
          tool_call_id: L.tool_call_id,
          option_id: L.selected_option_id
        }))
      }), {
        message: { ...f.message, hitlCards: x }
      };
    }) || !a)
      return;
    const l = { messageId: e, toolCallId: t, optionId: n };
    H(l), Xe(e, a.calls, a.decisions, l);
  }, [q, N, Xe]);
  k(() => {
    const e = R.current;
    e && !e.streamRequested && $e();
    const t = F.current;
    if (t && h === t.conversationId && !t.streamStarted) {
      A.current = !0, H(t.submit);
      return;
    }
    (!t || t.conversationId !== h) && (A.current = !1), H(null);
  }, [h, $e]), k(() => {
    const e = R.current;
    if (ce) {
      e && (e.streamRequested = !0), (e || A.current) && (K.current = !0);
      return;
    }
    K.current && (K.current = !1, A.current = !1);
  }, [ce]);
  const Ye = j((e) => {
    e.streamStarted = !0, N(e.messageId, (t) => {
      var u;
      const n = (u = t.message.hitlCards) == null ? void 0 : u.map((l) => e.decisionIDs.includes(l.tool_call_id) && l.status === "pending" ? { ...l, status: "decided" } : l), a = he ? pt(n, e.decisionIDs) : [];
      return {
        message: {
          ...t.message,
          hitlCards: n,
          ...a.length ? { toolCalls: Te(t.message.toolCalls, a) } : {}
        }
      };
    }), Ie(e.conversationId), F.current = null, R.current = null, A.current = !1, K.current = !1, H(null);
  }, [Ie, N]), Qe = j(() => {
    F.current = null, R.current = null, A.current = !1, K.current = !1, H(null);
  }, []), ze = j(async (e) => {
    let t = null;
    try {
      const n = await V.ai.getChatSession({ sessionId: e.conversationId });
      t = /* @__PURE__ */ new Map();
      for (const a of n.messages ?? [])
        for (const u of mt(a.metadata) ?? [])
          t.set(u.tool_call_id, u);
    } catch {
      t = null;
    }
    if (ue.current !== e.conversationId || F.current !== e) {
      e.reconciling = !1;
      return;
    }
    N(e.messageId, (n) => {
      var l;
      const a = (l = n.message.hitlCards) == null ? void 0 : l.map((f) => {
        if (!e.decisionIDs.includes(f.tool_call_id) || f.status === "abandoned")
          return f;
        const y = t == null ? void 0 : t.get(f.tool_call_id);
        return (y == null ? void 0 : y.status) === "pending" ? { ...y, status: "pending", selected_option_id: "" } : y || { ...f, status: "decided" };
      }), u = he ? pt(a, e.decisionIDs) : [];
      return {
        message: {
          ...n.message,
          hitlCards: a,
          ...u.length ? { toolCalls: Te(n.message.toolCalls, u) } : {}
        }
      };
    }), Qe();
  }, [Qe, N]);
  Je.current = (e) => {
    ze(e);
  }, k(() => {
    const e = F.current;
    if (!e || !(b != null && b.length) || h !== e.conversationId)
      return;
    const t = b.findIndex((a) => a.id === e.messageId);
    if (t < 0)
      return;
    const n = [...b.slice(t + 1)].reverse().find((a) => a.message.role === "assistant");
    if (n) {
      if (n.status === "updating" || e.streamStarted || n.status === "success") {
        Ye(e);
        return;
      }
      n.status === "loading" || n.status === "local" || e.reconciling || (e.reconciling = !0, ze(e));
    }
  }, [b, h, Ye, ze]), k(() => {
    const e = fe.current;
    if (!e || !(b != null && b.length) || h !== e.conversationId || e.afterMessageId !== void 0 && !b.some((a) => a.id === e.afterMessageId))
      return;
    const t = e.afterMessageId === void 0 ? -1 : b.findIndex((a) => a.id === e.afterMessageId), n = [...b.slice(t + 1)].reverse().find((a) => a.message.role === "assistant");
    if (n && !((n.status === "loading" || n.status === "local") && !e.streamStarted)) {
      if (n.status === "updating" || n.status === "success" || e.streamStarted) {
        fe.current = null, Ie(e.conversationId);
        return;
      }
      fe.current = null, e.restore();
    }
  }, [b, h, Ie]), k(() => {
    const e = D.current;
    if (!e || e.waitSession || !(b != null && b.length) || e.conversationId && h !== e.conversationId)
      return;
    const t = e.afterLocalMessageId === void 0 ? -1 : b.findIndex((f) => f.id === e.afterLocalMessageId), n = b.slice(t + 1), a = [...n].reverse().find((f) => f.message.role === "user" && f.status === "local"), u = [...n].reverse().find((f) => f.message.role === "assistant");
    if (!u || (u.status === "loading" || u.status === "local") && !e.streamStarted)
      return;
    if (u.status === "updating" || u.status === "success" || e.streamStarted) {
      gt(e.draft), D.current = null;
      return;
    }
    if (u.status !== "error" && !e.earlyError)
      return;
    const l = e.earlyError || (typeof u.message.error == "string" ? u.message.error : "") || u.message.content;
    l && ee.error(l), te(e.draft), de((f) => {
      const y = /* @__PURE__ */ new Set();
      return a && y.add(a.id), y.add(u.id), f.filter((_) => !y.has(_.id));
    }), D.current = null;
  }, [b, h, ee, de]), k(() => {
    var a;
    if (ce || !(b != null && b.length) || !h)
      return;
    const e = b[b.length - 1], t = (a = e == null ? void 0 : e.message) == null ? void 0 : a.pendingClientToolCalls;
    if (!(t != null && t.length))
      return;
    const n = Rt.current;
    if (n.get(h) !== t) {
      if (n.set(h, t), yt(e.message.hitlCards)) {
        t.every((u) => u.hitlFromHistory) || we(h, t);
        return;
      }
      We(t);
    }
  }, [ce, b, h, we, We]);
  const { run: At, loading: Lt } = X(async (e) => await V.ai.getChatSession({ sessionId: e }), {
    manual: !0,
    onError: () => {
      ee.error(g("chat.fetchConversationFailed", { defaultValue: "Failed to fetch conversation" }));
    },
    onSuccess: (e) => {
      var u;
      if (b && b.length > 0 && (b[b.length - 1].status === "loading" || b.length > e.messages.length))
        return;
      const t = [];
      let n = { id: "", message: { content: "", role: "assistant" }, status: "success" };
      const a = () => {
        var y;
        const l = Ae(n.message.hitlCards), f = n.message.toolCalls ?? [];
        n.message.content.length === 0 && !l.length && f.length === 0 || t.push({
          id: n.id,
          message: {
            content: n.message.content,
            role: n.message.role,
            ...f.length ? { toolCalls: f } : {},
            ...l.length ? { hitlCards: l } : {},
            ...l.length && ((y = n.message.pendingClientToolCalls) != null && y.length) ? { pendingClientToolCalls: n.message.pendingClientToolCalls } : {}
          },
          status: n.status
        });
      };
      for (const l of e.messages)
        switch (l.role) {
          case "assistant":
            n.status = l.status === "completed" && n.status === "success" ? "success" : "error", n.message.role = "assistant", n.id !== l.id && l.content && (n.message.content = l.content), n.id = l.id;
            {
              const f = mt(l.metadata), y = he ? kn(l.tool_calls, f) : [];
              if (y.length && (n.message.toolCalls = Te(n.message.toolCalls, y)), f != null && f.length) {
                n.message.hitlCards = [...n.message.hitlCards ?? [], ...f];
                const _ = In(l.tool_calls, f);
                _ != null && _.length && (n.message.pendingClientToolCalls = [
                  ...n.message.pendingClientToolCalls ?? [],
                  ..._
                ]);
              }
            }
            break;
          case "user":
            (n.message.content.length > 0 || Ae(n.message.hitlCards).length || (((u = n.message.toolCalls) == null ? void 0 : u.length) ?? 0) > 0) && (a(), n = { id: "", message: { content: "", role: "assistant" }, status: "success" });
            {
              const f = pn(l.metadata);
              t.push({
                id: l.id,
                message: {
                  content: l.content,
                  role: l.role,
                  ...f ? { parts: f } : {}
                },
                status: l.status === "completed" ? "success" : "error"
              });
            }
            break;
        }
      a(), de(t);
    }
  }), { run: pe, loading: Be } = X(async (e, t, n = !1, a, u, l) => ({ session: await V.ai.createChatSession({
    title: g("chat.defaultConversationTitle"),
    model_id: "",
    messages: t || [],
    anonymous: n
  }), message: e, domains: a, skill_ids: u, parts: l }), {
    manual: !0,
    onError: () => {
      ee.error(g("chat.createConversationFailed", { defaultValue: "Failed to create conversation" }));
      const e = D.current;
      e != null && e.waitSession && (te(e.draft), D.current = null);
    },
    onSuccess: ({ session: e, message: t, domains: n, skill_ids: a, parts: u }) => {
      e.id && e.model_id && Ue((f) => f[e.id] === e.model_id ? f : { ...f, [e.id]: e.model_id }), xe(G(e), "prepend"), J(e.id);
      const l = D.current;
      l != null && l.waitSession && (l.conversationId = e.id, l.waitSession = !1), (t !== void 0 || u && u.length > 0) && Ge({
        message: t ?? "",
        sessionId: e.id,
        domains: n,
        skill_ids: a,
        parts: u
      });
    }
  }), Ze = j((e, t) => {
    if (q)
      return;
    const n = t == null ? void 0 : t.parts, a = n == null ? void 0 : n.some((f) => f.type === "image" || f.type === "audio" || f.type === "file");
    if (!e && !a && (!n || n.length === 0))
      return;
    const u = E(), l = {
      content: e,
      ephemeral_system_prompts: u.ephemeral_system_prompts,
      client_tools: u.client_tools,
      domains: (t == null ? void 0 : t.domains) ?? u.domains,
      skill_ids: (t == null ? void 0 : t.skillIds) ?? u.skill_ids,
      ...n && n.length > 0 ? { parts: n } : {}
    };
    if (!h) {
      pe(e, void 0, !1, l.domains, l.skill_ids, n);
      return;
    }
    me(), B(l);
  }, [q, E, h, me, B, pe]), Ft = (e) => {
    !e || q || Ze(e);
  };
  k(() => {
    $((C == null ? void 0 : C.map((e) => G(e))) || []);
  }, [C]);
  const { run: Dt } = X(async (e) => await V.ai.deleteChatSession({ sessionId: e }), {
    manual: !0,
    onError(e, [t]) {
      ee.error(g("chat.deleteConversationFailed", { defaultValue: "Failed to delete conversation" }));
      const n = Z(t);
      n && z(t, { ...n, loading: !1 });
    },
    onSuccess(e, [t]) {
      ve(t);
    }
  }), { run: Ht } = X(async (e) => V.ai.generateChatSessionTitle({ sessionId: e }, { title: "" }), {
    manual: !0,
    onSuccess: ({ title: e }, [t]) => {
      const n = Z(t);
      n && z(t, { ...n, title: e, loading: !1 });
    },
    onError: (e, [t]) => {
      ee.error(g("chat.titleGenerationFailed", { defaultValue: "Failed to generate title: {{error}}", error: e.message || e }));
      const n = Z(t);
      n && z(t, { ...n, loading: !1 });
    }
  });
  k(() => {
    if (h && (le == null ? void 0 : le.sessionId) === h) {
      const { message: e, domains: t, skill_ids: n, parts: a } = le;
      setTimeout(() => {
        me();
        const u = E();
        B({
          content: e,
          ephemeral_system_prompts: u.ephemeral_system_prompts,
          client_tools: u.client_tools,
          ...t !== void 0 ? { domains: t } : { domains: u.domains },
          ...n !== void 0 ? { skill_ids: n } : { skill_ids: u.skill_ids },
          ...a && a.length > 0 ? { parts: a } : {}
        });
      }, 1e3), Ge(void 0);
    }
  }, [h, le, E, me, B]), k(() => {
    if (h) {
      const e = Le(h);
      if (e && e.length > 0)
        return;
      At(h);
    }
  }, [h]);
  const et = T(() => {
  });
  et.current = (e, t) => {
    const n = fn(t), a = n.domains !== void 0 ? Re(n.domains) : void 0;
    if (a !== void 0 && te((u) => {
      const l = Oe(u.nodes, a);
      return l === u.nodes ? u : { ...u, nodes: l };
    }), n.newSession === !1 && h) {
      if (q)
        return;
      me(), B({
        content: e,
        ...E(),
        ...a !== void 0 ? { domains: a } : {}
      });
      return;
    }
    pe(e, n.messages, n.anonymous ?? !0, a);
  }, k(() => {
    v && v((e, t) => {
      et.current(e, t);
    });
  }, [v]);
  const Pt = /* @__PURE__ */ m.jsxs("div", { className: S.sider, children: [
    /* @__PURE__ */ m.jsx(
      je,
      {
        onClick: () => {
          pe();
        },
        type: "link",
        className: S.addBtn,
        icon: /* @__PURE__ */ m.jsx(ot, {}),
        loading: Be,
        children: g("chat.newConversation", { defaultValue: "New Conversation" })
      }
    ),
    /* @__PURE__ */ m.jsx(be, { spinning: Q, wrapperClassName: S.conversationsSpin, children: /* @__PURE__ */ m.jsx(
      Jt,
      {
        items: se,
        activeKey: h,
        onActiveChange: async (e) => {
          e && J(e);
        },
        className: S.conversations,
        groupable: !0,
        styles: { item: { padding: "0 8px" } },
        menu: (e) => ({
          items: [
            {
              label: g("chat.regenerateTitle"),
              key: "regenerateTitle",
              icon: /* @__PURE__ */ m.jsx(Kt, {}),
              onClick: () => {
                z(e.key, { ...e, loading: !0 }), Ht(e.key);
              }
            },
            {
              label: w("delete"),
              key: "delete",
              icon: /* @__PURE__ */ m.jsx(Vt, {}),
              danger: !0,
              onClick: () => {
                z(e.key, { ...e, loading: !0 }), Dt(e.key);
              }
            }
          ]
        })
      }
    ) })
  ] }), Ne = T(ae);
  Ne.current = ae;
  const Mt = j(() => {
    te((e) => ({ nodes: gn(e.nodes), attachments: [] }));
  }, []), $t = (e) => {
    var a, u;
    const t = bn(Ne.current.nodes, () => "", (l) => {
      var y, _;
      const f = dt(l);
      if (!f) return "";
      for (const x of e.parts)
        if (x.type === "skill" && x.skill_type === f.type && x.id === f.value)
          return x.name;
      return f.type === "domain" ? f.value : ((_ = (y = W == null ? void 0 : W.data) == null ? void 0 : y.find((x) => x.id === f.value)) == null ? void 0 : _.name) ?? f.value;
    }).trim(), n = e.parts.some((l) => l.type === "image" || l.type === "audio" || l.type === "file");
    !t && !n || q || (gt((a = D.current) == null ? void 0 : a.draft), D.current = {
      conversationId: h || "",
      draft: Tn(Ne.current),
      afterLocalMessageId: (u = b == null ? void 0 : b[b.length - 1]) == null ? void 0 : u.id,
      streamStarted: !1,
      waitSession: !h
    }, Mt(), Ze(t, {
      parts: e.parts,
      skillIds: e.skillIds,
      domains: e.domains
    }));
  }, zt = /* @__PURE__ */ m.jsx(m.Fragment, { children: /* @__PURE__ */ m.jsx(rt, { direction: "vertical", style: { width: "100%", maxWidth: 700, margin: "0 auto" }, children: /* @__PURE__ */ m.jsx(
    hn,
    {
      className: ct(S.sender, "chat-sender"),
      capabilities: It,
      skills: St,
      domains: wt,
      value: ae,
      onChange: te,
      onSend: $t,
      loading: ce || q !== null,
      onCancel: () => {
        const e = R.current;
        if (e && !e.streamRequested) {
          $e();
          return;
        }
        kt();
      }
    }
  ) }) });
  return /* @__PURE__ */ m.jsx(Wt, { children: /* @__PURE__ */ m.jsxs(Pn.Provider, { value: { onReload: jt, setMessage: N }, children: [
    /* @__PURE__ */ m.jsxs(
      "div",
      {
        className: ct(
          S.layoutSelector,
          "ai-chat-layout-selector",
          i === "float-sidebar" && S.layoutSelectorDraggable
        ),
        style: { height: "50px", width: "100%", position: "relative" },
        children: [
          /* @__PURE__ */ m.jsx(
            on.Group,
            {
              style: {
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)"
              },
              options: [
                {
                  label: /* @__PURE__ */ m.jsx(Ee, { title: g("chat.layoutModal", { defaultValue: "Modal" }), children: /* @__PURE__ */ m.jsx("span", { children: /* @__PURE__ */ m.jsx(Et, {}) }) }),
                  value: "classic"
                },
                {
                  label: /* @__PURE__ */ m.jsx(Ee, { title: g("chat.layoutSidebar", { defaultValue: "Sidebar" }), children: /* @__PURE__ */ m.jsx("span", { children: /* @__PURE__ */ m.jsx(qt, {}) }) }),
                  value: "sidebar"
                },
                {
                  label: /* @__PURE__ */ m.jsx(Ee, { title: g("chat.layoutFloat", { defaultValue: "Float" }), children: /* @__PURE__ */ m.jsx("span", { children: /* @__PURE__ */ m.jsx(Ot, {}) }) }),
                  value: "float-sidebar"
                }
              ],
              optionType: "button",
              onChange: (e) => p(e.target.value),
              value: i
            }
          ),
          /* @__PURE__ */ m.jsxs(rt, { style: { float: "right", marginTop: 10 }, children: [
            /* @__PURE__ */ m.jsx(
              je,
              {
                type: "primary",
                onClick: () => {
                  pe();
                },
                loading: Be,
                icon: /* @__PURE__ */ m.jsx(ot, {}),
                style: { display: i === "classic" ? "none" : "block" }
              }
            ),
            /* @__PURE__ */ m.jsx(
              an,
              {
                menu: {
                  items: se.map((e) => ({
                    label: e.label,
                    key: e.key
                  })),
                  onClick: ({ key: e }) => {
                    J(e);
                  }
                },
                placement: "bottomRight",
                children: /* @__PURE__ */ m.jsx(je, { icon: Q ? /* @__PURE__ */ m.jsx(be, { size: "small" }) : /* @__PURE__ */ m.jsx(Ut, {}), style: { display: i === "classic" ? "none" : "block" } })
              }
            ),
            /* @__PURE__ */ m.jsx(je, { type: "text", onClick: () => c(!1), children: /* @__PURE__ */ m.jsx(Gt, {}) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ m.jsxs("div", { className: i === "classic" ? S.classicLayout : S.siderLayout, style: {
      minWidth: i === "classic" ? "500px" : "400px"
    }, children: [
      i === "classic" ? Pt : null,
      /* @__PURE__ */ m.jsxs("div", { className: S.chat, children: [
        /* @__PURE__ */ m.jsx(
          Mn,
          {
            bubble: r,
            messages: b,
            loading: Lt || Be,
            layout: i,
            onSendMessage: Ft,
            hitlSubmitting: q,
            onHITLSelect: Tt,
            showToolCalls: O
          }
        ),
        zt
      ] })
    ] })
  ] }) });
};
export {
  es as AIChat,
  es as default
};
