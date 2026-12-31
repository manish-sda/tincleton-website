import { Prose } from "@/components/prose";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Tincleton Solar",
  description: "Read the terms and conditions for Tincleton Solar's solar, battery, EV charging and electrical services in Dorset.",
  path: "/about/terms-conditions/",
});

export default function LegalPage() {
  return (
    <section className="mx-auto w-[min(840px,100%-40px)] pt-10 lg:pt-16">
      <h1 className="title mb-10">Terms &amp; Conditions</h1>

      <Prose text={terms} />
    </section>
  );
}
