import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Callout } from "@/features/insights/components/mdx/callout";
import { CodeBlock } from "@/features/insights/components/mdx/code-block";
import { extractNodeText, slugifyHeading } from "@/features/insights/lib/heading-id";

const components: MDXComponents = {
  h2: ({ children, ...props }) => {
    const id = slugifyHeading(extractNodeText(children));
    return (
      <h2
        id={id}
        className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight text-foreground"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }) => {
    const id = slugifyHeading(extractNodeText(children));
    return (
      <h3
        id={id}
        className="mt-8 scroll-mt-24 text-xl font-semibold tracking-tight text-foreground"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p: ({ children, ...props }) => (
    <p className="mt-4 text-base leading-7 text-muted-foreground" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }) => (
    <ul
      className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-muted-foreground"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-muted-foreground"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="leading-7" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-6 border-l-2 border-brand pl-4 italic text-foreground"
      {...props}
    >
      {children}
    </blockquote>
  ),
  a: ({ href = "", children, ...props }) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link
          href={href}
          className="font-medium text-brand underline-offset-4 hover:underline"
          {...props}
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-brand underline-offset-4 hover:underline"
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({ children, className, ...props }) => {
    const isBlockCode = Boolean(className?.includes("language-"));
    if (isBlockCode) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.875em] text-foreground"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: CodeBlock,
  table: ({ children, ...props }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border-b border-border bg-surface-subtle px-4 py-2.5 font-semibold text-foreground"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="border-b border-border px-4 py-2.5 text-muted-foreground"
      {...props}
    >
      {children}
    </td>
  ),
  hr: () => <hr className="my-8 border-border" />,
  Callout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
