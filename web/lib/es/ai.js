import { r as n } from "./client.js";
async function p(a, e, s) {
  const t = new FormData();
  return e && t.append("file", e), Object.keys(a).forEach((o) => {
    const i = a[o];
    i != null && (typeof i == "object" && !(i instanceof File) ? i instanceof Array ? i.forEach((r) => t.append(o, r || "")) : t.append(
      o,
      new Blob([JSON.stringify(i)], { type: "application/json" })
    ) : t.append(o, i));
  }), n("/api/ai/chat/attachments", {
    method: "POST",
    data: t,
    requestType: "form",
    ...s || {}
  });
}
async function c(a, e) {
  return n(
    "/api/ai/chat/sessions",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...a
      },
      ...e || {}
    }
  );
}
async function d(a, e) {
  return n("/api/ai/chat/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...e || {}
  });
}
async function m(a, e) {
  const { sessionId: s, ...t } = a;
  return n(
    `/api/ai/chat/sessions/${s}`,
    {
      method: "GET",
      params: { ...t },
      ...e || {}
    }
  );
}
async function u(a, e) {
  const { sessionId: s, ...t } = a;
  return n(
    `/api/ai/chat/sessions/${s}`,
    {
      method: "DELETE",
      params: { ...t },
      ...e || {}
    }
  );
}
async function l(a, e, s) {
  const { sessionId: t, ...o } = a;
  return n(
    `/api/ai/chat/sessions/${t}/title`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: e,
      ...s || {}
    }
  );
}
async function y(a) {
  return n(
    "/api/ai/model-purposes",
    {
      method: "GET",
      ...a || {}
    }
  );
}
async function h(a, e, s) {
  const { purpose: t, ...o } = a;
  return n(
    `/api/ai/model-purposes/${t}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: e,
      ...s || {}
    }
  );
}
async function f(a, e) {
  return n("/api/ai/models", {
    method: "GET",
    params: {
      // current has a default value: 1
      current: "1",
      // page_size has a default value: 10
      page_size: "10",
      ...a
    },
    ...e || {}
  });
}
async function T(a, e) {
  return n("/api/ai/models", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...e || {}
  });
}
async function P(a, e) {
  const { id: s, ...t } = a;
  return n(`/api/ai/models/${s}`, {
    method: "GET",
    params: { ...t },
    ...e || {}
  });
}
async function E(a, e, s) {
  const { id: t, ...o } = a;
  return n(`/api/ai/models/${t}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    params: { ...o },
    data: e,
    ...s || {}
  });
}
async function A(a, e) {
  const { id: s, ...t } = a;
  return n(`/api/ai/models/${s}`, {
    method: "DELETE",
    params: { ...t },
    ...e || {}
  });
}
async function S(a, e) {
  const { id: s, ...t } = a;
  return n(
    `/api/ai/models/${s}/set-default`,
    {
      method: "POST",
      params: { ...t },
      ...e || {}
    }
  );
}
async function g(a, e) {
  const { id: s, ...t } = a;
  return n(`/api/ai/models/${s}/test`, {
    method: "POST",
    params: { ...t },
    ...e || {}
  });
}
async function C(a, e) {
  return n("/api/ai/models/test", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...e || {}
  });
}
async function j(a) {
  return n(
    "/api/ai/models/types",
    {
      method: "GET",
      ...a || {}
    }
  );
}
async function q(a, e) {
  return n("/api/ai/trace/events", {
    method: "GET",
    params: {
      ...a
    },
    ...e || {}
  });
}
async function O(a, e) {
  return n("/api/ai/trace/events/download", {
    method: "GET",
    params: {
      ...a
    },
    ...e || {}
  });
}
async function M(a) {
  return n("/api/ai/trace/status", {
    method: "GET",
    ...a || {}
  });
}
async function $(a, e) {
  return n("/api/ai/trace/toggle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...e || {}
  });
}
async function G(a, e, s) {
  const { sessionId: t, ...o } = a;
  return n(`/api/ai/chat/sessions/${t}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    params: { ...o },
    data: e,
    ...s || {}
  });
}
const D = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createAiModel: T,
  createChatSession: d,
  deleteAiModel: A,
  deleteChatSession: u,
  downloadAiTraceEvents: O,
  generateChatSessionTitle: l,
  getAiModel: P,
  getAiTraceEvents: q,
  getAiTraceStatus: M,
  getAiTypeDefinitions: j,
  getChatSession: m,
  listAiModelPurposes: y,
  listAiModels: f,
  listChatSessions: c,
  setAiModelPurpose: h,
  setDefaultAiModel: S,
  streamChat: G,
  testAiModel: g,
  testAiModelConfig: C,
  toggleAiTrace: $,
  updateAiModel: E,
  uploadChatAttachment: p
}, Symbol.toStringTag, { value: "Module" }));
export {
  D as a
};
