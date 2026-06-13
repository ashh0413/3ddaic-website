import type { Metadata } from "next";
import { Clock3, MapPin } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { WhatsAppGlyph } from "@/components/brand/whatsapp-glyph";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Engineering | 3D DAIC",
  description: "Talk with a 3D DAIC applications engineer about your manufacturing project.",
};

export default function ContactPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Contact engineering"
        title="Bring us the difficult part."
        description="Share the requirements, constraints, and target date. Our applications team will help identify the right process and a practical path to production."
      />
      <section className="py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
                Direct contact
              </p>
              <div className="mt-7 space-y-6">
                {[
                  [WhatsAppGlyph, "WhatsApp", WHATSAPP_DISPLAY],
                  [Clock3, "Hours", "Open 24 hours"],
                  [MapPin, "Location", "Varca, Fatrade, Goa 403721"],
                ].map(([Icon, label, value]) => {
                  const ItemIcon = Icon as typeof MapPin;
                  return (
                    <div key={label as string} className="flex gap-4">
                      <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent">
                        <ItemIcon className="size-4" />
                      </div>
                      <div>
                        <p className="text-xs text-ink-muted">{label as string}</p>
                        <p className="mt-1 text-sm font-medium text-ink">{value as string}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <a
                href={buildWhatsAppUrl(
                  "Hi 3D DAIC 👋 — I'd like to talk about a 3D printing project.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppGlyph className="size-4" />
                Chat on WhatsApp
              </a>
            </div>
            <div className="mt-4 rounded-2xl border border-line bg-card p-6 sm:p-8">
              <p className="text-sm font-medium text-ink">Need pricing right now?</p>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">
                Configure material, quantity, finish, and lead time to get a live estimate, then
                order directly on WhatsApp.
              </p>
              <a
                href="/quote"
                className="mt-5 inline-flex text-sm font-semibold text-accent hover:text-accent-light"
              >
                Start a quote
              </a>
            </div>
          </div>
          <ContactForm />
        </Container>
      </section>
    </PublicShell>
  );
}
