import type { Metadata } from "next";
import { ArrowRight, Check, FlaskConical, Thermometer, Weight } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "3D Printing Materials | 3D DAIC",
  description: "FDM materials we print in — PLA, ABS, PETG, ASA, and flexible TPU.",
};

const catalog = [
  {
    name: "PLA",
    code: "PLA",
    process: "FDM",
    description: "Crisp detail and vivid colours — perfect for keychains, models, gifts, and display parts.",
    strength: "Good",
    heat: "Low",
    finish: "Smooth",
    tone: "#D9D9D9",
    uses: ["Keychains", "Models", "Gifts"],
  },
  {
    name: "ABS",
    code: "ABS",
    process: "FDM",
    description: "Impact-resistant and heat-tolerant for functional parts that need to take a knock.",
    strength: "High",
    heat: "High",
    finish: "Matte",
    tone: "#3A3A3A",
    uses: ["Housings", "Brackets", "Functional parts"],
  },
  {
    name: "PETG",
    code: "PETG",
    process: "FDM",
    description: "Strong, slightly flexible, and chemical-resistant — great for brackets and housings.",
    strength: "High",
    heat: "Medium",
    finish: "Glossy",
    tone: "#C98A3A",
    uses: ["Brackets", "Housings", "Containers"],
  },
  {
    name: "ASA",
    code: "ASA",
    process: "FDM",
    description: "Weather- and UV-resistant for parts that live outdoors without fading or going brittle.",
    strength: "High",
    heat: "High",
    finish: "Matte",
    tone: "#8A8A8A",
    uses: ["Outdoor parts", "Signage", "Automotive"],
  },
  {
    name: "Flexible TPU",
    code: "TPU",
    process: "FDM",
    description: "Rubber-like flexibility for seals, grips, protective parts, and flexible mechanisms.",
    strength: "Flexible",
    heat: "Medium",
    finish: "Soft touch",
    tone: "#4B4B4B",
    uses: ["Seals", "Grips", "Phone cases"],
  },
];

export default function MaterialsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Material library"
        title="The materials we print in."
        description="We print in five reliable FDM materials — PLA, ABS, PETG, ASA, and flexible TPU — each available in a Standard or Painted finish. Tell us how the part will be used and we'll help you pick."
      >
        <Button href="/quote" showArrow>
          Quote a material
        </Button>
        <Button href="/contact" variant="secondary">
          Get a recommendation
        </Button>
      </PageHero>

      <section className="py-24 sm:py-28 lg:py-36">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Material catalog"
              title="Five materials, all FDM."
              description="A focused line-up we know inside-out — so every print is dependable, repeatable, and finished the way you want it."
            />
          </Reveal>
          <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {catalog.map((material, index) => (
              <Reveal key={material.code} delay={index * 0.04}>
                <article className="group h-full overflow-hidden rounded-2xl border border-line bg-card">
                  <div
                    className="relative h-48 overflow-hidden border-b border-line"
                    style={{
                      background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,.22), transparent 24%), linear-gradient(145deg, ${material.tone}, #20201e)`,
                    }}
                  >
                    <div className="absolute inset-[22%] rounded-[2.5rem] border border-black/20 bg-black/10 shadow-soft transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[0.62rem] font-semibold tracking-label text-white/75 backdrop-blur">
                      {material.code}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-label text-accent">
                      {material.process}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight">{material.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-ink-secondary">
                      {material.description}
                    </p>
                    <div className="mt-6 grid grid-cols-3 gap-2 border-y border-line py-5">
                      {[
                        [Weight, "Strength", material.strength],
                        [Thermometer, "Heat", material.heat],
                        [FlaskConical, "Finish", material.finish],
                      ].map(([Icon, label, value]) => {
                        const ItemIcon = Icon as typeof Weight;
                        return (
                          <div key={label as string}>
                            <ItemIcon className="size-3.5 text-ink-muted" />
                            <p className="mt-2 text-[0.6rem] uppercase tracking-label text-ink-muted">
                              {label as string}
                            </p>
                            <p className="mt-1 text-xs font-medium text-ink">{value as string}</p>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {material.uses.map((use) => (
                        <span
                          key={use}
                          className="rounded-full border border-line bg-surface px-2.5 py-1 text-[0.65rem] text-ink-secondary"
                        >
                          {use}
                        </span>
                      ))}
                    </div>
                    <a
                      href="/quote"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      Configure material
                      <ArrowRight className="size-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Selection support"
            title="Start with the engineering requirement."
            description="A familiar material name is not always the right manufacturing choice. We compare load, temperature, chemical exposure, surface finish, tolerance, and quantity before recommending a process."
          />
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            {[
              "Mechanical and impact loading",
              "Operating and peak temperature",
              "Chemical and UV exposure",
              "Tolerance and surface requirements",
              "Quantity and repeat production needs",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 border-b border-line py-4 text-sm text-ink-secondary first:pt-0 last:border-0 last:pb-0"
              >
                <Check className="size-4 text-accent" />
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
