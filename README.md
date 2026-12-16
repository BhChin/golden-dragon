# Golden Dragon Afterschool

Next.js 14 (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis.

    npm install
    npm run dev
    npm run lint
    npm run build

- **Copy, numbers, links and photos:** `content/site.ts`. Each photo slot has a `src`, `alt`, `sizes` and an optional `position` (focal point). Remove the `src` to get the gradient placeholder back.
- **Design reference:** `reference/demo.html` for the hero and statement only. Everything below them was simplified into color blocks (`components/Block.tsx`) with one shared entrance (`components/Entrances.tsx`).
- **Old-site redirects:** `config/redirects.mjs`, used by both hosts.
- **`NEXT_PUBLIC_SITE_URL`:** set it to the live origin for absolute canonical, social and JSON-LD URLs.

## Deploying

- **Vercel:** default settings.
- **Cloudflare Pages:** build command `npm run build:cloudflare`, output directory `out`. This is a static export, so images are served at their original size rather than resized per device.
