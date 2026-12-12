import Link from "next/link";
import type { Category, CategoryId } from "@/types";
import { cn } from "@/lib/utils/cn";

interface CategoryNavigationProps {
  categories: readonly Category[];
  activeSlug?: CategoryId;
}

export function CategoryNavigation({
  categories,
  activeSlug,
}: CategoryNavigationProps) {
  return (
    <nav aria-label="Article categories" className="flex flex-wrap gap-2">
      <Link
        href="/insights"
        className={cn(
          "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
          !activeSlug
            ? "border-brand bg-brand text-brand-foreground"
            : "border-border bg-card text-muted-foreground hover:border-brand/50 hover:text-foreground"
        )}
      >
        All Insights
      </Link>
      {categories.map((category) => {
        const isActive = activeSlug === category.slug;
        return (
          <Link
            key={category.id}
            href={`/insights/category/${category.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              isActive
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-card text-muted-foreground hover:border-brand/50 hover:text-foreground"
            )}
          >
            {category.name}
          </Link>
        );
      })}
    </nav>
  );
}
