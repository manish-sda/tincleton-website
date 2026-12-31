import type { MetadataRoute } from "next";
import { getServiceSlugs } from "@/lib/sanity";
import { site } from "@/lib/site";

/** Only finished pages belong here. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = (await getServiceSlugs()).map((slug) => `/services/${slug}/`);
  return ["/", ...services].map((path) => ({ url: site.url + path }));
}
