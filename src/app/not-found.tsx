import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="noise relative min-h-screen overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-hairline-grid bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.03] blur-[120px]" />

        <Container className="relative flex min-h-screen flex-col items-center justify-center py-20 text-center">
          <div className="mb-8 grid size-20 place-items-center rounded-2xl border border-line bg-surface">
            <FileQuestion className="size-9 text-ink-muted" />
          </div>

          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
            404 — Page not found
          </p>

          <h1 className="mt-5 text-5xl font-semibold tracking-tightest text-ink sm:text-6xl lg:text-7xl">
            Lost in space?
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-ink-secondary sm:text-lg">
            This page doesn&apos;t exist. Let&apos;s get you back on track — head home or request a
            quote for your next project.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/" showArrow>
              Back to home
            </Button>
            <Button href="/quote" variant="secondary">
              Get a quote
            </Button>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
