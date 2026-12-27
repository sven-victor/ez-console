import { r as t } from "./client.js";
async function a(e, r) {
  return t("/api/search", {
    method: "GET",
    params: {
      // limit has a default value: 32
      limit: "32",
      ...e
    },
    ...r || {}
  });
}
const s = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  globalSearch: a
}, Symbol.toStringTag, { value: "Module" }));
export {
  a as g,
  s
};
