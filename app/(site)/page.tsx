import { EnquirySection } from "@/components/enquiry-section";
import { FaqList } from "@/components/faq-list";
import { Hero } from "@/components/hero";
import { Icon } from "@/components/icons";
import { PostGrid } from "@/components/posts";
import { Reveal } from "@/components/reveal";
import { PhotoBanner, ServiceGrid, Steps, TrustRow } from "@/components/sections";
import { Accent, Button, JsonLd, PhoneButton, Picture } from "@/components/ui";
import { reasons, steps, trustPoints } from "@/content/home";
import type { ImageKey } from "@/lib/images";
import { getHomeFaqs, getPosts } from "@/lib/sanity";
import { businessSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solar Installation & Repair in Dorset | Tincleton Solar",
  description: "Dorset solar & electrical experts with 15+ years' experience. Installation, repair & maintenance with clear pricing and no hidden costs. Request a quote.",
  path: "/",
});

const strip: ImageKey[] = ["stripElectrician", "stripPlanning", "stripRoof", "heroInstall"];

export default async function HomePage() {
  const [faqs, posts] = await Promise.all([getHomeFaqs(), getPosts()]);
  return (
    <>
      <JsonLd data={businessSchema} />

      <Hero />

      {/* Trust points: header, slider and this row fit on one screen */}
      <TrustRow items={trustPoints} />

      {/* About */}
      <section className="wrap mt-8 grid items-center gap-10 lg:mt-20 lg:grid-cols-[388px_1fr] lg:gap-0 lg:pl-[30px]">
        <div className="notch relative h-[420px] lg:h-[640px]"><Picture name="engineer" sizes="(min-width: 1024px) 388px, 100vw" /></div>
        <div className="lg:ml-[110px] lg:border-l lg:border-line lg:py-20 lg:pl-[110px]">
          <div className="max-w-[500px]">
            <p className="eyebrow text-ink">Who we are</p>
            <h2 className="title mt-3">Powering Smarter Living with Solar Expertise</h2>
            <div className="mb-7 mt-6 space-y-4 leading-[1.9]">
              <p>Tincleton don’t just install solar, we design intelligent energy solutions tailored for your home and business.</p>
              <p>With rising electricity costs, there’s never been a better time to switch to clean, reliable solar power. Backed by over a decade of hands-on experience across Dorset, our team delivers seamless installation, efficient management, and long-term performance you can trust.</p>
              <p>Take control of your energy. Lower your bills. Build a more sustainable future.</p>
            </div>
            <Button href="/about/" bolt={false}>Learn more</Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-gap mx-5 rounded-xl bg-ink px-5 py-10 lg:mx-2.5 lg:px-[70px] lg:pb-[90px]">
        <div className="mx-auto max-w-[1280px]">
          <p className="eyebrow text-center text-sand lg:pt-[50px]">Services</p>
          <h2 className="title mt-3 text-center text-white">Smarter Solar Starts Here</h2>
          <ServiceGrid />
        </div>
      </section>

      {/* Photo strip */}
      <div className="wrap section-gap grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
        {strip.map((name, i) => (
          <Reveal key={name} order={i} step={220} className={`lg:flex lg:pb-24 lg:pt-[76px] ${i === 0 ? "lg:justify-start" : i === 3 ? "lg:justify-end" : "lg:justify-center"}`}>
            <div className="notch relative h-[260px] w-full lg:h-[350px] lg:w-[220px]"><Picture name={name} sizes="(min-width: 1024px) 220px, 50vw" decorative /></div>
          </Reveal>
        ))}
      </div>

      <Steps eyebrow="What to Expect" title="Our Way of Working" steps={steps} cta />

      <div className="section-gap">
        <PhotoBanner name="expert" cardClass="lg:w-[427px]">
          <h2 className="pr-14 text-xl uppercase leading-[1.2] lg:pr-0 lg:text-[34px]">Talk to an Expert</h2>
          <p className="mb-8 mt-6 font-semibold lg:mb-14 lg:mt-8">Quick advice. Clear direction. Zero cost.</p>
          <Button href="/book-online/">Get Started</Button>
        </PhotoBanner>
      </div>

      {/* Why choose us */}
      <section className="wrap section-gap grid gap-10 lg:grid-cols-[427px_1fr] lg:gap-[115px]">
        <div className="notch min-h-[260px] bg-sun p-5 pr-16 text-white lg:min-h-[570px] lg:p-10">
          <p className="eyebrow">Why Choose us</p>
          <h2 className="title mt-2 text-white">Experience the Tincleton Difference</h2>
          <p className="mt-4">Built on trust. Delivered with excellence.</p>
        </div>
        <div className="flex flex-col justify-center">
          <ul className="grid gap-x-[132px] sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="border-b border-line py-7">
                <h3 className="text-xl font-medium lg:text-[22px]">{r.title}</h3>
                <p className="mt-2 leading-[1.9]">{r.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Button href="/book-online/">Request a Quote</Button></div>
        </div>
      </section>

      <div className="section-gap">
        <PhotoBanner name="future" cardClass="lg:h-full lg:max-h-[540px] lg:w-[563px]">
          <div className="flex h-full flex-col items-start">
            <p className="eyebrow text-ink">24/7 Available</p>
            <h2 className="mt-3 pr-12 text-[38px] uppercase leading-none tracking-[-1px] lg:text-[50px] lg:leading-[1.2] lg:tracking-[-2px]">The future runs on <span className="text-sun">solar</span></h2>
            <p className="mt-8 font-heading text-xl font-semibold uppercase text-ink lg:mt-7 lg:text-[34px] lg:leading-[1.2]">Be Part of It Today</p>
            <p className="mb-8 mt-4 text-[13px] font-semibold">Smarter energy solutions that save money and power your tomorrow.</p>
            <div className="mt-auto flex flex-wrap gap-4"><Button href="/book-online/">Go Solar</Button><PhoneButton /></div>
          </div>
        </PhotoBanner>
      </div>

      {/* FAQ */}
      <section className="wrap section-gap grid gap-8 lg:grid-cols-[525px_1fr] lg:gap-x-[230px]">
        <div>
          <p className="eyebrow text-ink">FAQ</p>
          <h2 className="title mt-2">Got Questions?</h2>
          <p className="mt-3 text-lg font-bold">We’ve Got Answers.</p>
          <p className="mt-5 font-semibold">Expert answers designed to guide you every step of the way.</p>
          <div className="relative isolate mt-8 max-w-[280px] lg:mt-[140px]">
            <Accent />
            <Icon name="arrowUpRight" className="absolute right-[23px] top-[29px] size-3.5 text-ink" />
            <div className="notch bg-sand p-5 pt-7">
              <Icon name="question" className="size-11 text-ink" />
              <h3 className="mb-10 mt-4 text-[17px] lg:text-xl">FAQs Made Simple</h3>
              <Button href="/faq/" bolt={false}>Learn More</Button>
            </div>
          </div>
        </div>
        <FaqList faqs={faqs} />
      </section>

      <div className="section-gap">
        <EnquirySection title="Ready to go *solar?*" text="Tell us what you need, and we’ll handle the rest. Fast response, expert service, and solutions you can rely on." image="engineer" />
      </div>

      {/* Latest articles */}
      <section className="wrap section-gap">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <div>
            <p className="eyebrow text-ink">Blog</p>
            <h2 className="title mt-2">Latest News</h2>
          </div>
          <Button href="/blog/" bolt={false}>View all articles</Button>
        </div>
        <PostGrid posts={posts.slice(0, 3)} headingLevel="h3" />
      </section>
    </>
  );
}
