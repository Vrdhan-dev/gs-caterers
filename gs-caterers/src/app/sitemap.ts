import type { MetadataRoute } from "next";
import { services, site } from "@/data/site";

type Entry = { path: string; priority: number };

// The privacy page is left out because it is set to noindex.
const pages: Entry[] = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
  { path: "/menu", priority: 0.7 },
  { path: "/gallery", priority: 0.6 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map((p) => ({ url: `${site.url}${p.path}`, lastModified, changeFrequency: "monthly", priority: p.priority }));
}
