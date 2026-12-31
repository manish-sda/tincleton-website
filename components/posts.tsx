import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/sanity";
import { Reveal } from "./reveal";
import { Picture } from "./ui";

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const formatDate = (iso: string) => date.format(new Date(iso));

export function PostImage({ post, sizes, className, eager, decorative }: { post: Post; sizes: string; className?: string; eager?: boolean; decorative?: boolean }) {
  if (post.kind === "local") return <Picture name={post.image} sizes={sizes} className={className} eager={eager} decorative={decorative} />;
  return <Image src={post.photo.src} alt={decorative ? "" : post.photo.alt} fill sizes={sizes} className={`object-cover ${className ?? ""}`} loading={eager ? "eager" : "lazy"} />;
}

export function PostGrid({ posts, headingLevel: Heading = "h2" }: { posts: Post[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
      {posts.map((p, i) => (
        <Reveal as="li" key={p.slug} order={i % 3}>
          <Link href={`/${p.slug}/`} className="group block">
            <div className="notch relative aspect-[4/3] bg-sand"><PostImage post={p} sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw" className="transition-transform duration-[1200ms] group-hover:scale-105" decorative /></div>
            <p className="mt-5 inline-block rounded bg-sand px-3 py-1.5 font-heading text-[11px] font-semibold"><time dateTime={p.published}>{formatDate(p.published)}</time></p>
            <Heading className="mt-3 text-xl leading-[1.4]"><span className="bg-[linear-gradient(var(--color-sun),var(--color-sun))] bg-[length:0_2px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_2px]">{p.title}</span></Heading>
            <p className="mt-2 leading-[1.7]">{p.excerpt}</p>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
