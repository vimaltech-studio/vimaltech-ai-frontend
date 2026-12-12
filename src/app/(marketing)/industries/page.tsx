import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { designSystem } from "@/config/design";
import { industriesPageData } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbListSchema,
  buildCollectionPageSchema,
  buildJsonLdGraph,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: industriesPageData.seo.title,
  description: industriesPageData.seo.description,
  path: "/industries",
});

export default function IndustriesPage() {
  const jsonLd = buildJsonLdGraph([
    buildWebSiteSchema(),
    buildCollectionPageSchema({
      name: industriesPageData.seo.title,
      description: industriesPageData.seo.description,
      path: "/industries",
      items: industriesPageData.industries.map((ind) => ({
        name: ind.name,
        path: `/industries#${ind.id}`,
      })),
    }),
    buildBreadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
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
                Industries
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              {industriesPageData.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {industriesPageData.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {industriesPageData.subheadline}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              {industriesPageData.disclaimer}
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
                href="/solutions"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Explore AI Solutions
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Sector Applications"
            title="How AI applies across eight core industries"
            description="Select an industry context to see common operational challenges, potential AI applications, and relevant technical foundations."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {industriesPageData.industries.map((industry) => (
              <Card key={industry.id} id={industry.id} className="flex flex-col justify-between">
                <CardHeader className="border-b border-border">
                  <CardTitle className="text-xl">{industry.name}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-5 pt-5">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Industry Challenges
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {industry.challenges.map((challenge) => (
                        <li
                          key={challenge}
                          className="flex items-start gap-2 text-sm leading-relaxed text-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Potential AI Applications
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {industry.potentialApplications.map((app) => (
                        <li
                          key={app}
                          className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                          />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md bg-surface-subtle p-3.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Business Opportunity
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {industry.opportunities}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-border pt-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Relevant Solutions
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {industry.relevantSolutions.map((sol) => (
                          <Badge key={sol} variant="brand">
                            {sol}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Relevant Technologies
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {industry.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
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
              Operate in a specialized domain or hybrid workflow?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed opacity-85">
              Tell us about your industry context and operational goals. Vimal Tech AI will design an architecture tailored to your exact workflows.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                Discuss Your AI Project
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                )}
              >
                View Core Services
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
