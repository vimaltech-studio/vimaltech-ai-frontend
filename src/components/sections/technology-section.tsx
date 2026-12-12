import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import { technologyGroups } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function TechnologySection() {
  return (
    <section
      id="technology"
      className={cn(designSystem.section.default, "border-b border-border bg-background")}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Technology Stack"
            title="Modern AI and full-stack engineering foundations"
            description="We pair proven AI model integrations with reliable web, backend, database, and containerized deployment technologies."
          />
          <Link
            href="/technology"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "self-start sm:self-auto"
            )}
          >
            Explore Technology Stack
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologyGroups.map((group) => (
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
  );
}
