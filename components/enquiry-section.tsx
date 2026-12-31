import type { ImageKey } from "@/lib/images";
import { site } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";
import { Icon } from "./icons";
import { Accent, Picture } from "./ui";

export function EnquirySection({ title, text, image, h1 = false }: { title: string; text: string; image: ImageKey; h1?: boolean }) {
  const Heading = h1 ? "h1" : "h2";
  return (
    <section className="wrap grid gap-5 lg:grid-cols-[1fr_1.35fr] lg:gap-[30px]" id="enquiry">
      <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-xl p-5 max-lg:order-last lg:p-[30px]">
        <Picture name={image} sizes="(min-width: 1024px) 700px, 100vw" decorative />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <ul className="relative space-y-3 font-heading font-semibold text-white">
          <li><a href={site.phone.href} className="flex items-center gap-4 rounded-lg bg-white/15 p-4 backdrop-blur-md transition-colors duration-500 hover:bg-sun hover:text-ink"><Icon name="phone" className="size-6" /><span><span className="block text-xs font-medium">Call us</span>{site.phone.display}</span></a></li>
          <li><a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-lg bg-white/15 p-4 backdrop-blur-md transition-colors duration-500 hover:bg-sun hover:text-ink"><Icon name="email" className="size-6" /><span><span className="block text-xs font-medium">Email us</span>{site.email}</span></a></li>
        </ul>
      </div>
      <div className="relative isolate">
        <Accent />
        <div className="notch h-full bg-sand p-5 pt-9 lg:p-[45px]">
          <Heading className="title pr-14">{title}</Heading>
          <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7]">{text}</p>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
