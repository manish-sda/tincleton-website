import raw from "@/content/images.json";

export type ImageKey = keyof typeof raw;
export type SiteImage = { src: string; width: number; height: number; alt: string };

const WORDPRESS = "https://tincleton.co.uk/wp-content/uploads/";

/** Paths starting with "/" are local files; anything else is still served by WordPress. */
export function image(key: ImageKey): SiteImage {
  const i = raw[key];
  return { ...i, src: i.src.startsWith("/") ? i.src : WORDPRESS + i.src };
}
