"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ApiClientError, BACKEND_NOT_CONFIGURED_MESSAGE } from "@/lib/api/errors";
import type {
  ApiRequestStatus,
  ContactInquiryPayload,
  ContactInquiryResponse,
  ServiceInterest,
} from "@/types";
import {
  isContactSubmissionAvailable,
  submitContactInquiry,
} from "./contact-service";

interface ContactFormValues {
  fullName: string;
  businessEmail: string;
  company: string;
  country: string;
  serviceInterestedIn: ServiceInterest | "";
  projectBudgetRange: string;
  projectDescription: string;
  privacyAccepted: boolean;
  honeypot: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  businessEmail: "",
  company: "",
  country: "",
  serviceInterestedIn: "",
  projectBudgetRange: "",
  projectDescription: "",
  privacyAccepted: false,
  honeypot: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BUDGET_OPTIONS = [
  { value: "", label: "Select an optional budget range" },
  { value: "under-5k", label: "Under $5,000 (or equivalent)" },
  { value: "5k-15k", label: "$5,000 – $15,000" },
  { value: "15k-35k", label: "$15,000 – $35,000" },
  { value: "35k-plus", label: "$35,000+" },
  { value: "discuss", label: "Prefer to discuss during consultation" },
] as const;

function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!EMAIL_PATTERN.test(values.businessEmail.trim())) {
    errors.businessEmail = "Please enter a valid business email address.";
  }

  if (values.country.trim().length < 2) {
    errors.country = "Please enter your country or primary market.";
  }

  if (!values.serviceInterestedIn) {
    errors.serviceInterestedIn = "Please select a service area.";
  }

  if (values.projectDescription.trim().length < 20) {
    errors.projectDescription =
      "Please describe your project goals and requirements (at least 20 characters).";
  }

  if (!values.privacyAccepted) {
    errors.privacyAccepted =
      "Please acknowledge how your inquiry information will be handled.";
  }

  return errors;
}

