import type { Article, TocHeading } from "@/types";
import { slugifyHeading } from "./heading-id";

export function extractTocHeadings(mdxSource: string): readonly TocHeading[] {
  const withoutCodeBlocks = mdxSource.replace(/```[\s\S]*?```/g, "");
  const headings: TocHeading[] = [];

  for (const line of withoutCodeBlocks.split(/\r?\n/)) {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .trim();

    if (!rawText) continue;

    headings.push({
      id: slugifyHeading(rawText),
      text: rawText,
      level,
    });
  }

  return headings;
}

export function getRelatedArticlesFor(
  target: Article,
  candidates: readonly Article[],
  limit = 3
): readonly Article[] {
  const targetTags = new Set(target.tags);

  return candidates
    .filter((candidate) => candidate.slug !== target.slug)
    .map((candidate) => {
      const sameCategory = candidate.categoryId === target.categoryId ? 2 : 0;
      const sharedTags = candidate.tags.reduce(
        (count, tag) => count + (targetTags.has(tag) ? 1 : 0),
        0
      );
      return {
        article: candidate,
        score: sameCategory + sharedTags,
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.article.publishedAt.localeCompare(a.article.publishedAt);
    })
    .slice(0, limit)
    .map((entry) => entry.article);
}

export function formatArticleDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
