import { SectionHeader } from "@/components/shared/section-header";
import { ArticleCard } from "@/features/insights/components/article-card";
import { authorById } from "@/features/insights/data/authors";
import { categoryById } from "@/features/insights/data/categories";
import type { Article } from "@/types";

interface FeaturedArticlesProps {
  articles: readonly Article[];
}

export function FeaturedArticles({ articles }: FeaturedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Featured"
        title="Highlighted engineering & strategy guides"
        description="In-depth articles covering AI system architecture, model selection, and practical implementation."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            category={categoryById[article.categoryId]}
            author={authorById[article.authorId]}
          />
        ))}
      </div>
    </div>
  );
}
