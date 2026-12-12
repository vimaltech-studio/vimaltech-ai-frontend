import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface CalloutProps {
  title?: string;
  variant?: "info" | "note";
  children: ReactNode;
}

export function Callout({ title, variant = "info", children }: CalloutProps) {
  return (
    <aside
      className={cn(
        "my-6 rounded-lg border p-4 text-sm leading-relaxed",
        variant === "info"
          ? "border-brand/30 bg-accent/60 text-foreground"
          : "border-border bg-surface-subtle text-foreground"
      )}
    >
      <div className="flex items-start gap-2.5">
        <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <div className="min-w-0 flex-1 space-y-1.5">
          {title ? (
            <p className="font-semibold text-foreground">{title}</p>
          ) : null}
          <div className="text-muted-foreground [&>p]:m-0">{children}</div>
        </div>
      </div>
    </aside>
  );
}
