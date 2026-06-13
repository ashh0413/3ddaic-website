// ---------------------------------------------------------------------------
// Site-wide configuration
//
// 👉 OWNER: after you buy the domain, change SITE_DOMAIN below to the real one.
//    That single edit updates the canonical URL, sitemap, robots.txt, and all
//    social-share (Open Graph / Twitter) link previews automatically.
//    Use the full origin with https and NO trailing slash, e.g.
//      "https://www.3ddaic.com"
// ---------------------------------------------------------------------------
export const SITE_DOMAIN = "https://www.3ddaic.com"; // TODO: replace with final domain

export const SITE_NAME = "3D DAIC";
export const SITE_TAGLINE = "Professional 3D Printing & CAD Services";
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  "Premium 3D Printing, Rapid Prototyping, Product Design, CAD Modeling, and Custom Manufacturing Services — printed in-house in Goa.";

/** All public, indexable routes — keep in sync with the app router pages. */
export const SITE_ROUTES = [
  "/",
  "/services",
  "/materials",
  "/education",
  "/contact",
  "/quote",
  "/privacy",
  "/terms",
  "/security",
] as const;
