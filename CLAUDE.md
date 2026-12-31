# Tincleton Solar website

Next.js (App Router), Tailwind CSS 4, Sanity. Hosted on Vercel. The site replaces the WordPress site at tincleton.co.uk.
Next.js may be newer than your training data: check `node_modules/next/dist/docs` before using an API.

## Where things are
- `lib/site.ts`: business name, phone, address, menu, and `pendingPages` (WordPress pages not rebuilt yet)
- `content/`: built-in copy. A Sanity document with the same slug overrides it
- `lib/sanity.ts`: every content query. `sanity/schemas/`: the editor's fields
- `components/sections.tsx`, `components/ui.tsx`: reuse these before writing new markup
- `components/icons.tsx`: icons from the original site. Use these, not lookalikes
- `content/images.json`: every photo, with its size and alt text
- `app/globals.css`: colours, `notch` card shape, `wrap`, `section-gap`, `eyebrow`, `title`

## Adding a service page
1. Add the copy to `content/services.ts` (or publish it in Sanity) and its photos to `photos` in `app/(site)/services/[slug]/page.tsx`.
2. Remove its line from `pendingPages`. The sitemap updates by itself.
3. Run `npm run typecheck && npm run build`, then check the page at 375px and 1440px wide.

## Motion
Slow and calm: 450ms or longer with the shared `ease-soft` curve (already the Tailwind default here). Everything must respect `prefers-reduced-motion`.

## SEO rules
- Keep existing URLs, with the trailing slash. If one must change, add a permanent redirect in `next.config.ts`.
- One H1 per page. Every page sets its title, description and path through `pageMetadata()`.
- Titles up to about 60 characters, descriptions up to about 160, each unique.
- Every meaningful photo needs alt text describing what it shows. Decorative photos use `decorative`.
- Location pages need real local detail (jobs done, photos, travel area). Do not make near-identical town pages.
- British English.

## Content rules
- Never invent reviews, ratings, awards, certifications, prices or statistics. Ask for the source.
- Reviews come only from Sanity and must be genuine. No page shows them yet; the Testimonials page will.
- Sanity's free dataset is public: never store enquiries or personal data in it.

## Launch switch
`NEXT_PUBLIC_SITE_LIVE=true` lets Google index the site and removes the stand-in pages.
Do not set it until `pendingPages` is empty and `npm run images:pull` has been run, because WordPress still serves the photos until then.
