import fs from "node:fs";
import path from "node:path";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { Badge } from "@/components/ui/badge";
import { env } from "@/config/env";
import { ArticleAuthor } from "@/features/insights/components/article-author";
import { ArticleContent } from "@/features/insights/components/article-content";
import { ArticleHeader } from "@/features/insights/components/article-header";
import { ArticlePublisher } from "@/features/insights/components/article-publisher";
import { ArticleTOC } from "@/features/insights/components/article-toc";
import { RelatedArticles } from "@/features/insights/components/related-articles";
import { ShareArticle } from "@/features/insights/components/share-article";
import {
  getArticleBySlug,
  getArticleToc,
  getAuthorById,
  getCategoryBySlug,
  getPublishedArticles,
  getPublisher,
  getRelatedArticles,
} from "@/features/insights/lib/article-registry";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const author = getAuthorById(article.authorId);
  const validCoverImage =
    article.coverImage &&
    (article.coverImage.src.startsWith("https://") ||
      fs.existsSync(
        path.join(
          process.cwd(),
          "public",
          article.coverImage.src.replace(/^\/+/, "")
        )
      ))
      ? {
          url: article.coverImage.src,
          alt: article.coverImage.alt,
          width: article.coverImage.width,
          height: article.coverImage.height,
        }
      : undefined;

  const base = buildPageMetadata({
    title: article.seo.title,
    description: article.seo.description,
    path: `/insights/${article.slug}`,
    type: "article",
    image: validCoverImage,
  });

  return {
    ...base,
    keywords: article.seo.keywords ? [...article.seo.keywords] : undefined,
    authors: author ? [{ name: author.name, url: author.profileUrl }] : undefined,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: author ? [author.name] : undefined,
      tags: [...article.tags],
    },
  };
}

function ArticleLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article">
      <div className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto w-full max-w-4xl space-y-4 px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 animate-pulse rounded bg-muted" />
          <div className="flex items-center gap-3">
            <div className="h-6 w-36 animate-pulse rounded-full bg-muted" />
            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
          </div>
          <div className="h-10 w-5/6 animate-pulse rounded bg-muted sm:h-12" />
          <div className="h-5 w-full animate-pulse rounded bg-muted" />
          <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
          <div className="flex gap-6 border-t border-border pt-5">
            <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="h-6 w-1/2 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-muted" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
            <div className="my-6 h-24 w-full animate-pulse rounded-lg border border-border bg-surface-subtle" />
            <div className="h-6 w-2/5 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
          </div>

          <aside className="hidden lg:col-span-4 lg:block">
            <div className="space-y-6">
              <div className="h-48 animate-pulse rounded-lg border border-border bg-card p-5" />
              <div className="h-28 animate-pulse rounded-lg border border-border bg-surface-subtle p-5" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

async function InsightArticleView({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.categoryId);
  const author = getAuthorById(article.authorId);
  if (!category || !author) {
    notFound();
  }

  const publisher = getPublisher();
  const headings = getArticleToc(article.slug);
  const relatedArticles = getRelatedArticles(article, 3);

  const { default: MdxContent } = await import(
    `@/features/insights/content/articles/${article.slug}.mdx`
  );

  const articleUrl = article.seo.canonicalUrl ?? `${env.siteUrl}/insights/${article.slug}`;
  const categoryUrl = `${env.siteUrl}/insights/category/${category.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.seo.description,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        url: articleUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        articleSection: category.name,
        keywords: article.tags.join(", "),
        author: {
          "@type": "Person",
          name: author.name,
          jobTitle: author.role,
          ...(author.profileUrl ? { url: author.profileUrl } : {}),
        },
        publisher: {
          "@type": "Organization",
          name: publisher.name,
          url: publisher.url,
          logo: {
            "@type": "ImageObject",
            url: publisher.logo.url,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: env.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: `${env.siteUrl}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
            item: categoryUrl,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <ArticleHeader article={article} category={category} author={author} />

        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-8 lg:hidden">
                <ArticleTOC headings={headings} />
              </div>

              <ArticleContent Content={MdxContent} />

              <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                <ShareArticle title={article.title} url={articleUrl} />
              </div>

              <div className="mt-8 space-y-4">
                <ArticleAuthor author={author} />
                <ArticlePublisher publisher={publisher} />
              </div>
            </div>

            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24 space-y-6">
                <ArticleTOC headings={headings} />
                <ArticlePublisher publisher={publisher} />
              </div>
            </aside>
          </div>
        </div>
      </article>

      <RelatedArticles articles={relatedArticles} />
      <FinalCtaSection />
    </>
  );
}

export default function InsightArticlePage({ params }: ArticlePageProps) {
  return (
    <Suspense fallback={<ArticleLoadingSkeleton />}>
      <InsightArticleView params={params} />
    </Suspense>
  );
}
