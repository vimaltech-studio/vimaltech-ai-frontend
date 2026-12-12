import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { designSystem } from "@/config/design";
import { aboutPageData } from "@/data/about";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildAboutPageSchema,
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: aboutPageData.seo.title,
  description: aboutPageData.seo.description,
  path: "/about",
});

export default function AboutPage() {
  const jsonLd = buildJsonLdGraph([
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildAboutPageSchema({
      name: aboutPageData.seo.title,
      description: aboutPageData.seo.description,
      path: "/about",
    }),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* 1. Hero & Intro */}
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
                About
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
              {aboutPageData.eyebrow}
            </Badge>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {aboutPageData.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {aboutPageData.subheadline}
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
                Explore AI Services
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. About + Mission & Vision */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {aboutPageData.intro.title}
            </h2>
            {aboutPageData.intro.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <Card>
              <CardHeader>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                  Purpose
                </p>
                <CardTitle>{aboutPageData.missionVision.mission.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {aboutPageData.missionVision.mission.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                  Direction
                </p>
                <CardTitle>{aboutPageData.missionVision.vision.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {aboutPageData.missionVision.vision.description}
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* 3. Engineering Philosophy */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Philosophy"
            title={aboutPageData.philosophy.title}
            description={aboutPageData.philosophy.description}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {aboutPageData.philosophy.principles.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. AI Development Approach */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Delivery Lifecycle"
            title={aboutPageData.developmentApproach.title}
            description={aboutPageData.developmentApproach.description}
          />
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPageData.developmentApproach.steps.map((step) => (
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

      {/* 5. Technical Capabilities */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container>
          <SectionHeader
            eyebrow="Engineering Stack"
            title={aboutPageData.technicalCapabilities.title}
            description={aboutPageData.technicalCapabilities.description}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPageData.technicalCapabilities.groups.map((group) => (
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

      {/* 6. Quality & Security + Custom Engagement Model */}
      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Standards"
              title={aboutPageData.qualityAndSecurity.title}
              description={aboutPageData.qualityAndSecurity.description}
            />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutPageData.qualityAndSecurity.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-brand"
                    />
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="h-full">
              <CardHeader className="border-b border-border">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                  Engagement Model
                </p>
                <CardTitle>{aboutPageData.engagementModel.title}</CardTitle>
                <CardDescription>
                  {aboutPageData.engagementModel.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-5">
                {aboutPageData.engagementModel.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* 7. Final CTA */}
      <section className={cn(designSystem.section.default, "bg-background")}>
        <Container>
          <div className="rounded-xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
              Work With Vimal Tech AI
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Discuss your AI roadmap or project scope
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed opacity-85">
              Connect with Vimal Tech AI to explore how custom AI development, consulting, or integration can support your business.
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
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
                )}
              >
                Explore Services
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
