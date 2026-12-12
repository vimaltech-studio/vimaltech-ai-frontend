import type { ComponentType } from "react";

interface ArticleContentProps {
  Content: ComponentType;
}

export function ArticleContent({ Content }: ArticleContentProps) {
  return (
    <div className="min-w-0">
      <Content />
    </div>
  );
}
