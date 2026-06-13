"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-y border-line bg-surface py-24 sm:py-28 lg:py-36">
      <Container className="grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Frequently asked"
            title="The details that matter."
            description="Can’t find your answer? Send us your model and requirements. An engineer will respond within one business day."
          />
          <a
            href={buildWhatsAppUrl(
              "Hi 3D DAIC 👋 — I have a question about a 3D printing project.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block border-b border-accent/50 pb-1 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            Ask us on WhatsApp
          </a>
        </div>

        <div className="border-t border-line">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-ink sm:text-lg">
                    {faq.question}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line">
                    <Plus
                      className={`size-4 text-ink-secondary transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-12 text-sm leading-7 text-ink-secondary sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
