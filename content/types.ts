import type { SolidIconName } from "@/components/solid-icons";
import type { ImageKey } from "@/lib/images";

export type Step = { title: string; text: string };
export type Faq = { question: string; answer: string };
export type Review = { quote: string; name: string; location?: string; source?: string };

/** In headings, words between *asterisks* are shown in orange. */
export type Service = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  lead: string;
  intro?: string;
  benefits: (Step & { icon?: SolidIconName })[];
  pitch: { heading: string; subheading?: string; text: string; badgeTitle?: string; badgeText?: string };
  standards: { eyebrow: string; title: string; text: string };
  steps: Step[];
  closing: { heading: string; text: string };
  photos?: { hero: ImageKey; pitch: ImageKey; standards: ImageKey };
};

export type LocalPost = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  published: string;
  updated?: string;
  image: ImageKey;
  /** Simple text: "## " starts a heading, "- " a list item, [words](address) a link. */
  body: string;
};
