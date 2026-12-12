import type { Author } from "@/types";

export const insightAuthors: readonly Author[] = [
  {
    id: "vimal-patel",
    name: "Vimal Patel",
    slug: "vimal-patel",
    role: "Founder & Principal AI Engineer, Vimal Tech AI",
    bio: "Full-stack and AI systems engineer focused on practical LLM applications, RAG architectures, Java/Spring Boot backends, and modern Next.js platforms for businesses.",
    profileUrl: "https://ai.vimaltech.dev/about",
  },
] as const;

export const authorById: Readonly<Record<string, Author>> = Object.fromEntries(
  insightAuthors.map((author) => [author.id, author])
);
