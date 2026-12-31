import { PostGrid } from "@/components/posts";
import { JsonLd } from "@/components/ui";
import { getPosts } from "@/lib/sanity";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solar & Energy Blog | Tips and Guides | Tincleton Solar",
  description: "Practical guides on solar panels, battery storage, EV charging and cutting energy bills, written by Dorset solar and electrical specialists.",
  path: "/blog/",
});

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }])} />
      <section className="wrap pt-10 lg:pt-16">
        <h1 className="eyebrow text-ink">Blog</h1>
        <p className="title mb-10 mt-3 font-heading font-semibold text-ink lg:mb-14">Latest News</p>
        <PostGrid posts={posts} />
      </section>
    </>
  );
}
