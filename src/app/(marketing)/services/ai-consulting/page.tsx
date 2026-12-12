import type { Metadata } from "next";
import { ServiceDetailTemplate } from "@/components/sections/service-detail-template";
import { serviceDetailsBySlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo/metadata";

const service = serviceDetailsBySlug["ai-consulting"];

export const metadata: Metadata = buildPageMetadata({
  title: service.seo.title,
  description: service.seo.description,
  path: service.path,
});

export default function AiConsultingPage() {
  return <ServiceDetailTemplate service={service} />;
}
