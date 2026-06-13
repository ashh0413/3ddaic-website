import { ArrowUpRight, ImageIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolio } from "@/data/site";

export function Portfolio() {
  return (
    <section id="work" className="bg-background py-24 sm:py-28 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="A look at what we make."
            description="Custom keychains, NFC tags, functional prototypes, and engineering components — printed and finished in-house. New project photos are added here regularly."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {portfolio.map((item, index) => (
            <Reveal key={`${item.title}-${index}`} delay={(index % 3) * 0.07}>
              <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card">
                {/* Media slot — drop a real image into `item.image` to replace the placeholder. */}
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0">
                      {/* Engineering blueprint backdrop */}
                      <div className="absolute inset-0 bg-hairline-grid bg-[size:28px_28px] opacity-60" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,209,0,0.10),transparent_62%)]" />
                      <div className="absolute inset-[18%] rounded-xl border border-dashed border-accent/25" />
                      <div className="relative flex h-full flex-col items-center justify-center gap-3 text-center">
                        <span className="grid size-12 place-items-center rounded-xl border border-line bg-card text-accent transition-transform duration-500 group-hover:scale-105">
                          <ImageIcon className="size-5" strokeWidth={1.6} />
                        </span>
                        <span className="text-[0.62rem] font-semibold uppercase tracking-label text-ink-muted">
                          Project Image Coming Soon
                        </span>
                      </div>
                    </div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full border border-line bg-background/70 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-label text-ink-secondary backdrop-blur">
                    {item.category}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-line p-6">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">3D DAIC · Goa</p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-ink-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
