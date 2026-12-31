import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const pathway = localFont({ src: "./fonts/pathway-extreme-latin-wght-normal.woff2", variable: "--font-pathway", weight: "100 900", display: "swap" });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(site.url), title: site.name };
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${pathway.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
