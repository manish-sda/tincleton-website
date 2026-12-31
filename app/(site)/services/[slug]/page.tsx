import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leaf, PoundSterling, Rocket, Timer, Trophy } from "lucide-react";
import { Icon as SiteIcon } from "@/components/icons";
import { Highlight } from "@/components/prose";
import { ClosingCta, CtaRow, PageHero, Steps } from "@/components/sections";
import { Button, JsonLd, Picture } from "@/components/ui";
import { getService, getServiceSlugs } from "@/lib/sanity";
import { breadcrumbSchema, businessSchema, pageMetadata, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const fallbackPhotos = { hero: "svcInstallation", pitch: "installPetals", standards: "installStandards" } as const;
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
  const photo = s.photos ?? fallbackPhotos;
  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={serviceSchema(s)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: s.title, path: `/services/${s.slug}/` }])} />

      <PageHero eyebrow={s.eyebrow} title={s.title}>
        <Picture name={photo.hero} sizes="(min-width: 1024px) 1280px, 100vw" eager />
      </PageHero>

      <section className="wrap mt-14 text-center lg:mt-[110px]">
        <div className="mx-auto max-w-[920px] space-y-6 font-heading text-lg font-semibold leading-[1.5] text-ink lg:text-[22px]">
          <p><Highlight text={s.lead} /></p>
          {s.intro && <p>{s.intro}</p>}
        </div>
        <CtaRow />
      </section>

      <ul className="wrap mt-16 grid gap-5 sm:grid-cols-2 lg:mt-[100px] lg:grid-cols-4 lg:gap-[30px]">
        {s.benefits.map((b, i) => {
          const Icon = s.slug === "solar-installation" ? benefitIcons[i % benefitIcons.length] : null;
          return (
            <li key={b.title} className="rounded-xl border border-line bg-[#fffefa] px-7 py-9 text-center">
              {Icon ? <Icon aria-hidden className="mx-auto size-9 text-sun" /> : <SiteIcon name="spark" className="mx-auto size-8 text-sun" />}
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
            <h2 className="title"><Highlight text={s.pitch.heading} /></h2>
            {s.pitch.subheading && <p className="mt-3 font-heading text-lg font-semibold uppercase text-ink">{s.pitch.subheading}</p>}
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
          <p className="mb-8 mt-6 whitespace-pre-line leading-[1.6]">{s.standards.text}</p>
          <div className="mt-auto"><Button href="/contact/">Let’s Talk</Button></div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-xl"><Picture name={photo.standards} sizes="(min-width: 1024px) 832px, 100vw" /></div>
      </section>

      <Steps eyebrow="What to Expect" title="How it works" steps={s.steps} />

      <ClosingCta heading={<Highlight text={s.closing.heading} />} text={s.closing.text} href="/contact/" label="Start Your Project" />
    </>
  );
}
