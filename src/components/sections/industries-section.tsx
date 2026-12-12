import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import { industriesServed } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className={cn(designSystem.section.default, "border-b border-border bg-background")}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Industries Served"
            title="Domain-aware AI across diverse business sectors"
            description="We adapt AI architectures to the operational realities, data formats, and review workflows of each industry."
          />
          <Link
            href="/industries"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "self-start sm:self-auto"
            )}
          >
            View Industries
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industriesServed.map((industry) => (
            <div
              key={industry.name}
              className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-brand/50"
            >
              <h3 className="text-base font-semibold text-foreground">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {industry.application}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
