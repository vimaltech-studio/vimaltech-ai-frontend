export const siteConfig = {
  name: "Vimal Tech AI",
  tagline: "AI Development Agency-Consultancy",
  description:
    "Vimal Tech AI is an AI development agency-consultancy helping startups, SMBs, and enterprises design, build, and integrate practical AI applications.",
  url: "https://ai.vimaltech.dev",
  github: {
    organization: "vimaltech-studio",
    repositoryUrl: "https://github.com/vimaltech-studio/vimaltech-ai-frontend",
  },
  markets: [
    "India",
    "United States",
    "United Kingdom",
    "Europe",
    "International",
  ],
  pricingModel: "Custom project-based quotations",
  primaryCta: {
    label: "Book a Consultation",
    href: "/contact",
  },
} as const;

export type SiteConfig = typeof siteConfig;
