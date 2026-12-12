import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { designSystem } from "@/config/design";
import { finalCtaData } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function FinalCtaSection() {
  return (
    <section className={cn(designSystem.section.default, "bg-background")}>
      <Container>
        <div className="rounded-xl border border-border bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
            {finalCtaData.eyebrow}
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {finalCtaData.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed opacity-85">
            {finalCtaData.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={finalCtaData.primaryCta.href}
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              {finalCtaData.primaryCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              href={finalCtaData.secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
              )}
            >
              {finalCtaData.secondaryCta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
