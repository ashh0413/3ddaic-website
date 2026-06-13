"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppGlyph } from "@/components/brand/whatsapp-glyph";
import { buildContactMessage, openWhatsApp } from "@/lib/whatsapp";

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-accent/50";

const topicLabels: Record<string, string> = {
  project: "New manufacturing project",
  material: "Material recommendation",
  production: "Production support",
  education: "Education program",
  other: "Something else",
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") ?? "").trim();
    const lastName = String(data.get("lastName") ?? "").trim();
    const topic = String(data.get("topic") ?? "project");

    openWhatsApp(
      buildContactMessage({
        name: `${firstName} ${lastName}`.trim(),
        email: String(data.get("email") ?? "").trim(),
        company: String(data.get("company") ?? "").trim(),
        topic: topicLabels[topic] ?? topic,
        message: String(data.get("message") ?? "").trim(),
      }),
    );
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="grid min-h-[520px] place-items-center rounded-2xl border border-line bg-card p-8 text-center shadow-card">
        <div>
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-whatsapp/10 text-whatsapp-dark">
            <CheckCircle2 className="size-6" />
          </div>
          <h2 className="mt-6 text-2xl font-semibold tracking-tight">WhatsApp is open.</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-ink-secondary">
            Send the pre-filled message and our team will reply on WhatsApp, usually within one
            business day.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-7 text-sm font-medium text-accent hover:text-accent-light"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="rounded-2xl border border-line bg-card p-6 shadow-card sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-medium text-ink-secondary">
          First name
          <input className={inputClass} name="firstName" required placeholder="Your name" />
        </label>
        <label className="text-xs font-medium text-ink-secondary">
          Last name
          <input className={inputClass} name="lastName" required placeholder="Surname" />
        </label>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-medium text-ink-secondary">
          Email
          <input
            className={inputClass}
            name="email"
            type="email"
            required
            placeholder="you@email.com"
          />
        </label>
        <label className="text-xs font-medium text-ink-secondary">
          Company (optional)
          <input className={inputClass} name="company" placeholder="If applicable" />
        </label>
      </div>
      <label className="mt-5 block text-xs font-medium text-ink-secondary">
        What can we help with?
        <select className={inputClass} name="topic" defaultValue="project">
          <option value="project">New manufacturing project</option>
          <option value="material">Material recommendation</option>
          <option value="production">Production support</option>
          <option value="education">Education program</option>
          <option value="other">Something else</option>
        </select>
      </label>
      <label className="mt-5 block text-xs font-medium text-ink-secondary">
        Project details
        <textarea
          className="mt-2 min-h-36 w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-accent/50"
          name="message"
          required
          placeholder="Tell us about the part, material requirements, quantity, and target date."
        />
      </label>
      <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-ink-muted">
        <input type="checkbox" className="mt-1 accent-accent" />
        I would like to receive occasional manufacturing guides and material updates.
      </label>
      <button
        type="submit"
        className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark sm:w-auto"
      >
        <WhatsAppGlyph className="size-4" />
        Send on WhatsApp
      </button>
    </form>
  );
}
