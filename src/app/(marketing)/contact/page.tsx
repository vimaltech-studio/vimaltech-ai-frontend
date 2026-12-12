import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Globe, Lock, MessageSquare } from "lucide-react";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/shared/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { designSystem } from "@/config/design";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/features/contact/contact-form";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildContactPageSchema,
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Book a Consultation",
  description:
    "Contact Vimal Tech AI to discuss custom AI development, AI consulting, or AI integration. Custom project-based quotations for Indian and international businesses.",
  path: "/contact",
});

export default function ContactPage() {
  const jsonLd = buildJsonLdGraph([
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildContactPageSchema({
      name: "Contact & Book a Consultation",
      description:
        "Contact Vimal Tech AI to discuss custom AI development, AI consulting, or AI integration.",
      path: "/contact",
    }),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-accent)_0%,transparent_55%)] opacity-60"
        />

        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                Contact
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              Contact &amp; Consultation
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Discuss your AI project with Vimal Tech AI
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Share your business goals, existing software stack, and technical requirements. Every engagement is scoped individually with a custom project-based quotation.
            </p>
          </div>
        </Container>
      </section>

      <section
        className={cn(
          designSystem.section.default,
          "bg-surface-subtle"
        )}
      >
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <Card>
              <CardHeader className="border-b border-border">
                <CardTitle className="text-lg">What Happens Next</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-5 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MessageSquare
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      1. Requirement Review
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed">
                      We review your workflow goals, target systems, and preferred engagement type (AI Development, Consulting, or Integration).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      2. Discovery Consultation
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed">
                      We align on technical feasibility, data readiness, model hosting preferences, and delivery milestones.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Lock
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      3. Custom Project Quotation
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed">
                      Quotations depend on project scope, complexity, integrations, and infrastructure requirements—never arbitrary fixed tiers.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="border-b border-border">
                <CardTitle className="text-lg">Markets &amp; Privacy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-5 text-xs leading-relaxed text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">
                    Markets Served:{" "}
                  </span>
                  {siteConfig.markets.join(", ")}.
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    Privacy Notice:{" "}
                  </span>
                  Inquiry details are used strictly to evaluate your project request and prepare a consultation response. Do not include confidential credentials or sensitive production data in initial inquiry forms.
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    Website:{" "}
                  </span>
                  {siteConfig.url}
                </p>
              </CardContent>
            </Card>
          </aside>
        </Container>
      </section>
    </>
  );
}
