import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { Icon } from "@/components/icons";
import { CtaRow, ServiceGrid } from "@/components/sections";
import { Accent, Button, JsonLd } from "@/components/ui";
import { getFaqs } from "@/lib/sanity";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solar & Electrical Services Dorset | Tincleton Solar",
  description: "Solar installation, repair, maintenance, batteries and EV chargers across Dorset. Certified local experts with 15+ years' experience. Get a free quote today.",
  path: "/services/",
});

export default async function ServicesPage() {
  const faqs = (await getFaqs()).slice(0, 4);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }])} />
      <section className="wrap pt-10 text-center lg:pt-14">
        <h1 className="eyebrow text-ink">We’re Here When You Need Us, 24/7</h1>
        <p className="mx-auto mt-5 max-w-[920px] font-heading text-lg font-semibold leading-[1.5] text-ink lg:text-[22px]">
          We don’t just install solar, <span className="text-[#9a5f00]">we support it, fix it, protect it, and extend its life.</span> Whether your system needs a repair, your installer disappeared, or pests moved in under your panels, we handle it. Explore the full range of services designed to keep your solar investment running smoothly, backed by local experts who pick up the phone and show up when you need us.
        </p>
        <CtaRow />
      </section>

      <section className="mx-5 mt-14 rounded-xl bg-ink px-5 py-10 lg:mx-2.5 lg:mt-20 lg:px-[70px] lg:py-[90px]">
        <div className="mx-auto max-w-[1280px]">
          <p className="eyebrow text-center text-sand">Services</p>
          <h2 className="title mt-3 text-center text-white">Expert Electrical Services</h2>
          <ServiceGrid />
        </div>
      </section>

      <section className="wrap section-gap grid gap-8 lg:grid-cols-[525px_1fr] lg:gap-x-[180px]">
        <div>
          <p className="eyebrow text-ink">FAQ</p>
          <h2 className="title mt-2">Frequently Asked Questions</h2>
          <p className="mt-4">Feel free to <Link href="/contact/" className="prose-link">contact us</Link> for more information</p>
          <div className="relative isolate mt-10 max-w-[280px]">
            <Accent />
            <Icon name="arrowUpRight" className="absolute right-[23px] top-[29px] size-3.5 text-ink" />
            <div className="notch bg-sand p-5 pt-7">
              <Icon name="question" className="size-11 text-ink" />
              <h3 className="mb-10 mt-4 text-[17px] lg:text-xl">FAQs Made Simple</h3>
              <Button href="/faq/" bolt={false}>Find Your Answers</Button>
            </div>
          </div>
        </div>
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
