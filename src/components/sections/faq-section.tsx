import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { designSystem } from "@/config/design";
import { homepageFaqs } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function FaqSection() {
  return (
    <section
      id="faq"
      className={cn(
        designSystem.section.default,
        "border-b border-border bg-surface-subtle"
      )}
    >
      <Container variant="narrow">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Clear answers on custom project-based quotations, integration with existing systems, and how we start an engagement."
          align="center"
        />

        <div className="mt-10 space-y-3">
          {homepageFaqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg border border-border bg-card px-5 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-foreground [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
