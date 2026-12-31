import type { NextConfig } from "next";

const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

// Vercel's comment toolbar appears on previews only.
const toolbar = isLive ? "" : " https://vercel.live";
const dev = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

// Add Google Tag Manager, Clarity or a bot check here when they are connected.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev}${toolbar}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  `img-src 'self' data: blob: https://cdn.sanity.io${toolbar}${isLive ? "" : " https://vercel.com"}`,
  `font-src 'self'${toolbar}${isLive ? "" : " https://assets.vercel.com"}`,
  `connect-src 'self'${toolbar}${isLive ? "" : " wss://ws-us3.pusher.com"}`,
  `frame-src ${isLive ? "'none'" : "https://vercel.live"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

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
    const common = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000" },
      ...(isLive ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
    ];
    return [
      { source: "/:path*", headers: common },
      // The Sanity editor loads its own scripts and frames, so the strict policy covers the public site only.
      { source: "/((?!studio).*)", headers: [{ key: "Content-Security-Policy", value: csp }, { key: "X-Frame-Options", value: "DENY" }] },
    ];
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
