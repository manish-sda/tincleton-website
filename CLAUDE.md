# Tincleton Solar website

Next.js (App Router), Tailwind CSS 4, Sanity. Hosted on Vercel. The site replaces the WordPress site at tincleton.co.uk.
Next.js may be newer than your training data: check `node_modules/next/dist/docs` before using an API.

## Where things are
- `lib/site.ts`: business name, phone, address, social links and menu
- `content/`: built-in copy. A Sanity document with the same slug overrides it
- `lib/sanity.ts`: every content query. `sanity/schemas/`: the editor's fields
- `components/sections.tsx`, `components/ui.tsx`: reuse these before writing new markup
- `components/icons.tsx`: icons from the original site. `components/solid-icons.tsx`: general icons for benefits and the form. Pick one that matches the text
- `content/images.json`: every photo, with its size and alt text
- `app/globals.css`: colours, `notch` card shape, `wrap`, `section-gap`, `eyebrow`, `title`

## Adding pages
- Service page: add an entry with its `photos` to `content/services.ts`, or publish one in Sanity. Add it to the menu in `lib/site.ts` and the cards and related services in `content/home.ts`.
- Article: publish in Sanity, or add to `content/posts.ts`. Articles live at the root, e.g. `/how-do-solar-panels-work-a-simple-guide/`.
- Any other page: create `app/(site)/<path>/page.tsx` and add it to `app/sitemap.ts`.
- Then run `npm run typecheck && npm run build`, and check the page at 375px and 1440px wide.

## Motion
Slow and calm: 450ms or longer with the shared `ease-soft` curve (already the Tailwind default here). Everything must respect `prefers-reduced-motion`.

## Security
- Browser security rules live in `next.config.ts`. A new outside script (Tag Manager, Clarity, a bot check) must be added to `csp` there or it will be blocked.
- Run `npm audit` after changing packages. Never commit keys.

## SEO rules
- Keep existing URLs, with the trailing slash. If one must change, add a permanent redirect in `next.config.ts`.
- One H1 per page. Every page sets its title, description and path through `pageMetadata()`.
- Titles up to about 60 characters, descriptions up to about 160, each unique.
- Every meaningful photo needs alt text describing what it shows. Decorative photos use `decorative`.
- Location pages need real local detail (jobs done, photos, travel area). Do not make near-identical town pages.
- British English.

## Content rules
- Articles must be original. Link to the source for every figure. Never copy text from other sites.
- Never invent reviews, ratings, awards, certifications, prices or statistics. Ask for the source.
- Reviews come only from Sanity and must be genuine. The Testimonials page shows a short notice, and stays out of Google, until there is at least one.
- Sanity's free dataset is public: never store enquiries or personal data in it.

## Launch switch
`NEXT_PUBLIC_SITE_LIVE=true` lets Google index the site.
Do not set it until `npm run images:pull` has been run, because WordPress still serves the photos until then.
