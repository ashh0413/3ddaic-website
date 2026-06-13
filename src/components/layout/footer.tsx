import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { WhatsAppGlyph } from "@/components/brand/whatsapp-glyph";
import { Container } from "@/components/ui/container";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/whatsapp";

const footerLinks = {
  Services: [
    ["FDM Printing", "/services"],
    ["Custom Products", "/services"],
    ["Rapid Prototyping", "/services"],
    ["CAD & Design", "/services"],
  ],
  Resources: [
    ["Materials Guide", "/materials"],
    ["Education", "/education"],
    ["Get a quote", "/quote"],
    ["Contact", "/contact"],
  ],
  Company: [
    ["About", "/#company"],
    ["Capabilities", "/services"],
    ["Materials", "/materials"],
    ["Contact us", "/contact"],
  ],
};

export function Footer() {
  return (
    <footer id="company" className="border-t border-line bg-background">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 border-b border-line pb-14 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <Wordmark />
            <p className="mt-6 max-w-sm text-sm leading-6 text-ink-secondary">
              Premium 3D printing, custom products and CAD services — printed in-house in Goa.
            </p>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              {WHATSAPP_DISPLAY}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hi 3D DAIC 👋 — I'd like to talk about a 3D printing project.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppGlyph className="size-4" />
              Order on WhatsApp
            </a>
            <p className="mt-3 text-xs text-ink-muted">{WHATSAPP_DISPLAY}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <p className="mb-5 text-xs font-semibold uppercase tracking-label text-ink">
                  {heading}
                </p>
                <ul className="space-y-3">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-ink-secondary transition-colors hover:text-ink"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 3D DAIC Manufacturing. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-ink-secondary">
              Privacy
            </a>
            <a href="/terms" className="hover:text-ink-secondary">
              Terms
            </a>
            <a href="/security" className="hover:text-ink-secondary">
              Security
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
