import { env } from "@/config/env";
import { siteConfig } from "@/config/site";

export const ORGANIZATION_ID = `${env.siteUrl}/#organization`;
export const WEBSITE_ID = `${env.siteUrl}/#website`;

export function toAbsoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${env.siteUrl}${normalized === "/" ? "" : normalized}`;
}

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: env.siteUrl,
    description: siteConfig.description,
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: env.siteUrl,
    description: siteConfig.description,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export function buildBreadcrumbListSchema(
  items: readonly BreadcrumbSchemaItem[]
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}) {
  const url = toAbsoluteUrl(path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    ...(serviceType ? { serviceType } : {}),
    provider: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildCollectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items?: readonly { name: string; description?: string; path: string }[];
}) {
  const url = toAbsoluteUrl(path);
  return {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    ...(items && items.length > 0
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              ...(item.description ? { description: item.description } : {}),
              url: toAbsoluteUrl(item.path),
            })),
          },
        }
      : {}),
  };
}

export function buildAboutPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = toAbsoluteUrl(path);
  return {
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildContactPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const url = toAbsoluteUrl(path);
  return {
    "@type": "ContactPage",
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    mainEntity: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildJsonLdGraph(nodes: readonly Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
