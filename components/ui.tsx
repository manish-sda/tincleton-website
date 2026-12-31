import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { image, type ImageKey } from "@/lib/images";
import { site } from "@/lib/site";
import { Icon } from "./icons";

export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className}>{children}</a>
  );
}

/** Buttons fill with colour from below on hover. */
export const buttonBase =
  "group/btn relative isolate inline-flex min-h-[46px] items-center justify-center gap-3 overflow-hidden rounded px-[26px] font-heading text-xs font-semibold uppercase leading-none transition-colors duration-500 lg:min-h-[50px] " +
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-sun before:transition-transform before:duration-500 hover:before:scale-y-100";

export function Button({ href, children, bolt = true }: { href: string; children: ReactNode; bolt?: boolean }) {
  return (
    <SmartLink href={href} className={`${buttonBase} bg-ink text-white hover:text-ink`}>
      {bolt && <Icon name="spark" className="size-5 text-sun transition-colors duration-500 group-hover/btn:text-ink" />}
      {children}
    </SmartLink>
  );
}

export function PhoneButton() {
  return (
    <a href={site.phone.href} className={`${buttonBase} bg-sand text-ink`}>
      <Icon name="phone" className="size-5 text-sun transition-colors duration-500 group-hover/btn:text-ink" />
      {site.phone.display}
    </a>
  );
}

/** The orange square that sits behind a notched card's corner. */
export function Accent({ className = "right-2.5 top-5" }: { className?: string }) {
  return <span aria-hidden className={`absolute -z-10 size-20 rounded-xl bg-sun ${className}`} />;
}

export function Picture({ name, sizes, className = "", eager = false, decorative = false }: {
  name: ImageKey; sizes: string; className?: string; eager?: boolean; decorative?: boolean;
}) {
  const i = image(name);
  return (
    <Image
      src={i.src}
      alt={decorative ? "" : i.alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
    />
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
