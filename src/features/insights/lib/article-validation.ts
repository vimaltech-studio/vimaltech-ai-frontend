import fs from "node:fs";
import path from "node:path";
import type { ArticleDefinition, Author, Category } from "@/types";

const SLUG_PATTERN = /^[a-z0-9-]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function getArticlesContentDir(): string {
  return path.join(process.cwd(), "src", "features", "insights", "content", "articles");
}

export function getArticleMdxPath(slug: string): string {
  return path.join(getArticlesContentDir(), `${slug}.mdx`);
}

export function validateArticleRegistry(
  articles: readonly ArticleDefinition[],
  categories: readonly Category[],
  authors: readonly Author[]
): void {
  const categoryIds = new Set(categories.map((c) => c.id));
  const authorIds = new Set(authors.map((a) => a.id));
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const article of articles) {
    if (seenIds.has(article.id)) {
      throw new Error(`Duplicate article id detected: "${article.id}"`);
    }
    seenIds.add(article.id);

    if (seenSlugs.has(article.slug)) {
      throw new Error(`Duplicate article slug detected: "${article.slug}"`);
    }
    seenSlugs.add(article.slug);

    if (!SLUG_PATTERN.test(article.slug)) {
      throw new Error(`Invalid article slug format: "${article.slug}"`);
    }

    if (!categoryIds.has(article.categoryId)) {
      throw new Error(
        `Article "${article.slug}" references unknown categoryId "${article.categoryId}"`
      );
    }

    if (!authorIds.has(article.authorId)) {
      throw new Error(
        `Article "${article.slug}" references unknown authorId "${article.authorId}"`
      );
    }

    if (!ISO_DATE_PATTERN.test(article.publishedAt)) {
      throw new Error(
        `Article "${article.slug}" has invalid publishedAt date "${article.publishedAt}"`
      );
    }

    if (article.updatedAt && !ISO_DATE_PATTERN.test(article.updatedAt)) {
      throw new Error(
        `Article "${article.slug}" has invalid updatedAt date "${article.updatedAt}"`
      );
    }

    if (article.updatedAt && article.updatedAt < article.publishedAt) {
      throw new Error(
        `Article "${article.slug}" has updatedAt earlier than publishedAt`
      );
    }

    if (!article.seo.title.trim() || !article.seo.description.trim()) {
      throw new Error(
        `Article "${article.slug}" is missing required SEO title or description`
      );
    }

    if (article.status === "published") {
      const mdxPath = getArticleMdxPath(article.slug);
      if (!fs.existsSync(mdxPath)) {
        throw new Error(
          `Published article "${article.slug}" is missing MDX file at ${mdxPath}`
        );
      }
    }
  }
}
