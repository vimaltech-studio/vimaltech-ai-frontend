import type { MetadataRoute } from "next";
import { env } from "@/config/env";
import {
  getAllCategories,
  getPublishedArticles,
} from "@/features/insights/lib/article-registry";
import type { Article } from "@/types";

const STATIC_ROUTES: ReadonlyArray<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/ai-development", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/ai-consulting", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/ai-integration", changeFrequency: "monthly", priority: 0.85 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.85 },
  { path: "/industries", changeFrequency: "monthly", priority: 0.8 },
  { path: "/case-studies", changeFrequency: "monthly", priority: 0.8 },
  { path: "/technology", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/insights", changeFrequency: "weekly", priority: 0.85 },
];

function getLatestModifiedDate(articles: readonly Article[]): Date | undefined {
  let latestMs: number | undefined;
  for (const article of articles) {
    const timestamp = Date.parse(`${article.updatedAt ?? article.publishedAt}T00:00:00Z`);
    if (!Number.isNaN(timestamp) && (latestMs === undefined || timestamp > latestMs)) {
      latestMs = timestamp;
    }
  }
  return latestMs !== undefined ? new Date(latestMs) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = env.siteUrl;
  const publishedArticles = getPublishedArticles();
  const categories = getAllCategories();
  const latestArticleDate = getLatestModifiedDate(publishedArticles);

  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const route of STATIC_ROUTES) {
    const url = `${baseUrl}${route.path === "/" ? "" : route.path}`;
    entries.set(url, {
      url,
      ...(route.path === "/insights" && latestArticleDate
        ? { lastModified: latestArticleDate }
        : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  for (const category of categories) {
    const categoryArticles = publishedArticles.filter(
      (article) => article.categoryId === category.id
    );
    if (categoryArticles.length === 0) {
      continue;
    }

    const categoryLastModified = getLatestModifiedDate(categoryArticles);
    const url = `${baseUrl}/insights/category/${category.slug}`;
    entries.set(url, {
      url,
      ...(categoryLastModified ? { lastModified: categoryLastModified } : {}),
      changeFrequency: "weekly",
      priority: 0.75,
    });
  }

  for (const article of publishedArticles) {
    const url = `${baseUrl}/insights/${article.slug}`;
    entries.set(url, {
      url,
      lastModified: new Date(
        `${article.updatedAt ?? article.publishedAt}T00:00:00Z`
      ),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  return Array.from(entries.values());
}
