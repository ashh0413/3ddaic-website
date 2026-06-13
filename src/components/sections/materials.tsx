"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { materials } from "@/data/site";

export function Materials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = materials[activeIndex];

  return (
    <section id="materials" className="border-y border-line bg-surface py-24 sm:py-28 lg:py-36">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            eyebrow="Material library"
            title="Materials selected for real-world performance."
            description="Compare our most requested materials. Each order includes process recommendations based on your part geometry and operating environment."
          />
          <a
            href="/materials"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            View all materials
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-14 grid overflow-hidden rounded-2xl border border-line bg-card lg:mt-20 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-line p-3 lg:border-b-0 lg:border-r">
            {materials.map((material, index) => (
              <button
                key={material.code}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group flex w-full items-center gap-4 rounded-xl px-4 py-5 text-left transition-colors sm:px-5 ${
                  activeIndex === index ? "bg-surface" : "hover:bg-surface/60"
                }`}
              >
                <span
                  className="size-3 rounded-full border border-ink/15"
                  style={{ backgroundColor: material.tone }}
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-sm font-medium transition-colors ${
                      activeIndex === index ? "text-ink" : "text-ink-secondary"
                    }`}
                  >
                    {material.name}
                  </span>
                  <span className="mt-1 block text-xs text-ink-muted">{material.category}</span>
                </span>
                <span className="text-[0.65rem] font-semibold tracking-label text-ink-muted">
                  {material.code}
                </span>
              </button>
            ))}
          </div>

          <div className="relative min-h-[500px] overflow-hidden p-7 sm:p-10 lg:p-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="relative z-10"
              >
                <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
                  {active.category}
                </p>
                <h3 className="mt-4 text-4xl font-semibold tracking-tightest sm:text-5xl">
                  {active.name}
                </h3>
                <p className="mt-5 max-w-lg text-sm leading-7 text-ink-secondary sm:text-base">
                  {active.description}
                </p>

                <div className="mt-10 grid grid-cols-3 gap-3">
                  {active.stats.map(([label, value]) => (
                    <div key={label} className="border-l border-line pl-4">
                      <p className="text-[0.62rem] uppercase tracking-label text-ink-muted">
                        {label}
                      </p>
                      <p className="mt-2 text-sm font-medium text-ink">{value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.div
              key={`swatch-${active.code}`}
              initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="material-swatch absolute -bottom-28 -right-20 size-[360px] rounded-[5rem] border border-ink/10 shadow-soft sm:-bottom-32 sm:-right-12 sm:size-[430px]"
              style={
                {
                  "--swatch-light": active.tone,
                  "--swatch-dark": "#22221f",
                } as React.CSSProperties
              }
            >
              <div className="absolute inset-[18%] rounded-[3.5rem] border border-black/20 bg-black/10" />
              <div className="absolute left-[25%] top-[22%] h-[44%] w-[12%] rounded-full bg-black/10 blur-sm" />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
