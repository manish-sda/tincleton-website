import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui";
import { isLive, pendingPages, site } from "@/lib/site";

type Props = { params: Promise<{ pending: string[] }> };

export const metadata: Metadata = { title: "Page not built yet", robots: { index: false, follow: false } };
export const dynamicParams = false;

export function generateStaticParams() {
  return isLive ? [] : Object.keys(pendingPages).map((p) => ({ pending: p.split("/") }));
}

/** Preview-only stand-in so that menu links work while pages are being rebuilt. */
export default async function PendingPage({ params }: Props) {
  const path = (await params).pending.join("/");
  const title = pendingPages[path];
  if (!title || isLive) notFound();
  return (
    <section className="wrap grid min-h-[50vh] content-center justify-items-start gap-5 py-20">
      <p className="eyebrow text-ink">Preview</p>
      <h1 className="title">{title}</h1>
      <p>This page hasn’t been rebuilt yet. You can see the current version on the existing website.</p>
      <Button href={`${site.url}/${path}/`} bolt={false}>Open current page</Button>
    </section>
  );
}
