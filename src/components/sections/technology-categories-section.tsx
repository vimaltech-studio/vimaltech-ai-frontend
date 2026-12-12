import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TechnologyCategory } from "@/data/technology";

interface TechnologyCategoriesSectionProps {
  categories: readonly TechnologyCategory[];
}

export function TechnologyCategoriesSection({
  categories,
}: TechnologyCategoriesSectionProps) {
  return (
    <div className="space-y-8">
      {categories.map((category, index) => (
        <Card key={category.id} id={category.id} className="scroll-mt-24">
          <CardHeader className="border-b border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Badge variant="outline">
                {category.items.length} {category.items.length === 1 ? "Focus Area" : "Core Technologies"}
              </Badge>
            </div>
            <CardTitle className="pt-1 text-xl sm:text-2xl">
              {category.title}
            </CardTitle>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {category.summary}
            </p>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-lg border border-border bg-surface-subtle p-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-foreground">
                      {item.role}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">When selected: </span>
                    {item.whenUsed}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
