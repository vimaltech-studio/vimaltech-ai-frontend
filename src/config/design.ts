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
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
} as const;
