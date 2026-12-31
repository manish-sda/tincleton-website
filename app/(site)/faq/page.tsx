import { FaqList } from "@/components/faq-list";
import { Button, JsonLd } from "@/components/ui";
import { getFaqs } from "@/lib/sanity";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solar Panel FAQs Dorset | Costs, Batteries & EV Chargers",
  description: "Answers to common questions on solar panel costs, installation time, battery storage, maintenance and EV chargers from Dorset's local solar experts.",
  path: "/faq/",
});

export default async function FaqPage() {
  const faqs = await getFaqs();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq/" }])} />
      <section className="wrap grid gap-10 pt-10 lg:grid-cols-[440px_1fr] lg:gap-[120px] lg:pt-20">
        <div className="lg:sticky lg:top-[150px] lg:self-start">
          <h1 className="eyebrow text-ink">FAQ</h1>
          <p className="title mt-3 font-heading font-semibold text-ink">Frequently Asked Questions</p>
          <p className="mt-5 font-heading text-xl font-semibold text-ink">FAQs related to solar</p>
          <p className="mb-8 mt-3 leading-[1.9]">Find clear answers to common questions about solar energy, costs, and installation.</p>
          <Button href="/book-online/">Request a Quote</Button>
        </div>
        <FaqList faqs={faqs} />
      </section>
    </>
  );
}
