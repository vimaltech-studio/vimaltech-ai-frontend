import Link from "next/link";
import type { Author } from "@/types";

interface ArticleAuthorProps {
  author: Author;
}

export function ArticleAuthor({ author }: ArticleAuthorProps) {
  return (
    <section
      aria-label="About the author"
      className="rounded-lg border border-border bg-card p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Written By
      </p>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            {author.name}
          </h2>
          <p className="text-xs font-medium text-brand">{author.role}</p>
        </div>
        {author.profileUrl ? (
          <Link
            href="/about"
            className="text-xs font-medium text-brand hover:underline"
          >
            Author &amp; Agency Profile →
          </Link>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {author.bio}
      </p>
    </section>
  );
}
