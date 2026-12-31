import type { MetadataRoute } from "next";
import { isLive, site } from "@/lib/site";

// Before launch, crawling stays allowed on purpose: Google must be able to read the noindex header.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: isLive ? ["/studio/", "/api/"] : [] },
    ...(isLive ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
