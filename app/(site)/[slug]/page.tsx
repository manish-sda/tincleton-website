import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { formatDate, PostGrid, PostImage } from "@/components/posts";
import { Prose } from "@/components/prose";
import { CtaRow, PageHero } from "@/components/sections";
import { JsonLd } from "@/components/ui";
import { getPost, getPosts } from "@/lib/sanity";
import { articleSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/${p.slug}/` });
}

export default async function ArticlePage({ params }: Props) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const more = (await getPosts()).filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={articleSchema(p)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }, { name: p.title, path: `/${p.slug}/` }])} />
      <article>
        <PageHero eyebrow="Blog" title={p.title}>
          <PostImage post={p} sizes="(min-width: 1024px) 1280px, 100vw" eager />
        </PageHero>
        <div className="mx-auto mt-10 w-[min(780px,100%-40px)] lg:mt-16">
          <p className="mb-8 text-sm text-[#5c5c5c]">
            Published <time dateTime={p.published}>{formatDate(p.published)}</time>
            {p.updated && p.updated !== p.published && <> · Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></>}
          </p>
          {p.kind === "local" ? <Prose text={p.body} /> : <div className="article"><PortableText value={p.content} /></div>}
        </div>
      </article>
      <CtaRow />
      {more.length > 0 && (
        <aside className="wrap section-gap">
          <p className="title mb-10 font-heading font-semibold text-ink">More guides</p>
          <PostGrid posts={more} />
        </aside>
      )}
    </>
  );
}
