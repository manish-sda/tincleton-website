import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Highlight } from "@/components/prose";
import { Reveal } from "@/components/reveal";
import { ClosingCta, CtaRow, PageHero, ServiceGrid, Steps } from "@/components/sections";
import { SolidIcon } from "@/components/solid-icons";
import { Button, JsonLd, Picture } from "@/components/ui";
import { relatedServices } from "@/content/home";
import { getService, getServiceSlugs } from "@/lib/sanity";
import { breadcrumbSchema, businessSchema, pageMetadata, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const fallbackPhotos = { hero: "svcInstallation", pitch: "installPetals", standards: "installStandards" } as const;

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
        {s.benefits.map((b, i) => (
          <Reveal as="li" key={b.title} order={i} className="rounded-xl border border-line bg-[#fffefa] px-6 py-9 text-center transition-[border-color,box-shadow] hover:border-sun hover:shadow-[0_20px_40px_-20px_rgb(0_0_0/0.2)]">
            <span className="mx-auto grid size-[68px] place-items-center rounded-full bg-sun/20 text-ink">
              {b.icon ? <SolidIcon name={b.icon} className="size-7" /> : <Icon name="spark" className="size-7" />}
            </span>
            <h2 className="mt-5 text-[15px] uppercase leading-normal">{b.title}</h2>
            <p className="mt-4 text-sm leading-[1.6] text-ink">{b.text}</p>
          </Reveal>
        ))}
      </ul>

      <section className="section-gap border-y border-line">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[1.14fr_1fr] lg:gap-[46px] xl:pr-[80px] lg:py-0">
          <div className="relative aspect-square w-full"><Picture name={photo.pitch} sizes="(min-width: 1024px) 614px, 100vw" /></div>
          <div>
            <h2 className="title"><Highlight text={s.pitch.heading} /></h2>
            {s.pitch.subheading && <p className="mt-3 font-heading text-lg font-semibold uppercase text-ink">{s.pitch.subheading}</p>}
            <p className="mt-4 leading-[1.9]">{s.pitch.text}</p>
            <hr className="my-9 border-line" />
            {s.pitch.badgeTitle && (
              <div className="mb-7 flex items-center gap-4">
                <SolidIcon name="trophy" className="size-8 text-sun" />
                <div><p className="font-heading text-[15px] font-semibold text-ink">{s.pitch.badgeTitle}</p><p className="eyebrow">{s.pitch.badgeText}</p></div>
              </div>
            )}
            <Button href="/contact/" bolt={false}>Contact Us!</Button>
          </div>
        </div>
      </section>

      <section className="wrap section-gap grid gap-5 lg:grid-cols-[minmax(320px,418px)_1fr] lg:gap-[30px]">
        <div className="notch flex flex-col items-start bg-sun p-7 pr-16 text-white lg:min-h-[570px] lg:p-10">
          <p className="eyebrow">{s.standards.eyebrow}</p>
          <h2 className="title mt-3 text-white">{s.standards.title}</h2>
          <p className="mb-8 mt-6 whitespace-pre-line leading-[1.6]">{s.standards.text}</p>
          <div className="mt-auto"><Button href="/contact/">Let’s Talk</Button></div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-xl"><Picture name={photo.standards} sizes="(min-width: 1024px) 832px, 100vw" /></div>
      </section>

      <Steps eyebrow="What to Expect" title="How it works" steps={s.steps} />

      <section className="section-gap mx-5 rounded-xl bg-ink px-5 py-10 lg:mx-2.5 lg:px-[70px] lg:py-[80px]">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-sand">Related services</p>
              <h2 className="title mt-2 text-white">Explore other services</h2>
            </div>
            <Link href="/services/" className="group inline-flex items-center gap-3 self-start py-2 font-heading text-sm font-semibold text-white transition-colors hover:text-sun sm:self-auto">
              View all services <Icon name="arrowUpRight" className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ServiceGrid items={relatedServices(s.slug)} />
        </div>
      </section>

      <ClosingCta heading={<Highlight text={s.closing.heading} />} text={s.closing.text} href="/contact/" label="Start Your Project" />
    </>
  );
}
