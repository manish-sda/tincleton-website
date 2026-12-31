import type { ReactNode } from "react";
import { serviceCards, type ServiceCard } from "@/content/home";
import type { Step } from "@/content/types";
import type { ImageKey } from "@/lib/images";
import { Icon, type IconName } from "./icons";
import { Parallax } from "./parallax";
import { Reveal } from "./reveal";
import { Accent, Button, PhoneButton, Picture, SmartLink } from "./ui";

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
            <div className={`notch relative h-full min-h-[176px] p-[25px] pb-14 pt-10 lg:min-h-[200px] ${tints[i % tints.length]}`}>
              <h3 className="pr-12 text-[17px] lg:text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-[1.6]">{s.text}</p>
              <Icon name="spark" className="absolute bottom-6 right-6 size-5 opacity-15" />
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

/** Wide photo with a notched white card at the bottom left. Always fits on one screen. */
export function PhotoBanner({ name, children, cardClass }: { name: ImageKey; children: ReactNode; cardClass: string }) {
  return (
    <section className="relative mx-5 overflow-hidden rounded-xl lg:mx-2.5">
      <Parallax><Picture name={name} sizes="100vw" /></Parallax>
      <div className="relative flex min-h-[490px] items-end p-5 lg:h-[min(693px,calc(100svh-130px))] lg:min-h-[460px] lg:px-[70px] lg:py-[45px]">
        <div className={`relative isolate w-full ${cardClass}`}>
          <Accent />
          <div className="notch h-full bg-white p-5 lg:p-[30px]">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function ServiceGrid({ items = serviceCards }: { items?: ServiceCard[] }) {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[50px] lg:grid-cols-3 lg:gap-x-[30px]">
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} order={i % 3}>
          <SmartLink href={s.href} className="group relative isolate block">
            <span aria-hidden className="absolute right-2.5 top-2.5 -z-10 size-20 origin-bottom-left scale-50 rounded-xl bg-sun opacity-0 transition-[opacity,transform] duration-[600ms] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
              <Icon name="arrowUpRight" className="absolute right-[15px] top-[17px] size-3.5 -translate-x-1.5 translate-y-1.5 text-ink transition-transform delay-100 duration-[600ms] group-hover:translate-x-0 group-hover:translate-y-0" />
            </span>
            <div className="notch relative aspect-square">
              <Picture name={s.image} sizes="(min-width: 1024px) 1300px, (min-width: 640px) 1000px, 1100px" className="transition-transform duration-[1200ms] group-hover:scale-105" />
              <div className="card-label absolute bottom-0 left-0 right-[21px] flex min-h-[66px] items-center gap-3 bg-white py-[17px] pl-[18px] pr-[82px] transition-colors duration-[600ms] group-hover:bg-sun group-focus-visible:bg-sun">
                <Icon name="spark" className="size-[22px] text-ink" />
                <h3 className="text-[15px] leading-normal">{s.title}</h3>
              </div>
            </div>
          </SmartLink>
        </Reveal>
      ))}
    </ul>
  );
}

const trustIcons: IconName[] = ["gear", "house", "cycle", "plugs"];

/** Four short points. Two by two on phones and tablets, one tidy line on desktop. */
export function TrustRow({ items }: { items: Step[] }) {
  return (
    <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-7 py-8 lg:h-[150px] lg:grid-cols-4 lg:gap-0 lg:py-0">
      {items.map((t, i) => (
        <li key={t.title} className="flex flex-col items-center gap-3 text-center lg:relative lg:flex-row lg:justify-center lg:gap-4 lg:px-3 lg:text-left lg:not-first:before:absolute lg:not-first:before:left-0 lg:not-first:before:h-14 lg:not-first:before:w-px lg:not-first:before:bg-line">
          <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-sand lg:size-16"><Icon name={trustIcons[i]} className="size-9 text-ink" /></span>
          <div>
            <p className="font-heading text-[15px] font-semibold leading-snug text-ink xl:whitespace-nowrap xl:text-[17px]">{t.title}</p>
            <p className="mt-0.5 text-[13px] leading-snug text-[#5c5c5c]">{t.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ClosingCta({ heading, text, href, label }: { heading: ReactNode; text: string; href: string; label: string }) {
  return (
    <section className="section-gap -mb-16 grid min-h-[480px] place-items-center bg-cream px-5 py-20 text-center lg:-mb-[126px] lg:min-h-[640px]">
      <div className="flex max-w-[900px] flex-col items-center">
        <Icon name="spark" className="size-9 text-sun" />
        <h2 className="mt-6 text-[30px] uppercase leading-[1.2] lg:text-[50px]">{heading}</h2>
        <p className="mb-10 mt-6 font-heading text-base font-semibold text-ink lg:text-xl lg:leading-[1.5]">{text}</p>
        <div className="rounded shadow-[0_0_70px_35px_rgb(240_110_60/0.45)]"><Button href={href}>{label}</Button></div>
      </div>
    </section>
  );
}

/** Photo with the page title on a white tab, used by services and articles. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="wrap relative isolate">
      <div className="notch relative h-[320px] bg-sand lg:h-[400px]">{children}</div>
      <div className="relative isolate -mt-[100px] w-fit max-w-[calc(100%-28px)] lg:-mt-[118px] lg:max-w-[720px]">
        <Accent className="-right-7 top-0" />
        <div className="notch bg-white pb-5 pl-5 pr-20 pt-7 lg:pl-[30px]">
          <p className="eyebrow text-ink">{eyebrow}</p>
          <h1 className="mt-2 text-2xl font-normal uppercase leading-[1.2] tracking-[-1px] lg:text-[30px]">{title}</h1>
        </div>
      </div>
    </section>
  );
}
