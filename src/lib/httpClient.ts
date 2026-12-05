import { getEnv } from "@/lib/env";
import type { ApiResponse } from "@/types/api.types";

/** An API call that failed, carrying the message the API wrote for visitors. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly requestId?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const NOT_CONNECTED = "This form is not connected yet. Please try again later.";

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** Calls the Tempo API from the server and returns the `data` part of the reply. */
export async function http<T>(method: Method, path: string, body?: unknown): Promise<T> {
  const { apiUrl } = getEnv();
  if (!apiUrl) throw new ApiError(NOT_CONNECTED, 503);

  let res: Response;
  try {
    res = await fetch(`${apiUrl}/api/v1${path}`, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new ApiError("We could not reach Tempo. Check your connection and try again.", 503);
  }

  const json = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !json?.success) {
    throw new ApiError(
      json?.message ?? "Something went wrong on our side. Please try again.",
      res.status,
      json?.requestId ?? res.headers.get("x-request-id") ?? undefined,
    );
  }
  return json.data as T;
}

export const httpClient = {
  get: <T>(path: string) => http<T>("GET", path),
  post: <T>(path: string, body?: unknown) => http<T>("POST", path, body ?? {}),
  put: <T>(path: string, body: unknown) => http<T>("PUT", path, body),
  patch: <T>(path: string, body: unknown) => http<T>("PATCH", path, body),
  delete: <T>(path: string) => http<T>("DELETE", path),
};
