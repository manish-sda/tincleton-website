import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leaf, PoundSterling, Rocket, Timer, Trophy, Zap } from "lucide-react";
import { CtaRow, Reviews, Steps } from "@/components/sections";
import { Accent, Button, JsonLd, Picture } from "@/components/ui";
import type { ImageKey } from "@/lib/images";
import { getReviews, getService, getServiceSlugs } from "@/lib/sanity";
import { breadcrumbSchema, businessSchema, pageMetadata, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Photos for each service. Add a line here when a new service page is built. */
const photos: Record<string, { hero: ImageKey; pitch: ImageKey; standards: ImageKey }> = {
  "solar-installation": { hero: "svcInstallation", pitch: "installPetals", standards: "installStandards" },
};
const benefitIcons = [PoundSterling, Timer, Rocket, Leaf];

export async function generateStaticParams() {
  return (await getServiceSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: Props) {
  const s = await getService((await params).slug);
  if (!s) notFound();
  const { reviews, sample } = await getReviews();
  const photo = photos[s.slug] ?? photos["solar-installation"];
  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: s.title, path: `/services/${s.slug}/` }])} />

      <section className="wrap relative isolate">
        <div className="notch relative h-[320px] bg-sand lg:h-[400px]"><Picture name={photo.hero} sizes="(min-width: 1024px) 1280px, 100vw" eager /></div>
        <div className="relative isolate -mt-[100px] w-fit max-w-full lg:-mt-[118px]">
          <Accent className="-right-7 top-0" />
          <div className="notch bg-white pb-5 pl-5 pr-20 pt-7 lg:pl-[30px]">
            <p className="eyebrow text-ink">{s.eyebrow}</p>
            <h1 className="mt-2 text-2xl font-normal uppercase leading-[1.2] tracking-[-1px] lg:text-[30px]">{s.title}</h1>
          </div>
        </div>
      </section>

      <section className="wrap mt-14 text-center lg:mt-[110px]">
        <div className="mx-auto max-w-[920px] space-y-6 font-heading text-lg font-semibold leading-[1.5] text-ink lg:text-[22px]">
          <p>{s.lead}</p>
          <p>{s.intro}</p>
        </div>
        <CtaRow />
      </section>

      <ul className="wrap mt-16 grid gap-5 sm:grid-cols-2 lg:mt-[100px] lg:grid-cols-4 lg:gap-[30px]">
        {s.benefits.map((b, i) => {
          const Icon = benefitIcons[i % benefitIcons.length];
          return (
            <li key={b.title} className="rounded-xl border border-line bg-[#fffefa] px-7 py-9 text-center">
              <Icon aria-hidden className="mx-auto size-9 text-sun" />
              <h2 className="mt-5 text-[15px] uppercase leading-normal">{b.title}</h2>
              <p className="mt-4 text-sm leading-[1.6] text-ink">{b.text}</p>
            </li>
          );
        })}
      </ul>

      <section className="section-gap border-y border-line">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[614px_536px] lg:gap-[46px] lg:py-0">
          <div className="relative aspect-square w-full"><Picture name={photo.pitch} sizes="(min-width: 1024px) 614px, 100vw" /></div>
          <div>
            <h2 className="title">{s.pitch.before} <span className="text-sun">{s.pitch.highlight}</span> <span className="whitespace-nowrap">{s.pitch.after}</span></h2>
            <p className="mt-4 leading-[1.9]">{s.pitch.text}</p>
            <hr className="my-9 border-line" />
            {s.pitch.badgeTitle && (
              <div className="mb-7 flex items-center gap-4">
                <Trophy aria-hidden strokeWidth={1.5} className="size-9 text-sun" />
                <div><p className="font-heading text-[15px] font-semibold text-ink">{s.pitch.badgeTitle}</p><p className="eyebrow">{s.pitch.badgeText}</p></div>
              </div>
            )}
            <Button href="/contact/" bolt={false}>Contact Us!</Button>
          </div>
        </div>
      </section>

      <section className="wrap section-gap grid gap-5 lg:grid-cols-[418px_1fr] lg:gap-[30px]">
        <div className="notch flex flex-col items-start bg-sun p-7 pr-16 text-white lg:min-h-[570px] lg:p-10">
          <p className="eyebrow">{s.standards.eyebrow}</p>
          <h2 className="title mt-3 text-white">{s.standards.title}</h2>
          <p className="mb-8 mt-8 leading-[1.5]">{s.standards.text}</p>
          <div className="mt-auto"><Button href="/contact/">Let’s Talk</Button></div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-xl"><Picture name={photo.standards} sizes="(min-width: 1024px) 832px, 100vw" /></div>
      </section>

      <Steps eyebrow="What to Expect" title="How it works" steps={s.steps} />
      <Reviews reviews={reviews} sample={sample} />

      <section className="section-gap -mb-16 grid min-h-[480px] place-items-center bg-cream px-5 py-20 text-center lg:-mb-[126px] lg:min-h-[720px]">
        <div className="flex max-w-[850px] flex-col items-center">
          <Zap aria-hidden className="size-9 fill-current text-sun" />
          <h2 className="mt-6 text-[30px] uppercase leading-[1.2] lg:text-[54px]">Engineered for <span className="text-sun">performance.</span> Trusted for <span className="text-sun">quality.</span></h2>
          <p className="mb-10 mt-6 font-heading text-base font-semibold text-ink lg:text-xl">Delivering high-standard solar solutions with precision, reliability, and care.</p>
          <div className="rounded shadow-[0_0_70px_35px_rgb(240_110_60/0.45)]"><Button href="/contact/">Start Your Project</Button></div>
        </div>
      </section>
    </>
  );
}
