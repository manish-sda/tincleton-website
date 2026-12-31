import Link from "next/link";
import { ArrowUpRight, BatteryCharging, CircleHelp, Cog, House, PhoneCall, Star, RefreshCw } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { FaqList, PhotoBanner, Reviews, Steps } from "@/components/sections";
import { Accent, Button, JsonLd, PhoneButton, Picture, SmartLink } from "@/components/ui";
import { reasons, serviceCards, steps, trustPoints } from "@/content/home";
import type { ImageKey } from "@/lib/images";
import { getHomeFaqs, getReviews } from "@/lib/sanity";
import { businessSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Solar Installation & Repair in Dorset | Tincleton Solar",
  description: "Dorset solar & electrical experts with 15+ years' experience. Installation, repair & maintenance with clear pricing and no hidden costs. Request a quote.",
  path: "/",
});

const trustIcons = [Cog, House, RefreshCw, BatteryCharging];
const strip: ImageKey[] = ["stripElectrician", "stripPlanning", "stripRoof", "heroInstall"];
const heroLinks = [
  ["Installation", "/services/solar-installation/"],
  ["Maintenance", "/services/solar-system-maintenance/"],
  ["Inspection", "/services/solar-system-inspection-investigation-service/"],
];

export default async function HomePage() {
  const [faqs, { reviews, sample }] = await Promise.all([getHomeFaqs(), getReviews()]);
  return (
    <>
      <JsonLd data={businessSchema} />

      {/* Hero */}
      <section className="relative isolate mx-5 overflow-hidden rounded-xl bg-[#26384f] lg:mx-2.5">
        <div className="absolute inset-0 -z-10">
          <Picture name="heroInstall" sizes="100vw" eager />
          <Picture name="heroCleaning" sizes="100vw" className="hero-second" decorative />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/5" />
        </div>
        <div className="flex min-h-[568px] flex-col justify-end gap-8 p-5 pt-28 lg:h-[70vh] lg:min-h-[630px] lg:flex-row lg:items-end lg:justify-between lg:px-[70px] lg:pb-7">
          <div className="lg:max-w-[583px] lg:pb-14">
            <h1 className="text-[38px] uppercase leading-none tracking-[-1px] text-white lg:text-[40px] lg:leading-[1.2] lg:tracking-[-2px]">Switch to Smarter</h1>
            <h2 className="text-[38px] uppercase leading-none tracking-[-1px] text-white lg:text-[40px] lg:leading-[1.2] lg:tracking-[-2px]">Energy Today</h2>
            <h2 className="mb-5 mt-4 max-w-[380px] text-xl uppercase leading-[1.3] text-white lg:text-[21px]">Solar &amp; Electrical Experts for Modern Living</h2>
            <Button href="/book-online/">Let’s Power Up</Button>
          </div>
          <div className="w-full lg:w-[420px]">
            <div className="relative isolate">
              <Accent className="right-5 top-5 [clip-path:polygon(39px_0,100%_0,100%_40px,51px_27px)]" />
              <div className="notch bg-white/90 p-5">
                <div aria-hidden className="flex gap-1.5 text-sun">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className="size-3.5 fill-current" />)}</div>
                <p className="mt-2 font-heading text-[15px] font-semibold leading-normal text-ink">Trusted by<br />Businesses and Homeowners</p>
                <a href={site.phone.href} className="mt-4 flex items-center gap-4 font-heading font-semibold text-ink">
                  <PhoneCall aria-hidden className="size-8 shrink-0" />
                  <span><span className="block text-[15px]">Call Now</span><span className="block text-lg lg:text-xl">{site.phone.display}</span></span>
                </a>
              </div>
            </div>
            <ul className="mt-4 flex justify-between font-heading text-xs font-semibold uppercase text-white">
              {heroLinks.map(([label, href]) => <li key={href}><Link href={href} className="block rounded py-3.5 hover:text-sun sm:px-4">{label}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Trust points */}
      <ul className="wrap grid divide-line max-lg:divide-y lg:grid-cols-4 lg:divide-x">
        {trustPoints.map((t, i) => {
          const Icon = trustIcons[i];
          return (
            <li key={t.title} className="flex flex-col items-center gap-3 py-7 text-center lg:min-h-[230px] lg:flex-row lg:items-start lg:gap-6 lg:px-8 lg:pt-16 lg:text-left">
              <Icon aria-hidden strokeWidth={1.75} className="size-11 shrink-0 text-ink" />
              <div><p className="font-heading text-lg font-semibold leading-snug text-ink">{t.title}</p><p className="text-xs leading-[2] text-ink">{t.text}</p></div>
            </li>
          );
        })}
      </ul>

      {/* About */}
      <section className="wrap mt-8 grid items-center gap-10 lg:mt-14 lg:grid-cols-[388px_1fr] lg:gap-0 lg:pl-[30px]">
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
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-3 lg:gap-x-[30px]">
            {serviceCards.map((s) => (
              <li key={s.title}>
                <SmartLink href={s.href} className="group relative isolate block">
                  <Accent className="right-2.5 top-2.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="notch relative aspect-square">
                    <Picture name={s.image} sizes="(min-width: 1024px) 407px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-x-0 bottom-0 bg-white py-5 pl-[23px] pr-24 [clip-path:polygon(0_0,calc(100%-78px)_0,calc(100%-52px)_60%,100%_100%,0_100%)]">
                      <h3 className="text-[15px] leading-normal">{s.title}</h3>
                    </div>
                  </div>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photo strip */}
      <div className="wrap section-gap grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
        {strip.map((name, i) => (
          <div key={name} className={`lg:flex lg:pb-24 lg:pt-[76px] ${i === 0 ? "lg:justify-start" : i === 3 ? "lg:justify-end" : "lg:justify-center"}`}>
            <div className="notch relative h-[260px] w-full lg:h-[350px] lg:w-[220px]"><Picture name={name} sizes="(min-width: 1024px) 220px, 50vw" decorative /></div>
          </div>
        ))}
      </div>

      <Steps eyebrow="What to Expect" title="Our Way of Working" steps={steps} cta />

      <div className="section-gap">
        <PhotoBanner name="expert" cardClass="lg:w-[427px]">
          <h2 className="pr-14 text-xl uppercase leading-[1.2] lg:pr-0 lg:text-[34px]">Talk to an Expert</h2>
          <p className="mb-8 mt-8 font-semibold lg:mb-[68px]">Quick advice. Clear direction. Zero cost.</p>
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

      <Reviews reviews={reviews} sample={sample} />

      <div className="section-gap">
        <PhotoBanner name="future" cardClass="lg:mb-[-95px] lg:h-[595px] lg:w-[563px]">
          <div className="flex h-full flex-col items-start lg:py-5">
            <p className="eyebrow text-ink">24/7 Available</p>
            <h2 className="mt-3 pr-12 text-[38px] uppercase leading-none tracking-[-1px] lg:text-[50px] lg:leading-[1.2] lg:tracking-[-2px]">The future runs on <span className="text-sun">solar</span></h2>
            <p className="mt-8 font-heading text-xl font-semibold uppercase text-ink lg:mt-10 lg:text-[34px] lg:leading-[1.2]">Be Part of It Today</p>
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
            <ArrowUpRight aria-hidden className="absolute right-5 top-7 size-6 text-ink" />
            <div className="notch bg-sand p-5 pt-7">
              <CircleHelp aria-hidden strokeWidth={1.5} className="size-11 text-ink" />
              <h3 className="mb-10 mt-4 text-[17px] lg:text-xl">FAQs Made Simple</h3>
              <Button href="/faq/" bolt={false}>Learn More</Button>
            </div>
          </div>
        </div>
        <FaqList faqs={faqs} />
      </section>

      {/* Enquiry */}
      <section className="wrap section-gap grid gap-5 lg:grid-cols-2 lg:gap-[30px]" id="enquiry">
        <div className="relative min-h-[395px] overflow-hidden rounded-xl"><Picture name="engineer" sizes="(min-width: 1024px) 625px, 100vw" decorative /></div>
        <div className="notch bg-sun p-5 pt-10 text-white lg:p-[50px] lg:pt-[60px]">
          <h2 className="title pr-14 text-white">Ready to go solar?</h2>
          <p className="mt-3 text-sm leading-[1.6]">Tell us what you need, and we’ll handle the rest. Fast response, expert service, and solutions you can rely on.</p>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
