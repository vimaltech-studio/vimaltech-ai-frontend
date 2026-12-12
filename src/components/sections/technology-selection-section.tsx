import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import type { SelectionFactor } from "@/data/technology";
import { cn } from "@/lib/utils/cn";

interface TechnologySelectionSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  factors: readonly SelectionFactor[];
}

export function TechnologySelectionSection({
  eyebrow,
  title,
  description,
  factors,
}: TechnologySelectionSectionProps) {
  return (
    <section
      className={cn(
        designSystem.section.default,
        "border-b border-border bg-background"
      )}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          <Link
            href="/case-studies"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "self-start sm:self-auto"
            )}
          >
            See Reference Architectures
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {factors.map((item) => (
            <div
              key={item.factor}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
            >
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.factor}
                </h3>
                <p className="mt-2 text-xs font-medium text-brand">
                  {item.question}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.tradeoffGuidance}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
