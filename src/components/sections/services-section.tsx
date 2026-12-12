import Link from "next/link";
import { ArrowRight, Code2, Compass, Plug } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { designSystem } from "@/config/design";
import { coreServices, type CoreServiceItem } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

const iconMap: Record<CoreServiceItem["icon"], typeof Code2> = {
  code: Code2,
  compass: Compass,
  plug: Plug,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className={cn(designSystem.section.default, "border-b border-border bg-background")}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Core Services"
            title="Three focused ways we help businesses adopt AI"
            description="From strategic planning to custom application engineering and system integration, every engagement is scoped around measurable business utility."
          />
          <Link
            href="/services"
            className={cn(buttonVariants({ variant: "outline", size: "default" }), "self-start sm:self-auto")}
          >
            View All Services
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {coreServices.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card
                key={service.id}
                className="flex flex-col justify-between transition-colors hover:border-brand/50"
              >
                <div>
                  <CardHeader>
                    <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-accent text-brand">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.summary}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="rounded-md bg-surface-subtle p-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Problem Addressed
                      </p>
                      <p className="mt-1 text-sm text-foreground">
                        {service.problemSolved}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="border-t border-border pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                  >
                    Explore {service.title}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
