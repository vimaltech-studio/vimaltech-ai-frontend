export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: readonly NavItem[];
}

export const mainNavigation: readonly NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "AI Development",
        href: "/services/ai-development",
        description: "Custom AI applications, RAG systems, chatbots, and agents.",
      },
      {
        label: "AI Consulting",
        href: "/services/ai-consulting",
        description: "AI strategy, readiness assessments, and architecture planning.",
      },
      {
        label: "AI Integration",
        href: "/services/ai-integration",
        description: "Integrate LLMs and AI APIs into existing business software.",
      },
    ],
  },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Technology", href: "/technology" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;
