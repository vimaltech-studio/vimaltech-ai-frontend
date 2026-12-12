import { Compass, Cpu, Layers, Shield } from "lucide-react";
import { Container } from "@/components/layout/container";
import { trustPillars, type TrustPillar } from "@/data/homepage";

const iconMap: Record<TrustPillar["icon"], typeof Cpu> = {
  cpu: Cpu,
  compass: Compass,
  shield: Shield,
  layers: Layers,
};

export function TrustExpertiseSection() {
  return (
    <section
      aria-label="Engineering principles and expertise"
      className="border-b border-border bg-surface-subtle py-12 sm:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((pillar) => {
            const Icon = iconMap[pillar.icon];
            return (
              <div
                key={pillar.title}
                className="flex flex-col gap-2.5 rounded-lg border border-border bg-card p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-brand">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-semibold text-foreground">
                    {pillar.title}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
