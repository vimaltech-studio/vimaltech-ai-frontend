import type { TocHeading } from "@/types";
import { cn } from "@/lib/utils/cn";

interface ArticleTOCProps {
  headings: readonly TocHeading[];
}

export function ArticleTOC({ headings }: ArticleTOCProps) {
  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-lg border border-border bg-card p-5"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
        On This Page
      </p>
      <ul className="mt-3 space-y-2">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cn(heading.level === 3 && "pl-3")}
          >
            <a
              href={`#${heading.id}`}
              className="block text-xs leading-relaxed text-muted-foreground transition-colors hover:text-brand"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
