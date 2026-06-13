import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { capabilities } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FinalCTA() {
  return (
    <section id="quote" className="bg-background py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="noise relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-16 shadow-soft sm:px-12 sm:py-20 lg:px-20 lg:py-24">
            <div className="absolute inset-0 bg-hairline-grid bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(circle_at_center,black,transparent_80%)]" />
            <div className="absolute -right-24 -top-40 size-[480px] rounded-full bg-accent/[0.08] blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-4xl text-center">
              <p className="text-[0.68rem] font-semibold uppercase tracking-label text-accent">
                Start your next build
              </p>
              <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.02] tracking-tightest text-ink sm:text-6xl lg:text-7xl">
                Turn your design into a production-ready part.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-ink-secondary sm:text-lg">
                Configure your part for a live estimate, then send it straight to our team on
                WhatsApp to confirm pricing and start production.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/quote" showArrow>
                  Configure your part
                </Button>
                <Button
                  href={buildWhatsAppUrl(
                    "Hi 3D DAIC 👋 — I'd like to talk about a 3D printing project.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="size-4" />
                </Button>
              </div>

              <div className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-4 border-t border-line pt-8">
                {capabilities.map((capability) => {
                  const Icon = capability.icon;
                  return (
                    <span
                      key={capability.label}
                      className="inline-flex items-center gap-2 text-xs text-ink-muted"
                    >
                      <Icon className="size-4 text-accent" strokeWidth={1.6} />
                      {capability.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
