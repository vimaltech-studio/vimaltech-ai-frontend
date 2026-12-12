/**
 * Layout, spacing, and responsive container standards for Vimal Tech AI.
 * Aligned with Tailwind CSS 4 default breakpoints (sm, md, lg, xl, 2xl).
 */
export const designSystem = {
  container: {
    default: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
    narrow: "mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8",
    prose: "mx-auto w-full max-w-3xl px-4 sm:px-6",
  },
  section: {
    default: "py-16 sm:py-20 lg:py-24",
    compact: "py-12 sm:py-16",
  },
  hero: {
    section:
      "relative overflow-hidden border-b border-border bg-[linear-gradient(135deg,#eef4ff_0%,#e0ecff_48%,#f5f8ff_100%)] dark:bg-none dark:bg-background",
    glow:
      "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(29,78,216,0.16)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top_right,var(--color-accent)_0%,transparent_60%)] dark:opacity-60",
    badge:
      "border-blue-200/80 bg-white/90 px-3 py-1 text-xs font-semibold shadow-2xs dark:border-transparent dark:bg-accent",
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
} as const;
