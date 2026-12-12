import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

export function CodeBlock({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  return (
    <pre
      className={cn(
        "my-6 overflow-x-auto rounded-lg border border-border bg-primary p-4 font-mono text-xs leading-relaxed text-primary-foreground sm:text-sm",
        className
      )}
      {...props}
    >
      {children}
    </pre>
  );
}
