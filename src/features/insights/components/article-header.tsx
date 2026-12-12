import Link from "next/link";
import { Calendar, Clock, User } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { designSystem } from "@/config/design";
import { formatArticleDate } from "@/features/insights/lib/article-utils";
import { cn } from "@/lib/utils/cn";
import type { Article, Author, Category } from "@/types";

interface ArticleHeaderProps {
  article: Article;
  category: Category;
  author: Author;
}

export function ArticleHeader({
  article,
  category,
  author,
}: ArticleHeaderProps) {
  return (
    <header className={cn(designSystem.hero.section, "py-12 sm:py-16")}>
      <div
        aria-hidden="true"
        className={designSystem.hero.glow}
      />
      <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: category.name, href: `/insights/category/${category.slug}` },
            { label: article.title },
          ]}
        />

        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/insights/category/${category.slug}`}>
            <Badge variant="brand">{category.name}</Badge>
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{article.readingTimeMinutes} min read</span>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
          {article.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground">
          <div className="inline-flex items-center gap-1.5">
            <User aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
            <span>
              By <strong className="font-medium text-foreground">{author.name}</strong>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5">
            <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
            <span>
              Published{" "}
              <time dateTime={article.publishedAt}>
                {formatArticleDate(article.publishedAt)}
              </time>
            </span>
          </div>

          {article.updatedAt ? (
            <div>
              <span>
                Updated{" "}
                <time dateTime={article.updatedAt}>
                  {formatArticleDate(article.updatedAt)}
                </time>
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
