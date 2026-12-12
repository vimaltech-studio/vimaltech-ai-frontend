import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import { developmentProcess } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function ProcessSection() {
  return (
    <section
      id="process"
      className={cn(designSystem.section.default, "border-b border-border bg-background")}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="How We Work"
            title="A structured process from discovery to production"
            description="Clear milestones, transparent scoping, and custom project-based quotations at every stage of engagement."
          />
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "brand", size: "default" }),
              "self-start sm:self-auto"
            )}
          >
            Discuss Your AI Project
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {developmentProcess.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-lg border border-border bg-card p-6"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">
                Step {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
