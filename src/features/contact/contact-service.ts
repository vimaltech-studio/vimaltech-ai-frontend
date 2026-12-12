import { isApiConfigured } from "@/config/env";
import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import type {
  ContactInquiryPayload,
  ContactInquiryResponse,
} from "@/types";

export function isContactSubmissionAvailable(): boolean {
  return isApiConfigured();
}

export async function submitContactInquiry(
  payload: ContactInquiryPayload
): Promise<ContactInquiryResponse> {
  return apiRequest<ContactInquiryResponse>(API_ENDPOINTS.contact, {
    method: "POST",
    body: payload,
  });
}
