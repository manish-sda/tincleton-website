import { EnquirySection } from "@/components/enquiry-section";
import { Icon } from "@/components/icons";
import { Button, JsonLd } from "@/components/ui";
import { breadcrumbSchema, businessSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Tincleton Solar | Get a Free Quote in Dorset",
  description: "Talk to our Dorset solar and electrical team. Call, email or send an enquiry for a free, no-obligation quote on solar, batteries or EV charging.",
  path: "/contact/",
});

const a = site.address;
const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.street}, ${a.locality}, ${a.postcode}`)}`;
const details = [
  { icon: "pin" as const, label: "Address", value: `${a.street}, ${a.locality}, ${a.region}, ${a.postcode}`, href: map },
  { icon: "email" as const, label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: "phone" as const, label: "Call us", value: site.phone.display, href: site.phone.href },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }])} />
      <ul className="wrap grid lg:grid-cols-3">
        {details.map((d) => (
          <li key={d.label} className="border-line not-first:max-lg:border-t lg:not-first:border-l">
            <a href={d.href} className="group flex items-start gap-5 py-7 font-heading font-semibold text-ink lg:px-8 lg:py-14">
              <Icon name={d.icon} className="mt-1 size-7 transition-colors duration-500 group-hover:text-sun" />
              <span><span className="block text-[13px]">{d.label}</span><span className="mt-1 block text-[17px] leading-snug lg:text-lg">{d.value}</span></span>
            </a>
          </li>
        ))}
      </ul>
      <EnquirySection h1 title="Reliable support *starts here*" text="Reach out today for honest advice and solutions you can depend on." image="contact" />
      <section className="wrap section-gap text-center">
        <p className="eyebrow text-ink">What to Expect</p>
        <h2 className="title mt-3">Let’s talk solar</h2>
        <p className="mb-9 mt-3 text-lg font-bold">Tell us your requirement and we’ll help you figure out the best way forward.</p>
        <Button href="/book-online/">Request a Quote</Button>
      </section>
    </>
  );
}
