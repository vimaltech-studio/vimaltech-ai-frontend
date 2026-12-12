import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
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
import { featuredDemos } from "@/data/homepage";
import { cn } from "@/lib/utils/cn";

export function FeaturedDemosSection() {
  return (
    <section
      id="demonstrations"
      className={cn(
        designSystem.section.default,
        "border-b border-border bg-surface-subtle"
      )}
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Architecture Showcase"
            title="Featured AI demonstration projects"
            description="Reference architectures and internal demonstrations illustrating how Vimal Tech AI designs production-oriented AI systems."
          />
          <Link
            href="/case-studies"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "self-start sm:self-auto"
            )}
          >
            Explore Case Studies
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredDemos.map((demo) => (
            <Card key={demo.title} className="flex flex-col justify-between">
              <div>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {demo.category}
                    </span>
                    <Badge variant="brand">{demo.label}</Badge>
                  </div>
                  <CardTitle className="pt-1">{demo.title}</CardTitle>
                  <CardDescription>{demo.summary}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {demo.capabilities.map((cap) => (
                      <Badge key={cap} variant="secondary">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="border-t border-border pt-4">
                <Link
                  href={demo.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                >
                  View Architecture Details
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
