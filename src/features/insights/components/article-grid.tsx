import { ArticleCard } from "@/features/insights/components/article-card";
import { authorById } from "@/features/insights/data/authors";
import { categoryById } from "@/features/insights/data/categories";
import type { Article } from "@/types";

interface ArticleGridProps {
  articles: readonly Article[];
  emptyMessage?: string;
}

export function ArticleGrid({
  articles,
  emptyMessage = "No published articles match your selection yet.",
}: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          category={categoryById[article.categoryId]}
          author={authorById[article.authorId]}
        />
      ))}
    </div>
  );
}
