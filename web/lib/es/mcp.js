import { r } from "./client.js";
async function n(t, e) {
  return r("/api/mcp/oauth/consent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: t,
    ...e || {}
  });
}
async function s(t, e) {
  const { request_id: o, ...a } = t;
  return r(
    `/api/mcp/oauth/request/${o}`,
    {
      method: "GET",
      params: { ...a },
      ...e || {}
    }
  );
}
async function u(t, e) {
  const { request_id: o, ...a } = t;
  return r(
    `/api/mcp/oauth/request/${o}/tools`,
    {
      method: "GET",
      params: {
        ...a
      },
      ...e || {}
    }
  );
}
const c = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getMcpoAuthAuthorizationRequest: s,
  getMcpoAuthConsentTools: u,
  submitMcpoAuthConsent: n
}, Symbol.toStringTag, { value: "Module" }));
export {
  c as m
};
