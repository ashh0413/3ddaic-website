"use client";

import { useRef, useState } from "react";
import { ArrowRight, ImageIcon, MessageSquare, Sparkles, Trash2, Upload, X } from "lucide-react";
import { WhatsAppGlyph } from "@/components/brand/whatsapp-glyph";
import { cn } from "@/lib/utils";
import { openCustomRequestWhatsApp } from "@/lib/whatsapp";

export function CustomRequest() {
  const [request, setRequest] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  function handleAddImages(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setImages((prev) => [...prev, ...files].slice(0, 5)); // max 5 images
    // Reset input so same file can be selected again
    if (imageInputRef.current) imageInputRef.current.value = "";
  }

  function handleRemoveImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit() {
    if (!request.trim() && images.length === 0) return;

    const imageNote = images.length > 0
      ? `\n📷 ${images.length} image(s) attached — please send them in WhatsApp after this message.`
      : "";

    openCustomRequestWhatsApp({ request: request + imageNote });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-card p-8 text-center shadow-card sm:p-12">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-whatsapp/10 text-whatsapp-dark">
          <MessageSquare className="size-6" />
        </div>
        <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-label text-accent">
          Enquiry sent
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          We&apos;ve opened WhatsApp.
        </h3>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-ink-secondary">
          {images.length > 0 && (
            <span className="mb-2 block">
              <strong>Important:</strong> Please remember to attach your {images.length} image(s) manually in WhatsApp after sending this message.
            </span>
          )}
          The owner will get back to you with details, pricing, and availability.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setImages([]);
          }}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
          <Sparkles className="size-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Custom request</h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Don&apos;t have a CAD file? Describe your idea or upload reference images.
          </p>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-line bg-card p-5 shadow-card">
        {/* Image upload */}
        {images.length > 0 && (
          <div className="mb-4 grid grid-cols-3 gap-2">
            {images.map((file, index) => (
              <div key={index} className="group relative aspect-square overflow-hidden rounded-xl border border-line">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Upload ${index + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-ink/70 text-white opacity-0 transition-opacity hover:bg-ink group-hover:opacity-100"
                  aria-label="Remove image"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {images.length < 5 && (
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-ink/20 bg-surface/50 py-4 text-sm text-ink-secondary transition-colors hover:border-accent/50 hover:bg-surface"
          >
            <ImageIcon className="size-4" />
            Add reference images ({images.length}/5)
          </button>
        )}
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleAddImages}
          className="hidden"
        />

        <p className="mb-2 text-xs text-ink-muted">
          Upload sketches, photos, or inspiration — anything that helps explain your idea.{" "}
          {images.length > 0 && "You'll attach them manually in WhatsApp."}
        </p>

        <label className="block text-xs font-medium text-ink-secondary">
          Describe your request
          <textarea
            value={request}
            onChange={(e) => setRequest(e.target.value)}
            className="mt-2 min-h-32 w-full resize-y rounded-xl border border-line bg-surface p-4 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-accent/50"
            placeholder="E.g. I need a custom keychain with my company logo, about 5cm wide. I want it in black PLA with a matte finish..."
          />
        </label>
        <p className="mt-3 text-xs text-ink-muted">
          Tell us what you want — materials, size, purpose, quantity, any special requirements.
          The owner will advise on feasibility and provide a quote.
        </p>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!request.trim() && images.length === 0}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          <WhatsAppGlyph className="size-4" />
          Send on WhatsApp
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
