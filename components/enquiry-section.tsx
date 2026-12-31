import type { ImageKey } from "@/lib/images";
import { site } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";
import { Icon } from "./icons";
import { Highlight } from "./prose";
import { Picture } from "./ui";

/** `title` can mark orange words with *asterisks*. */
export function EnquirySection({ title, text, image, h1 = false }: { title: string; text: string; image: ImageKey; h1?: boolean }) {
  const Heading = h1 ? "h1" : "h2";
  return (
    <section className="wrap grid gap-5 lg:grid-cols-[1fr_1.7fr] lg:gap-[30px]" id="enquiry">
      <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl p-5 max-lg:order-last lg:p-[24px]">
        <Picture name={image} sizes="(min-width: 1024px) 700px, 100vw" decorative />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <ul className="relative space-y-3 font-heading font-semibold text-white">
          <li><a href={site.phone.href} className="flex items-center gap-4 rounded-lg bg-white/15 p-4 backdrop-blur-md transition-colors duration-500 hover:bg-sun hover:text-ink"><Icon name="phone" className="size-6" /><span><span className="block text-xs font-medium">Call us</span>{site.phone.display}</span></a></li>
          <li><a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-lg bg-white/15 p-4 backdrop-blur-md transition-colors duration-500 hover:bg-sun hover:text-ink"><Icon name="email" className="size-6" /><span><span className="block text-xs font-medium">Email us</span>{site.email}</span></a></li>
        </ul>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_100%_100%,#fff1d6,transparent_55%)] p-5 pt-8 shadow-[0_30px_70px_-35px_rgb(0_0_0/0.35)] sm:p-9 lg:p-[45px]">
        {/* House photo behind a curved edge */}
        <div aria-hidden className="absolute right-0 top-0 hidden h-[190px] w-[38%] md:block">
          <svg width="0" height="0" className="absolute"><clipPath id="form-curve" clipPathUnits="objectBoundingBox"><path d="M0 0C.38 .06 .42 .92 1 1V0Z" /></clipPath></svg>
          <div className="absolute inset-0 [clip-path:url(#form-curve)]"><Picture name="svcPlugIn" sizes="420px" decorative /></div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible"><path d="M0 0C38 6 42 92 100 100" fill="none" stroke="var(--color-sun)" strokeWidth="7" vectorEffect="non-scaling-stroke" /></svg>
        </div>
        <div className="relative">
          <span aria-hidden className="mb-5 block h-1 w-14 rounded-full bg-sun" />
          <Heading className="title md:max-w-[72%] lg:text-[34px]!"><Highlight text={title} /></Heading>
          <p className="mt-3 text-[15px] leading-[1.7] md:max-w-[62%]">{text}</p>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
