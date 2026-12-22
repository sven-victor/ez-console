// @ts-ignore
/* eslint-disable */
import { request } from "@/service/client";

/** Submit MCP OAuth consent Approves or denies a pending MCP OAuth authorization request. Requires a console login JWT. Approve requires organization_id. POST /api/mcp/oauth/consent */
export async function submitMcpoAuthConsent(
  body: API.consentRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseMcpapiConsentResponse>("/api/mcp/oauth/consent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get MCP OAuth authorization request Returns the pending MCP OAuth authorization request for the consent page. Requires a console login JWT. GET /api/mcp/oauth/request/${param0} */
export async function getMcpoAuthAuthorizationRequest(
  params: API.getMCPOAuthAuthorizationRequestParams,
  options?: { [key: string]: any }
) {
  const { request_id: param0, ...queryParams } = params;
  return request<API.ResponseMcpapiAuthorizationRequestView>(
    `/api/mcp/oauth/request/${param0}`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** List MCP OAuth consent tools Returns the current user's role-allowed tools for the selected organization. Requires a console login JWT. GET /api/mcp/oauth/request/${param0}/tools */
export async function getMcpoAuthConsentTools(
  params: API.getMCPOAuthConsentToolsParams,
  options?: { [key: string]: any }
) {
  const { request_id: param0, ...queryParams } = params;
  return request<API.ResponseMcpapiConsentToolsResponse>(
    `/api/mcp/oauth/request/${param0}/tools`,
    {
      method: "GET",
      params: {
        ...queryParams,
      },
      ...(options || {}),
    }
  );
}
