import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Building2,
  GraduationCap,
  Microscope,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Education 3D Printing Programs | 3D DAIC",
  description: "Reliable 3D printing programs for schools, universities, labs, and student teams.",
};

export default function EducationPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="3D DAIC Education"
        title="Manufacturing access for the next generation of engineers."
        description="Reliable printing, practical design guidance, and institution-level controls for classrooms, research labs, capstone teams, and student organizations."
        aside={
          <div className="rounded-3xl border border-line bg-card p-7">
            <GraduationCap className="size-7 text-accent" />
            <p className="mt-10 text-3xl font-semibold tracking-tightest">20% education pricing</p>
            <p className="mt-3 text-sm leading-6 text-ink-secondary">
              Verified schools and universities receive program pricing across eligible materials.
            </p>
          </div>
        }
      >
        <Button href="/contact" showArrow>
          Apply for education access
        </Button>
        <Button href="/quote" variant="secondary">
          Quote a student project
        </Button>
      </PageHero>

      <section className="py-24 sm:py-28 lg:py-36">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Built for learning"
              title="More than discounted parts."
              description="The program is designed around the practical needs of educators, lab managers, and student engineering teams."
            />
          </Reveal>
          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              [BookOpen, "Design guidance", "Clear, student-friendly DFM feedback tied to each submitted model."],
              [Users, "Team workspaces", "Organize models, quotes, and orders by class, lab, or competition team."],
              [ShieldCheck, "Approval controls", "Optional faculty review before student quotes convert to orders."],
              [Microscope, "Research support", "Technical materials and inspection options for funded lab work."],
              [Building2, "Central billing", "Purchase orders and consolidated invoicing for verified institutions."],
              [GraduationCap, "Program pricing", "Transparent education rates with no subscription requirement."],
            ].map(([Icon, title, description], index) => {
              const ItemIcon = Icon as typeof BookOpen;
              return (
                <Reveal key={title as string} delay={index * 0.04}>
                  <div className="h-full rounded-2xl border border-line bg-card p-7">
                    <ItemIcon className="size-5 text-accent" />
                    <h2 className="mt-9 text-xl font-semibold">{title as string}</h2>
                    <p className="mt-3 text-sm leading-6 text-ink-secondary">
                      {description as string}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-24 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="How it works"
              title="Simple controls for busy programs."
              description="Start with one verified account and expand to students, faculty, teams, or labs as needed."
            />
            <div className="space-y-3">
              {[
                ["01", "Verify your institution", "Use an institutional email and provide basic program details."],
                ["02", "Set workspace controls", "Choose who can upload, request quotes, approve, and order."],
                ["03", "Invite your teams", "Group projects by course, lab, competition, or research grant."],
                ["04", "Manufacture with support", "Receive practical feedback and track every project centrally."],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="grid gap-4 rounded-2xl border border-line bg-card p-6 sm:grid-cols-[3rem_1fr]"
                >
                  <span className="text-xs font-semibold text-accent">{number}</span>
                  <div>
                    <h3 className="text-base font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-secondary">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="rounded-3xl border border-line bg-card p-8 sm:p-12 lg:flex lg:items-center lg:justify-between">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
                Program applications
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tightest">
                Bring production-grade printing to your students.
              </h2>
            </div>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent lg:mt-0"
            >
              Contact education team
              <ArrowRight className="size-4" />
            </a>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
