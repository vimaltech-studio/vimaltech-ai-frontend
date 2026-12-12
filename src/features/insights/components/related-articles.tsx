import { ArticleGrid } from "@/features/insights/components/article-grid";
import { SectionHeader } from "@/components/shared/section-header";
import type { Article } from "@/types";

interface RelatedArticlesProps {
  articles: readonly Article[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section className="border-t border-border bg-surface-subtle py-14 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Continue Reading"
          title="Related insights"
          description="Additional articles on related AI architectures, engineering patterns, and strategy."
        />
        <div className="mt-8">
          <ArticleGrid articles={articles} />
        </div>
      </div>
    </section>
  );
}
