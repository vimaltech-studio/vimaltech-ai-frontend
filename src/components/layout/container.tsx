import type { ElementType, HTMLAttributes } from "react";
import { designSystem } from "@/config/design";
import { cn } from "@/lib/utils/cn";

type ContainerVariant = keyof typeof designSystem.container;

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ContainerVariant;
  as?: ElementType;
}

export function Container({
  variant = "default",
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(designSystem.container[variant], className)}
      {...props}
    />
  );
}
