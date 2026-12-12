import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { designSystem } from "@/config/design";
import { solutionsPageData } from "@/data/solutions";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbListSchema,
  buildCollectionPageSchema,
  buildJsonLdGraph,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: solutionsPageData.seo.title,
  description: solutionsPageData.seo.description,
  path: "/solutions",
});

export default function SolutionsPage() {
  const jsonLd = buildJsonLdGraph([
    buildWebSiteSchema(),
    buildCollectionPageSchema({
      name: solutionsPageData.seo.title,
      description: solutionsPageData.seo.description,
      path: "/solutions",
      items: solutionsPageData.solutions.map((s) => ({
        name: s.title,
        description: s.aiApproach,
        path: `/solutions#${s.id}`,
      })),
    }),
    buildBreadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Solutions", path: "/solutions" },
    ]),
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
                Solutions
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              {solutionsPageData.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {solutionsPageData.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {solutionsPageData.subheadline}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Book a Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {solutionsPageData.solutions.map((solution) => (
              <a
                key={solution.id}
                href={`#${solution.id}`}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
              >
                {solution.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Solution Catalog"
            title="Six core AI solution architectures"
            description="Every solution below is customized around your data sources, existing software stack, and operational guardrails."
          />

          <div className="space-y-8">
            {solutionsPageData.solutions.map((solution) => (
              <Card
                key={solution.id}
                id={solution.id}
                className="scroll-mt-24 overflow-hidden"
              >
                <CardHeader className="border-b border-border bg-card">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                        {solution.eyebrow}
                      </p>
                      <CardTitle className="mt-1 text-2xl">
                        {solution.title}
                      </CardTitle>
                    </div>
                    <Link
                      href="/contact"
                      className={cn(
                        buttonVariants({ variant: "brand", size: "sm" }),
                        "self-start sm:self-auto"
                      )}
                    >
                      {solution.ctaLabel}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </CardHeader>

                <CardContent className="grid grid-cols-1 gap-8 pt-6 lg:grid-cols-12">
                  <div className="space-y-5 lg:col-span-6">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Business Problem
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                        {solution.businessProblem}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Proposed AI Approach
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {solution.aiApproach}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Relevant Technologies
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {solution.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
                    <div className="rounded-lg border border-border bg-surface-subtle p-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Core Capabilities
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {solution.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-lg border border-border bg-surface-subtle p-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          Potential Use Cases
                        </h3>
                        <ul className="mt-2.5 space-y-1.5">
                          {solution.useCases.map((uc) => (
                            <li
                              key={uc}
                              className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                              />
                              <span>{uc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-border bg-surface-subtle p-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                          Business Benefits
                        </h3>
                        <ul className="mt-2.5 space-y-1.5">
                          {solution.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className={cn(designSystem.section.default, "bg-background")}>
        <Container>
          <div className="rounded-xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
              Custom Project-Based Quotations
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a specific workflow or AI solution in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed opacity-85">
              Share your requirements with Vimal Tech AI to discuss architecture, integration options, and a custom project quotation.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Book a Consultation
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/industries"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                )}
              >
                Explore Industries
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
