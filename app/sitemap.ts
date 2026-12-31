import type { MetadataRoute } from "next";
import { getPosts, getReviews, getServiceSlugs } from "@/lib/sanity";
import { site } from "@/lib/site";

const pages = ["/", "/services/", "/about/", "/contact/", "/book-online/", "/faq/", "/blog/", "/about/terms-conditions/", "/about/privacy-policy/"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts, reviews] = await Promise.all([getServiceSlugs(), getPosts(), getReviews()]);
  return [
    ...pages,
    ...services.map((slug) => `/services/${slug}/`),
    ...(reviews.length ? ["/testimonials/"] : []),
  ].map((path): MetadataRoute.Sitemap[number] => ({ url: site.url + path }))
    .concat(posts.map((p) => ({ url: `${site.url}/${p.slug}/`, lastModified: p.updated ?? p.published })));
}
