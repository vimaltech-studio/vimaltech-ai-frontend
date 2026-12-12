import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Globe,
  Headphones,
  Workflow,
  Zap,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { designSystem } from "@/config/design";
import { solutionsOverview, type SolutionItem } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

const iconMap: Record<SolutionItem["icon"], typeof Headphones> = {
  headphones: Headphones,
  "book-open": BookOpen,
  "file-text": FileText,
  workflow: Workflow,
  globe: Globe,
  zap: Zap,
};

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className={cn(
        designSystem.section.default,
        "border-b border-border bg-surface-subtle"
      )}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="AI Solutions"
            title="Practical AI systems built for everyday operations"
            description="We architect targeted solutions that reduce manual bottlenecks, organize institutional knowledge, and modernize customer and internal workflows."
          />
          <Link
            href="/solutions"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "self-start sm:self-auto"
            )}
          >
            Explore AI Solutions
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutionsOverview.map((solution) => {
            const Icon = iconMap[solution.icon];
            return (
              <Card key={solution.title} className="flex flex-col justify-between">
                <CardHeader>
                  <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-accent text-brand">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <CardTitle className="text-base">{solution.title}</CardTitle>
                  <CardDescription>{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="border-t border-border pt-3 text-xs font-medium text-foreground">
                    Outcome:{" "}
                    <span className="font-normal text-muted-foreground">
                      {solution.outcome}
                    </span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
