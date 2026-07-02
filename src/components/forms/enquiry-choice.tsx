"use client";

import { useState } from "react";
import { ArrowRight, FileBox, Sparkles } from "lucide-react";
import { QuoteBuilder } from "@/components/forms/quote-builder";
import { CustomRequest } from "@/components/forms/custom-request";
import { cn } from "@/lib/utils";

type EnquiryType = "quote" | "custom" | null;

export function EnquiryChoice() {
  const [type, setType] = useState<EnquiryType>(null);

  if (type === "quote") {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setType(null)}
          className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink transition-colors"
        >
          ← Back to options
        </button>
        <QuoteBuilder />
      </div>
    );
  }

  if (type === "custom") {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setType(null)}
          className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink transition-colors"
        >
          ← Back to options
        </button>
        <CustomRequest />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Quote Builder Option */}
        <button
          type="button"
          onClick={() => setType("quote")}
          className="group relative overflow-hidden rounded-2xl border border-line bg-card p-6 text-left shadow-card transition-all hover:border-accent/50 hover:shadow-lg"
        >
          <div className="mb-4 grid size-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-background">
            <FileBox className="size-6" />
          </div>
          <h3 className="text-lg font-semibold text-ink">I have a CAD file</h3>
          <p className="mt-2 text-sm text-ink-secondary">
            Upload your 3D model, choose materials and finish, and send an enquiry to get a quote.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">
            Configure my part
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        {/* Custom Request Option */}
        <button
          type="button"
          onClick={() => setType("custom")}
          className="group relative overflow-hidden rounded-2xl border border-line bg-card p-6 text-left shadow-card transition-all hover:border-accent/50 hover:shadow-lg"
        >
          <div className="mb-4 grid size-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-background">
            <Sparkles className="size-6" />
          </div>
          <h3 className="text-lg font-semibold text-ink">I have an idea</h3>
          <p className="mt-2 text-sm text-ink-secondary">
            Describe what you need or upload reference images. Perfect for custom keychains, gifts, or
            concepts without a 3D model.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">
            Describe my request
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Both options send your enquiry directly to us on WhatsApp. No account required.
      </p>
    </div>
  );
}
