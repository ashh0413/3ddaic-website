import type { Metadata } from "next";
import { EnquiryChoice } from "@/components/forms/enquiry-choice";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Get a Quote | 3D DAIC",
  description: "Upload your CAD file and send an enquiry via WhatsApp, or describe your idea and we'll help you figure it out.",
};

export default function QuotePage() {
  return (
    <PublicShell>
      <section className="border-b border-line bg-background pb-12 pt-36 sm:pt-40">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
            Get a quote
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tightest sm:text-5xl">
            How can we help?
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-secondary sm:text-base">
            Choose how you&apos;d like to start — upload a file or describe your idea. Both options
            send your enquiry directly to us on WhatsApp.
          </p>
        </Container>
      </section>
      <section className="py-10 sm:py-14 lg:py-16">
        <Container>
          <EnquiryChoice />
        </Container>
      </section>
    </PublicShell>
  );
}
