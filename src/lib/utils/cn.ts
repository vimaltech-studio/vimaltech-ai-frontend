/**
 * Utility for conditionally joining CSS class names.
 * Will be paired with clsx + tailwind-merge when shadcn/ui is initialized in Phase 2.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
