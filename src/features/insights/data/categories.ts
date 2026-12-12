import type { Category, CategoryId } from "@/types";

export const insightCategories: readonly Category[] = [
  {
    id: "ai-fundamentals",
    name: "AI Fundamentals",
    slug: "ai-fundamentals",
    description:
      "Clear technical foundations covering Artificial Intelligence, Generative AI, and Large Language Models for business and engineering teams.",
  },
  {
    id: "ai-systems-intelligence",
    name: "AI Systems & Intelligence",
    slug: "ai-systems-intelligence",
    description:
      "Architecture guides on Retrieval-Augmented Generation (RAG), AI agents, and grounded system design.",
  },
  {
    id: "ai-automation-integration",
    name: "AI Automation & Integration",
    slug: "ai-automation-integration",
    description:
      "Practical patterns for integrating AI into existing software, APIs, and operational business workflows.",
  },
  {
    id: "ai-engineering",
    name: "AI Engineering",
    slug: "ai-engineering",
    description:
      "Full-stack AI application development, deterministic validation, reliability, and production deployment practices.",
  },
  {
    id: "business-ai-strategy",
    name: "Business AI Strategy",
    slug: "business-ai-strategy",
    description:
      "Pragmatic guidance on AI readiness, build-versus-buy trade-offs, privacy, and implementation planning.",
  },
] as const;

export const categoryById: Readonly<Record<CategoryId, Category>> =
  Object.fromEntries(insightCategories.map((c) => [c.id, c])) as Record<
    CategoryId,
    Category
  >;
