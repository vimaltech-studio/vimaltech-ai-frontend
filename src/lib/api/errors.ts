import type { ApiErrorDetail, ApiErrorResponse } from "@/types";

export const BACKEND_NOT_CONFIGURED_MESSAGE =
  "Inquiry submission service is not yet connected. Please configure NEXT_PUBLIC_API_BASE_URL when the backend service is available.";

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: ApiErrorDetail[];
  public readonly isUnavailable: boolean;

  constructor(
    message: string,
    options: {
      status?: number;
      code?: string;
      details?: ApiErrorDetail[];
      isUnavailable?: boolean;
    } = {}
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = options.status ?? 0;
    this.code = options.code ?? "API_ERROR";
    this.details = options.details;
    this.isUnavailable = options.isUnavailable ?? false;
  }
}

export function isApiErrorResponse(value: unknown): value is ApiErrorResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof (value as ApiErrorResponse).message === "string"
  );
}

export function normalizeApiError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (error instanceof DOMException && error.name === "AbortError") {
    return new ApiClientError("The request timed out. Please try again.", {
      status: 408,
      code: "REQUEST_TIMEOUT",
      isUnavailable: true,
    });
  }

  if (error instanceof TypeError) {
    return new ApiClientError(
      "Unable to reach the backend service. Please try again later.",
      {
        status: 0,
        code: "NETWORK_UNAVAILABLE",
        isUnavailable: true,
      }
    );
  }

  if (error instanceof Error) {
    return new ApiClientError(error.message, {
      status: 500,
      code: "UNEXPECTED_ERROR",
    });
  }

  return new ApiClientError("An unexpected error occurred.", {
    status: 500,
    code: "UNKNOWN_ERROR",
  });
}
