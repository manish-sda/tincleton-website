import type { Metadata } from "next";
import { isLive, site } from "./site";

export function pageMetadata(o: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    robots: isLive && !o.noindex ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false },
    openGraph: { type: "website", locale: "en_GB", siteName: site.name, title: o.title, description: o.description, url: o.path },
    twitter: { card: "summary_large_image" },
  };
}

const abs = (path: string) => site.url + path;

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": abs("/#business"),
  name: site.name,
  legalName: site.legalName,
  url: abs("/"),
  telephone: site.phone.e164,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postcode,
    addressCountry: site.address.country,
  },
  areaServed: { "@type": "AdministrativeArea", name: "Dorset" },
};

export const serviceSchema = (s: { title: string; seoDescription: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.seoDescription,
  url: abs(`/services/${s.slug}/`),
  areaServed: { "@type": "AdministrativeArea", name: "Dorset" },
  provider: { "@id": abs("/#business") },
});

export const articleSchema = (p: { title: string; seoDescription: string; slug: string; published: string; updated?: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.seoDescription,
  url: abs(`/${p.slug}/`),
  datePublished: p.published,
  dateModified: p.updated ?? p.published,
  author: { "@type": "Organization", name: site.name, url: abs("/") },
  publisher: { "@id": abs("/#business"), "@type": "Organization", name: site.name },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: abs(i.path) })),
});
