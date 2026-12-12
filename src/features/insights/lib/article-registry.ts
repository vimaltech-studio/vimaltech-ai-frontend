import fs from "node:fs";
import type { Article, Author, Category, CategoryId, TocHeading } from "@/types";
import { articleDefinitions } from "@/features/insights/data/articles";
import { authorById, insightAuthors } from "@/features/insights/data/authors";
import { categoryById, insightCategories } from "@/features/insights/data/categories";
import { insightPublisher } from "@/features/insights/data/publisher";
import { extractTocHeadings, getRelatedArticlesFor } from "./article-utils";
import { getArticleMdxPath, validateArticleRegistry } from "./article-validation";
import { calculateReadingTimeMinutes } from "./reading-time";

let validated = false;

function ensureValidated(): void {
  if (!validated) {
    validateArticleRegistry(articleDefinitions, insightCategories, insightAuthors);
    validated = true;
  }
}

function readMdxSource(slug: string): string {
  const filePath = getArticleMdxPath(slug);
  if (!fs.existsSync(filePath)) {
    return "";
  }
  return fs.readFileSync(filePath, "utf8");
}

function hydratePublishedArticles(): readonly Article[] {
  ensureValidated();

  return articleDefinitions
    .filter((article) => article.status === "published")
    .map((article) => {
      const source = readMdxSource(article.slug);
      return {
        ...article,
        readingTimeMinutes: calculateReadingTimeMinutes(source),
      };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedArticles(): readonly Article[] {
  return hydratePublishedArticles();
}

export function getFeaturedArticles(): readonly Article[] {
  return hydratePublishedArticles().filter((article) => article.featured);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return hydratePublishedArticles().find((article) => article.slug === slug);
}

export function getArticlesByCategory(categoryId: CategoryId): readonly Article[] {
  return hydratePublishedArticles().filter(
    (article) => article.categoryId === categoryId
  );
}

export function getArticleToc(slug: string): readonly TocHeading[] {
  const article = getArticleBySlug(slug);
  if (!article) return [];
  return extractTocHeadings(readMdxSource(article.slug));
}

export function getRelatedArticles(
  article: Article,
  limit = 3
): readonly Article[] {
  return getRelatedArticlesFor(article, hydratePublishedArticles(), limit);
}

export function getAllCategories(): readonly Category[] {
  return insightCategories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categoryById[slug as CategoryId];
}

export function getAuthorById(id: string): Author | undefined {
  return authorById[id];
}

export function getPublisher() {
  return insightPublisher;
}
