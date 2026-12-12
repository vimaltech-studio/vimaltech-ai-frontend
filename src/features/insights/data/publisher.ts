import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import type { Publisher } from "@/types";

export const insightPublisher: Publisher = {
  name: siteConfig.name,
  url: env.siteUrl,
  logo: {
    url: `${env.siteUrl}/favicon.ico`,
  },
};
