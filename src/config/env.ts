/**
 * Typed accessors for public environment configuration.
 * Never expose private credentials or secrets via NEXT_PUBLIC_* variables.
 */
export const env = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://ai.vimaltech.dev",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "",
} as const;

export function isApiConfigured(): boolean {
  return env.apiBaseUrl.length > 0;
}
