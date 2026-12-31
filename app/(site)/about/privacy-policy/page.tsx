import { Prose } from "@/components/prose";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | Tincleton Solar",
  description: "Read how Tincleton Solar collects, uses and protects your personal data when you use our website or request a quote.",
  path: "/about/privacy-policy/",
});

export default function LegalPage() {
  return (
    <section className="mx-auto w-[min(840px,100%-40px)] pt-10 lg:pt-16">
      <h1 className="title mb-10">Privacy Policy</h1>
      <p className="mb-8 text-sm text-[#5c5c5c]">Last updated: 31 December 2026</p>
      <Prose text={privacy} />
    </section>
  );
}
