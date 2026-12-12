import type { Metadata } from "next";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";

interface MetadataImageOptions {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  absoluteTitle?: boolean;
  image?: MetadataImageOptions;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  noIndex = false,
  absoluteTitle = false,
  image,
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${env.siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const resolvedImageUrl = image
    ? image.url.startsWith("http")
      ? image.url
      : `${env.siteUrl}${image.url.startsWith("/") ? image.url : `/${image.url}`}`
    : `${env.siteUrl}/opengraph-image`;
  const resolvedImageAlt = image?.alt ?? `${siteConfig.name} — ${siteConfig.tagline}`;
  const resolvedWidth = image ? image.width : 1200;
  const resolvedHeight = image ? image.height : 630;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type,
      images: [
        {
          url: resolvedImageUrl,
          alt: resolvedImageAlt,
          ...(resolvedWidth ? { width: resolvedWidth } : {}),
          ...(resolvedHeight ? { height: resolvedHeight } : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
