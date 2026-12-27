// @ts-ignore
/* eslint-disable */
import { request } from "@/service/client";

/** Global search Search registered retrievers and return command-palette hits GET /api/search */
export async function globalSearch(
  params: API.globalSearchParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseSearchResult>("/api/search", {
    method: "GET",
    params: {
      // limit has a default value: 32
      limit: "32",
      ...params,
    },
    ...(options || {}),
  });
}
