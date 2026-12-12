import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { SectionHeader } from "@/components/shared/section-header";
import { designSystem } from "@/config/design";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import {
  ArticleSearch,
  type SearchableArticleItem,
} from "@/features/insights/components/article-search";
import { FeaturedArticles } from "@/features/insights/components/featured-articles";
import { InsightsHero } from "@/features/insights/components/insights-hero";
import { authorById } from "@/features/insights/data/authors";
import { categoryById } from "@/features/insights/data/categories";
import {
  getAllCategories,
  getFeaturedArticles,
  getPublishedArticles,
} from "@/features/insights/lib/article-registry";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights & AI Engineering Blog",
  description:
    "Technical guides and business AI strategy articles from Vimal Tech AI covering RAG architectures, LLMs, AI integration, and production engineering.",
  path: "/insights",
});

export default function InsightsPage() {
  const categories = getAllCategories();
  const featuredArticles = getFeaturedArticles();
  const publishedArticles = getPublishedArticles();

  const searchableItems: SearchableArticleItem[] = publishedArticles.map(
    (article) => ({
      article,
      categoryName: categoryById[article.categoryId]?.name ?? "Insights",
      categorySlug: article.categoryId,
      authorName: authorById[article.authorId]?.name ?? siteConfig.name,
    })
  );

  const pageUrl = `${env.siteUrl}/insights`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Insights & AI Engineering Blog",
        description:
          "Technical guides and business AI strategy articles from Vimal Tech AI.",
        url: pageUrl,
        isPartOf: {
          "@type": "WebSite",
          name: siteConfig.name,
          url: env.siteUrl,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: publishedArticles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: article.title,
            url: `${pageUrl}/${article.slug}`,
          })),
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
            item: pageUrl,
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

      <InsightsHero
        eyebrow="Vimal Tech AI Insights"
        title="AI engineering, architecture, and practical business strategy"
        description="Technical deep-dives and decision-making guides written for engineering leaders, software architects, and business stakeholders."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        categories={categories}
      />

      {featuredArticles.length > 0 ? (
        <section
          className={cn(
            designSystem.section.compact,
            "border-b border-border bg-surface-subtle"
          )}
        >
          <Container>
            <FeaturedArticles articles={featuredArticles} />
          </Container>
        </section>
      ) : null}

      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-background"
        )}
      >
        <Container className="space-y-8">
          <SectionHeader
            eyebrow="All Articles"
            title="Browse & filter insights"
            description="Search across published articles by keyword, tag, or editorial pillar."
          />

          <ArticleSearch items={searchableItems} categories={categories} />
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
