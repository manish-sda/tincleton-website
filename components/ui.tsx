import Link from "next/link";
import Image from "next/image";
import { PhoneCall, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { image, type ImageKey } from "@/lib/images";
import { site } from "@/lib/site";

export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className}>{children}</a>
  );
}

const button = "inline-flex min-h-[46px] items-center justify-center rounded px-6 font-heading text-xs font-semibold uppercase transition-colors lg:min-h-[50px]";

export function Button({ href, children, bolt = true }: { href: string; children: ReactNode; bolt?: boolean }) {
  return (
    <SmartLink href={href} className={`${button} gap-3 bg-ink text-white hover:bg-sun hover:text-ink [&:hover_svg]:text-ink`}>
      {bolt && <Zap aria-hidden className="size-4 fill-current text-sun" />}
      {children}
    </SmartLink>
  );
}

export function PhoneButton() {
  return (
    <a href={site.phone.href} className={`${button} gap-3 bg-sand text-ink hover:bg-sun`}>
      <PhoneCall aria-hidden className="size-4" />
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
