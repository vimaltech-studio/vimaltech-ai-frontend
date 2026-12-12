import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/sections/service-detail-template";
import { serviceDetailsBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";

const service = serviceDetailsBySlug["ai-development"];

export const metadata: Metadata = buildPageMetadata({
  title: service.seo.title,
  description: service.seo.description,
  path: service.path,
});

export default function AiDevelopmentPage() {
  return <ServiceDetailTemplate service={service} />;
}
