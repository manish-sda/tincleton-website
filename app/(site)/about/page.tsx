import { Icon } from "@/components/icons";
import { CtaRow, PhotoBanner } from "@/components/sections";
import { Button, JsonLd, Picture } from "@/components/ui";
import type { ImageKey } from "@/lib/images";
import { breadcrumbSchema, businessSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Tincleton Solar | Dorset Solar & Electrical Experts",
  description: "Meet the Dorset team behind Tincleton Solar. 15+ years of solar and electrical experience, fully certified and focused on honest advice and quality work.",
  path: "/about/",
});

const story: { title: string; year?: string; image: ImageKey; text: string[] }[] = [
  {
    title: "Introducing Solar Excellence",
    year: "2012",
    image: "team",
    text: [
      "Our team of solar experts have been installing Solar PV on Domestic, Commercial and Agricultural properties since 2011. Our Solar Expertise is unparalleled and we are fully signed up to the ‘MCS Customer Commitment’ and MCS Installer Operating Requirements to provide you with a first class installation and outstanding customer service throughout the life of your solar system.",
      "Our Team is led by John Scott and Nicholas Alford (pictured), both leaders in the field of solar and electrical engineering.",
      "The strength and depth of our team comes from the combined expertise of NERA Electrical & Renewables and Tincleton Solar Systems who have recently joined forces to provide you with the best installation service anywhere in Dorset. Operating under the banner of Tincleton Solar Systems we can provide you with a complete range of electrical and renewable energy solutions including solar PV, Energy Storage Solutions (Batteries) and Electrical Vehicle Charging.",
    ],
  },
  {
    title: "We build trust into every watt",
    image: "inspectionStandards",
    text: ["We only install high quality systems and provide industry leading warranties on both our workmanship and installed products to give you complete peace of mind."],
  },
  {
    title: "Built right from the start",
    image: "fitting",
    text: [
      "The quality of installation defines the life of your solar system – our expertise, years of experience and best in class installation standards will ensure your system is built to last the test of time.",
      "One of the most important and often overlooked parts of your solar system is the condition of your roof! We take no chances and employ a FRICS Qualified solar surveyor right at the start of the process to determine whether your roof is strong enough to withstand the additional forces imposed by a solar system. If your roof needs strengthening, we do that for you as part of the installation process – all overseen by our surveyor.",
    ],
  },
  {
    title: "Better solutions, every day",
    image: "inverter",
    text: ["Tincleton Solar System engineers regularly attend manufacturers’ training courses and events to stay ahead of industry developments to ensure you are being offered the best possible solution to meet your needs at all times. We are approved service and maintenance agents and stand ready to service and support your energy system throughout its entire life."],
  },
];

const standards = [
  { title: "Customer-Centric Approach", text: "We take the time to understand your needs and customise our services to ensure your complete satisfaction." },
  { title: "Quality Assurance", text: "Using only high-quality materials and following strict safety protocols, we deliver work that meets or exceeds industry standards." },
  { title: "Transparent Pricing", text: "No hidden fees. Just clear, competitive pricing you can trust before any work begins." },
  { title: "Reliability You Can Count On", text: "Whether it’s routine maintenance or an urgent repair, we show up on time and ready to deliver." },
  { title: "6-Year Warranty", text: "Backed by a 6-year warranty for reliable performance and lasting peace of mind." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about/" }])} />
      <section className="wrap pt-10 text-center lg:pt-14">
        <p className="eyebrow text-ink">Our Journey</p>
        <h1 className="title mt-3">Welcome to Tincleton Solar Systems</h1>
      </section>

      <div className="wrap relative mt-12 lg:mt-16">
        <span aria-hidden className="absolute inset-y-0 left-1/2 hidden w-px overflow-hidden bg-line lg:block"><span className="travel block h-1/4 w-px bg-gradient-to-b from-transparent to-sun" /></span>
        <ol className="space-y-14 lg:space-y-24">
          {story.map((s, i) => (
            <li key={s.title} className="grid items-center gap-7 lg:grid-cols-2 lg:gap-[180px]">
              <div className={`relative aspect-[3/2] overflow-hidden rounded-xl ${i % 2 ? "lg:order-last" : ""}`}><Picture name={s.image} sizes="(min-width: 1024px) 550px, 100vw" /></div>
              <div>
                {s.year && <p className="mb-5 inline-block rounded bg-sand px-3 py-1.5 font-heading text-xs font-semibold tracking-[2px]">{s.year}</p>}
                <h2 className="text-2xl uppercase leading-[1.2] lg:text-[34px]">{s.title}</h2>
                <div className="mt-5 space-y-4 leading-[1.75]">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
              </div>
            </li>
          ))}
        </ol>
        <Icon name="spark" className="mx-auto mt-10 size-6 text-sun lg:mt-0 lg:hidden" />
      </div>
      <p className="wrap mt-14 text-center font-heading text-lg font-medium text-ink lg:mt-20 lg:text-[22px]">Thank you for choosing Tincleton Solar Systems – we look forward to being of service</p>

      <section className="wrap section-gap grid gap-10 lg:grid-cols-[1fr_600px] lg:gap-[80px]">
        <div className="lg:sticky lg:top-[150px] lg:self-start">
          <p className="eyebrow text-ink">Who we are</p>
          <h2 className="title mt-3">A standard you can rely on</h2>
          <p className="mb-8 mt-5 leading-[1.9]">We bring together experience, technology, and discipline to deliver solar solutions that meet the highest standards.</p>
          <Button href="/contact/">Contact us</Button>
        </div>
        <ul className="space-y-5">
          {standards.map((s) => (
            <li key={s.title} className="flex gap-5 rounded-xl bg-sand p-6 lg:p-9">
              <Icon name="spark" className="mt-1 size-6 text-sun" />
              <div><h3 className="text-lg lg:text-[22px] lg:leading-[1.4]">{s.title}</h3><p className="mt-3 leading-[1.8]">{s.text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-gap text-center">
        <h2 className="text-xl font-medium lg:text-[26px]">Got Questions? We’re Here.</h2>
        <CtaRow />
      </section>

      <div className="section-gap">
        <PhotoBanner name="heroCleaning" cardClass="lg:w-[480px]">
          <h2 className="mb-10 pr-14 text-2xl uppercase leading-[1.2] lg:text-[34px]">Ready to switch to solar?</h2>
          <Button href="/contact/">Talk to our experts!</Button>
        </PhotoBanner>
      </div>
    </>
  );
}
