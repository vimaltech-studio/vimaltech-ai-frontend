import { Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { designSystem } from "@/config/design";
import { whyChooseUs } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-vimal-tech-ai"
      className={cn(
        designSystem.section.default,
        "border-b border-border bg-surface-subtle"
      )}
    >
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Why Vimal Tech AI"
            title="Engineering rigor paired with practical business consulting"
            description="Businesses choose Vimal Tech AI when they want honest technical guidance, clean software architecture, and AI systems built for long-term ownership."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          {whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-border bg-card p-6"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
