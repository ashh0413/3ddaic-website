import type { MetadataRoute } from "next";
import { SITE_DOMAIN, SITE_ROUTES } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_ROUTES.map((route) => ({
    url: `${SITE_DOMAIN}${route === "/" ? "" : route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
