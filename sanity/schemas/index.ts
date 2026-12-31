import { defineArrayMember, defineField, defineType } from "sanity";
import type { SolidIconName } from "../../components/solid-icons";

const text = (name: string, title: string, rows = 3) => defineField({ name, title, type: "text", rows, validation: (r) => r.required() });
const string = (name: string, title: string, required = true) =>
  defineField({ name, title, type: "string", validation: (r) => (required ? r.required() : r) });

const items = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    validation: (r) => r.required().length(4),
    of: [defineArrayMember({ type: "object", fields: [string("title", "Title"), text("text", "Text", 2)] })],
  });

const heading = defineField({ name: "heading", title: "Heading", type: "string", description: "Put *asterisks* around the words that should be orange.", validation: (r) => r.required() });

const seoTitle = defineField({ name: "seoTitle", title: "Google title", type: "string", validation: (r) => [r.required(), r.max(60).warning("Google usually cuts titles at about 60 characters")], group: "seo" });
const seoDescription = defineField({ name: "seoDescription", title: "Google description", type: "text", rows: 3, validation: (r) => [r.required(), r.max(160).warning("Google usually cuts descriptions at about 160 characters")], group: "seo" });

const benefitIcons: { title: string; value: SolidIconName }[] = [
  { title: "Solar panel", value: "solarPanel" }, { title: "Battery", value: "batteryFull" }, { title: "EV charger", value: "charger" }, { title: "Plug", value: "plug" },
  { title: "Tools", value: "tools" }, { title: "Engineer", value: "userGear" }, { title: "Cleaning", value: "broom" }, { title: "Support", value: "headset" },
  { title: "Savings", value: "piggy" }, { title: "Pound sign", value: "pound" }, { title: "Growth", value: "trendUp" }, { title: "Chart", value: "chartBars" },
  { title: "Speed", value: "gauge" }, { title: "Stopwatch", value: "stopwatch" }, { title: "Calendar", value: "calendar" }, { title: "Checklist", value: "clipboard" },
  { title: "Protection", value: "shield" }, { title: "Weather", value: "weather" }, { title: "Technology", value: "chip" }, { title: "Phone app", value: "phoneApp" }, { title: "Leaf", value: "leaf" },
];

const service = defineType({
  name: "service",
  title: "Service page",
  type: "document",
  groups: [{ name: "content", title: "Content", default: true }, { name: "seo", title: "SEO" }],
  fields: [
    { ...string("title", "Page heading (H1)"), group: "content" },
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: (r) => r.required(), description: "Changing this after launch needs a redirect.", group: "content" }),
    seoTitle,
    seoDescription,
    { ...string("eyebrow", "Small text above heading"), group: "content" },
    { ...text("lead", "Opening line", 2), group: "content" },
    { ...text("intro", "Introduction", 5), group: "content" },
    defineField({
      name: "benefits", title: "Benefits (4)", type: "array", group: "content", validation: (r) => r.required().length(4),
      of: [defineArrayMember({ type: "object", fields: [string("title", "Title"), text("text", "Text", 2), defineField({ name: "icon", title: "Icon", type: "string", options: { list: benefitIcons } })] })],
    }),
    defineField({
      name: "pitch", title: "Highlight section", type: "object", group: "content", validation: (r) => r.required(),
      fields: [heading, string("subheading", "Second line", false), text("text", "Text"), string("badgeTitle", "Award title", false), string("badgeText", "Award detail", false)],
    }),
    defineField({ name: "standards", title: "Orange panel", type: "object", group: "content", validation: (r) => r.required(), fields: [string("eyebrow", "Small text"), string("title", "Heading"), text("text", "Text", 5)] }),
    { ...items("steps", "How it works (4)"), group: "content" },
    defineField({ name: "closing", title: "Closing banner", type: "object", group: "content", validation: (r) => r.required(), fields: [heading, text("text", "Text")] }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});

const post = defineType({
  name: "post",
  title: "Blog article",
  type: "document",
  groups: [{ name: "content", title: "Content", default: true }, { name: "seo", title: "SEO" }],
  initialValue: () => ({ published: new Date().toISOString().slice(0, 10) }),
  fields: [
    { ...string("title", "Title"), group: "content" },
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: (r) => r.required(), description: "Changing this after publishing needs a redirect.", group: "content" }),
    defineField({ name: "published", title: "Publish date", type: "date", validation: (r) => r.required(), group: "content" }),
    defineField({ name: "updated", title: "Last updated", type: "date", description: "Set this when you make a real change to an old article.", group: "content" }),
    defineField({ name: "photo", title: "Main photo", type: "image", options: { hotspot: true }, validation: (r) => r.required(), fields: [string("alt", "Describe the photo")], group: "content" }),
    { ...text("excerpt", "Short summary for the blog page", 2), group: "content" },
    defineField({
      name: "content", title: "Article", type: "array", group: "content", validation: (r) => r.required(),
      of: [defineArrayMember({ type: "block", styles: [{ title: "Text", value: "normal" }, { title: "Heading", value: "h2" }, { title: "Subheading", value: "h3" }] })],
    }),
    seoTitle,
    seoDescription,
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "published", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "published", media: "photo" } },
});

const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    string("question", "Question"),
    text("answer", "Answer", 4),
    defineField({ name: "showOnHome", title: "Show on homepage", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Order", type: "number", initialValue: 10 }),
  ],
});

const review = defineType({
  name: "review",
  title: "Customer review",
  type: "document",
  description: "Genuine reviews only. Anything published here appears on the website.",
  fields: [
    text("quote", "Review, word for word", 5),
    string("name", "Customer name"),
    string("location", "Town", false),
    string("source", "Where it was left (e.g. Google)", false),
    defineField({ name: "date", title: "Date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "genuine", title: "This is a real review from a real customer", type: "boolean", validation: (r) => r.required().custom((v) => v === true || "Only genuine reviews can be published") }),
  ],
  preview: { select: { title: "name", subtitle: "quote" } },
});

export const schemaTypes = [service, post, faq, review];
