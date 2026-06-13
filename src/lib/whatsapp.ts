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
  quantity: number;
  leadTime: string;
  estimate: string; // already formatted, e.g. "₹ 24,500"
  notes?: string;
};

/** Compose the message a customer sends when ordering a configured part. */
export function buildQuoteMessage(quote: QuoteSummary): string {
  const lines = [
    "Hi 3D DAIC 👋 — I'd like to order this 3D-printed part:",
    "",
    `• File: ${quote.file}`,
    `• Process: ${quote.process}`,
    `• Material: ${quote.material}`,
    `• Finish: ${quote.finish}`,
    `• Colour: ${quote.color}`,
    `• Quantity: ${quote.quantity}`,
    `• Lead time: ${quote.leadTime}`,
    `• Estimated total: ${quote.estimate}`,
  ];
  if (quote.notes && quote.notes.trim()) {
    lines.push(`• Notes: ${quote.notes.trim()}`);
  }
  lines.push("", "Please confirm pricing and availability. Thank you!");
  return lines.join("\n");
}

export type ContactSummary = {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
};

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
