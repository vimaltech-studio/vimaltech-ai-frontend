export type CategoryId =
  | "ai-fundamentals"
  | "ai-systems-intelligence"
  | "ai-automation-integration"
  | "ai-engineering"
  | "business-ai-strategy";

export type ArticleStatus = "draft" | "published";

export interface ArticleSeo {
  title: string;
  description: string;
  canonicalUrl?: string;
  keywords?: readonly string[];
}

export interface ArticleCoverImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ArticleDefinition {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  categoryId: CategoryId;
  tags: readonly string[];
  authorId: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: ArticleCoverImage;
  featured: boolean;
  status: ArticleStatus;
  seo: ArticleSeo;
}

export interface Article extends ArticleDefinition {
  readingTimeMinutes: number;
}

export interface Author {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string;
  image?: string;
  profileUrl?: string;
}

export interface Publisher {
  name: string;
  url: string;
  logo: {
    url: string;
    width?: number;
    height?: number;
  };
}

export interface Category {
  id: CategoryId;
  name: string;
  slug: CategoryId;
  description: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}
