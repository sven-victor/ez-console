// @ts-ignore
/* eslint-disable */
import { request } from "@/service/client";

/** Activate user account Activate a pending user account by providing the activation token and new password POST /api/authorization/auth/activate */
export async function activateUser(
  body: API.ActivateUserRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelUser>("/api/authorization/auth/activate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** User login User login POST /api/authorization/auth/login */
export async function login(
  body: API.LoginRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseServiceLoginResponse>(
    "/api/authorization/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** User logout User logout POST /api/authorization/auth/logout */
export async function logout(options?: { [key: string]: any }) {
  return request<API.ResponseString>("/api/authorization/auth/logout", {
    method: "POST",
    ...(options || {}),
  });
}

/** Get LDAP users Get LDAP users GET /api/authorization/ldap/users */
export async function getLdapUsers(
  params: API.getLdapUsersParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseArrayModelUser>("/api/authorization/ldap/users", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** Get a list of permissions Get a list of permissions GET /api/authorization/permissions */
export async function listPermissions(options?: { [key: string]: any }) {
  return request<API.ResponseArrayModelPermissionGroup>(
    "/api/authorization/permissions",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** Get current user's information Get current user's information GET /api/authorization/profile */
export async function getCurrentUser(options?: { [key: string]: any }) {
  return request<API.ResponseModelUser>("/api/authorization/profile", {
    method: "GET",
    ...(options || {}),
  });
}

/** Update current user's information Update current user's information PUT /api/authorization/profile */
export async function updateCurrentUser(
  body: API.UpdateCurrentUserRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelUser>("/api/authorization/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get current user's audit logs Get current user's audit logs GET /api/authorization/profile/audit-logs */
export async function getCurrentUserLogs(
  params: API.getCurrentUserLogsParams,
  options?: { [key: string]: any }
) {
  return request<API.PaginationResponseModelAuditLog>(
    "/api/authorization/profile/audit-logs",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** Change current user email Change current user email POST /api/authorization/profile/email */
export async function confirmCurrentUserEmailChange(
  body: API.ConfirmCurrentUserEmailRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelUser>("/api/authorization/profile/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Send email change verification code Send email change verification code POST /api/authorization/profile/email/code */
export async function sendCurrentUserEmailCode(
  body: API.SendCurrentUserEmailCodeRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseAuthorizationapiSendCurrentUserEmailCodeResponse>(
    "/api/authorization/profile/email/code",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Disable MFA Disable MFA for the current user. Requires step-up authentication: password (local or LDAP), TOTP code, or a one-time email verification code (with the token from the send-code endpoint). Blocked when global MFA enforcement is enabled. Failed verification attempts count toward the login failure lockout policy. POST /api/authorization/profile/mfa/disable */
export async function disableMfa(
  body: API.DisableMFARequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseUtilMessageData>(
    "/api/authorization/profile/mfa/disable",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Send disable-MFA email verification code Sends a one-time verification code to the current user's email. The returned token must be submitted together with the received code when disabling MFA. POST /api/authorization/profile/mfa/disable/send-code */
export async function sendDisableMfaCode(options?: { [key: string]: any }) {
  return request<API.ResponseAuthorizationapiSendDisableMFACodeResponse>(
    "/api/authorization/profile/mfa/disable/send-code",
    {
      method: "POST",
      ...(options || {}),
    }
  );
}

/** Enable MFA Enable MFA POST /api/authorization/profile/mfa/enable */
export async function enableMfa(
  body: API.EnableMFARequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseServiceEnableMFAResponse>(
    "/api/authorization/profile/mfa/enable",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Verify and activate MFA Verify and activate MFA POST /api/authorization/profile/mfa/verify */
export async function verifyAndActivateMfa(
  body: API.VerifyAndActivateMFARequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseUtilMessageData>(
    "/api/authorization/profile/mfa/verify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Change user password Change user password PUT /api/authorization/profile/password */
export async function changePassword(
  body: API.ChangePasswordRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseUtilMessageData>(
    "/api/authorization/profile/password",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get all sessions for the user Get console login sessions and MCP OAuth grant sessions for the current user GET /api/authorization/profile/sessions */
export async function getUserSessions(
  params: API.getUserSessionsParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseArrayServiceSessionInfo>(
    "/api/authorization/profile/sessions",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** Terminate the specified session Terminate the specified session DELETE /api/authorization/profile/sessions/${param0} */
export async function terminateSession(
  params: API.terminateSessionParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/profile/sessions/${param0}`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Terminate all sessions except the current one Terminate all sessions except the current one. Set include_mcp to also revoke MCP grants. POST /api/authorization/profile/sessions/terminate-others */
export async function terminateOtherSessions(
  body: API.terminateOtherSessionsRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseUtilMessageData>(
    "/api/authorization/profile/sessions/terminate-others",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Refresh user's JWT token Refresh user's JWT token POST /api/authorization/refresh */
export async function refreshToken(options?: { [key: string]: any }) {
  return request<API.ResponseAuthorizationapiTokenResponse>(
    "/api/authorization/refresh",
    {
      method: "POST",
      ...(options || {}),
    }
  );
}

/** Get a list of roles Get a list of roles GET /api/authorization/roles */
export async function listRoles(
  params: API.listRolesParams,
  options?: { [key: string]: any }
) {
  return request<API.PaginationResponseModelRole>("/api/authorization/roles", {
    method: "GET",
    params: {
      // current has a default value: 1
      current: "1",
      // page_size has a default value: 10
      page_size: "10",

      ...params,
    },
    ...(options || {}),
  });
}

/** Create a new role Create a new role POST /api/authorization/roles */
export async function createRole(
  body: API.CreateRoleRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelRole>("/api/authorization/roles", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get a role by ID Get a role by ID GET /api/authorization/roles/${param0} */
export async function getRole(
  params: API.getRoleParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRole>(`/api/authorization/roles/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Update a role Update a role PUT /api/authorization/roles/${param0} */
export async function updateRole(
  params: API.updateRoleParams,
  body: API.UpdateRoleRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRole>(`/api/authorization/roles/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Delete a role Delete a role DELETE /api/authorization/roles/${param0} */
export async function deleteRole(
  params: API.deleteRoleParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/roles/${param0}`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Assign permissions to a role Assign permissions to a role PUT /api/authorization/roles/${param0}/permissions */
export async function assignPermissions(
  params: API.assignPermissionsParams,
  body: API.AssignPermissionsRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/roles/${param0}/permissions`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get the policy document for a role Get the policy document for a role GET /api/authorization/roles/${param0}/policy */
export async function getRolePolicy(
  params: API.getRolePolicyParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelPolicyDocument>(
    `/api/authorization/roles/${param0}/policy`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Set the policy for a role Set the policy for a role PUT /api/authorization/roles/${param0}/policy */
export async function setRolePolicy(
  params: API.setRolePolicyParams,
  body: API.PolicyDocument,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRole>(
    `/api/authorization/roles/${param0}/policy`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get service account list Get service account list GET /api/authorization/service-accounts */
export async function getServiceAccounts(
  params: API.getServiceAccountsParams,
  options?: { [key: string]: any }
) {
  return request<API.PaginationResponseModelServiceAccount>(
    "/api/authorization/service-accounts",
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",

        ...params,
      },
      ...(options || {}),
    }
  );
}

/** Create service account Create service account POST /api/authorization/service-accounts */
export async function createServiceAccount(
  body: API.CreateServiceAccountRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelServiceAccount>(
    "/api/authorization/service-accounts",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get service account by ID Get service account by ID GET /api/authorization/service-accounts/${param0} */
export async function getServiceAccountById(
  params: API.getServiceAccountByIdParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelServiceAccount>(
    `/api/authorization/service-accounts/${param0}`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Update service account Update service account PUT /api/authorization/service-accounts/${param0} */
export async function updateServiceAccount(
  params: API.updateServiceAccountParams,
  body: API.UpdateServiceAccountRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelServiceAccount>(
    `/api/authorization/service-accounts/${param0}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Delete service account Delete service account DELETE /api/authorization/service-accounts/${param0} */
export async function deleteServiceAccount(
  params: API.deleteServiceAccountParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/service-accounts/${param0}`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Get service account access keys Get service account access keys GET /api/authorization/service-accounts/${param0}/access-keys */
export async function getServiceAccountAccessKeys(
  params: API.getServiceAccountAccessKeysParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseArrayModelServiceAccountAccessKey>(
    `/api/authorization/service-accounts/${param0}/access-keys`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Create service account access key Create service account access key POST /api/authorization/service-accounts/${param0}/access-keys */
export async function createServiceAccountAccessKey(
  params: API.createServiceAccountAccessKeyParams,
  body: API.CreateServiceAccountAccessKeyRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseAuthorizationapiCreateServiceAccountAccessKeyResponse>(
    `/api/authorization/service-accounts/${param0}/access-keys`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Update service account access key Update service account access key PUT /api/authorization/service-accounts/${param0}/access-keys/${param1} */
export async function updateServiceAccountAccessKey(
  params: API.updateServiceAccountAccessKeyParams,
  body: API.UpdateServiceAccountAccessKeyRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, keyId: param1, ...queryParams } = params;
  return request<API.ResponseModelServiceAccountAccessKey>(
    `/api/authorization/service-accounts/${param0}/access-keys/${param1}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Delete service account access key Delete service account access key DELETE /api/authorization/service-accounts/${param0}/access-keys/${param1} */
export async function deleteServiceAccountAccessKey(
  params: API.deleteServiceAccountAccessKeyParams,
  options?: { [key: string]: any }
) {
  const { id: param0, keyId: param1, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/service-accounts/${param0}/access-keys/${param1}`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Get service account policy Get service account policy GET /api/authorization/service-accounts/${param0}/policy */
export async function getServiceAccountPolicy(
  params: API.getServiceAccountPolicyParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelPolicyDocument>(
    `/api/authorization/service-accounts/${param0}/policy`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Set service account policy Set service account policy PUT /api/authorization/service-accounts/${param0}/policy */
export async function setServiceAccountPolicy(
  params: API.setServiceAccountPolicyParams,
  body: API.SetServiceAccountPolicyRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelServiceAccount>(
    `/api/authorization/service-accounts/${param0}/policy`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get service account rate limit override GET /api/authorization/service-accounts/${param0}/rate-limit */
export async function getServiceAccountRateLimit(
  params: API.getServiceAccountRateLimitParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRateLimitOverride>(
    `/api/authorization/service-accounts/${param0}/rate-limit`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Update service account rate limit override PUT /api/authorization/service-accounts/${param0}/rate-limit */
export async function updateServiceAccountRateLimit(
  params: API.updateServiceAccountRateLimitParams,
  body: API.RateLimitOverride,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRateLimitOverride>(
    `/api/authorization/service-accounts/${param0}/rate-limit`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Reset service account rate limit counters POST /api/authorization/service-accounts/${param0}/rate-limit/reset */
export async function resetServiceAccountRateLimit(
  params: API.resetServiceAccountRateLimitParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRateLimitResetResult>(
    `/api/authorization/service-accounts/${param0}/rate-limit/reset`,
    {
      method: "POST",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Get service account roles Get service account roles GET /api/authorization/service-accounts/${param0}/roles */
export async function getServiceAccountRoles(
  params: API.getServiceAccountRolesParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.PaginationResponseModelRole>(
    `/api/authorization/service-accounts/${param0}/roles`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Assign roles to service account Assign roles to service account POST /api/authorization/service-accounts/${param0}/roles */
export async function assignServiceAccountRoles(
  params: API.assignServiceAccountRolesParams,
  body: API.AssignServiceAccountRolesRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.PaginationResponseModelRole>(
    `/api/authorization/service-accounts/${param0}/roles`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Update service account status Update service account status PUT /api/authorization/service-accounts/${param0}/status */
export async function updateServiceAccountStatus(
  params: API.updateServiceAccountStatusParams,
  body: API.UpdateServiceAccountStatusRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelServiceAccount>(
    `/api/authorization/service-accounts/${param0}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get user list Get a list of users with optional filtering GET /api/authorization/users */
export async function listUsers(
  params: API.listUsersParams,
  options?: { [key: string]: any }
) {
  return request<API.PaginationResponseModelUser>("/api/authorization/users", {
    method: "GET",
    params: {
      // current has a default value: 1
      current: "1",
      // page_size has a default value: 10
      page_size: "10",

      ...params,
    },
    ...(options || {}),
  });
}

/** Create a new user Create a new user POST /api/authorization/users */
export async function createUser(
  body: API.CreateUserRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelUser>("/api/authorization/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get user by ID Get a user by ID GET /api/authorization/users/${param0} */
export async function getUser(
  params: API.getUserParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelUser>(`/api/authorization/users/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Update a user Update a user PUT /api/authorization/users/${param0} */
export async function updateUser(
  params: API.updateUserParams,
  body: API.UpdateUserRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelUser>(`/api/authorization/users/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Delete a user Delete a user DELETE /api/authorization/users/${param0} */
export async function deleteUser(
  params: API.deleteUserParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/users/${param0}`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Get user's audit logs Get user's audit logs GET /api/authorization/users/${param0}/audit-logs */
export async function getUserLogs(
  params: API.getUserLogsParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.PaginationResponseModelAuditLog>(
    `/api/authorization/users/${param0}/audit-logs`,
    {
      method: "GET",
      params: {
        // current has a default value: 1
        current: "1",
        // page_size has a default value: 10
        page_size: "10",
        ...queryParams,
      },
      ...(options || {}),
    }
  );
}

/** Disable MFA for a user (admin) Allows an administrator to disable MFA for any user without step-up authentication. The user's sessions are invalidated and they must re-login. DELETE /api/authorization/users/${param0}/mfa */
export async function adminDisableUserMfa(
  params: API.adminDisableUserMfaParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/users/${param0}/mfa`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Reset a user's password Reset a user's password PUT /api/authorization/users/${param0}/password */
export async function resetUserPassword(
  params: API.resetUserPasswordParams,
  body: API.ResetUserPasswordRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseAuthorizationapiResetUserPasswordResponse>(
    `/api/authorization/users/${param0}/password`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Get user rate limit override GET /api/authorization/users/${param0}/rate-limit */
export async function getUserRateLimit(
  params: API.getUserRateLimitParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRateLimitOverride>(
    `/api/authorization/users/${param0}/rate-limit`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Update user rate limit override PUT /api/authorization/users/${param0}/rate-limit */
export async function updateUserRateLimit(
  params: API.updateUserRateLimitParams,
  body: API.RateLimitOverride,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRateLimitOverride>(
    `/api/authorization/users/${param0}/rate-limit`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Reset user rate limit counters POST /api/authorization/users/${param0}/rate-limit/reset */
export async function resetUserRateLimit(
  params: API.resetUserRateLimitParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelRateLimitResetResult>(
    `/api/authorization/users/${param0}/rate-limit/reset`,
    {
      method: "POST",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Resend activation email Resend the activation email for a user with pending_activation status POST /api/authorization/users/${param0}/resend-activation */
export async function resendActivationEmail(
  params: API.resendActivationEmailParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseString>(
    `/api/authorization/users/${param0}/resend-activation`,
    {
      method: "POST",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Restore a user Restore a user POST /api/authorization/users/${param0}/restore */
export async function restoreUser(
  params: API.restoreUserParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseString>(
    `/api/authorization/users/${param0}/restore`,
    {
      method: "POST",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Assign roles to a user Assign roles to a user POST /api/authorization/users/${param0}/roles */
export async function assignRoles(
  params: API.assignRolesParams,
  body: API.AssignRolesRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/users/${param0}/roles`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Update a user's status Update a user's status PUT /api/authorization/users/${param0}/status */
export async function updateUserStatus(
  params: API.updateUserStatusParams,
  body: API.UpdateUserStatusRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelUser>(
    `/api/authorization/users/${param0}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      params: { ...queryParams },
      data: body,
      ...(options || {}),
    }
  );
}

/** Unlock a user Unlock a user POST /api/authorization/users/${param0}/unlock */
export async function unlockUser(
  params: API.unlockUserParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/authorization/users/${param0}/unlock`,
    {
      method: "POST",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Create user export task Create a background task to export users to CSV. Returns the task ID; poll task status and download via artifact when complete. POST /api/authorization/users/export */
export async function createUserExportTask(
  body: API.CreateUserExportTaskRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelTask>("/api/authorization/users/export", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
