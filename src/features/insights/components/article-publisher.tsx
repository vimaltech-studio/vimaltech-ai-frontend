import Link from "next/link";
import type { Publisher } from "@/types";

interface ArticlePublisherProps {
  publisher: Publisher;
}

export function ArticlePublisher({ publisher }: ArticlePublisherProps) {
  return (
    <aside
      aria-label="Publisher information"
      className="rounded-lg border border-border bg-surface-subtle p-5 text-xs leading-relaxed text-muted-foreground"
    >
      <p className="font-semibold uppercase tracking-wider text-foreground">
        Published by {publisher.name}
      </p>
      <p className="mt-1.5">
        {publisher.name} is an AI development agency-consultancy specializing in
        AI Development, AI Consulting, and AI Integration.{" "}
        <Link href="/contact" className="font-medium text-brand hover:underline">
          Discuss your project
        </Link>
        .
      </p>
    </aside>
  );
}
