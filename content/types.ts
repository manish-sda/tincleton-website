export type Step = { title: string; text: string };
export type Faq = { question: string; answer: string };
export type Review = { quote: string; name: string; location?: string; source?: string };

export type Service = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  lead: string;
  intro: string;
  benefits: Step[];
  pitch: { before: string; highlight: string; after: string; text: string; badgeTitle?: string; badgeText?: string };
  standards: { eyebrow: string; title: string; text: string };
  steps: Step[];
};
