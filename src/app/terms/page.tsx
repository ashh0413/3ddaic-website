import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Terms of Service | 3D DAIC",
  description: "The terms that govern use of the 3D DAIC website and services.",
};

export default function TermsPage() {
  return (
    <PublicShell>
      <section className="border-b border-line bg-background pb-12 pt-36 sm:pt-44">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
            Legal
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tightest sm:text-5xl">
            Terms of Service
          </h1>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-6 text-sm leading-7 text-ink-prose">
            <p>Last updated: June 7, 2026</p>
            <p>
              Please read these Terms of Service (&quot;Terms&quot;) carefully before using the 3D
              DAIC website and services.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Acceptance of Terms</h2>
            <p>
              By accessing or using our services, you agree to be bound by these Terms. If you do not
              agree, please do not use our services.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Services Provided</h2>
            <p>
              We provide precision 3D printing, rapid prototyping, and manufacturing services as
              described on our website.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">User Responsibilities</h2>
            <ul className="list-inside list-disc space-y-1">
              <li>Provide accurate and complete information</li>
              <li>Use the services only for lawful purposes</li>
              <li>Respect intellectual property rights</li>
            </ul>
            <h2 className="pt-2 text-lg font-semibold text-ink">Pricing and Payment</h2>
            <p>
              All prices are listed in Indian Rupees (INR). Estimates shown on the website are
              indicative; final pricing is confirmed before production begins. Payment terms are
              agreed with each customer at the time of order.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Intellectual Property</h2>
            <p>
              You retain all rights to your designs and files. We do not claim ownership of your
              intellectual property.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, 3D DAIC shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India,
              without regard to conflict of law principles.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Continued use of the services
              after such modifications constitutes your acceptance of the updated Terms.
            </p>
            <p>
              For questions, contact us at{" "}
              <a href="mailto:3ddesignaichemist@gmail.com" className="text-accent underline">
                3ddesignaichemist@gmail.com
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
