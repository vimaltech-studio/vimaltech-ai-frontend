import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { siteConfig } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { Container } from "./container";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <Container className="relative flex h-16 items-center justify-between gap-4">
        <BrandLogo priority />

        <DesktopNav />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={siteConfig.primaryCta.href}
            className={cn(
              buttonVariants({ variant: "brand", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            {siteConfig.primaryCta.label}
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
