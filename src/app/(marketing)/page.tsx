import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturedDemosSection } from "@/components/sections/featured-demos-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { TrustExpertiseSection } from "@/components/sections/trust-expertise-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const jsonLd = buildJsonLdGraph([
    buildOrganizationSchema(),
    buildWebSiteSchema(),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <HeroSection />
      <TrustExpertiseSection />
      <ServicesSection />
      <SolutionsSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <FeaturedDemosSection />
      <TechnologySection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
