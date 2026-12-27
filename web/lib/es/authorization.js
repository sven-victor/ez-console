import { r } from "./client.js";
async function s(a, t) {
  return r("/api/authorization/auth/activate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...t || {}
  });
}
async function c(a, t) {
  return r(
    "/api/authorization/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function u(a) {
  return r("/api/authorization/auth/logout", {
    method: "POST",
    ...a || {}
  });
}
async function p(a, t) {
  return r("/api/authorization/ldap/users", {
    method: "GET",
    params: {
      ...a
    },
    ...t || {}
  });
}
async function m(a) {
  return r(
    "/api/authorization/permissions",
    {
      method: "GET",
      ...a || {}
    }
  );
}
async function d(a) {
  return r("/api/authorization/profile", {
    method: "GET",
    ...a || {}
  });
}
async function h(a, t) {
  return r("/api/authorization/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...t || {}
  });
}
async function y(a, t) {
  return r(
    "/api/authorization/profile/audit-logs",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...a
      },
      ...t || {}
    }
  );
}
async function l(a, t) {
  return r("/api/authorization/profile/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...t || {}
  });
}
async function T(a, t) {
  return r(
    "/api/authorization/profile/email/code",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function f(a, t) {
  return r(
    "/api/authorization/profile/mfa/disable",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function P(a) {
  return r(
    "/api/authorization/profile/mfa/disable/send-code",
    {
      method: "POST",
      ...a || {}
    }
  );
}
async function z(a, t) {
  return r(
    "/api/authorization/profile/mfa/enable",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function S(a, t) {
  return r(
    "/api/authorization/profile/mfa/verify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function v(a, t) {
  return r(
    "/api/authorization/profile/password",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function E(a, t) {
  return r(
    "/api/authorization/profile/sessions",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...a
      },
      ...t || {}
    }
  );
}
async function $(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/profile/sessions/${e}`,
    {
      method: "DELETE",
      params: { ...n },
      ...t || {}
    }
  );
}
async function q(a, t) {
  return r(
    "/api/authorization/profile/sessions/terminate-others",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function C(a) {
  return r(
    "/api/authorization/refresh",
    {
      method: "POST",
      ...a || {}
    }
  );
}
async function U(a, t) {
  return r("/api/authorization/roles", {
    method: "GET",
    params: {
      // current has a default value: 1
      current: "1",
      // page_size has a default value: 10
      page_size: "10",
      ...a
    },
    ...t || {}
  });
}
async function g(a, t) {
  return r("/api/authorization/roles", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...t || {}
  });
}
async function j(a, t) {
  const { id: e, ...n } = a;
  return r(`/api/authorization/roles/${e}`, {
    method: "GET",
    params: { ...n },
    ...t || {}
  });
}
async function O(a, t, e) {
  const { id: n, ...o } = a;
  return r(`/api/authorization/roles/${n}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    params: { ...o },
    data: t,
    ...e || {}
  });
}
async function A(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/roles/${e}`,
    {
      method: "DELETE",
      params: { ...n },
      ...t || {}
    }
  );
}
async function G(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/roles/${n}/permissions`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function R(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/roles/${e}/policy`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function L(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/roles/${n}/policy`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function b(a, t) {
  return r(
    "/api/authorization/service-accounts",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...a
      },
      ...t || {}
    }
  );
}
async function k(a, t) {
  return r(
    "/api/authorization/service-accounts",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: a,
      ...t || {}
    }
  );
}
async function _(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function D(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${n}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function M(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}`,
    {
      method: "DELETE",
      params: { ...n },
      ...t || {}
    }
  );
}
async function w(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}/access-keys`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function K(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${n}/access-keys`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function x(a, t, e) {
  const { id: n, keyId: o, ...i } = a;
  return r(
    `/api/authorization/service-accounts/${n}/access-keys/${o}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...i },
      data: t,
      ...e || {}
    }
  );
}
async function I(a, t) {
  const { id: e, keyId: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${e}/access-keys/${n}`,
    {
      method: "DELETE",
      params: { ...o },
      ...t || {}
    }
  );
}
async function B(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}/policy`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function F(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${n}/policy`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function H(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}/rate-limit`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function J(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${n}/rate-limit`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function N(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}/rate-limit/reset`,
    {
      method: "POST",
      params: { ...n },
      ...t || {}
    }
  );
}
async function Q(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/service-accounts/${e}/roles`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function V(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${n}/roles`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function W(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/service-accounts/${n}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function X(a, t) {
  return r("/api/authorization/users", {
    method: "GET",
    params: {
      // current has a default value: 1
      current: "1",
      // page_size has a default value: 10
      page_size: "10",
      ...a
    },
    ...t || {}
  });
}
async function Y(a, t) {
  return r("/api/authorization/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...t || {}
  });
}
async function Z(a, t) {
  const { id: e, ...n } = a;
  return r(`/api/authorization/users/${e}`, {
    method: "GET",
    params: { ...n },
    ...t || {}
  });
}
async function aa(a, t, e) {
  const { id: n, ...o } = a;
  return r(`/api/authorization/users/${n}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    params: { ...o },
    data: t,
    ...e || {}
  });
}
async function ta(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}`,
    {
      method: "DELETE",
      params: { ...n },
      ...t || {}
    }
  );
}
async function ea(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/audit-logs`,
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...n
      },
      ...t || {}
    }
  );
}
async function na(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/mfa`,
    {
      method: "DELETE",
      params: { ...n },
      ...t || {}
    }
  );
}
async function ra(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/users/${n}/password`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function oa(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/rate-limit`,
    {
      method: "GET",
      params: { ...n },
      ...t || {}
    }
  );
}
async function ia(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/users/${n}/rate-limit`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function sa(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/rate-limit/reset`,
    {
      method: "POST",
      params: { ...n },
      ...t || {}
    }
  );
}
async function ca(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/resend-activation`,
    {
      method: "POST",
      params: { ...n },
      ...t || {}
    }
  );
}
async function ua(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/restore`,
    {
      method: "POST",
      params: { ...n },
      ...t || {}
    }
  );
}
async function pa(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/users/${n}/roles`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function ma(a, t, e) {
  const { id: n, ...o } = a;
  return r(
    `/api/authorization/users/${n}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      params: { ...o },
      data: t,
      ...e || {}
    }
  );
}
async function da(a, t) {
  const { id: e, ...n } = a;
  return r(
    `/api/authorization/users/${e}/unlock`,
    {
      method: "POST",
      params: { ...n },
      ...t || {}
    }
  );
}
async function ha(a, t) {
  return r("/api/authorization/users/export", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: a,
    ...t || {}
  });
}
const la = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  activateUser: s,
  adminDisableUserMfa: na,
  assignPermissions: G,
  assignRoles: pa,
  assignServiceAccountRoles: V,
  changePassword: v,
  confirmCurrentUserEmailChange: l,
  createRole: g,
  createServiceAccount: k,
  createServiceAccountAccessKey: K,
  createUser: Y,
  createUserExportTask: ha,
  deleteRole: A,
  deleteServiceAccount: M,
  deleteServiceAccountAccessKey: I,
  deleteUser: ta,
  disableMfa: f,
  enableMfa: z,
  getCurrentUser: d,
  getCurrentUserLogs: y,
  getLdapUsers: p,
  getRole: j,
  getRolePolicy: R,
  getServiceAccountAccessKeys: w,
  getServiceAccountById: _,
  getServiceAccountPolicy: B,
  getServiceAccountRateLimit: H,
  getServiceAccountRoles: Q,
  getServiceAccounts: b,
  getUser: Z,
  getUserLogs: ea,
  getUserRateLimit: oa,
  getUserSessions: E,
  listPermissions: m,
  listRoles: U,
  listUsers: X,
  login: c,
  logout: u,
  refreshToken: C,
  resendActivationEmail: ca,
  resetServiceAccountRateLimit: N,
  resetUserPassword: ra,
  resetUserRateLimit: sa,
  restoreUser: ua,
  sendCurrentUserEmailCode: T,
  sendDisableMfaCode: P,
  setRolePolicy: L,
  setServiceAccountPolicy: F,
  terminateOtherSessions: q,
  terminateSession: $,
  unlockUser: da,
  updateCurrentUser: h,
  updateRole: O,
  updateServiceAccount: D,
  updateServiceAccountAccessKey: x,
  updateServiceAccountRateLimit: J,
  updateServiceAccountStatus: W,
  updateUser: aa,
  updateUserRateLimit: ia,
  updateUserStatus: ma,
  verifyAndActivateMfa: S
}, Symbol.toStringTag, { value: "Module" }));
export {
  la as a,
  U as b,
  X as l
};
