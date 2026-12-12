import type { ServiceInterest } from "./contact";

export interface ConsultationRequestPayload {
  fullName: string;
  businessEmail: string;
  company: string;
  country: string;
  serviceInterestedIn: ServiceInterest;
  preferredTimeframe?: string;
  timezone?: string;
  objectives: string;
}

export interface ConsultationRequestResponse {
  consultationId: string;
  receivedAt: string;
  message: string;
}
