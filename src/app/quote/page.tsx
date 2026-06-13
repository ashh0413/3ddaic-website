import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/forms/quote-builder";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Instant 3D Printing Quote | 3D DAIC",
  description: "Upload a CAD file and configure an instant additive manufacturing estimate.",
};

export default function QuotePage() {
  return (
    <PublicShell>
      <section className="border-b border-line bg-background pb-12 pt-36 sm:pt-40">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
            Instant manufacturing quote
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tightest sm:text-5xl">
            Configure your part.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-secondary sm:text-base">
            Upload a model, choose your manufacturing requirements, and get a live estimate in
            rupees. When you&apos;re ready, send the order straight to us on WhatsApp — no account
            required.
          </p>
        </Container>
      </section>
      <section className="py-10 sm:py-14 lg:py-16">
        <Container>
          <QuoteBuilder />
        </Container>
      </section>
    </PublicShell>
  );
}
