import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy Policy | 3D DAIC",
  description: "How 3D DAIC collects, uses, and safeguards your information.",
};

export default function PrivacyPage() {
  return (
    <PublicShell>
      <section className="border-b border-line bg-background pb-12 pt-36 sm:pt-44">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tightest sm:text-5xl">
            Privacy Policy
          </h1>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-6 text-sm leading-7 text-ink-prose">
            <p>Last updated: June 7, 2026</p>
            <p>
              This Privacy Policy describes how 3D DAIC collects, uses, and safeguards your
              information when you use our website and services.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Information We Collect</h2>
            <ul className="list-inside list-disc space-y-1">
              <li>Personal information you provide (name, email, company, etc.)</li>
              <li>Project details and CAD files you share for quoting</li>
              <li>Usage data (IP address, browser type, pages visited)</li>
            </ul>
            <h2 className="pt-2 text-lg font-semibold text-ink">How We Use Your Information</h2>
            <ul className="list-inside list-disc space-y-1">
              <li>To provide quotes and fulfil your orders</li>
              <li>To communicate with you about your enquiries and orders</li>
              <li>For security, fraud prevention, and legal compliance</li>
            </ul>
            <h2 className="pt-2 text-lg font-semibold text-ink">Your Rights</h2>
            <p>
              You may request access, correction, or deletion of your personal data by contacting us
              at{" "}
              <a href="mailto:3ddesignaichemist@gmail.com" className="text-accent underline">
                3ddesignaichemist@gmail.com
              </a>
              .
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this
              page with an updated revision date.
            </p>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
