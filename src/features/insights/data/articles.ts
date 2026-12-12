import type { ArticleDefinition } from "@/types";

export const articleDefinitions: readonly ArticleDefinition[] = [
  {
    id: "rag-architecture-business-knowledge",
    slug: "understanding-rag-architecture-for-business-knowledge",
    title: "Understanding RAG Architecture for Business Knowledge Systems",
    excerpt:
      "How Retrieval-Augmented Generation separates reasoning from organizational memory—and the engineering patterns required for accurate, permission-aware answers.",
    categoryId: "ai-systems-intelligence",
    tags: ["rag", "vector-search", "knowledge-assistant", "architecture"],
    authorId: "vimal-patel",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-10",
    featured: true,
    status: "published",
    seo: {
      title: "Understanding RAG Architecture for Business Knowledge Systems",
      description:
        "Learn how Retrieval-Augmented Generation (RAG) pipelines work, including document chunking, hybrid search, role-based access control, and citation grounding.",
      keywords: [
        "RAG architecture",
        "Retrieval-Augmented Generation",
        "enterprise knowledge assistant",
        "AI system design",
      ],
    },
  },
  {
    id: "commercial-apis-vs-self-hosted-llms",
    slug: "choosing-between-commercial-ai-apis-and-self-hosted-llms",
    title: "Choosing Between Commercial AI APIs and Self-Hosted LLMs",
    excerpt:
      "A practical comparison of managed AI APIs versus self-hosted open-source models using Ollama across privacy, cost structure, latency, and engineering maintenance.",
    categoryId: "business-ai-strategy",
    tags: ["openai", "ollama", "open-source-llms", "ai-strategy"],
    authorId: "vimal-patel",
    publishedAt: "2026-12-08",
    featured: true,
    status: "published",
    seo: {
      title: "Choosing Between Commercial AI APIs and Self-Hosted LLMs",
      description:
        "Compare commercial AI APIs and self-hosted open-source LLMs (such as Ollama) across data privacy, cost predictability, setup effort, and vendor-neutral architecture.",
      keywords: [
        "commercial AI APIs vs self-hosted LLMs",
        "Ollama",
        "OpenAI API",
        "AI architecture strategy",
      ],
    },
  },
] as const;
