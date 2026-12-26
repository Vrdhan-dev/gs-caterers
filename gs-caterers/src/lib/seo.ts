import type { Metadata } from "next";
import { site } from "@/data/site";

export const brand = site.name;

type PageMetaInput = { title: string; description: string; path: string; keywords?: string[]; noindex?: boolean };

/** Title, description, canonical address, share cards and keywords for one page. */
export function pageMeta({ title, description, path, keywords = [], noindex = false }: PageMetaInput): Metadata {
  const full = `${title} | ${brand}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: brand, locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title: full, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}
