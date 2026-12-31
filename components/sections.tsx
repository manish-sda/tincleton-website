import { ChevronDown, Star, Zap } from "lucide-react";
import type { Faq, Review, Step } from "@/content/types";
import type { ImageKey } from "@/lib/images";
import { Accent, Button, PhoneButton, Picture } from "./ui";

const tints = ["bg-sun", "bg-[#fbd9a6]", "bg-[#ffeed4]", "bg-[#fffaf2]"];

export function Steps({ eyebrow, title, steps, cta = false }: { eyebrow: string; title: string; steps: Step[]; cta?: boolean }) {
  return (
    <section className="wrap mt-10 lg:mt-[50px]">
      <p className="eyebrow text-center text-ink">{eyebrow}</p>
      <h2 className="title mt-3 text-center">{title}</h2>
      <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-4 lg:gap-[30px]">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="absolute right-4 top-3 font-heading text-[13px] font-semibold text-ink">0{i + 1}</span>
            <div className={`notch min-h-[176px] p-[25px] pt-10 lg:min-h-[200px] ${tints[i % tints.length]}`}>
              <h3 className="text-[17px] lg:text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-[1.6]">{s.text}</p>
              <Zap aria-hidden className="absolute bottom-6 right-6 size-4 fill-current opacity-20" />
            </div>
          </li>
        ))}
      </ol>
      {cta && <CtaRow />}
    </section>
  );
}

export function CtaRow() {
  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:mt-[50px]">
      <Button href="/book-online/">Request a Quote</Button>
      <span className="text-sm">or call</span>
      <PhoneButton />
    </div>
  );
}

/** Wide photo with a notched white card in the bottom-left corner. */
export function PhotoBanner({ name, children, cardClass }: { name: ImageKey; children: React.ReactNode; cardClass: string }) {
  return (
    <section className="relative mx-5 overflow-hidden rounded-xl lg:mx-2.5">
      <Picture name={name} sizes="100vw" />
      <div className="relative flex min-h-[490px] items-end p-5 lg:min-h-[819px] lg:px-[70px] lg:pb-[140px]">
        <div className={`relative isolate w-full ${cardClass}`}>
          <Accent />
          <div className="notch h-full bg-white p-5 lg:p-[30px]">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div>
      {faqs.map((f) => (
        <details key={f.question} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 font-heading text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.question}
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sand"><ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" /></span>
          </summary>
          <p className="pb-6 pr-14 leading-[1.9]">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Reviews({ reviews, sample }: { reviews: Review[]; sample: boolean }) {
  if (!reviews.length) return null;
  return (
    <section className="wrap section-gap">
      <p className="eyebrow text-ink">You’re in Good Company</p>
      <h2 className="title mt-3">Feedback From Our Clients</h2>
      {sample && <p className="mt-4 rounded-md bg-sand px-4 py-3 text-sm">Preview only: these are samples. This section stays hidden on the live site until genuine reviews are added.</p>}
      <ul className="mt-8 grid gap-5 lg:grid-cols-3 lg:gap-[30px]">
        {reviews.map((r, i) => (
          <li key={i} className="notch flex flex-col bg-sand p-[30px] pr-16">
            {!sample && r.source && <p className="mb-4 flex items-center gap-2 text-sm"><Star aria-hidden className="size-4 fill-current text-sun" />{r.source}</p>}
            <blockquote className="leading-[1.8]">{r.quote}</blockquote>
            <p className="mt-auto pt-6 font-heading font-semibold text-ink">{r.name}</p>
            {r.location && <p className="text-sm">{r.location}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
