import type { NextConfig } from "next";

const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

const config: NextConfig = {
  // The WordPress URLs all end in a slash. Keep them identical.
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    remotePatterns: [
      // Temporary: remove once scripts/pull-images.mjs has been run.
      new URL("https://tincleton.co.uk/wp-content/uploads/**"),
      new URL("https://cdn.sanity.io/images/**"),
    ],
  },
  async headers() {
    if (isLive) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    return [
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/post-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/testimonials/:slug", destination: "/testimonials/", permanent: true },
    ];
  },
};

export default config;
