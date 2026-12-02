// @ts-ignore
/* eslint-disable */
import { request } from "@/service/client";

/** Upload chat attachment Normalize and store one chat image, audio, or text/code file for the current user. The request body is limited to 8MB. POST /api/ai/chat/attachments */
export async function uploadChatAttachment(
  body: {},
  file?: File,
  options?: { [key: string]: any }
) {
  const formData = new FormData();

  if (file) {
    formData.append("file", file);
  }

  Object.keys(body).forEach((ele) => {
    const item = (body as any)[ele];

    if (item !== undefined && item !== null) {
      if (typeof item === "object" && !(item instanceof File)) {
        if (item instanceof Array) {
          item.forEach((f) => formData.append(ele, f || ""));
        } else {
          formData.append(
            ele,
            new Blob([JSON.stringify(item)], { type: "application/json" })
          );
        }
      } else {
        formData.append(ele, item);
      }
    }
  });

  return request<API.ResponseModelFile>("/api/ai/chat/attachments", {
    method: "POST",
    data: formData,
    requestType: "form",
    ...(options || {}),
  });
}

/** List chat sessions List chat sessions for the current user with pagination GET /api/ai/chat/sessions */
export async function listChatSessions(
  params: API.listChatSessionsParams,
  options?: { [key: string]: any }
) {
  return request<API.PaginationResponseModelAIChatSession>(
    "/api/ai/chat/sessions",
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

/** Create chat session Create a new chat session. Initial messages with role "system" are stored as role "prompt": hidden from chat history but sent to the model as leading user context. POST /api/ai/chat/sessions */
export async function createChatSession(
  body: API.CreateChatSessionRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelAIChatSession>("/api/ai/chat/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get chat session Get a chat session by ID GET /api/ai/chat/sessions/${param0} */
export async function getChatSession(
  params: API.getChatSessionParams,
  options?: { [key: string]: any }
) {
  const { sessionId: param0, ...queryParams } = params;
  return request<API.ResponseModelAIChatSession>(
    `/api/ai/chat/sessions/${param0}`,
    {
      method: "GET",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Delete chat session Delete a chat session and all its messages DELETE /api/ai/chat/sessions/${param0} */
export async function deleteChatSession(
  params: API.deleteChatSessionParams,
  options?: { [key: string]: any }
) {
  const { sessionId: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/ai/chat/sessions/${param0}`,
    {
      method: "DELETE",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Generate or update chat session title Generate a title for a chat session based on conversation content, or update with provided title PUT /api/ai/chat/sessions/${param0}/title */
export async function generateChatSessionTitle(
  params: API.generateChatSessionTitleParams,
  body: API.GenerateChatSessionTitleRequest,
  options?: { [key: string]: any }
) {
  const { sessionId: param0, ...queryParams } = params;
  return request<API.ResponseModelAIChatSession>(
    `/api/ai/chat/sessions/${param0}/title`,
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

/** List AI model purposes List registered purposes and the model assigned to each. An empty model_id means the purpose uses its fallback. GET /api/ai/model-purposes */
export async function listAiModelPurposes(options?: { [key: string]: any }) {
  return request<API.ResponseArrayServiceAIModelPurposeView>(
    "/api/ai/model-purposes",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** Set AI model purpose Bind a registered purpose to an enabled model. An empty model_id clears the binding so the purpose uses its fallback. PUT /api/ai/model-purposes/${param0} */
export async function setAiModelPurpose(
  params: API.setAIModelPurposeParams,
  body: API.SetAIModelPurposeRequest,
  options?: { [key: string]: any }
) {
  const { purpose: param0, ...queryParams } = params;
  return request<API.ResponseServiceAIModelPurposeView>(
    `/api/ai/model-purposes/${param0}`,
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

/** List AI models List AI models with pagination and search GET /api/ai/models */
export async function listAiModels(
  params: API.listAIModelsParams,
  options?: { [key: string]: any }
) {
  return request<API.PaginationResponseModelAIModel>("/api/ai/models", {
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

/** Create AI model Create a new AI model POST /api/ai/models */
export async function createAiModel(
  body: API.CreateAIModelRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseModelAIModel>("/api/ai/models", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get AI model Get an AI model by ID GET /api/ai/models/${param0} */
export async function getAiModel(
  params: API.getAIModelParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelAIModel>(`/api/ai/models/${param0}`, {
    method: "GET",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Update AI model Update an AI model PUT /api/ai/models/${param0} */
export async function updateAiModel(
  params: API.updateAIModelParams,
  body: API.UpdateAIModelRequest,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseModelAIModel>(`/api/ai/models/${param0}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {}),
  });
}

/** Delete AI model Delete an AI model DELETE /api/ai/models/${param0} */
export async function deleteAiModel(
  params: API.deleteAIModelParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(`/api/ai/models/${param0}`, {
    method: "DELETE",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Set default AI model Set an AI model as default POST /api/ai/models/${param0}/set-default */
export async function setDefaultAiModel(
  params: API.setDefaultAIModelParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(
    `/api/ai/models/${param0}/set-default`,
    {
      method: "POST",
      params: { ...queryParams },
      ...(options || {}),
    }
  );
}

/** Test AI model Test an AI model connection POST /api/ai/models/${param0}/test */
export async function testAiModel(
  params: API.testAIModelParams,
  options?: { [key: string]: any }
) {
  const { id: param0, ...queryParams } = params;
  return request<API.ResponseUtilMessageData>(`/api/ai/models/${param0}/test`, {
    method: "POST",
    params: { ...queryParams },
    ...(options || {}),
  });
}

/** Test AI model config Test an AI model connection using the submitted configuration without persisting it POST /api/ai/models/test */
export async function testAiModelConfig(
  body: API.TestAIModelConfigRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseUtilMessageData>("/api/ai/models/test", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** Get AI type definitions Get the type definitions for AI providers GET /api/ai/models/types */
export async function getAiTypeDefinitions(options?: { [key: string]: any }) {
  return request<API.ResponseArrayServiceAITypeDefinition>(
    "/api/ai/models/types",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** Get AI trace events Get all trace events for a given trace ID, ordered by step GET /api/ai/trace/events */
export async function getAiTraceEvents(
  params: API.getAITraceEventsParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseArrayModelAITraceEvent>("/api/ai/trace/events", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** Download AI trace events Download all trace events for a given trace ID as a JSON file GET /api/ai/trace/events/download */
export async function downloadAiTraceEvents(
  params: API.downloadAITraceEventsParams,
  options?: { [key: string]: any }
) {
  return request<any>("/api/ai/trace/events/download", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** Get AI trace status Get the current AI debug tracing enabled/disabled status GET /api/ai/trace/status */
export async function getAiTraceStatus(options?: { [key: string]: any }) {
  return request<API.ResponseAiapiTraceStatusResponse>("/api/ai/trace/status", {
    method: "GET",
    ...(options || {}),
  });
}

/** Toggle AI trace Enable or disable AI debug tracing globally. When disabled, all trace data is deleted. POST /api/ai/trace/toggle */
export async function toggleAiTrace(
  body: API.ToggleTraceRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseAiapiTraceStatusResponse>("/api/ai/trace/toggle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

import { type SSERequestConfig } from '@/service/client'
/** Stream chat Stream chat responses using Server-Sent Events POST /api/ai/chat/sessions/${param0} */
export async function streamChat(
  params: {
    /** Chat session ID */
    sessionId: string;
  },
  body: API.SendMessageRequest,
  options: SSERequestConfig
) {
  const { sessionId: param0, ...queryParams } = params;
  return request(`/api/ai/chat/sessions/${param0}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    params: { ...queryParams },
    data: body,
    ...(options || {})
  });
}
  