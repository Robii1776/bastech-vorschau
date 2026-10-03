import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { families } from "@/lib/cyklop";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/verpackungsmaschinen/`, lastModified, changeFrequency: "monthly", priority: 0.95 },
    ...families.map((f) => ({
      url: `${site.url}/verpackungsmaschinen/${f.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${site.url}/leistungen/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/occasionen/`, lastModified, changeFrequency: "weekly", priority: 0.6 },
    { url: `${site.url}/ueber-uns/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/kontakt/`, lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
