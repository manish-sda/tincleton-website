import type { ReactNode } from "react";
import type { Step } from "@/content/types";
import type { ImageKey } from "@/lib/images";
import { Icon } from "./icons";
import { Parallax } from "./parallax";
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
            <div className={`notch relative min-h-[176px] p-[25px] pt-10 lg:min-h-[200px] ${tints[i % tints.length]}`}>
              <h3 className="text-[17px] lg:text-xl">{s.title}</h3>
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
