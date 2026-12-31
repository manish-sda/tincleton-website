import type { Metadata } from "next";
import { PhotoBanner } from "@/components/sections";
import { Button, JsonLd } from "@/components/ui";
import { getReviews } from "@/lib/sanity";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

/** Kept out of Google until there is at least one genuine review to show. */
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Customer Reviews & Testimonials | Tincleton Solar Dorset",
    description: "See what Dorset homeowners and businesses say about our solar, battery and EV charger installations.",
    path: "/testimonials/",
    noindex: (await getReviews()).length === 0,
  });
}

export default async function TestimonialsPage() {
  const reviews = await getReviews();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials/" }])} />
      <section className="wrap pt-10 lg:pt-16">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="eyebrow text-ink">A Reputation You Can Count On</p>
          <h1 className="title mt-3">{reviews.length ? "Explore Some of Our Testimonials" : "Customer Testimonials"}</h1>
          <p className="mt-4 leading-[1.9]">
            {reviews.length
              ? "Here’s what our customers have to say. We’re confident you’ll have the same great experience when you choose to work with us."
              : "We’re gathering reviews from our customers and will share them here soon. In the meantime, we’re happy to talk about our recent work."}
          </p>
        </div>
        {reviews.length > 0 ? (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
            {reviews.map((r) => (
              <li key={r.name + r.quote} className="notch flex flex-col bg-sand p-[30px] pt-10">
                <blockquote className="pr-8 leading-[1.8]">{r.quote}</blockquote>
                <p className="mt-auto pt-7 font-heading font-semibold text-ink">{r.name}</p>
                <p className="text-sm">{[r.location, r.source].filter(Boolean).join(" · ")}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 text-center"><Button href="/contact/">Contact us</Button></div>
        )}
      </section>
      <div className="section-gap">
        <PhotoBanner name="maintenancePitch" cardClass="lg:w-[480px]">
          <h2 className="mb-10 pr-14 text-2xl uppercase leading-[1.2] lg:text-[34px]">Reliable Electrical Solutions</h2>
          <Button href="/book-online/">Request a Quote</Button>
        </PhotoBanner>
      </div>
    </>
  );
}
