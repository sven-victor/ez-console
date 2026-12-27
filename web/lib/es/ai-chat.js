var zt = Object.defineProperty;
var Bt = (r, s, d) => s in r ? zt(r, s, { enumerable: !0, configurable: !0, writable: !0, value: d }) : r[s] = d;
var Se = (r, s, d) => Bt(r, typeof s != "symbol" ? s + "" : s, d);
import { j as m, l as Et, m as qt, n as Ot } from "./vendor.js";
import { a as K } from "./index.js";
import { PlusOutlined as st, ReloadOutlined as Kt, DeleteOutlined as Vt, HistoryOutlined as Ut, CloseOutlined as Wt } from "@ant-design/icons";
import { Conversations as Xt, XProvider as Jt, Bubble as Gt, Mermaid as Yt, CodeHighlighter as Qt } from "@ant-design/x";
import { useXConversations as Zt, useXChat as en, XRequest as tn, AbstractChatProvider as nn } from "@ant-design/x-sdk";
import { XMarkdown as ot } from "@ant-design/x-markdown";
import { useRequest as G } from "ahooks";
import { App as sn, Button as Ie, Spin as ye, Space as at, Radio as on, Tooltip as Be, Dropdown as an, Flex as rt } from "antd";
import { createStyles as rn, useThemeMode as ln } from "antd-style";
import cn, { useEffect as I, useMemo as V, useState as he, useRef as R, useCallback as k } from "react";
import { useTranslation as it } from "react-i18next";
import Ee from "dayjs";
import { d as dn, b as un, n as fn } from "./contexts.js";
import lt from "classnames";
import { N as qe, Q as mn, V as ct, X as gn, Y as pn, Z as hn, _ as bn, $ as yn, a0 as dt, a1 as ut, a2 as _n, a3 as xn, a4 as vn } from "./components.js";
import { o as Cn, a as wn } from "./highlighter.js";
const ht = rn(({ token: r, css: s }) => ({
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
      max-width: 100%;
      min-width: 0;
      height: 70vh;
      display: flex;
      overflow: hidden;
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
      flex: 1 1 auto;
      width: auto;
      min-width: 0;
      overflow: hidden;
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
      min-width: 0;
      overflow: auto;
      .ant-spin-nested-loading{
        height: 100%;
        .ant-spin-container{
          height: 100%;
        }
      }
      .ant-bubble-list{
        .ant-bubble {
          max-width: 100%;
        }
        .ant-bubble-body,
        .ant-bubble-content {
          max-width: 100%;
          min-width: 0;
        }
        .ant-bubble-content {
          overflow-x: auto;
        }
        .ant-bubble-content .x-markdown,
        .ant-bubble-content .ant-codeHighlighter,
        .ant-bubble-content .ant-mermaid,
        .ant-bubble-content pre {
          max-width: 100%;
          min-width: 0;
        }
        .ant-bubble-content .ant-codeHighlighter-code,
        .ant-bubble-content pre,
        .ant-bubble-content .ant-codeHighlighter pre {
          overflow-x: auto;
        }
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
function Sn(r) {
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
function ft(r) {
  const s = r;
  if (s == null || typeof s != "object")
    return;
  const d = s.hitl_cards;
  if (!Array.isArray(d))
    return;
  const o = [];
  for (const i of d) {
    const c = Sn(i);
    c && o.push(c);
  }
  return o.length > 0 ? o : void 0;
}
function bt(r) {
  return !!(r != null && r.some((s) => s.status === "pending"));
}
function Re(r) {
  return (r ?? []).filter((s) => s.status === "pending");
}
function In(r, s) {
  var i;
  if (!bt(s))
    return;
  const d = new Set(s.map((c) => c.tool_call_id)), o = [];
  for (const c of r ?? []) {
    const g = (i = c == null ? void 0 : c.function) == null ? void 0 : i.name;
    !(c != null && c.id) || !g || !g.startsWith("ui_") || g === "ui_choose" || d.has(c.id) || o.push({
      id: c.id,
      name: g,
      arguments: typeof c.function.arguments == "string" ? c.function.arguments : "",
      hitlFromHistory: !0
    });
  }
  return o.length > 0 ? o : void 0;
}
function yt(r) {
  return !!r && (r === "ui_choose" || r.startsWith("ui_"));
}
function _t(r) {
  return !!r && r.kind === "approval" && r.status === "decided" && r.selected_option_id === "approve";
}
function mt(r, s) {
  const d = new Set(s), o = [];
  for (const i of r ?? [])
    !d.has(i.tool_call_id) || !_t(i) || !i.tool_name || o.push({
      id: i.tool_call_id,
      name: i.tool_name,
      arguments: i.arguments || "",
      status: "completed"
    });
  return o;
}
function kn(r, s) {
  var i, c;
  const d = new Map((s ?? []).map((g) => [g.tool_call_id, g])), o = [];
  for (const g of r ?? []) {
    const S = (i = g == null ? void 0 : g.function) == null ? void 0 : i.name;
    if (!(g != null && g.id) || !S || yt(S))
      continue;
    const U = d.get(g.id);
    U && !_t(U) || o.push({
      id: g.id,
      name: S,
      arguments: typeof ((c = g.function) == null ? void 0 : c.arguments) == "string" ? g.function.arguments : "",
      status: "completed",
      title: g.title || void 0
    });
  }
  return o;
}
function jn(r) {
  var d, o;
  const s = [];
  for (const i of r ?? []) {
    const c = (d = i == null ? void 0 : i.function) == null ? void 0 : d.name;
    if (!(i != null && i.id) || !c || yt(c))
      continue;
    const g = i.status === "pending" || i.status === "running" || i.status === "failed" || i.status === "completed" ? i.status : "running";
    s.push({
      id: i.id,
      name: c,
      arguments: typeof ((o = i.function) == null ? void 0 : o.arguments) == "string" ? i.function.arguments : "",
      status: g,
      title: i.title || void 0
    });
  }
  return s;
}
function je(r, s) {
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
let be = !1;
const xt = {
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
class vt extends Error {
  constructor(d, o, i) {
    super(d);
    Se(this, "buffer");
    Se(this, "code");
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
    Se(this, "conversationKey", "");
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
    c === "updating" && xt.onChunk(this.conversationKey);
    let g;
    try {
      g = JSON.parse(i.data);
    } catch {
      return {
        ...o,
        content: (o == null ? void 0 : o.content) || "",
        role: "assistant",
        status: c
      };
    }
    const S = g.message_id === (o == null ? void 0 : o.messageId) ? `${(o == null ? void 0 : o.content) || ""}${g.content || ""}` : g.content || "";
    switch (g.event_type) {
      case "tool_call":
        return {
          ...o,
          content: S,
          role: "assistant",
          messageId: g.message_id,
          toolCalls: be ? je(o == null ? void 0 : o.toolCalls, jn(g.tool_calls)) : o == null ? void 0 : o.toolCalls,
          status: c
        };
      case "content":
        return {
          ...o,
          content: S,
          role: "assistant",
          messageId: g.message_id,
          status: c
        };
      case "error":
        return {
          ...o,
          content: S,
          role: "assistant",
          error: g.content,
          messageId: g.message_id,
          status: c
        };
      case "client_tool_pending":
        return {
          ...o,
          content: S || "",
          role: "assistant",
          pendingClientToolCalls: g.client_tool_calls,
          messageId: g.message_id,
          status: c
        };
      case "hitl_pending":
        return {
          ...o,
          content: S || "",
          role: "assistant",
          pendingClientToolCalls: g.client_tool_calls,
          hitlCards: g.hitl_cards,
          toolCalls: Rn(o == null ? void 0 : o.toolCalls, g.hitl_cards),
          messageId: g.message_id,
          status: c
        };
      default:
        return {
          ...o,
          content: S || (o == null ? void 0 : o.content) || "",
          role: "assistant",
          messageId: g.message_id || (o == null ? void 0 : o.messageId),
          status: c
        };
    }
  }
}
const pt = /* @__PURE__ */ new Map(), Hn = (r) => {
  let s = pt.get(r);
  return s || (s = new Fn({
    request: tn(
      `/api/ai/chat/sessions/${r}`,
      {
        manual: !0,
        middlewares: {
          onRequest: async (d, o) => {
            const i = localStorage.getItem("orgID"), { sessionId: c } = o.params ?? {}, g = {
              ...o.headers,
              "Accept-Language": localStorage.getItem("i18nextLng") || "en-US",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              ...i ? { "X-Scope-OrgID": i } : {}
            };
            return [c ? `/api/ai/chat/sessions/${c}` : d, { ...o, headers: g }];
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
            throw i === "E4001" ? new vt(o, [], i) : new Error(o);
          }
        }
      }
    )
  }), pt.set(r, s)), s.conversationKey = r, s;
}, Dn = (r) => {
  var g;
  const { className: s, children: d } = r, o = ((g = s == null ? void 0 : s.match(/language-(\w+)/)) == null ? void 0 : g[1]) || "", { isDarkMode: i } = ln(), c = i ? Cn : wn;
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
function ke(r) {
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
  onSendMessage: o,
  hitlSubmitting: i,
  onHITLSelect: c,
  showToolCalls: g = !1
}) => {
  const { styles: S } = ht(), [U, Te] = he({}), w = V(() => {
    const y = { code: Dn, img: yn };
    if (!r.components) return y;
    const v = { ...y };
    for (const F in r.components) {
      const C = r.components[F];
      if (typeof C == "string") {
        v[F] = C;
        continue;
      }
      v[F] = (M) => /* @__PURE__ */ m.jsx(
        C,
        {
          ...M,
          onSendMessage: o
        }
      );
    }
    return v;
  }, [o, r.components]), {
    contentRender: se = (y, v, F, C) => v.role === "user" && ut(C == null ? void 0 : C.parts) ? /* @__PURE__ */ m.jsx(_n, { parts: C.parts, components: w }) : y ? /* @__PURE__ */ m.jsx(
      ot,
      {
        paragraphTag: "div",
        content: y,
        components: w,
        dompurifyConfig: dt,
        ...v.role === "user" ? { config: { breaks: !0 } } : {}
      }
    ) : null,
    footerRender: W = ({ message: y }) => {
      if (y.error)
        return /* @__PURE__ */ m.jsx("div", { children: /* @__PURE__ */ m.jsx(ot, { content: y.error, components: w, dompurifyConfig: dt }) });
    }
  } = r, Y = V(() => (s || []).map((y) => {
    const v = Re(y.message.hitlCards);
    return {
      ...y.message,
      key: y.id,
      // Stretch the bubble so live SSE cards match history width. Hide an empty content shell.
      ...v.length ? {
        variant: "borderless",
        styles: {
          ...y.message.content ? {} : { content: { display: "none" } },
          body: { width: "100%", maxWidth: "100%" },
          footer: { width: "100%" }
        }
      } : {},
      contentRender: (F, C) => se(F, { ...C, role: y.message.role }, o, y.message),
      footer: (F, C) => {
        const M = W == null ? void 0 : W(y, C, o), Q = g && y.message.role === "assistant" ? y.message.toolCalls ?? [] : [], Z = y.message.content || "", oe = y.status === "loading" || y.status === "updating", p = Z || Q.length > 0 ? /* @__PURE__ */ m.jsx(
          xn,
          {
            text: Z,
            tools: Q,
            live: oe,
            align: y.message.role === "user" ? "end" : "start"
          },
          oe ? "live" : "settled"
        ) : null;
        if (!v.length)
          return !p && !M ? void 0 : /* @__PURE__ */ m.jsxs(rt, { vertical: !0, gap: 8, style: { width: Q.length > 0 ? "100%" : void 0 }, children: [
            p,
            M
          ] });
        const ee = (i == null ? void 0 : i.messageId) === y.id;
        return /* @__PURE__ */ m.jsxs(rt, { className: "hitl-card-stack", vertical: !0, gap: 8, style: { width: "100%" }, children: [
          p,
          M || null,
          v.map(($) => {
            const _e = `${y.id}:${$.tool_call_id}`, X = U[_e] || $.selected_option_id;
            return /* @__PURE__ */ m.jsx(
              vn,
              {
                card: X && X !== $.selected_option_id ? { ...$, selected_option_id: X } : $,
                submitting: ee,
                onSelect: ee ? void 0 : (q) => {
                  Te((Ae) => ({ ...Ae, [_e]: q })), c == null || c(y.id, $.tool_call_id, q);
                }
              },
              $.tool_call_id
            );
          })
        ] });
      }
    };
  }).filter((y) => {
    var v;
    return y.content || ut(y.parts) || Re(y.hitlCards).length || g && (((v = y.toolCalls) == null ? void 0 : v.length) ?? 0) > 0;
  }), [s, se, W, o, i, c, U, g]);
  return /* @__PURE__ */ m.jsx("div", { className: S.chatList, children: /* @__PURE__ */ m.jsx(ye, { spinning: d, children: /* @__PURE__ */ m.jsx(
    Gt.List,
    {
      items: Y,
      style: {
        height: "100%",
        paddingInline: "16px"
      },
      roles: {
        assistant: {
          placement: "start",
          loadingRender: () => /* @__PURE__ */ m.jsx(ye, { size: "small" })
        },
        user: {
          placement: "end"
        }
      },
      role: {
        assistant: {
          placement: "start",
          loadingRender: () => /* @__PURE__ */ m.jsx(ye, { size: "small" })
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
  var et, tt, nt;
  const {
    layout: i,
    setVisible: c,
    setLayout: g,
    onCallAI: S,
    activeConversationKey: U,
    setActiveConversationKey: Te,
    conversations: w,
    fetchConversationsLoading: se,
    getEphemeralSystemPrompts: W,
    getClientTools: Y,
    registerGlobalAI: y
  } = dn(), { t: v } = it("ai"), { t: F } = it("common"), { styles: C } = ht(), { siteConfig: M } = un(), Q = (M == null ? void 0 : M.show_tool_calls) ?? !1;
  be = Q;
  const Z = (e) => ({
    key: e.id,
    label: e.title,
    group: Ee(e.start_time).isSame(Ee(), "day") ? v("chat.today") : Ee(e.start_time).format("YYYY-MM-DD")
  }), {
    conversations: oe,
    activeConversationKey: p,
    setActiveConversationKey: ee,
    addConversation: $,
    setConversations: _e,
    getConversation: X,
    setConversation: q,
    removeConversation: Ae,
    getMessages: Ct
  } = Zt({
    defaultActiveConversationKey: U,
    defaultConversations: (w == null ? void 0 : w.map((e) => Z(e))) || []
  });
  I(() => {
    Te(p);
  }, [p]);
  const { message: te } = sn.useApp(), Le = (o == null ? void 0 : o.join("\0")) ?? "", ae = V(
    () => ke(Le ? Le.split("\0") : []),
    [Le]
  ), Fe = (s == null ? void 0 : s.join("\0")) ?? "", He = V(
    () => ke(Fe ? Fe.split("\0") : []),
    [Fe]
  );
  I(() => {
    if (!(He.length === 0 && !(d != null && d.length)))
      return y({
        ephemeralSystemPrompts: He,
        tools: d
      });
  }, [He, d, y]);
  const [re, ne] = he(() => ({
    nodes: qe([{ type: "text", id: mn(), text: "" }], ae),
    attachments: []
  }));
  I(() => {
    ne((e) => {
      const t = qe(e.nodes, ae);
      return t === e.nodes ? e : { ...e, nodes: t };
    });
  }, [ae]);
  const ie = V(() => {
    const e = [];
    for (const t of re.nodes) {
      if (t.type !== "skill") continue;
      const n = ct(t.id);
      n && e.push({ type: n.type, value: n.value });
    }
    return e;
  }, [re.nodes]), { data: Oe } = G(() => K.system.listSkillDomains()), { data: J } = G(
    () => K.system.listSkills({ current: 1, page_size: 500 })
  ), wt = V(
    () => ((J == null ? void 0 : J.data) ?? []).map((e) => ({ id: e.id, name: e.name })),
    [J]
  ), St = V(() => {
    const e = /* @__PURE__ */ new Set();
    for (const t of Oe ?? [])
      t && e.add(t);
    for (const t of ae) e.add(t);
    for (const t of ie)
      t.type === "domain" && t.value && e.add(t.value);
    return [...e];
  }, [Oe, ae, ie]), [Ke, Ve] = he({});
  I(() => {
    w != null && w.length && Ve((e) => {
      let t = !1;
      const n = { ...e };
      for (const a of w)
        !a.id || !a.model_id || n[a.id] === a.model_id || (n[a.id] = a.model_id, t = !0);
      return t ? n : e;
    });
  }, [w]);
  const xe = V(() => {
    var e;
    return p ? Ke[p] ?? ((e = w == null ? void 0 : w.find((t) => t.id === p)) == null ? void 0 : e.model_id) ?? "" : "";
  }, [p, Ke, w]), { data: le } = G(
    () => K.ai.getAiModel({ id: xe }),
    { ready: xe !== "", refreshDeps: [xe] }
  ), It = le && le.id === xe ? {
    image_in: ((et = le.capabilities) == null ? void 0 : et.image_in) === !0,
    audio_in: ((tt = le.capabilities) == null ? void 0 : tt.audio_in) === !0,
    document_in: ((nt = le.capabilities) == null ? void 0 : nt.document_in) === !0
  } : { image_in: !1, audio_in: !1, document_in: !1 }, [ce, Ue] = he(), H = R(null), { onRequest: N, messages: h, isRequesting: de, abort: kt, onReload: jt, setMessages: ue, setMessage: z } = en({
    provider: Hn(p),
    // every conversation has its own provider
    conversationKey: p,
    defaultMessages: [],
    requestPlaceholder: () => ({
      content: F("loading"),
      role: "assistant"
    }),
    requestFallback: (e, { error: t }) => {
      if (Ln(t))
        return {
          content: "",
          role: "assistant"
        };
      if (t instanceof vt) {
        const n = H.current;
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
  }), B = k(() => {
    const e = {
      domains: ie.filter((a) => a.type === "domain").map((a) => a.value),
      skill_ids: ie.filter((a) => a.type === "skill").map((a) => a.value)
    }, t = ke(W());
    t.length > 0 && (e.ephemeral_system_prompts = t);
    const n = Y();
    return n.length > 0 && (e.client_tools = n.map((a) => ({
      name: a.name,
      description: a.description,
      parameters: a.parameters
    }))), e;
  }, [ie, W, Y]), Rt = R(/* @__PURE__ */ new Map()), De = R(/* @__PURE__ */ new Map()), fe = R(p);
  fe.current = p;
  const T = R(!1), O = R(!1), Pe = R(0), j = R(null), L = R(null), We = R(() => {
  }), me = R(null), [E, D] = he(null);
  xt.onChunk = (e) => {
    const t = L.current;
    t && t.conversationId === e && (t.streamStarted = !0);
    const n = me.current;
    n && n.conversationId === e && (n.streamStarted = !0);
    const a = H.current;
    a && a.conversationId === e && (a.streamStarted = !0);
  };
  const ve = k(async (e) => {
    const t = [], n = Y();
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
  }, [Y]), Ce = k((e, t) => {
    const n = De.current.get(e);
    if (n && n.calls === t)
      return n.promise;
    const a = ve(t);
    return De.current.set(e, { calls: t, promise: a }), a;
  }, [ve]), we = k((e) => {
    e && De.current.delete(e);
  }, []), Xe = k(async (e) => {
    if (e.filter((a) => a.name !== "ui_choose").length === 0)
      return;
    const n = await ve(e);
    N({
      content: "",
      client_tool_results: n,
      ...B()
    });
  }, [ve, N, B]), Me = k(() => {
    const e = j.current;
    !e || e.streamRequested || e.posted || (Pe.current += 1, j.current = null, T.current = !1, O.current = !1, L.current = null, D(null), e.revert());
  }, []), Je = k(async (e, t, n, a) => {
    if (T.current)
      return;
    const u = ++Pe.current, l = fe.current;
    if (!l) {
      D(null);
      return;
    }
    const f = n.map((x) => x.tool_call_id), b = () => An(z, e, f), _ = { generation: u, streamRequested: !1, posted: !1, revert: b };
    j.current = _, T.current = !0;
    try {
      let x = [];
      if (t != null && t.length && (x = await Ce(l, t)), Pe.current !== u || fe.current !== l) {
        j.current === _ && (j.current = null, T.current = !1, O.current = !1, L.current = null, D(null), b());
        return;
      }
      L.current = {
        conversationId: l,
        messageId: e,
        decisionIDs: f,
        streamStarted: !1,
        reconciling: !1,
        submit: a
      }, _.posted = !0, N({
        content: "",
        ...x.length > 0 ? { client_tool_results: x } : {},
        hitl_decisions: n,
        ...B()
      });
    } catch {
      const x = L.current;
      if (_.posted && x && j.current === _) {
        x.reconciling || (x.reconciling = !0, We.current(x));
        return;
      }
      L.current = null, j.current === _ && (j.current = null), T.current = !1, O.current = !1, D(null), b();
    }
  }, [Ce, N, B, z]), ge = k(() => {
    const e = fe.current, t = ue;
    let n = [], a;
    if (t((u) => {
      var b;
      n = [], a = (b = u[u.length - 1]) == null ? void 0 : b.id;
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
      me.current = {
        conversationId: e,
        afterMessageId: a,
        streamStarted: !1,
        restore: () => {
          t((l) => l.map((f) => {
            const b = u.find((_) => _.id === f.id);
            return b ? {
              ...f,
              message: { ...f.message, hitlCards: b.cards }
            } : f;
          }));
        }
      };
    }
    D(null);
  }, [ue]), Tt = k((e, t, n) => {
    if (E || T.current)
      return;
    let a;
    if (!z(e, (f) => {
      const b = f.message.hitlCards, _ = b == null ? void 0 : b.find((A) => A.tool_call_id === t);
      if (!b || !_ || _.status !== "pending")
        return {};
      const x = b.map((A) => A.tool_call_id === t ? { ...A, selected_option_id: n } : A), P = x.filter((A) => A.status === "pending");
      return P.length > 0 && P.every((A) => A.selected_option_id) && (a = {
        calls: f.message.pendingClientToolCalls,
        decisions: P.map((A) => ({
          tool_call_id: A.tool_call_id,
          option_id: A.selected_option_id
        }))
      }), {
        message: { ...f.message, hitlCards: x }
      };
    }) || !a)
      return;
    const l = { messageId: e, toolCallId: t, optionId: n };
    D(l), Je(e, a.calls, a.decisions, l);
  }, [E, z, Je]);
  I(() => {
    const e = j.current;
    e && !e.streamRequested && Me();
    const t = L.current;
    if (t && p === t.conversationId && !t.streamStarted) {
      T.current = !0, D(t.submit);
      return;
    }
    (!t || t.conversationId !== p) && (T.current = !1), D(null);
  }, [p, Me]), I(() => {
    const e = j.current;
    if (de) {
      e && (e.streamRequested = !0), (e || T.current) && (O.current = !0);
      return;
    }
    O.current && (O.current = !1, T.current = !1);
  }, [de]);
  const Ge = k((e) => {
    e.streamStarted = !0, z(e.messageId, (t) => {
      var u;
      const n = (u = t.message.hitlCards) == null ? void 0 : u.map((l) => e.decisionIDs.includes(l.tool_call_id) && l.status === "pending" ? { ...l, status: "decided" } : l), a = be ? mt(n, e.decisionIDs) : [];
      return {
        message: {
          ...t.message,
          hitlCards: n,
          ...a.length ? { toolCalls: je(t.message.toolCalls, a) } : {}
        }
      };
    }), we(e.conversationId), L.current = null, j.current = null, T.current = !1, O.current = !1, D(null);
  }, [we, z]), Ye = k(() => {
    L.current = null, j.current = null, T.current = !1, O.current = !1, D(null);
  }, []), $e = k(async (e) => {
    let t = null;
    try {
      const n = await K.ai.getChatSession({ sessionId: e.conversationId });
      t = /* @__PURE__ */ new Map();
      for (const a of n.messages ?? [])
        for (const u of ft(a.metadata) ?? [])
          t.set(u.tool_call_id, u);
    } catch {
      t = null;
    }
    if (fe.current !== e.conversationId || L.current !== e) {
      e.reconciling = !1;
      return;
    }
    z(e.messageId, (n) => {
      var l;
      const a = (l = n.message.hitlCards) == null ? void 0 : l.map((f) => {
        if (!e.decisionIDs.includes(f.tool_call_id) || f.status === "abandoned")
          return f;
        const b = t == null ? void 0 : t.get(f.tool_call_id);
        return (b == null ? void 0 : b.status) === "pending" ? { ...b, status: "pending", selected_option_id: "" } : b || { ...f, status: "decided" };
      }), u = be ? mt(a, e.decisionIDs) : [];
      return {
        message: {
          ...n.message,
          hitlCards: a,
          ...u.length ? { toolCalls: je(n.message.toolCalls, u) } : {}
        }
      };
    }), Ye();
  }, [Ye, z]);
  We.current = (e) => {
    $e(e);
  }, I(() => {
    const e = L.current;
    if (!e || !(h != null && h.length) || p !== e.conversationId)
      return;
    const t = h.findIndex((a) => a.id === e.messageId);
    if (t < 0)
      return;
    const n = [...h.slice(t + 1)].reverse().find((a) => a.message.role === "assistant");
    if (n) {
      if (n.status === "updating" || e.streamStarted || n.status === "success") {
        Ge(e);
        return;
      }
      n.status === "loading" || n.status === "local" || e.reconciling || (e.reconciling = !0, $e(e));
    }
  }, [h, p, Ge, $e]), I(() => {
    const e = me.current;
    if (!e || !(h != null && h.length) || p !== e.conversationId || e.afterMessageId !== void 0 && !h.some((a) => a.id === e.afterMessageId))
      return;
    const t = e.afterMessageId === void 0 ? -1 : h.findIndex((a) => a.id === e.afterMessageId), n = [...h.slice(t + 1)].reverse().find((a) => a.message.role === "assistant");
    if (n && !((n.status === "loading" || n.status === "local") && !e.streamStarted)) {
      if (n.status === "updating" || n.status === "success" || e.streamStarted) {
        me.current = null, we(e.conversationId);
        return;
      }
      me.current = null, e.restore();
    }
  }, [h, p, we]), I(() => {
    const e = H.current;
    if (!e || e.waitSession || !(h != null && h.length) || e.conversationId && p !== e.conversationId)
      return;
    const t = e.afterLocalMessageId === void 0 ? -1 : h.findIndex((f) => f.id === e.afterLocalMessageId), n = h.slice(t + 1), a = [...n].reverse().find((f) => f.message.role === "user" && f.status === "local"), u = [...n].reverse().find((f) => f.message.role === "assistant");
    if (!u || (u.status === "loading" || u.status === "local") && !e.streamStarted)
      return;
    if (u.status === "updating" || u.status === "success" || e.streamStarted) {
      gt(e.draft), H.current = null;
      return;
    }
    if (u.status !== "error" && !e.earlyError)
      return;
    const l = e.earlyError || (typeof u.message.error == "string" ? u.message.error : "") || u.message.content;
    l && te.error(l), ne(e.draft), ue((f) => {
      const b = /* @__PURE__ */ new Set();
      return a && b.add(a.id), b.add(u.id), f.filter((_) => !b.has(_.id));
    }), H.current = null;
  }, [h, p, te, ue]), I(() => {
    var a;
    if (de || !(h != null && h.length) || !p)
      return;
    const e = h[h.length - 1], t = (a = e == null ? void 0 : e.message) == null ? void 0 : a.pendingClientToolCalls;
    if (!(t != null && t.length))
      return;
    const n = Rt.current;
    if (n.get(p) !== t) {
      if (n.set(p, t), bt(e.message.hitlCards)) {
        t.every((u) => u.hitlFromHistory) || Ce(p, t);
        return;
      }
      Xe(t);
    }
  }, [de, h, p, Ce, Xe]);
  const { run: At, loading: Lt } = G(async (e) => await K.ai.getChatSession({ sessionId: e }), {
    manual: !0,
    onError: () => {
      te.error(v("chat.fetchConversationFailed", { defaultValue: "Failed to fetch conversation" }));
    },
    onSuccess: (e) => {
      var u;
      if (h && h.length > 0 && (h[h.length - 1].status === "loading" || h.length > e.messages.length))
        return;
      const t = [];
      let n = { id: "", message: { content: "", role: "assistant" }, status: "success" };
      const a = () => {
        var b;
        const l = Re(n.message.hitlCards), f = n.message.toolCalls ?? [];
        n.message.content.length === 0 && !l.length && f.length === 0 || t.push({
          id: n.id,
          message: {
            content: n.message.content,
            role: n.message.role,
            ...f.length ? { toolCalls: f } : {},
            ...l.length ? { hitlCards: l } : {},
            ...l.length && ((b = n.message.pendingClientToolCalls) != null && b.length) ? { pendingClientToolCalls: n.message.pendingClientToolCalls } : {}
          },
          status: n.status
        });
      };
      for (const l of e.messages)
        switch (l.role) {
          case "assistant":
            n.status = l.status === "completed" && n.status === "success" ? "success" : "error", n.message.role = "assistant", n.id !== l.id && l.content && (n.message.content = l.content), n.id = l.id;
            {
              const f = ft(l.metadata), b = be ? kn(l.tool_calls, f) : [];
              if (b.length && (n.message.toolCalls = je(n.message.toolCalls, b)), f != null && f.length) {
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
            (n.message.content.length > 0 || Re(n.message.hitlCards).length || (((u = n.message.toolCalls) == null ? void 0 : u.length) ?? 0) > 0) && (a(), n = { id: "", message: { content: "", role: "assistant" }, status: "success" });
            {
              const f = gn(l.metadata);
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
      a(), ue(t);
    }
  }), { run: pe, loading: Ne } = G(async (e, t, n = !1, a, u, l) => ({ session: await K.ai.createChatSession({
    title: v("chat.defaultConversationTitle"),
    model_id: "",
    messages: t || [],
    anonymous: n
  }), message: e, domains: a, skill_ids: u, parts: l }), {
    manual: !0,
    onError: () => {
      te.error(v("chat.createConversationFailed", { defaultValue: "Failed to create conversation" }));
      const e = H.current;
      e != null && e.waitSession && (ne(e.draft), H.current = null);
    },
    onSuccess: ({ session: e, message: t, domains: n, skill_ids: a, parts: u }) => {
      e.id && e.model_id && Ve((f) => f[e.id] === e.model_id ? f : { ...f, [e.id]: e.model_id }), $(Z(e), "prepend"), ee(e.id);
      const l = H.current;
      l != null && l.waitSession && (l.conversationId = e.id, l.waitSession = !1), (t !== void 0 || u && u.length > 0) && Ue({
        message: t ?? "",
        sessionId: e.id,
        domains: n,
        skill_ids: a,
        parts: u
      });
    }
  }), Qe = k((e, t) => {
    if (E)
      return;
    const n = t == null ? void 0 : t.parts, a = n == null ? void 0 : n.some((f) => f.type === "image" || f.type === "audio" || f.type === "file");
    if (!e && !a && (!n || n.length === 0))
      return;
    const u = B(), l = {
      content: e,
      ephemeral_system_prompts: u.ephemeral_system_prompts,
      client_tools: u.client_tools,
      domains: (t == null ? void 0 : t.domains) ?? u.domains,
      skill_ids: (t == null ? void 0 : t.skillIds) ?? u.skill_ids,
      ...n && n.length > 0 ? { parts: n } : {}
    };
    if (!p) {
      pe(e, void 0, !1, l.domains, l.skill_ids, n);
      return;
    }
    ge(), N(l);
  }, [E, B, p, ge, N, pe]), Ft = (e) => {
    !e || E || Qe(e);
  };
  I(() => {
    _e((w == null ? void 0 : w.map((e) => Z(e))) || []);
  }, [w]);
  const { run: Ht } = G(async (e) => await K.ai.deleteChatSession({ sessionId: e }), {
    manual: !0,
    onError(e, [t]) {
      te.error(v("chat.deleteConversationFailed", { defaultValue: "Failed to delete conversation" }));
      const n = X(t);
      n && q(t, { ...n, loading: !1 });
    },
    onSuccess(e, [t]) {
      Ae(t);
    }
  }), { run: Dt } = G(async (e) => K.ai.generateChatSessionTitle({ sessionId: e }, { title: "" }), {
    manual: !0,
    onSuccess: ({ title: e }, [t]) => {
      const n = X(t);
      n && q(t, { ...n, title: e, loading: !1 });
    },
    onError: (e, [t]) => {
      te.error(v("chat.titleGenerationFailed", { defaultValue: "Failed to generate title: {{error}}", error: e.message || e }));
      const n = X(t);
      n && q(t, { ...n, loading: !1 });
    }
  });
  I(() => {
    if (p && (ce == null ? void 0 : ce.sessionId) === p) {
      const { message: e, domains: t, skill_ids: n, parts: a } = ce;
      setTimeout(() => {
        ge();
        const u = B();
        N({
          content: e,
          ephemeral_system_prompts: u.ephemeral_system_prompts,
          client_tools: u.client_tools,
          ...t !== void 0 ? { domains: t } : { domains: u.domains },
          ...n !== void 0 ? { skill_ids: n } : { skill_ids: u.skill_ids },
          ...a && a.length > 0 ? { parts: a } : {}
        });
      }, 1e3), Ue(void 0);
    }
  }, [p, ce, B, ge, N]), I(() => {
    if (p) {
      const e = Ct(p);
      if (e && e.length > 0)
        return;
      At(p);
    }
  }, [p]);
  const Ze = R(() => {
  });
  Ze.current = (e, t) => {
    const n = fn(t), a = n.domains !== void 0 ? ke(n.domains) : void 0;
    if (a !== void 0 && ne((u) => {
      const l = qe(u.nodes, a);
      return l === u.nodes ? u : { ...u, nodes: l };
    }), n.newSession === !1 && p) {
      if (E)
        return;
      ge(), N({
        content: e,
        ...B(),
        ...a !== void 0 ? { domains: a } : {}
      });
      return;
    }
    pe(e, n.messages, n.anonymous ?? !0, a);
  }, I(() => {
    S && S((e, t) => {
      Ze.current(e, t);
    });
  }, [S]);
  const Pt = /* @__PURE__ */ m.jsxs("div", { className: C.sider, children: [
    /* @__PURE__ */ m.jsx(
      Ie,
      {
        onClick: () => {
          pe();
        },
        type: "link",
        className: C.addBtn,
        icon: /* @__PURE__ */ m.jsx(st, {}),
        loading: Ne,
        children: v("chat.newConversation", { defaultValue: "New Conversation" })
      }
    ),
    /* @__PURE__ */ m.jsx(ye, { spinning: se, wrapperClassName: C.conversationsSpin, children: /* @__PURE__ */ m.jsx(
      Xt,
      {
        items: oe,
        activeKey: p,
        onActiveChange: async (e) => {
          e && ee(e);
        },
        className: C.conversations,
        groupable: !0,
        styles: { item: { padding: "0 8px" } },
        menu: (e) => ({
          items: [
            {
              label: v("chat.regenerateTitle"),
              key: "regenerateTitle",
              icon: /* @__PURE__ */ m.jsx(Kt, {}),
              onClick: () => {
                q(e.key, { ...e, loading: !0 }), Dt(e.key);
              }
            },
            {
              label: F("delete"),
              key: "delete",
              icon: /* @__PURE__ */ m.jsx(Vt, {}),
              danger: !0,
              onClick: () => {
                q(e.key, { ...e, loading: !0 }), Ht(e.key);
              }
            }
          ]
        })
      }
    ) })
  ] }), ze = R(re);
  ze.current = re;
  const Mt = k(() => {
    ne((e) => ({ nodes: pn(e.nodes), attachments: [] }));
  }, []), $t = (e) => {
    var a, u;
    const t = bn(ze.current.nodes, () => "", (l) => {
      var b, _;
      const f = ct(l);
      if (!f) return "";
      for (const x of e.parts)
        if (x.type === "skill" && x.skill_type === f.type && x.id === f.value)
          return x.name;
      return f.type === "domain" ? f.value : ((_ = (b = J == null ? void 0 : J.data) == null ? void 0 : b.find((x) => x.id === f.value)) == null ? void 0 : _.name) ?? f.value;
    }).trim(), n = e.parts.some((l) => l.type === "image" || l.type === "audio" || l.type === "file");
    !t && !n || E || (gt((a = H.current) == null ? void 0 : a.draft), H.current = {
      conversationId: p || "",
      draft: Tn(ze.current),
      afterLocalMessageId: (u = h == null ? void 0 : h[h.length - 1]) == null ? void 0 : u.id,
      streamStarted: !1,
      waitSession: !p
    }, Mt(), Qe(t, {
      parts: e.parts,
      skillIds: e.skillIds,
      domains: e.domains
    }));
  }, Nt = /* @__PURE__ */ m.jsx(m.Fragment, { children: /* @__PURE__ */ m.jsx(at, { direction: "vertical", style: { width: "100%", maxWidth: 700, margin: "0 auto" }, children: /* @__PURE__ */ m.jsx(
    hn,
    {
      className: lt(C.sender, "chat-sender"),
      capabilities: It,
      skills: wt,
      domains: St,
      value: re,
      onChange: ne,
      onSend: $t,
      loading: de || E !== null,
      onCancel: () => {
        const e = j.current;
        if (e && !e.streamRequested) {
          Me();
          return;
        }
        kt();
      }
    }
  ) }) });
  return /* @__PURE__ */ m.jsx(Jt, { children: /* @__PURE__ */ m.jsxs(Pn.Provider, { value: { onReload: jt, setMessage: z }, children: [
    /* @__PURE__ */ m.jsxs(
      "div",
      {
        className: lt(
          C.layoutSelector,
          "ai-chat-layout-selector",
          i === "float-sidebar" && C.layoutSelectorDraggable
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
                  label: /* @__PURE__ */ m.jsx(Be, { title: v("chat.layoutModal", { defaultValue: "Modal" }), children: /* @__PURE__ */ m.jsx("span", { children: /* @__PURE__ */ m.jsx(Et, {}) }) }),
                  value: "classic"
                },
                {
                  label: /* @__PURE__ */ m.jsx(Be, { title: v("chat.layoutSidebar", { defaultValue: "Sidebar" }), children: /* @__PURE__ */ m.jsx("span", { children: /* @__PURE__ */ m.jsx(qt, {}) }) }),
                  value: "sidebar"
                },
                {
                  label: /* @__PURE__ */ m.jsx(Be, { title: v("chat.layoutFloat", { defaultValue: "Float" }), children: /* @__PURE__ */ m.jsx("span", { children: /* @__PURE__ */ m.jsx(Ot, {}) }) }),
                  value: "float-sidebar"
                }
              ],
              optionType: "button",
              onChange: (e) => g(e.target.value),
              value: i
            }
          ),
          /* @__PURE__ */ m.jsxs(at, { style: { float: "right", marginTop: 10 }, children: [
            /* @__PURE__ */ m.jsx(
              Ie,
              {
                type: "primary",
                onClick: () => {
                  pe();
                },
                loading: Ne,
                icon: /* @__PURE__ */ m.jsx(st, {}),
                style: { display: i === "classic" ? "none" : "block" }
              }
            ),
            /* @__PURE__ */ m.jsx(
              an,
              {
                menu: {
                  items: oe.map((e) => ({
                    label: e.label,
                    key: e.key
                  })),
                  onClick: ({ key: e }) => {
                    ee(e);
                  }
                },
                placement: "bottomRight",
                children: /* @__PURE__ */ m.jsx(Ie, { icon: se ? /* @__PURE__ */ m.jsx(ye, { size: "small" }) : /* @__PURE__ */ m.jsx(Ut, {}), style: { display: i === "classic" ? "none" : "block" } })
              }
            ),
            /* @__PURE__ */ m.jsx(Ie, { type: "text", onClick: () => c(!1), children: /* @__PURE__ */ m.jsx(Wt, {}) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ m.jsxs("div", { className: i === "classic" ? C.classicLayout : C.siderLayout, style: {
      minWidth: 0,
      width: "100%",
      maxWidth: "100%"
    }, children: [
      i === "classic" ? Pt : null,
      /* @__PURE__ */ m.jsxs("div", { className: C.chat, children: [
        /* @__PURE__ */ m.jsx(
          Mn,
          {
            bubble: r,
            messages: h,
            loading: Lt || Ne,
            layout: i,
            onSendMessage: Ft,
            hitlSubmitting: E,
            onHITLSelect: Tt,
            showToolCalls: Q
          }
        ),
        Nt
      ] })
    ] })
  ] }) });
};
export {
  es as AIChat,
  es as default
};
