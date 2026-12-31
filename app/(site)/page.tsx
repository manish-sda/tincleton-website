import { EnquiryForm } from "@/components/enquiry-form";
import { FaqList } from "@/components/faq-list";
import { Hero } from "@/components/hero";
import { Icon, type IconName } from "@/components/icons";
import { PhotoBanner, Steps } from "@/components/sections";
import { Accent, Button, JsonLd, PhoneButton, Picture, SmartLink } from "@/components/ui";
import { reasons, serviceCards, steps, trustPoints } from "@/content/home";
import type { ImageKey } from "@/lib/images";
import { getHomeFaqs } from "@/lib/sanity";
import { businessSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Solar Installation & Repair in Dorset | Tincleton Solar",
  description: "Dorset solar & electrical experts with 15+ years' experience. Installation, repair & maintenance with clear pricing and no hidden costs. Request a quote.",
  path: "/",
});

const trustIcons: IconName[] = ["gear", "house", "cycle", "plugs"];
const strip: ImageKey[] = ["stripElectrician", "stripPlanning", "stripRoof", "heroInstall"];

export default async function HomePage() {
  const faqs = await getHomeFaqs();
  return (
    <>
      <JsonLd data={businessSchema} />

      <Hero />

      {/* Trust points: header, slider and this row fit on one screen */}
      <ul className="wrap relative grid lg:h-[150px] lg:grid-cols-4">
        {trustPoints.map((t, i) => (
          <li key={t.title} className="flex flex-col items-center gap-3 border-line py-7 not-first:max-lg:border-t lg:not-first:border-l text-center lg:flex-row lg:items-start lg:justify-center lg:gap-6 lg:py-0 lg:pt-[42px] lg:text-left">
            <Icon name={trustIcons[i]} className="size-[45px] text-ink" />
            <div className="lg:w-[170px]"><p className="font-heading text-lg font-semibold leading-[1.4] text-ink">{t.title}</p><p className="text-xs leading-[1.9] text-ink">{t.text}</p></div>
          </li>
        ))}
        <li aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px overflow-hidden lg:block"><span className="travel block h-1/4 w-px bg-gradient-to-b from-transparent via-[#e2574c] to-sun" /></li>
      </ul>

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
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-3 lg:gap-x-[30px]">
            {serviceCards.map((s) => (
              <li key={s.title}>
                <SmartLink href={s.href} className="group relative isolate block">
                  <span aria-hidden className="absolute right-2.5 top-2.5 -z-10 size-20 origin-bottom-left scale-50 rounded-xl bg-sun opacity-0 transition-[opacity,transform] duration-[600ms] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                    <Icon name="arrowUpRight" className="absolute right-[15px] top-[17px] size-3.5 -translate-x-1.5 translate-y-1.5 text-ink transition-transform delay-100 duration-[600ms] group-hover:translate-x-0 group-hover:translate-y-0" />
                  </span>
                  <div className="notch relative aspect-square">
                    <Picture name={s.image} sizes="(min-width: 1024px) 1300px, (min-width: 640px) 1000px, 1100px" className="transition-transform duration-[1200ms] group-hover:scale-105" />
                    <div className="absolute bottom-0 left-0 right-[21px] flex min-h-[63px] items-center gap-2 bg-white py-[17px] pl-[15px] pr-[78px] [clip-path:polygon(0_0,calc(100%-70px)_0,calc(100%-66px)_3px,calc(100%-48px)_calc(100%-26px),calc(100%-42px)_calc(100%-21px),100%_100%,0_100%)]">
                      <Icon name="spark" className="size-[22px] text-ink" />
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

      {/* Enquiry */}
      <section className="wrap section-gap" id="enquiry">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr] lg:gap-[30px]">
          <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-xl p-5 lg:p-[30px]">
            <Picture name="engineer" sizes="(min-width: 1024px) 700px, 100vw" decorative />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <ul className="relative space-y-3 font-heading font-semibold text-white">
              <li><a href={site.phone.href} className="flex items-center gap-4 rounded-lg bg-white/15 p-4 backdrop-blur-md transition-colors duration-500 hover:bg-sun hover:text-ink"><Icon name="phone" className="size-6" /><span><span className="block text-xs font-medium">Call us</span>{site.phone.display}</span></a></li>
              <li><a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-lg bg-white/15 p-4 backdrop-blur-md transition-colors duration-500 hover:bg-sun hover:text-ink"><Icon name="email" className="size-6" /><span><span className="block text-xs font-medium">Email us</span>{site.email}</span></a></li>
            </ul>
          </div>
          <div className="relative isolate">
            <Accent />
            <div className="notch h-full bg-sand p-5 pt-9 lg:p-[45px]">
              <h2 className="title pr-14">Ready to go solar?</h2>
              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7]">Tell us what you need, and we’ll handle the rest. Fast response, expert service, and solutions you can rely on.</p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
