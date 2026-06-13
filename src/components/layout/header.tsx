"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { WhatsAppGlyph } from "@/components/brand/whatsapp-glyph";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const WHATSAPP_HEADER_MSG =
  "Hi 3D DAIC 👋 — I'd like to talk about a 3D printing project.";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? "border-line bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Wordmark />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppUrl(WHATSAPP_HEADER_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-whatsapp/30 bg-whatsapp/10 px-4 text-sm font-semibold text-whatsapp-dark transition-colors hover:bg-whatsapp/20"
          >
            <WhatsAppGlyph className="size-4" />
            WhatsApp
          </a>
          <Button href="/quote" className="h-10 px-5" showArrow>
            Get a quote
          </Button>
        </div>

        <button
          className="grid size-10 place-items-center rounded-full border border-line bg-card lg:hidden"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line bg-background lg:hidden"
          >
            <Container className="flex flex-col gap-2 py-5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-base text-ink-secondary hover:bg-surface hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <Button href="/quote" className="mt-3 w-full" onClick={() => setOpen(false)}>
                Get a quote
              </Button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_HEADER_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppGlyph className="size-4" />
                Order on WhatsApp
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
