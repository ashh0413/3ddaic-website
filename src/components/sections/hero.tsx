"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Box, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const PartScene = dynamic(() => import("@/components/three/part-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-xs uppercase tracking-label text-ink-muted">
      Loading model
    </div>
  ),
});

export function Hero() {
  return (
    <section className="noise relative min-h-[760px] overflow-hidden border-b border-line pt-20 lg:min-h-screen">
      <div className="absolute inset-0 bg-hairline-grid bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="absolute left-1/2 top-0 h-[720px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.04] blur-[120px]" />

      <Container className="relative grid min-h-[680px] items-center gap-6 py-16 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[0.95fr_1.05fr] lg:py-12">
        <div className="relative z-10 min-w-0 max-w-3xl pt-8 lg:pt-0">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-secondary shadow-sm"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            Production capacity available
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="text-balance text-[3.25rem] font-semibold leading-[0.94] tracking-tightest text-ink sm:text-6xl lg:text-[5.2rem] xl:text-[6.4rem]"
          >
            Precision manufacturing,{" "}
            <span className="text-ink-secondary">delivered on demand.</span>
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 max-w-xl text-pretty text-base leading-7 text-ink-secondary sm:text-lg"
          >
            From prototypes to production-ready parts, upload your design and
            receive an instant quote.
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/quote" showArrow>
              Get instant quote
            </Button>

            <Button href="/materials" variant="secondary">
              Explore materials
            </Button>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-ink-muted"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-accent" />
              Secure CAD upload
            </span>

            <span className="inline-flex items-center gap-2">
              <Box className="size-4 text-accent" />
              STEP · STL · 3MF
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          className="relative h-[420px] min-w-0 w-full sm:h-[520px] lg:h-[680px]"
        >
          <div className="absolute inset-[10%] rounded-full border border-ink/[0.08]" />
          <div className="absolute inset-[20%] rounded-full border border-dashed border-ink/[0.08]" />
          <div className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(199,185,165,0.11),rgba(199,185,165,0.025)_45%,transparent_70%)] blur-xl" />

          <PartScene />

          <div className="absolute bottom-6 left-5 rounded-xl border border-line bg-surface/80 px-4 py-3 backdrop-blur-md sm:bottom-12 sm:left-8">
            <p className="text-[0.62rem] uppercase tracking-label text-ink-muted">
              Featured print
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              Concept Car · 1:18
            </p>
          </div>

          <div className="absolute right-5 top-10 rounded-xl border border-line bg-surface/80 px-4 py-3 text-right backdrop-blur-md sm:right-8 sm:top-16">
            <p className="text-[0.62rem] uppercase tracking-label text-ink-muted">
              Drag to rotate
            </p>
            <p className="mt-1 text-sm font-medium text-ink">360° preview</p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
