"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { image } from "@/lib/images";
import { nav } from "@/lib/site";
import { Button, SmartLink } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const logo = image("logo");

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="wrap flex h-[60px] items-center justify-between lg:h-[110px]">
        <Link href="/" aria-label="Tincleton Solar home">
          <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} sizes="292px" className="h-auto w-[150px] lg:w-[292px]" loading="eager" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-2 font-heading text-[15px] font-semibold text-ink">
            {nav.map((item) => (
              <li key={item.href} className="group relative">
                <Link href={item.href} className="flex items-center gap-1 px-3 py-4 hover:text-[#8a5600]">
                  {item.label}
                  {item.children && <ChevronDown aria-hidden className="size-3.5" />}
                </Link>
                {item.children && (
                  <ul className="invisible absolute left-0 top-full w-72 rounded-xl bg-white p-3 opacity-0 shadow-xl transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <SmartLink href={c.href} className="block rounded-md px-3 py-2 text-sm hover:bg-sand">{c.label}</SmartLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block"><Button href="/book-online/">Book Online</Button></div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-11 place-items-center rounded bg-sand text-ink lg:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] overflow-y-auto border-t border-line bg-white p-5 lg:hidden">
          <ul className="space-y-4 font-heading">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-2 text-lg font-semibold text-ink">{item.label}</Link>
                {item.children && (
                  <ul className="border-l-2 border-sun pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}><SmartLink href={c.href} className="block py-2 text-sm">{c.label}</SmartLink></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6"><Button href="/book-online/">Book Online</Button></div>
        </nav>
      )}
    </header>
  );
}
