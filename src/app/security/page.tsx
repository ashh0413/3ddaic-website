import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Security | 3D DAIC",
  description: "How 3D DAIC protects your data and design files.",
};

export default function SecurityPage() {
  return (
    <PublicShell>
      <section className="border-b border-line bg-background pb-12 pt-36 sm:pt-44">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
            Trust &amp; safety
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tightest sm:text-5xl">Security</h1>
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-6 text-sm leading-7 text-ink-prose">
            <p>Last updated: June 7, 2026</p>
            <p>
              At 3D DAIC, we take the security of your data and design files seriously. This page
              outlines our security measures and practices.
            </p>
            <h2 className="pt-2 text-lg font-semibold text-ink">Data Protection</h2>
            <ul className="list-inside list-disc space-y-1">
              <li>All data in transit is encrypted using TLS 1.2 or higher.</li>
              <li>Design files are stored securely and access is restricted.</li>
              <li>Mutual NDAs are available for sensitive projects on request.</li>
            </ul>
            <h2 className="pt-2 text-lg font-semibold text-ink">Access Controls</h2>
            <ul className="list-inside list-disc space-y-1">
              <li>Access to customer files is limited to authorised team members.</li>
              <li>Principle of least privilege is enforced across our systems.</li>
              <li>Files are retained only as long as needed to fulfil your order.</li>
            </ul>
            <h2 className="pt-2 text-lg font-semibold text-ink">Responsible Disclosure</h2>
            <p>
              To report a security concern or vulnerability, please email our team at{" "}
              <a href="mailto:3ddesignaichemist@gmail.com" className="text-accent underline">
                3ddesignaichemist@gmail.com
              </a>
              . We encourage responsible disclosure and will work with you to resolve any issues
              promptly.
            </p>
          </div>
        </Container>
      </section>
    </PublicShell>
  );
}