export function ContactForm() {
  const submissionAvailable = isContactSubmissionAvailable();

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ApiRequestStatus>(
    submissionAvailable ? "idle" : "unavailable"
  );
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [submissionResult, setSubmissionResult] =
    useState<ContactInquiryResponse | null>(null);

  function updateField<K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleValidateOnly() {
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setFeedbackMessage(
        "All required inquiry fields are valid. Submission will be enabled once the backend service is connected."
      );
    } else {
      setFeedbackMessage("Please review the highlighted fields below.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Spam protection honeypot check
    if (values.honeypot.trim().length > 0) {
      return;
    }

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setFeedbackMessage("Please correct the highlighted fields before submitting.");
      return;
    }

    if (!submissionAvailable) {
      setStatus("unavailable");
      setFeedbackMessage(BACKEND_NOT_CONFIGURED_MESSAGE);
      return;
    }

    setStatus("loading");
    setFeedbackMessage("");

    const payload: ContactInquiryPayload = {
      fullName: values.fullName.trim(),
      businessEmail: values.businessEmail.trim(),
      company: values.company.trim() || undefined,
      country: values.country.trim(),
      serviceInterestedIn: values.serviceInterestedIn as ServiceInterest,
      projectBudgetRange: values.projectBudgetRange || undefined,
      projectDescription: values.projectDescription.trim(),
      privacyAccepted: values.privacyAccepted,
    };

    try {
      const response = await submitContactInquiry(payload);
      setStatus("success");
      setSubmissionResult(response);
      setFeedbackMessage(
        response.message || "Your project inquiry has been received."
      );
      setValues(INITIAL_VALUES);
    } catch (error) {
      if (error instanceof ApiClientError) {
        setStatus(error.isUnavailable ? "unavailable" : "error");
        setFeedbackMessage(error.message);
      } else {
        setStatus("error");
        setFeedbackMessage(
          "Unable to submit your inquiry right now. Please try again later."
        );
      }
    }
  }

  return (
    <Card>
      <CardHeader className="border-b border-border">
        <CardTitle className="text-xl">Project &amp; Consultation Inquiry</CardTitle>
        <CardDescription>
          Share your project scope, target systems, and business objectives. Quotations are custom and project-based.
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        {!submissionAvailable ? (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-lg border border-border bg-accent/60 p-4 text-sm text-accent-foreground"
          >
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <div className="space-y-1">
              <p className="font-medium text-foreground">
                Inquiry submission service is not yet connected
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                The frontend is ready for backend integration via{" "}
                <code className="rounded bg-background px-1 py-0.5 font-mono text-[11px]">
                  NEXT_PUBLIC_API_BASE_URL
                </code>
                . Form validation is active, and submissions are disabled until the Spring Boot API is connected.
              </p>
            </div>
          </div>
        ) : null}

        {status === "success" && submissionResult ? (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-start gap-3 rounded-lg border border-success/40 bg-success/10 p-4 text-sm text-foreground"
          >
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-success"
            />
            <div className="space-y-1">
              <p className="font-semibold">{feedbackMessage}</p>
              <p className="text-xs text-muted-foreground">
                Reference ID:{" "}
                <span className="font-mono font-medium text-foreground">
                  {submissionResult.referenceId}
                </span>
              </p>
            </div>
          </div>
        ) : null}

        {status === "error" && feedbackMessage ? (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-foreground"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
            />
            <p>{feedbackMessage}</p>
          </div>
        ) : null}

        {status === "unavailable" && submissionAvailable && feedbackMessage ? (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-lg border border-border bg-surface-subtle p-4 text-sm text-foreground"
          >
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <p>{feedbackMessage}</p>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field for spam protection */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.honeypot}
              onChange={(e) => updateField("honeypot", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="fullName"
              label="Full Name"
              required
              error={errors.fullName}
            >
              <Input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={values.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
              />
            </FormField>

            <FormField
              id="businessEmail"
              label="Business Email"
              required
              error={errors.businessEmail}
            >
              <Input
                id="businessEmail"
                name="businessEmail"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={values.businessEmail}
                onChange={(e) => updateField("businessEmail", e.target.value)}
                aria-invalid={Boolean(errors.businessEmail)}
                aria-describedby={
                  errors.businessEmail ? "businessEmail-error" : undefined
                }
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="company"
              label="Company Name"
              hint="Optional"
              error={errors.company}
            >
              <Input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Organization or startup name"
                value={values.company}
                onChange={(e) => updateField("company", e.target.value)}
              />
            </FormField>

            <FormField
              id="country"
              label="Country"
              required
              error={errors.country}
            >
              <Input
                id="country"
                name="country"
                type="text"
                autoComplete="country-name"
                placeholder="e.g. India, United States, United Kingdom"
                value={values.country}
                onChange={(e) => updateField("country", e.target.value)}
                aria-invalid={Boolean(errors.country)}
                aria-describedby={errors.country ? "country-error" : undefined}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              id="serviceInterestedIn"
              label="Service Interested In"
              required
              error={errors.serviceInterestedIn}
            >
              <Select
                id="serviceInterestedIn"
                name="serviceInterestedIn"
                value={values.serviceInterestedIn}
                onChange={(e) =>
                  updateField(
                    "serviceInterestedIn",
                    e.target.value as ServiceInterest | ""
                  )
                }
                aria-invalid={Boolean(errors.serviceInterestedIn)}
                aria-describedby={
                  errors.serviceInterestedIn
                    ? "serviceInterestedIn-error"
                    : undefined
                }
              >
                <option value="">Select a service</option>
                <option value="ai-development">AI Development</option>
                <option value="ai-consulting">AI Consulting</option>
                <option value="ai-integration">AI Integration</option>
                <option value="general">General AI Inquiry</option>
              </Select>
            </FormField>

            <FormField
              id="projectBudgetRange"
              label="Estimated Project Budget"
              hint="Optional — quotations are custom and project-based."
            >
              <Select
                id="projectBudgetRange"
                name="projectBudgetRange"
                value={values.projectBudgetRange}
                onChange={(e) =>
                  updateField("projectBudgetRange", e.target.value)
                }
              >
                {BUDGET_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </FormField>
          </div>

          <FormField
            id="projectDescription"
            label="Project Description"
            required
            hint="Briefly describe your business problem, existing software, and timeline."
            error={errors.projectDescription}
          >
            <Textarea
              id="projectDescription"
              name="projectDescription"
              placeholder="Tell us what you are looking to build, evaluate, or integrate..."
              value={values.projectDescription}
              onChange={(e) => updateField("projectDescription", e.target.value)}
              aria-invalid={Boolean(errors.projectDescription)}
              aria-describedby={
                errors.projectDescription
                  ? "projectDescription-error"
                  : "projectDescription-hint"
              }
            />
          </FormField>

          <div className="space-y-1.5">
            <div className="flex items-start gap-2.5">
              <input
                id="privacyAccepted"
                name="privacyAccepted"
                type="checkbox"
                checked={values.privacyAccepted}
                onChange={(e) => updateField("privacyAccepted", e.target.checked)}
                aria-invalid={Boolean(errors.privacyAccepted)}
                aria-describedby={
                  errors.privacyAccepted ? "privacyAccepted-error" : undefined
                }
                className="mt-1 h-4 w-4 rounded border-input text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
              <label
                htmlFor="privacyAccepted"
                className="text-xs leading-relaxed text-muted-foreground"
              >
                I acknowledge that my inquiry details are provided for the purpose of reviewing my project request and responding to my consultation inquiry.{" "}
                <span className="text-destructive" aria-hidden="true">
                  *
                </span>
              </label>
            </div>
            {errors.privacyAccepted ? (
              <p
                id="privacyAccepted-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.privacyAccepted}
              </p>
            ) : null}
          </div>

          {!submissionAvailable && feedbackMessage ? (
            <p
              role="status"
              aria-live="polite"
              className="text-xs font-medium text-foreground"
            >
              {feedbackMessage}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <Button
              type="submit"
              variant="brand"
              size="lg"
              disabled={!submissionAvailable || status === "loading"}
              aria-disabled={!submissionAvailable || status === "loading"}
              className="w-full sm:w-auto"
            >
              {status === "loading" ? (
                <>
                  <Loader2 aria-hidden="true" className="animate-spin" />
                  Sending Inquiry...
                </>
              ) : (
                "Submit Project Inquiry"
              )}
            </Button>

            {!submissionAvailable ? (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleValidateOnly}
                className="w-full sm:w-auto"
              >
                Validate Inquiry Details
              </Button>
            ) : null}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
