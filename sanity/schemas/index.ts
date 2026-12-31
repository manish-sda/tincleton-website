import { defineArrayMember, defineField, defineType } from "sanity";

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

const service = defineType({
  name: "service",
  title: "Service page",
  type: "document",
  groups: [{ name: "content", title: "Content", default: true }, { name: "seo", title: "SEO" }],
  fields: [
    { ...string("title", "Page heading (H1)"), group: "content" },
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: (r) => r.required(), description: "Changing this after launch needs a redirect.", group: "content" }),
    defineField({ name: "seoTitle", title: "Google title", type: "string", validation: (r) => [r.required(), r.max(60).warning("Google usually cuts titles at about 60 characters")], group: "seo" }),
    defineField({ name: "seoDescription", title: "Google description", type: "text", rows: 3, validation: (r) => [r.required(), r.max(160).warning("Google usually cuts descriptions at about 160 characters")], group: "seo" }),
    { ...string("eyebrow", "Small text above heading"), group: "content" },
    { ...text("lead", "Opening line", 2), group: "content" },
    { ...text("intro", "Introduction", 5), group: "content" },
    { ...items("benefits", "Benefits (4)"), group: "content" },
    defineField({
      name: "pitch", title: "Highlight section", type: "object", group: "content", validation: (r) => r.required(),
      fields: [string("before", "Heading start"), string("highlight", "Heading, orange words"), string("after", "Heading end"), text("text", "Text"), string("badgeTitle", "Award title", false), string("badgeText", "Award detail", false)],
    }),
    defineField({ name: "standards", title: "Orange panel", type: "object", group: "content", validation: (r) => r.required(), fields: [string("eyebrow", "Small text"), string("title", "Heading"), text("text", "Text", 5)] }),
    { ...items("steps", "How it works (4)"), group: "content" },
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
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

export const schemaTypes = [service, faq, review];
