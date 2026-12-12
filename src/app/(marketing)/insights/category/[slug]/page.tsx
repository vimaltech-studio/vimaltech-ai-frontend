import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { SectionHeader } from "@/components/shared/section-header";
import { designSystem } from "@/config/design";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import { ArticleGrid } from "@/features/insights/components/article-grid";
import { InsightsHero } from "@/features/insights/components/insights-hero";
import {
  getAllCategories,
  getArticlesByCategory,
  getCategoryBySlug,
} from "@/features/insights/lib/article-registry";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils/cn";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCategories().map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  return buildPageMetadata({
    title: `${category.name} | Insights`,
    description: category.description,
    path: `/insights/category/${category.slug}`,
  });
}

function CategoryLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading category insights">
      <div className={cn(designSystem.hero.section, "py-14 sm:py-20")}>
        <Container className="space-y-5">
          <div className="h-4 w-48 animate-pulse rounded bg-muted" />
          <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-muted sm:h-12" />
          <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-muted" />
          <div className="flex flex-wrap gap-2 pt-4">
            <div className="h-8 w-24 animate-pulse rounded-full bg-muted" />
            <div className="h-8 w-36 animate-pulse rounded-full bg-muted" />
            <div className="h-8 w-44 animate-pulse rounded-full bg-muted" />
          </div>
        </Container>
      </div>

      <div
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="space-y-8">
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />
            <div className="h-8 w-56 animate-pulse rounded bg-muted" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="h-64 animate-pulse rounded-lg border border-border bg-card" />
            <div className="h-64 animate-pulse rounded-lg border border-border bg-card" />
          </div>
        </Container>
      </div>
    </div>
  );
}

async function InsightsCategoryView({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const categories = getAllCategories();
  const articles = getArticlesByCategory(category.id);
  const pageUrl = `${env.siteUrl}/insights/category/${category.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `${category.name} | Insights`,
        description: category.description,
        url: pageUrl,
        isPartOf: {
          "@type": "WebSite",
          name: siteConfig.name,
          url: env.siteUrl,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: article.title,
            url: `${env.siteUrl}/insights/${article.slug}`,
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
            item: `${env.siteUrl}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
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
        eyebrow="Editorial Pillar"
        title={category.name}
        description={category.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: category.name },
        ]}
        categories={categories}
        activeCategorySlug={category.id}
      />

      <section
        className={cn(
          designSystem.section.default,
          "border-b border-border bg-surface-subtle"
        )}
      >
        <Container className="space-y-8">
          <SectionHeader
            eyebrow={category.name}
            title={`${articles.length} ${articles.length === 1 ? "published article" : "published articles"}`}
            description="Articles in this editorial pillar."
          />

          <ArticleGrid
            articles={articles}
            emptyMessage={`Articles for ${category.name} are currently in editorial preparation. Explore another pillar above or check back soon.`}
          />
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}

export default function InsightsCategoryPage({ params }: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryLoadingSkeleton />}>
      <InsightsCategoryView params={params} />
    </Suspense>
  );
}
