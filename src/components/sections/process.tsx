import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/site";

export function Process() {
  return (
    <section id="process" className="bg-background py-24 sm:py-28 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Simple by design"
            title="Your part, in production in minutes."
            description="A transparent workflow keeps your team moving. Configure online when you want speed, or bring in our engineers when the part demands a closer look."
          />
        </Reveal>

        <div className="relative mt-16 lg:mt-24">
          <div className="absolute left-[1.375rem] top-8 hidden h-px w-[calc(100%-2.75rem)] bg-line lg:block" />
          <div className="grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.08}>
                  <div className="group relative h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:bg-card lg:border-transparent lg:bg-transparent lg:px-0 lg:py-0 lg:hover:bg-transparent">
                    <div className="relative z-10 flex items-center justify-between lg:block">
                      <div className="grid size-11 place-items-center rounded-full border border-line bg-card text-accent shadow-[0_0_0_8px_#0A0A0A] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="size-4" strokeWidth={1.7} />
                      </div>
                      <span className="text-[0.62rem] font-semibold tracking-label text-ink-muted lg:hidden">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="mt-7 lg:pr-5 lg:pt-3">
                      <span className="hidden text-[0.62rem] font-semibold tracking-label text-ink-muted lg:block">
                        0{index + 1}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-ink-secondary">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
