"use client";

import { Pause, Play, Star } from "lucide-react";
import { useEffect, useState } from "react";
import type { ImageKey } from "@/lib/images";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { Accent, Button, Picture } from "./ui";

const slides: { label: string; image: ImageKey }[] = [
  { label: "Installation", image: "heroInstall" },
  { label: "Maintenance", image: "heroCleaning" },
  { label: "Inspection", image: "heroInspection" },
];
const SLIDE_MS = 7000;

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loadAll, setLoadAll] = useState(false);

  // The first photo loads alone so the page appears quickly; the others follow.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const t = setTimeout(() => setLoadAll(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const show = (next: number) => {
    if (next === current) return;
    setLoadAll(true);
    setPrevious(current);
    setCurrent(next);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setPrevious(current);
      setCurrent((current + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearTimeout(t);
  }, [playing, current]);

  return (
    <section className="relative isolate mx-5 overflow-hidden rounded-xl bg-[#26384f] lg:mx-2.5">
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) =>
          i === 0 || loadAll ? (
            <div key={s.image} aria-hidden={i !== current} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${i === current ? "opacity-100" : "opacity-0"}`}>
              {/* The outgoing slide keeps zooming while it fades, so it never jumps back. */}
              <div className={`absolute inset-0 ${i === current || i === previous ? "slow-zoom" : ""}`}>
                <Picture name={s.image} sizes="100vw" eager={i === 0} />
              </div>
            </div>
          ) : null,
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
      </div>

      <div className="flex min-h-[568px] flex-col justify-end gap-8 p-5 pt-28 lg:h-[calc(100svh-250px)] lg:max-h-[760px] lg:min-h-[400px] lg:flex-row lg:items-end lg:justify-between lg:px-[70px] lg:pb-6 lg:pt-6">
        <div className="lg:max-w-[583px] lg:pb-[58px]">
          <h1 className="text-[38px] uppercase leading-none tracking-[-2px] text-white lg:text-[40px] lg:leading-[48px]">Switch to Smarter</h1>
          <h2 className="text-[38px] uppercase leading-none tracking-[-2px] text-white lg:text-[40px] lg:leading-[48px]">Energy Today</h2>
          <h2 className="mb-4 mt-4 max-w-[380px] text-xl uppercase leading-[1.3] text-white lg:text-[21px]">Solar &amp; Electrical Experts for Modern Living</h2>
          <Button href="/book-online/">Let’s Power Up</Button>
        </div>

        <div className="w-full lg:w-[420px]">
          <div className="relative isolate">
            <Accent className="right-5 top-5 [clip-path:polygon(39px_0,100%_0,100%_40px,51px_27px)]" />
            <div className="notch bg-white/90 p-5">
              <div aria-hidden className="flex gap-1.5 text-sun">{[1, 2, 3, 4, 5].map((n) => <Star key={n} className="size-3.5 fill-current" />)}</div>
              <p className="mt-2 font-heading text-[15px] font-semibold leading-normal text-ink">Trusted by<br />Businesses and Homeowners</p>
              <a href={site.phone.href} className="mt-5 flex items-center gap-4 font-heading font-semibold text-[#222]">
                <Icon name="phone" className="size-9 text-ink" />
                <span><span className="block text-[15px] text-[#1a2940]">Call Now</span><span className="block text-lg leading-7 lg:text-xl">{site.phone.display}</span></span>
              </a>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-1">
            <div role="group" aria-label="Choose a slide" className="flex gap-1 lg:gap-2.5">
              {slides.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  aria-pressed={i === current}
                  onClick={() => show(i)}
                  className={`relative min-h-[42px] overflow-hidden rounded px-1.5 font-heading text-[10px] min-[360px]:px-2.5 min-[360px]:text-[11px] font-semibold uppercase text-white transition-colors duration-500 hover:bg-black/30 lg:px-[22px] lg:text-xs ${i === current ? "bg-black/35" : ""}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="grid size-[42px] shrink-0 place-items-center rounded text-white/80 max-lg:absolute max-lg:right-3 max-lg:top-3 max-lg:bg-black/20 hover:bg-black/30 hover:text-white">
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
