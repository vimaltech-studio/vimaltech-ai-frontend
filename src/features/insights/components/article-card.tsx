import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatArticleDate } from "@/features/insights/lib/article-utils";
import type { Article, Author, Category } from "@/types";

interface ArticleCardProps {
  article: Article;
  category?: Category;
  author?: Author;
}

export function ArticleCard({ article, category, author }: ArticleCardProps) {
  return (
    <Card className="flex flex-col justify-between transition-colors hover:border-brand/40">
      <div>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {category ? (
              <Link href={`/insights/category/${category.slug}`}>
                <Badge variant="brand">{category.name}</Badge>
              </Link>
            ) : null}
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
          {author ? (
            <span className="font-medium text-foreground">{author.name}</span>
          ) : null}
          {author ? <span className="mx-1.5">·</span> : null}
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
  );
}
