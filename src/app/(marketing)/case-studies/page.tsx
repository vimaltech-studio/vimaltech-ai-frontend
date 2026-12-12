import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Info } from "lucide-react";
import { Container } from "@/components/layout/container";
import { CaseStudyShowcase } from "@/components/sections/case-study-showcase";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { caseStudiesPageData } from "@/data/case-studies";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: caseStudiesPageData.seo.title,
  description: caseStudiesPageData.seo.description,
  path: "/case-studies",
});

function buildCaseStudiesJsonLd() {
  const pageUrl = `${env.siteUrl}/case-studies`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: caseStudiesPageData.seo.title,
    description: caseStudiesPageData.seo.description,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: env.siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: caseStudiesPageData.caseStudies.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${study.title} (${study.label})`,
        description: study.introduction,
        url: `${pageUrl}#${study.id}`,
      })),
    },
  };
}

export default function CaseStudiesPage() {
  const jsonLd = buildCaseStudiesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero & Anchor Navigation */}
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
                Case Studies
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              {caseStudiesPageData.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {caseStudiesPageData.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {caseStudiesPageData.subheadline}
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-border bg-surface-subtle p-3.5 text-xs leading-relaxed text-muted-foreground">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{caseStudiesPageData.transparencyNote}</span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Discuss Your Architecture
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/technology"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Explore Technology Stack
              </Link>
            </div>
          </div>

          <div
            aria-label="Demonstration projects quick navigation"
            className="mt-10 flex flex-wrap gap-2"
          >
            {caseStudiesPageData.caseStudies.map((study) => (
              <a
                key={study.id}
                href={`#${study.id}`}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
              >
                {study.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Demonstration Projects */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Reference Architectures"
            title="Four AI demonstration projects"
            description="Each demonstration outlines the business problem, system architecture, implementation approach, capability scope, and technical trade-offs."
          />

          <div className="space-y-10">
            {caseStudiesPageData.caseStudies.map((study) => (
              <CaseStudyShowcase key={study.id} study={study} />
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
