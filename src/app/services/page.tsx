import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Factory,
  Gauge,
  Layers3,
  ScanLine,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "3D Printing Services | 3D DAIC",
  description: "Professional additive manufacturing services from rapid prototypes to production.",
};

const detailedServices = [
  {
    title: "FDM 3D Printing",
    eyebrow: "Fast, durable, economical",
    description:
      "Our core process. Engineering thermoplastics for functional parts, housings, prototypes, and custom products.",
    icon: Layers3,
    specs: ["PLA · ABS · PETG · ASA · TPU", "Standard or Painted finish", "Layer height from 0.10 mm"],
  },
  {
    title: "Custom Products",
    eyebrow: "Made to order",
    description:
      "Personalised keychains, NFC tags, gifts, and practical custom-made products — bring an idea or a file.",
    icon: Sparkles,
    specs: ["Custom keychains & NFC tags", "Choice of colour", "Clean, ready-to-use finish"],
  },
  {
    title: "Rapid Prototyping",
    eyebrow: "Iterate without delay",
    description:
      "Fast design validation backed by manufacturability feedback so you get a working part sooner.",
    icon: WandSparkles,
    specs: ["Quick turnaround", "1-3 day lead times", "Fit and function validation"],
  },
  {
    title: "CAD & Design",
    eyebrow: "From idea to printable model",
    description:
      "No file yet? We'll model your idea into a manufacturable 3D design and print it in-house.",
    icon: WandSparkles,
    specs: ["3D modeling from a sketch", "Print-ready optimisation", "Design tweaks included"],
  },
];

export default function ServicesPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Manufacturing services"
        title="The right process for every stage of development."
        description="Move from early geometry studies to production-ready components with one accountable manufacturing partner."
        aside={
          <div className="grid grid-cols-2 gap-3">
            {[
              ["5", "FDM materials"],
              ["24 hr", "Typical turnaround"],
              ["5.0★", "Customer rating"],
              ["Goa", "Based in"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-line bg-card p-5">
                <p className="text-2xl font-semibold tracking-tight">{value}</p>
                <p className="mt-2 text-xs text-ink-muted">{label}</p>
              </div>
            ))}
          </div>
        }
      >
        <Button href="/quote" showArrow>
          Start a quote
        </Button>
        <Button href="/contact" variant="secondary">
          Talk to an engineer
        </Button>
      </PageHero>

      <section className="py-24 sm:py-28 lg:py-36">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Core capabilities"
              title="Precision from prototype to production."
              description="Each process is operated under the same quality framework, with the material, finish, and inspection options your application demands."
            />
          </Reveal>
          <div className="mt-16 space-y-4 lg:mt-20">
            {detailedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 0.05}>
                  <article className="grid gap-8 rounded-2xl border border-line bg-card p-7 transition-colors hover:border-ink/15 hover:shadow-card sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                    <div>
                      <div className="grid size-11 place-items-center rounded-xl border border-line bg-surface text-accent">
                        <Icon className="size-5" />
                      </div>
                      <p className="mt-8 text-[0.64rem] font-semibold uppercase tracking-label text-accent">
                        {service.eyebrow}
                      </p>
                      <h2 className="mt-3 text-3xl font-semibold tracking-tightest">{service.title}</h2>
                      <p className="mt-4 max-w-xl text-sm leading-7 text-ink-secondary">
                        {service.description}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-line bg-background p-5 sm:p-7">
                      {service.specs.map((spec) => (
                        <div
                          key={spec}
                          className="flex items-center gap-3 border-b border-line py-4 text-sm text-ink-secondary first:pt-0 last:border-0 last:pb-0"
                        >
                          <Check className="size-4 text-accent" />
                          {spec}
                        </div>
                      ))}
                      <a
                        href="/quote"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent"
                      >
                        Configure this process
                        <ArrowRight className="size-4" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-24 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow="Quality system"
              title="Evidence, not assumptions."
              description="We combine calibrated inspection equipment with process-specific controls and clear documentation."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [Gauge, "Dimensional inspection", "Critical dimensions measured against your drawing."],
                [ScanLine, "Part traceability", "Material lot and production history retained by order."],
                [Factory, "Process control", "Documented machine, finish, and handling procedures."],
              ].map(([Icon, title, text]) => {
                const ItemIcon = Icon as typeof Gauge;
                return (
                  <div key={title as string} className="rounded-2xl border border-line bg-card p-6">
                    <ItemIcon className="size-5 text-accent" />
                    <h3 className="mt-8 text-base font-semibold">{title as string}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-secondary">{text as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="rounded-3xl border border-line bg-card p-8 text-center sm:p-14">
            <h2 className="text-3xl font-semibold tracking-tightest sm:text-5xl">
              Ready to manufacture your next part?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-ink-secondary">
              Upload your model for a fast estimate or bring us a difficult requirement.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/quote" showArrow>
                Get instant quote
              </Button>
              <Button href="/contact" variant="secondary">
                Contact engineering
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
