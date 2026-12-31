import { EnquirySection } from "@/components/enquiry-section";
import { TrustRow } from "@/components/sections";
import { JsonLd } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Solar Survey or Visit Online | Tincleton Solar",
  description: "Request a solar, battery or EV charger survey in Dorset. Tell us what you need and get a clear, no-obligation quote.",
  path: "/book-online/",
});

const points = [
  { title: "Experienced", text: "15+ Years Of Experience" },
  { title: "Affordable", text: "Prices" },
  { title: "Warranty", text: "to All Services" },
  { title: "Equipped", text: "with All Latest Tools" },
];

export default function BookOnlinePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book Online", path: "/book-online/" }])} />
      <TrustRow items={points} />
      <div className="mt-6">
        <EnquirySection h1 title="Ready to go *solar?*" text="Tell us what you need, and we’ll handle the rest. Fast response, expert service, and solutions you can rely on." image="engineer" />
      </div>
    </>
  );
}
