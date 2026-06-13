import { PublicShell } from "@/components/layout/public-shell";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Materials } from "@/components/sections/materials";
import { Portfolio } from "@/components/sections/portfolio";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { Trust } from "@/components/sections/trust";

export default function Home() {
  return (
    <PublicShell>
      <>
        <Hero />
        <Trust />
        <Services />
        <Materials />
        <Process />
        <Industries />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </>
    </PublicShell>
  );
}
