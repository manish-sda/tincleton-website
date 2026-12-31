"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { image } from "@/lib/images";
import { nav, type NavChild } from "@/lib/site";
import { Icon } from "./icons";
import { Button, PhoneButton, SmartLink } from "./ui";

const OPEN_DELAY = 120;
const CLOSE_DELAY = 280;

const panel = (open: boolean) =>
  `transition-[opacity,transform,visibility] duration-500 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`;

function MegaItem({ item, ready }: { item: NavChild; ready: boolean }) {
  const photo = item.image && image(item.image);
  return (
    <SmartLink href={item.href} className="group/item flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-sand">
      <span className="relative size-[54px] shrink-0 overflow-hidden rounded-lg bg-sand">
        {ready && photo && <Image src={photo.src} alt="" fill sizes="190px" className="object-cover transition-transform duration-700 group-hover/item:scale-110" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[15px] font-semibold leading-snug text-ink">{item.label}</span>
        <span className="mt-1 block font-sans text-[13px] font-normal leading-snug text-[#5c5c5c]">{item.text}</span>
      </span>
      <Icon name="arrowUpRight" className="size-3 -translate-x-1 text-ink opacity-0 transition-[opacity,transform] group-hover/item:translate-x-0 group-hover/item:opacity-100" />
    </SmartLink>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [megaReady, setMegaReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();
  const logo = image("logo");

  // A short delay stops menus flashing open when the pointer only passes over them.
  const schedule = (next: string | null, delay: number) => {
    clearTimeout(timer.current);
    if (next === "Services") setMegaReady(true);
    timer.current = setTimeout(() => setMenu(next), delay);
  };

  useEffect(() => {
    clearTimeout(timer.current);
    setMobileOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white [view-transition-name:site-header]">
      <div className="wrap relative flex h-[60px] items-center justify-between lg:h-[100px]">
        <Link href="/" aria-label="Tincleton Solar home">
          <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} sizes="292px" className="h-auto w-[150px] lg:w-[292px]" loading="eager" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => schedule(null, CLOSE_DELAY)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
          <ul className="flex gap-3 font-heading text-sm font-semibold text-ink">
            {nav.map((item) => {
              const open = menu === item.label;
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href} className={item.mega ? "" : "relative"} onMouseEnter={() => schedule(item.label, OPEN_DELAY)}>
                  <span className="flex h-[100px] items-center">
                    <Link href={item.href} aria-current={active ? "page" : undefined} className="relative py-2 pl-3">
                      {item.label}
                      <span aria-hidden className={`absolute bottom-0.5 left-3 right-0 h-0.5 origin-left bg-sun transition-transform duration-500 ${open || active ? "scale-x-100" : "scale-x-0"}`} />
                    </Link>
                    <button type="button" aria-expanded={open} aria-label={`${open ? "Close" : "Open"} ${item.label} menu`} onClick={() => schedule(open ? null : item.label, 0)} className="grid size-7 place-items-center">
                      <Icon name="arrowDown" className={`size-2.5 transition-transform duration-500 ${open ? "rotate-180" : ""}`} />
                    </button>
                  </span>

                  {item.mega ? (
                    <div className={`absolute inset-x-0 top-full grid grid-cols-[1fr_300px] gap-6 rounded-2xl bg-white p-6 shadow-[0_30px_60px_-15px_rgb(0_0_0/0.25)] ring-1 ring-black/5 ${panel(open)}`}>
                      <div>
                        <p className="eyebrow px-3 text-ink">Our services</p>
                        <ul className="mt-2 grid grid-cols-2 gap-1">
                          {item.children.map((c) => <li key={c.href}><MegaItem item={c} ready={megaReady} /></li>)}
                          <li className="flex"><Link href={item.href} className="group/all flex flex-1 items-center gap-4 rounded-xl p-3 font-heading text-[15px] font-semibold text-ink transition-colors hover:bg-sand"><span className="grid size-[54px] shrink-0 place-items-center rounded-lg bg-sun"><Icon name="arrowUpRight" className="size-4 transition-transform group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5" /></span>View all services</Link></li>
                        </ul>
                      </div>
                      <div className="notch flex flex-col items-start bg-sun p-7 pt-9">
                        <Icon name="spark" className="size-9" />
                        <p className="mt-5 pr-8 text-2xl uppercase leading-[1.2]">Talk to an Expert</p>
                        <p className="mb-6 mt-3 font-sans text-sm font-medium leading-relaxed">Quick advice. Clear direction. Zero cost.</p>
                        <div className="mt-auto flex flex-col items-stretch gap-2.5"><Button href="/book-online/">Request a Quote</Button><PhoneButton /></div>
                      </div>
                    </div>
                  ) : (
                    <ul className={`absolute left-0 top-[86px] w-60 rounded-xl bg-white p-2.5 shadow-[0_25px_50px_-12px_rgb(0_0_0/0.25)] ring-1 ring-black/5 ${panel(open)}`}>
                      {item.children.map((c) => (
                        <li key={c.href}><SmartLink href={c.href} className="block rounded-lg px-4 py-3 transition-colors hover:bg-sand">{c.label}</SmartLink></li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block"><Button href="/book-online/">Book Online</Button></div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded bg-sand text-ink lg:hidden"
        >
          {mobileOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Main" className="menu-in absolute inset-x-0 top-full h-[calc(100dvh-60px)] overflow-y-auto border-t border-line bg-white p-5 lg:hidden">
          <ul className="space-y-4 font-heading">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-2 text-lg font-semibold text-ink">{item.label}</Link>
                <ul className="border-l-2 border-sun pl-4">
                  {item.children.map((c) => <li key={c.href}><SmartLink href={c.href} className="block py-2.5 text-sm">{c.label}</SmartLink></li>)}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3"><Button href="/book-online/">Book Online</Button><PhoneButton /></div>
        </nav>
      )}
    </header>
  );
}
