import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Code2, Compass, Plug } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { JsonLd } from "@/components/shared/json-ld";
import { designSystem } from "@/config/design";
import { servicesOverviewData, type ServiceSlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbListSchema,
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildServiceSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: servicesOverviewData.seo.title,
  description: servicesOverviewData.seo.description,
  path: "/services",
});

const serviceIconMap: Record<ServiceSlug, typeof Code2> = {
  "ai-development": Code2,
  "ai-consulting": Compass,
  "ai-integration": Plug,
};

export default function ServicesOverviewPage() {
  const jsonLd = buildJsonLdGraph([
    buildOrganizationSchema(),
    buildServiceSchema({
      name: servicesOverviewData.seo.title,
      description: servicesOverviewData.seo.description,
      path: "/services",
      serviceType: "AI Development, AI Consulting, AI Integration",
    }),
    buildBreadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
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
                Services
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              {servicesOverviewData.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {servicesOverviewData.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {servicesOverviewData.subheadline}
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
            eyebrow="Service Pillars"
            title="Three core services, clear scope"
            description="Select a service area below to review capabilities, use cases, implementation approach, and technologies."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {servicesOverviewData.services.map((service) => {
              const Icon = serviceIconMap[service.slug];
              return (
                <Card
                  key={service.slug}
                  className="flex flex-col justify-between transition-colors hover:border-brand/50"
                >
                  <div>
                    <CardHeader>
                      <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-accent text-brand">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.summary}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="rounded-md bg-surface-subtle p-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Best When
                        </p>
                        <p className="mt-1 text-sm text-foreground">
                          {service.bestWhen}
                        </p>
                      </div>

                      <ul className="space-y-2">
                        {service.keyFocus.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>

                  <CardFooter className="border-t border-border pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                    >
                      {service.ctaLabel}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Service Selection Guide"
            title="Which engagement fits your current stage?"
            description="Many clients start with AI Consulting to validate scope, then proceed to AI Development or AI Integration."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {servicesOverviewData.selectionGuide.map((item) => (
              <Card key={item.question} className="flex flex-col justify-between">
                <CardHeader>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    {item.question}
                  </p>
                  <CardTitle className="pt-1 text-lg">
                    {item.recommendation}
                  </CardTitle>
                  <CardDescription>{item.detail}</CardDescription>
                </CardHeader>
                <CardFooter className="border-t border-border pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                  >
                    Learn more
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className={cn(designSystem.section.default, "bg-surface-subtle")}>
        <Container>
          <div className="rounded-xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
              Custom Project-Based Quotations
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Not sure where to begin? Let&apos;s scope your requirements.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed opacity-85">
              Quotations depend on project scope, complexity, integrations, and infrastructure needs. Book a consultation to discuss your goals.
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
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
