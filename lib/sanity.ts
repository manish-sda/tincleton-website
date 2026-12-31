import { createClient } from "next-sanity";
import { faqs as localFaqs, sampleReviews } from "@/content/home";
import { services } from "@/content/services";
import type { Faq, Review, Service } from "@/content/types";
import { isLive } from "./site";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: "2026-12-01", useCdn: false, perspective: "published" })
  : null;

/** Cached until Sanity's webhook calls /api/revalidate, with an hourly safety net. */
async function query<T>(groq: string, params: Record<string, string>, type: string): Promise<T | null> {
  if (!client) return null;
  return client.fetch<T>(groq, params, { next: { tags: [type], revalidate: 3600 } });
}

const serviceFields = `"slug": slug.current, title, seoTitle, seoDescription, eyebrow, lead, intro,
  benefits[]{title, text}, pitch, standards, steps[]{title, text}`;

export async function getService(slug: string): Promise<Service | null> {
  const local = services.find((s) => s.slug === slug) ?? null;
  const doc = await query<Partial<Service>>(`*[_type == "service" && slug.current == $slug][0]{${serviceFields}}`, { slug }, "service");
  if (!doc) return local;
  // Blank fields in Sanity come back as null, so they must not wipe the built-in copy.
  const filled = Object.fromEntries(Object.entries(doc).filter(([, v]) => v != null));
  const merged = { ...local, ...filled } as Partial<Service>;
  return merged.title && merged.lead && merged.pitch && merged.standards && merged.benefits && merged.steps ? (merged as Service) : null;
}

export async function getServiceSlugs(): Promise<string[]> {
  const remote = await query<string[]>(`*[_type == "service" && defined(slug.current)].slug.current`, {}, "service");
  return [...new Set([...services.map((s) => s.slug), ...(remote ?? [])])];
}

export async function getHomeFaqs(): Promise<Faq[]> {
  const docs = await query<Faq[]>(`*[_type == "faq" && showOnHome == true] | order(order asc){question, answer}`, {}, "faq");
  return docs?.length ? docs : localFaqs;
}

/** Genuine reviews from Sanity. Samples appear on previews only. */
export async function getReviews(): Promise<{ reviews: Review[]; sample: boolean }> {
  const docs = await query<Review[]>(`*[_type == "review" && genuine == true] | order(date desc)[0...6]{quote, name, location, source}`, {}, "review");
  if (docs?.length) return { reviews: docs, sample: false };
  return { reviews: isLive ? [] : sampleReviews, sample: true };
}
