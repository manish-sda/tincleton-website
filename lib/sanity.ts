import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { createClient, type PortableTextBlock } from "next-sanity";
import { faqs as pageFaqs } from "@/content/faqs";
import { faqs as homeFaqs } from "@/content/home";
import { posts as localPosts } from "@/content/posts";
import { services } from "@/content/services";
import type { Faq, LocalPost, Review, Service } from "@/content/types";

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
  benefits[]{title, text, icon}, pitch, standards, steps[]{title, text}, closing`;

export async function getService(slug: string): Promise<Service | null> {
  const local = services.find((s) => s.slug === slug) ?? null;
  const doc = await query<Partial<Service>>(`*[_type == "service" && slug.current == $slug][0]{${serviceFields}}`, { slug }, "service");
  if (!doc) return local;
  // Blank fields in Sanity come back as null, so they must not wipe the built-in copy.
  const filled = Object.fromEntries(Object.entries(doc).filter(([, v]) => v != null));
  const merged = { ...local, ...filled } as Partial<Service>;
  return merged.title && merged.lead && merged.pitch && merged.standards && merged.benefits && merged.steps && merged.closing ? (merged as Service) : null;
}

export async function getServiceSlugs(): Promise<string[]> {
  const remote = await query<string[]>(`*[_type == "service" && defined(slug.current)].slug.current`, {}, "service");
  return [...new Set([...services.map((s) => s.slug), ...(remote ?? [])])];
}

const faqFields = "question, answer";

export async function getHomeFaqs(): Promise<Faq[]> {
  const docs = await query<Faq[]>(`*[_type == "faq" && showOnHome == true] | order(order asc){${faqFields}}`, {}, "faq");
  return docs?.length ? docs : homeFaqs;
}

export async function getFaqs(): Promise<Faq[]> {
  const docs = await query<Faq[]>(`*[_type == "faq"] | order(order asc){${faqFields}}`, {}, "faq");
  return docs?.length ? docs : pageFaqs;
}

/** Genuine customer reviews. Empty until they are added in Sanity. */
export async function getReviews(): Promise<Review[]> {
  return (await query<Review[]>(`*[_type == "review" && genuine == true] | order(date desc){quote, name, location, source}`, {}, "review")) ?? [];
}

type RemotePost = Omit<LocalPost, "image" | "body"> & { photo: SanityImageSource & { alt: string }; content: PortableTextBlock[] };
export type Post = Omit<LocalPost, "image" | "body"> & (
  | { kind: "local"; image: LocalPost["image"]; body: string }
  | { kind: "sanity"; photo: { src: string; alt: string }; content: PortableTextBlock[] }
);

const postFields = `"slug": slug.current, title, seoTitle, seoDescription, excerpt, published, updated, photo, content`;

const fromLocal = (p: LocalPost): Post => ({ ...p, kind: "local" });
const fromRemote = ({ photo, ...p }: RemotePost): Post => ({
  ...p,
  kind: "sanity",
  photo: { src: createImageUrlBuilder({ projectId, dataset }).image(photo).width(1600).height(900).fit("crop").url(), alt: photo.alt },
});

/** All articles, newest first. A Sanity article replaces a built-in one with the same address. */
export async function getPosts(): Promise<Post[]> {
  const remote = ((await query<RemotePost[]>(`*[_type == "post" && defined(slug.current) && published <= string::split(string(now()), "T")[0]]{${postFields}}`, {}, "post")) ?? []).map(fromRemote);
  const taken = new Set(remote.map((p) => p.slug));
  return [...remote, ...localPosts.filter((p) => !taken.has(p.slug)).map(fromLocal)].sort((a, b) => b.published.localeCompare(a.published));
}

export async function getPost(slug: string): Promise<Post | null> {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}
