export type ApiRequestStatus =
  | "idle"
  | "loading"
  | "success"
  | "error"
  | "unavailable";

export interface ApiErrorDetail {
  field?: string;
  message: string;
  code?: string;
}

export interface ApiErrorResponse {
  status: number;
  error: string;
  message: string;
  timestamp?: string;
  path?: string;
  details?: ApiErrorDetail[];
}

export interface ApiSuccessResponse<T> {
  data: T;
  message?: string;
  timestamp?: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T>;

export interface HealthCheckResponse {
  status: "UP" | "DOWN";
  service?: string;
  timestamp?: string;
}
