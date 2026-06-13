import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/site";

export function Industries() {
  return (
    <section id="industries" className="border-y border-line bg-surface py-24 sm:py-28 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Industries"
            title="Built for the teams shaping physical products."
            description="From a single critical prototype to a repeatable production run, our processes adapt to your industry’s pace and quality requirements."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            const isWide = index < 2;
            return (
              <Reveal
                key={industry.title}
                delay={index * 0.05}
                className={isWide ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <a
                  href="/quote"
                  className="group flex min-h-[260px] flex-col rounded-2xl border border-line bg-card p-7 transition-all duration-300 hover:border-ink/15 hover:shadow-card sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <Icon className="size-6 text-accent" strokeWidth={1.45} />
                    <ArrowUpRight className="size-4 text-ink-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </div>
                  <div className="mt-auto pt-14">
                    <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-label text-ink-muted">
                      {industry.metric}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-ink">
                      {industry.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-ink-secondary">
                      {industry.description}
                    </p>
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
