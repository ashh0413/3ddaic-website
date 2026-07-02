import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import {
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
} from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DOMAIN),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "3D printing",
    "3D printing Goa",
    "rapid prototyping",
    "CAD modeling",
    "product design",
    "custom manufacturing",
    "FDM printing",
    "3D DAIC",
  ],
  openGraph: {
    type: "website",
    url: SITE_DOMAIN,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${GeistSans.variable} bg-background font-sans text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}
