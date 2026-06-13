import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="bg-background py-24 sm:py-28 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="From first article to final production."
            description="Four focused capabilities, one accountable manufacturing partner. Every project is reviewed by an engineer before production begins."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <a
                  href="/quote"
                  className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-line bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ink/15 hover:shadow-card sm:p-9"
                >
                  <div className="absolute -right-12 -top-12 size-40 rounded-full bg-accent/[0.035] blur-2xl transition-colors group-hover:bg-accent/[0.07]" />
                  <div className="flex items-start justify-between">
                    <div className="grid size-11 place-items-center rounded-xl border border-line bg-surface text-accent">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </div>
                    <span className="text-xs font-medium text-ink-muted">{service.number}</span>
                  </div>
                  <div className="mt-auto pt-16">
                    <h3 className="text-2xl font-semibold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-ink-secondary">
                      {service.description}
                    </p>
                    <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                      <span className="text-xs text-ink-muted">{service.detail}</span>
                      <ArrowUpRight className="size-4 text-ink-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
