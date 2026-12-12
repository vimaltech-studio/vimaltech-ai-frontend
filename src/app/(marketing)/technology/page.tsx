import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Info } from "lucide-react";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { TechnologyCategoriesSection } from "@/components/sections/technology-categories-section";
import { TechnologySelectionSection } from "@/components/sections/technology-selection-section";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { technologyPageData } from "@/data/technology";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: technologyPageData.seo.title,
  description: technologyPageData.seo.description,
  path: "/technology",
});

function buildTechnologyJsonLd() {
  const pageUrl = `${env.siteUrl}/technology`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: technologyPageData.seo.title,
    description: technologyPageData.seo.description,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: env.siteUrl,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: technologyPageData.categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.title,
        description: category.summary,
        url: `${pageUrl}#${category.id}`,
      })),
    },
  };
}

export default function TechnologyPage() {
  const jsonLd = buildTechnologyJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero & Category Navigation */}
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
                Technology
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              {technologyPageData.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {technologyPageData.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {technologyPageData.subheadline}
            </p>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-border bg-surface-subtle p-3.5 text-xs leading-relaxed text-muted-foreground">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{technologyPageData.capabilityNote}</span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Book a Technical Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/case-studies"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                View Demonstration Architectures
              </Link>
            </div>
          </div>

          <div
            aria-label="Technology categories quick navigation"
            className="mt-10 flex flex-wrap gap-2"
          >
            {technologyPageData.categories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
              >
                {category.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Seven Technology Categories */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Capabilities by Layer"
            title="Seven core technology layers"
            description="Organized from AI models and integration patterns through frontend, backend, data storage, infrastructure, and delivery."
          />

          <TechnologyCategoriesSection categories={technologyPageData.categories} />
        </Container>
      </section>

      {/* Technology Selection Principles */}
      <TechnologySelectionSection
        eyebrow={technologyPageData.selectionSection.eyebrow}
        title={technologyPageData.selectionSection.title}
        description={technologyPageData.selectionSection.description}
        factors={technologyPageData.selectionSection.factors}
      />

      <FinalCtaSection />
    </>
  );
}
