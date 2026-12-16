import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { designSystem } from "@/config/design";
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
    <footer className="relative overflow-hidden border-t border-border bg-[linear-gradient(135deg,#eef4ff_0%,#e0ecff_48%,#f5f8ff_100%)] text-foreground dark:bg-none dark:bg-background">
      <div aria-hidden="true" className={designSystem.hero.glow} />
      <Container className="relative py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
          <div className="col-span-2 space-y-3">
            <BrandLogo />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <p className="text-xs text-muted-foreground">
              Serving {siteConfig.markets.join(", ")} · {siteConfig.pricingModel}
            </p>
            <p className="pt-3 text-xs font-semibold text-foreground">
              Parent Website:{" "}
              <a
                href="https://vimaltech.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
              >
                <span>vimaltech.dev</span>
                <ExternalLink aria-hidden="true" className="h-3 w-3" />
              </a>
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-foreground/15 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © 2026 Vimal Tech AI Services. A service subdivision of{" "}
            <a
              href="https://vimaltech.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand hover:underline"
            >
              Vimal Tech
            </a>
            .
          </p>
          <a
            href="mailto:ai@vimaltech.dev"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-3.5 py-1.5 font-medium text-foreground shadow-2xs transition-colors hover:border-brand/40 hover:bg-background hover:text-brand dark:bg-surface-subtle"
          >
            <Mail aria-hidden="true" className="h-3.5 w-3.5 text-brand" />
            <span>ai@vimaltech.dev</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
