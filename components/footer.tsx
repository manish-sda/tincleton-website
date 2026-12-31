import Image from "next/image";
import Link from "next/link";
import { image } from "@/lib/images";
import { site } from "@/lib/site";
import { BrandIcon, Icon } from "./icons";
import { SmartLink } from "./ui";

const links = [
  ["About Tincleton Solar", "/about/"],
  ["Services", "/services/"],
  ["Testimonials", "/testimonials/"],
  ["FAQ", "/faq/"],
];

const cards = [
  { icon: "spark" as const, label: "Talk to an Expert", value: "Request a Quote", href: "/book-online/" },
  { icon: "phone" as const, label: "Call us", value: site.phone.display, href: site.phone.href },
  { icon: "email" as const, label: "Email us", value: site.email, href: `mailto:${site.email}` },
];

export function Footer() {
  const logo = image("logoFooter");
  const a = site.address;
  return (
    <footer className="section-gap mx-2.5 mb-2.5 rounded-xl bg-ink text-white">
      <div className="wrap max-w-[calc(100%-40px)] pb-10 pt-16 text-center lg:pt-[126px]">
        <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} sizes="195px" className="mx-auto h-auto w-[195px]" />
        <p className="mt-8 font-heading text-[22px] font-medium">Take Control of Your Energy Future</p>
        <p className="mt-2">Switch to smarter energy with Tincleton</p>
        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 text-sm">
            {links.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-2 transition-colors hover:text-sun">{label}</Link></li>)}
          </ul>
        </nav>
        <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 text-left text-ink lg:grid-cols-3 lg:gap-[30px]">
          {cards.map((c) => (
            <li key={c.label}>
              <SmartLink href={c.href} className="flex h-full items-center gap-4 rounded-xl bg-sun px-5 py-5 sm:gap-5 sm:px-8 font-heading font-semibold transition-colors duration-500 hover:bg-white">
                <Icon name={c.icon} className="size-[30px]" />
                <span className="min-w-0"><span className="block text-[13px]">{c.label}</span><span className="block text-[15px] [overflow-wrap:anywhere] min-[360px]:text-[17px] xl:text-xl">{c.value}</span></span>
              </SmartLink>
            </li>
          ))}
        </ul>
        <address className="mt-10 flex items-start justify-center gap-2 text-sm not-italic">
          <Icon name="pin" className="size-5 text-sun" />
          <span>Address: {site.legalName}, {a.street}, {a.locality}, {a.region}, {a.postcode}</span>
        </address>
      </div>
      <div className="flex flex-col items-center gap-4 border-t border-white/15 px-8 py-8 text-xs lg:flex-row lg:justify-between">
        <p>© {new Date().getFullYear()} Tincleton. All rights reserved</p>
        <ul className="flex gap-8">
          <li><Link href="/about/terms-conditions/" className="inline-block py-2 transition-colors hover:text-sun">Terms &amp; Conditions</Link></li>
          <li><Link href="/about/privacy-policy/" className="inline-block py-2 transition-colors hover:text-sun">Privacy Policy</Link></li>
        </ul>
        <ul className="flex gap-2">
          {site.social.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener" aria-label={`${s.name} (opens in a new tab)`} className="grid size-11 place-items-center rounded-full transition-[background-color,color,transform] duration-500 hover:-translate-y-0.5 hover:bg-sun hover:text-ink">
                <BrandIcon name={s.icon} className="size-[19px]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
