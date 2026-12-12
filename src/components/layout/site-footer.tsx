import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

const serviceLinks = [
  { label: "AI Development", href: "/services/ai-development" },
  { label: "AI Consulting", href: "/services/ai-consulting" },
  { label: "AI Integration", href: "/services/ai-integration" },
  { label: "All Services", href: "/services" },
] as const;

const companyLinks = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Technology", href: "/technology" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-subtle text-foreground">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-md bg-brand text-xs font-bold text-brand-foreground"
              >
                VT
              </span>
              <span>{siteConfig.name}</span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <p className="text-xs text-muted-foreground">
              Serving {siteConfig.markets.join(", ")} · {siteConfig.pricingModel}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Services</h2>
            <ul className="mt-3 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Company</h2>
            <ul className="mt-3 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <Link
            href={siteConfig.primaryCta.href}
            className="font-medium text-brand hover:underline"
          >
            {siteConfig.primaryCta.label} →
          </Link>
        </div>
      </Container>
    </footer>
  );
}
