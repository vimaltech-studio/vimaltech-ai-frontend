"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatArticleDate } from "@/features/insights/lib/article-utils";
import type { Article, Category } from "@/types";

export interface SearchableArticleItem {
  article: Article;
  categoryName: string;
  categorySlug: string;
  authorName: string;
}

interface ArticleSearchProps {
  items: readonly SearchableArticleItem[];
  categories: readonly Category[];
}

export function ArticleSearch({ items, categories }: ArticleSearchProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(({ article, categoryName }) => {
      if (
        selectedCategory !== "all" &&
        article.categoryId !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        categoryName.toLowerCase().includes(q) ||
        article.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [items, query, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor="insights-search" className="sr-only">
            Search articles by title, topic, or tag
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic, or tag..."
            className="pl-9 pr-9"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="insights-category-filter"
            className="text-xs font-medium text-muted-foreground"
          >
            Pillar:
          </label>
          <select
            id="insights-category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="all">All Pillars</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No articles matched your search. Try another keyword or pillar.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ article, categoryName, categorySlug, authorName }) => (
            <Card
              key={article.id}
              className="flex flex-col justify-between transition-colors hover:border-brand/40"
            >
              <div>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link href={`/insights/category/${categorySlug}`}>
                      <Badge variant="brand">{categoryName}</Badge>
                    </Link>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{article.readingTimeMinutes} min read</span>
                    </span>
                  </div>
                  <CardTitle className="pt-2">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-brand focus-visible:underline"
                    >
                      {article.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="flex items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <div>
                  <span className="font-medium text-foreground">{authorName}</span>
                  <span className="mx-1.5">·</span>
                  <time dateTime={article.publishedAt}>
                    {formatArticleDate(article.publishedAt)}
                  </time>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
                >
                  Read
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
