import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Cpu, Layers, Shield } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { heroData } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-accent)_0%,transparent_55%)] opacity-60"
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
            {heroData.eyebrow}
          </Badge>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {heroData.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {heroData.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={heroData.primaryCta.href}
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              {heroData.primaryCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              href={heroData.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              {heroData.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {heroData.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-brand"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <Card className="border-border bg-surface-subtle/80">
            <CardHeader className="border-b border-border pb-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">
                Core Capabilities
              </p>
              <CardTitle className="text-xl">
                End-to-End AI Engineering & Advisory
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-brand">
                  <Cpu aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    AI Development
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Custom AI web apps, RAG assistants, chatbots, and workflow agents.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-brand">
                  <Compass aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    AI Consulting
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Readiness assessments, use-case scoping, and architecture roadmaps.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-brand">
                  <Layers aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    AI Integration
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    OpenAI, open-source LLMs, and Ollama integrated into existing systems.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Shield aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
                  India &amp; International Markets
                </span>
                <span className="font-medium text-foreground">
                  Custom Quotations
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
