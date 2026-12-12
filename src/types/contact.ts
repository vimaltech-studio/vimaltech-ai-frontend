export type ServiceInterest =
  | "ai-development"
  | "ai-consulting"
  | "ai-integration"
  | "general";

export interface ContactInquiryPayload {
  fullName: string;
  businessEmail: string;
  company?: string;
  country: string;
  serviceInterestedIn: ServiceInterest;
  projectBudgetRange?: string;
  projectDescription: string;
  privacyAccepted: boolean;
}

export interface ContactInquiryResponse {
  referenceId: string;
  receivedAt: string;
  message: string;
}
