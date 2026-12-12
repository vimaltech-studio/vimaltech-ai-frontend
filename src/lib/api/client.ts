import { env, isApiConfigured } from "@/config/env";
import {
  ApiClientError,
  BACKEND_NOT_CONFIGURED_MESSAGE,
  isApiErrorResponse,
  normalizeApiError,
} from "./errors";

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;

/**
 * Centralized HTTP client for future Spring Boot REST API integration.
 * Fails explicitly when NEXT_PUBLIC_API_BASE_URL is not configured and never
 * simulates successful submissions.
 */
export async function apiRequest<TResponse>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<TResponse> {
  if (!isApiConfigured()) {
    throw new ApiClientError(BACKEND_NOT_CONFIGURED_MESSAGE, {
      status: 503,
      code: "BACKEND_NOT_CONFIGURED",
      isUnavailable: true,
    });
  }

  const {
    body,
    headers,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    ...restInit
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const normalizedPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${env.apiBaseUrl}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      ...restInit,
      signal: options.signal ?? controller.signal,
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const contentType = response.headers.get("content-type") ?? "";
    const isJson = contentType.includes("application/json");
    const payload: unknown = isJson ? await response.json() : null;

    if (!response.ok) {
      if (isApiErrorResponse(payload)) {
        throw new ApiClientError(payload.message, {
          status: response.status,
          code: payload.error || "HTTP_ERROR",
          details: payload.details,
          isUnavailable: response.status >= 500,
        });
      }

      throw new ApiClientError(
        `Request failed with status ${response.status}.`,
        {
          status: response.status,
          code: "HTTP_ERROR",
          isUnavailable: response.status >= 500,
        }
      );
    }

    return payload as TResponse;
  } catch (error) {
    throw normalizeApiError(error);
  } finally {
    clearTimeout(timeoutId);
  }
}
