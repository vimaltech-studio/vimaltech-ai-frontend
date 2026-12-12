import { Container } from "@/components/layout/container";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { CategoryNavigation } from "@/features/insights/components/category-navigation";
import type { Category, CategoryId } from "@/types";

interface InsightsHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: readonly BreadcrumbItem[];
  categories: readonly Category[];
  activeCategorySlug?: CategoryId;
}

export function InsightsHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  categories,
  activeCategorySlug,
}: InsightsHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-accent)_0%,transparent_55%)] opacity-60"
      />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} />

        <div className="max-w-3xl">
          <Badge variant="brand" className="px-3 py-1 text-xs font-semibold">
            {eyebrow}
          </Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-10">
          <CategoryNavigation
            categories={categories}
            activeSlug={activeCategorySlug}
          />
        </div>
      </Container>
    </section>
  );
}
