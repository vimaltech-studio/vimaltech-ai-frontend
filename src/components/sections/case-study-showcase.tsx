import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldAlert } from "lucide-react";
import { ArchitectureDiagram } from "@/components/sections/architecture-diagram";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { CaseStudyItem } from "@/data/case-studies";
import { cn } from "@/lib/utils/cn";

interface CaseStudyShowcaseProps {
  study: CaseStudyItem;
}

export function CaseStudyShowcase({ study }: CaseStudyShowcaseProps) {
  return (
    <Card id={study.id} className="scroll-mt-24 overflow-hidden">
      <CardHeader className="border-b border-border bg-card">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="brand">{study.label}</Badge>
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {study.category}
            </span>
          </div>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "self-start sm:self-auto"
            )}
          >
            Discuss Similar Architecture
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <CardTitle className="pt-2 text-2xl sm:text-3xl">{study.title}</CardTitle>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {study.introduction}
        </p>
      </CardHeader>

      <CardContent className="space-y-8 pt-6">
        {/* Business Problem & Proposed Solution */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface-subtle p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Business Problem
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              {study.businessProblem}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface-subtle p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">
              Proposed Solution
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              {study.proposedSolution}
            </p>
          </div>
        </div>

        {/* System Architecture Diagram */}
        <ArchitectureDiagram
          title={study.title}
          summary={study.architectureSummary}
          nodes={study.architectureFlow}
        />

        {/* Capability Scope: Verified vs Proposed vs Future */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Capability Verification &amp; Scope Distinction
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-brand" />
                <span>Implemented &amp; Verified</span>
              </div>
              <ul className="mt-3 space-y-2">
                {study.capabilityScope.implementedAndVerified.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                <Layers aria-hidden="true" className="h-4 w-4 text-brand" />
                <span>Proposed Architecture</span>
              </div>
              <ul className="mt-3 space-y-2">
                {study.capabilityScope.proposedArchitecture.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                <Compass aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                <span>Potential Future Capabilities</span>
              </div>
              <ul className="mt-3 space-y-2">
                {study.capabilityScope.potentialFutureCapabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Implementation Approach & Technical Considerations */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Implementation Approach
            </h3>
            <ol className="mt-3 space-y-2">
              {study.implementationApproach.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-brand">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <ShieldAlert aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Technical Considerations
              </h3>
            </div>
            <ul className="mt-3 space-y-2">
              {study.technicalConsiderations.map((consideration) => (
                <li
                  key={consideration}
                  className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  />
                  <span>{consideration}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technology Stack & Potential Business Applications */}
        <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Representative Technology Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {study.technologyStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Potential Business Applications
            </h3>
            <ul className="mt-3 space-y-1.5">
              {study.potentialBusinessApplications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-2 text-sm text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-subtle pt-4">
        <span className="text-xs text-muted-foreground">Related Resources:</span>
        <div className="flex flex-wrap gap-4">
          {study.relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
            >
              {link.label}
              <ArrowRight aria-hidden="true" className="h-3 w-3" />
            </Link>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
