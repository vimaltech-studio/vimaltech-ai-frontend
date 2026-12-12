import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, ChevronDown, ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { designSystem } from "@/config/design";
import type { ServiceDetailData } from "@/data/services";
import {
  buildBreadcrumbListSchema,
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildServiceSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils/cn";

interface ServiceDetailTemplateProps {
  service: ServiceDetailData;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  const jsonLd = buildJsonLdGraph([
    buildOrganizationSchema(),
    buildServiceSchema({
      name: service.title,
      description: service.seo.description,
      path: service.path,
      serviceType: service.title,
    }),
    buildBreadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.title, path: service.path },
    ]),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-accent)_0%,transparent_55%)] opacity-60"
        />

        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link href="/services" className="hover:text-foreground">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                {service.title}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
                {service.eyebrow}
              </Badge>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                {service.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.subheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={service.primaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "brand", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  {service.primaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link
                  href={service.secondaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  {service.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="bg-surface-subtle/80">
                <CardHeader className="border-b border-border pb-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                    Engagement Snapshot
                  </p>
                  <CardTitle className="text-lg">
                    How {service.title} Works
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-5 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Ideal For
                    </p>
                    <p className="mt-1 text-foreground">
                      {service.engagementSnapshot.idealFor}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Delivery Focus
                    </p>
                    <p className="mt-1 text-foreground">
                      {service.engagementSnapshot.deliveryFocus}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Typical Outputs
                    </p>
                    <ul className="mt-1.5 space-y-1.5">
                      {service.engagementSnapshot.typicalOutputs.map((output) => (
                        <li
                          key={output}
                          className="flex items-start gap-2 text-muted-foreground"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-3 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Pricing: </span>
                    {service.engagementSnapshot.pricingModel}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Service Introduction */}
      <section
        className={cn(
          designSystem.section.compact,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container variant="narrow">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {service.introduction.title}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {service.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Business Problems Addressed */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Business Challenges"
              title={service.businessProblems.title}
              description={service.businessProblems.description}
            />
          </div>
          <ul className="space-y-3 lg:col-span-7">
            {service.businessProblems.items.map((problem) => (
              <li
                key={problem}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand"
                />
                <span className="text-sm leading-relaxed text-foreground">
                  {problem}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Core Capabilities */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Capabilities"
            title={service.capabilities.title}
            description={service.capabilities.description}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.items.map((cap) => (
              <Card key={cap.title}>
                <CardHeader>
                  <CardTitle className="text-base">{cap.title}</CardTitle>
                  <CardDescription>{cap.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Use Cases */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Use Cases"
            title={service.useCases.title}
            description={service.useCases.description}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {service.useCases.items.map((useCase) => (
              <Card key={useCase.title} className="flex flex-col justify-between">
                <CardHeader>
                  <CardTitle className="text-base">{useCase.title}</CardTitle>
                  <CardDescription>{useCase.scenario}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="border-t border-border pt-3 text-xs font-medium text-foreground">
                    Expected Outcome:{" "}
                    <span className="font-normal text-muted-foreground">
                      {useCase.outcome}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Expected Benefits */}
      <section
        className={cn(
          designSystem.section.compact,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Business Value"
            title={service.benefits.title}
            description={service.benefits.description}
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.benefits.items.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Implementation Approach */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Implementation Approach"
            title={service.approach.title}
            description={service.approach.description}
          />
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.approach.steps.map((step) => (
              <li
                key={step.step}
                className="flex flex-col rounded-lg border border-border bg-card p-6"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">
                  Step {step.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 8. Technologies */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Technology Capabilities"
            title={service.technologies.title}
            description={service.technologies.description}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.technologies.groups.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-border bg-card p-6"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. FAQs */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container variant="narrow">
          <SectionHeader
            eyebrow="FAQ"
            title={`${service.title} questions`}
            align="center"
          />
          <div className="mt-10 space-y-3">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-border bg-card px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. Consultation CTA */}
      <section className={cn(designSystem.section.default, "bg-surface-subtle")}>
        <Container>
          <div className="rounded-xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
              Custom Project-Based Quotations
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              {service.finalCta.headline}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed opacity-85">
              {service.finalCta.description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                {service.finalCta.primaryCtaLabel}
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                )}
              >
                Compare All Services
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
