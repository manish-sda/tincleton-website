# tincleton-website

Next.js, Tailwind CSS and Sanity site for Tincleton Solar.

## Run it
Needs Node 22.12 or later.

    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000. The content editor is at `/studio/` once a Sanity project ID is set.

## Settings
See `.env.example`. On Vercel, add them under Settings > Environment Variables. Never commit real keys.

## Before launch
1. Rebuild every page listed in `pendingPages` in `lib/site.ts`.
2. Run `npm run images:pull` and commit the result, so photos no longer depend on WordPress.
3. Connect Sanity and Resend, and send a test enquiry.
4. Set `NEXT_PUBLIC_SITE_LIVE=true`, redeploy, then move the domain.
