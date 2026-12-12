import { ArrowDown, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ArchitectureNode } from "@/data/case-studies";

interface ArchitectureDiagramProps {
  title: string;
  summary: string;
  nodes: readonly ArchitectureNode[];
}

const layerVariantMap: Record<ArchitectureNode["layer"], "secondary" | "outline" | "brand" | "default"> = {
  Input: "outline",
  Processing: "secondary",
  Intelligence: "brand",
  Output: "default",
};

export function ArchitectureDiagram({
  title,
  summary,
  nodes,
}: ArchitectureDiagramProps) {
  return (
    <div
      className="rounded-lg border border-border bg-surface-subtle p-5 sm:p-6"
      role="region"
      aria-label={`${title} system architecture flow`}
    >
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          System Architecture Flow
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground">
          {summary}
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-3 lg:grid-cols-4 lg:gap-4">
        {nodes.map((node, index) => {
          const isLast = index === nodes.length - 1;
          return (
            <li key={node.step} className="relative flex flex-col lg:flex-row lg:items-stretch">
              <div className="flex flex-1 flex-col justify-between rounded-md border border-border bg-card p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {node.step}
                    </span>
                    <Badge variant={layerVariantMap[node.layer]}>
                      {node.layer}
                    </Badge>
                  </div>
                  <h4 className="mt-2.5 text-sm font-semibold text-foreground">
                    {node.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {node.detail}
                  </p>
                </div>
              </div>

              {!isLast ? (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-1 text-muted-foreground lg:px-1.5 lg:py-0"
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
