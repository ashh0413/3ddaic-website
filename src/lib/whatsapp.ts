// ---------------------------------------------------------------------------
// WhatsApp ordering configuration
//
// 👉 OWNER: replace WHATSAPP_NUMBER with your real WhatsApp number.
//    Format: country code + number, digits only — NO "+", spaces, or dashes.
//    Example for India (+91 98765 43210)  ->  "919876543210"
//
// This single value powers every "Order / Send on WhatsApp" button on the site.
// ---------------------------------------------------------------------------
export const WHATSAPP_NUMBER = "919370595209";

/** Pretty, human-readable version of the number for display in the UI. */
export const WHATSAPP_DISPLAY = "+91 93705 95209";

/** Build a wa.me deep link that opens WhatsApp with a pre-filled message. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Open WhatsApp in a new tab with the given message. Safe on the client. */
export function openWhatsApp(message: string): void {
  if (typeof window !== "undefined") {
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }
}

export type QuoteSummary = {
  file: string;
  process: string;
  material: string;
  finish: string;
  color: string;
  size: string;
  quantity: number;
  leadTime: string;
  notes?: string;
};

/** Compose the message a customer sends when ordering a configured part. */
export function buildQuoteMessage(quote: QuoteSummary): string {
  const lines = [
    "Hi 3D DAIC 👋 — I'd like to enquire about 3D printing:",
    "",
    `• File: ${quote.file}`,
    `• Process: ${quote.process}`,
    `• Material: ${quote.material}`,
    `• Finish: ${quote.finish}`,
    `• Colour: ${quote.color}`,
    `• Size: ${quote.size}`,
    `• Quantity: ${quote.quantity}`,
    `• Lead time: ${quote.leadTime}`,
    `• Price: To be discussed`,
  ];
  if (quote.notes && quote.notes.trim()) {
    lines.push(`• Notes: ${quote.notes.trim()}`);
  }
  lines.push("", "📎 Please attach your CAD file to this chat.", "We will review it and get back to you with a quote. Thank you!");
  return lines.join("\n");
}

export type ContactSummary = {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
};

/** Build a wa.me deep link for direct designer contact (broken file, custom paint, etc.). */
export function openDesignerChat(message?: string): void {
  const text = encodeURIComponent(message ?? "");
  const url = text ? `https://wa.me/${WHATSAPP_NUMBER}?text=${text}` : `https://wa.me/${WHATSAPP_NUMBER}`;
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

/** Compose the message when a customer needs help with their file. */
export function buildDesignerMessage(opts: {
  file?: string;
  reason: string;
}): string {
  const lines = [
    "Hi 3D DAIC 👋 — I need help with my order:",
    "",
    `• File: ${opts.file ?? "(no file uploaded)"}`,
    `• Reason: ${opts.reason}`,
    "",
    "Can you help me figure this out?",
  ];
  return lines.join("\n");
}

/** Build a wa.me deep link for designer contact. */
export function openDesignerWhatsApp(opts: { file?: string; reason: string }): void {
  openDesignerChat(buildDesignerMessage(opts));
}

/** Compose the message a customer sends from the contact form. */
export function buildContactMessage(contact: ContactSummary): string {
  const lines = [
    "Hi 3D DAIC 👋 — new enquiry from your website:",
    "",
    `• Name: ${contact.name}`,
    `• Email: ${contact.email}`,
  ];
  if (contact.company && contact.company.trim()) {
    lines.push(`• Company: ${contact.company.trim()}`);
  }
  lines.push(`• Topic: ${contact.topic}`, "", contact.message.trim());
  return lines.join("\n");
}

/** Compose the message for custom requests (no file uploaded). */
export function buildCustomRequestMessage(opts: {
  request: string;
}): string {
  const lines = [
    "Hi 3D DAIC 👋 — I have a custom 3D printing request:",
    "",
    opts.request.trim(),
    "",
    "Can you help me figure this out?",
  ];
  return lines.join("\n");
}

/** Open WhatsApp with a custom request message. */
export function openCustomRequestWhatsApp(opts: { request: string }): void {
  openDesignerChat(buildCustomRequestMessage(opts));
}
