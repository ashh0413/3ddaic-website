"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error for debugging
    console.error("Application error:", error);
  }, [error]);

  return (
    <PublicShell>
      <section className="noise relative min-h-screen overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-hairline-grid bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/[0.03] blur-[120px]" />

        <Container className="relative flex min-h-screen flex-col items-center justify-center py-20 text-center">
          <div className="mb-8 grid size-20 place-items-center rounded-2xl border border-red-500/20 bg-red-500/5">
            <AlertTriangle className="size-9 text-red-500" />
          </div>

          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-red-500">
            Something went wrong
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tightest text-ink sm:text-5xl lg:text-6xl">
            Unexpected error
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-ink-secondary sm:text-lg">
            We encountered an issue. Please try again, or if the problem persists, contact us
            directly on WhatsApp.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button onClick={reset} showArrow>
              Try again
            </Button>
            <Button href="/" variant="secondary">
              Back to home
            </Button>
          </div>

          {process.env.NODE_ENV === "development" && error?.message && (
            <div className="mt-12 max-w-2xl rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-left">
              <p className="text-xs font-semibold uppercase tracking-label text-red-500">
                Error details
              </p>
              <pre className="mt-4 overflow-x-auto text-xs text-ink-secondary">
                {error.message}
                {error.digest && `\n\nDigest: ${error.digest}`}
              </pre>
            </div>
          )}
        </Container>
      </section>
    </PublicShell>
  );
}
