# NJB Training

Static site for https://njbtraining.com, built with [Astro](https://astro.build).
It replaces the WordPress site in `NJB-Training`, with the same pages,
URLs, text and styles.

`npm run build` writes plain HTML, CSS, JS and images to `dist/`, one folder per
page (`dist/services/index.html` is served at `/services/`). There's no server or
database.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22 or newer) |
| `npm run dev` | Dev server with live reload at http://localhost:4321 |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Build, then serve `dist/` the way Cloudflare will (via `wrangler dev`) at http://localhost:8787 |
| `npm run deploy` | Production build and deploy to Cloudflare (Workers Builds runs this for `main`) |
| `npm run deploy:preview` | Non-production build, uploaded as a preview version with its own URL |
| `npm run check` | Type-check `.astro`, `.ts` and `.tsx` files |

## Where things live

| Path | What |
| --- | --- |
| `src/pages/` | One file per URL: `index`, `services`, `about`, `book-online`, `contact`, `privacy-policy`, `404` |
| `src/layouts/Base.astro` | `<head>` (SEO tags, JSON-LD, GTM), header, footer, mobile booking bar |
| `src/components/` | `.astro` parts (hero, cards, FAQ, contact block, icons, images), rendered at build time |
| `src/data/business.ts` | Phone, email, address, Google Place ID, booking URL, menu. Replaces the NJB Pro settings screen |
| `src/data/seo.ts` | Page titles and meta descriptions |
| `src/data/images.ts` | Photos and their alt text |
| `src/lib/schema.ts` | LocalBusiness structured data, previously added through Yoast |
| `src/scripts/site.ts` | All browser-side behaviour: mobile menu, header on scroll, fade-ins, high-contrast toggle |
| `src/styles/main.css` | Site styles, carried over from the WordPress theme |
| `public/` | Files copied as-is: favicon, share image, `robots.txt`, `_headers` |

## Performance

- **Images** in `src/assets/images` are resized at build time and served as AVIF,
  with WebP as a fallback. `src/components/Img.astro` sets the widths and quality.
- **Fonts** (Montserrat and Roboto) are downloaded from Google Fonts at build
  time and served from our own domain, so visitors' browsers never contact
  Google for them. They're set up under `fonts` in `astro.config.mjs` and
  preloaded in `Base.astro`. The build needs internet access to fetch them.
- **CSS** is written into each page instead of loaded as a separate file, so
  nothing blocks the first paint.
- **Caching:** `public/_headers` tells Cloudflare Pages to cache everything in
  `/_astro/` for a year. Those files have a hash in their names, so a changed
  file always gets a new URL.

## JavaScript

Pages are plain HTML. The only script is `src/scripts/site.ts`, about 2 KB, which
Astro inlines into each page. There's no front-end framework. If a future feature
needs one, Astro can add React (`npx astro add react`) and ship it only to the
components that use it.

## Hosting (Cloudflare Workers)

The site is a static-assets-only Cloudflare Worker, set up in `wrangler.jsonc`:
files come from `dist/`, missing pages get `404.html`, and `/services` redirects
to `/services/`. `public/_headers` sets the cache rules, and `public/_redirects`
sends old WordPress URLs (sitemaps, feeds, author pages, `/home-2-0/`) to their
new home.

Workers Builds, connected to this GitHub repo, deploys on every push:

| Setting | Value |
| --- | --- |
| Build command | *(leave empty)* |
| Deploy command | `npm run deploy` |
| Non-production branch deploy command | `npm run deploy:preview` |
| Production branch | `main` |

Only `npm run deploy` sets `SITE_ENV=production`. Every other build tells search
engines not to index the site and leaves out Google Tag Manager, so preview URLs
never show up in Google or in analytics.

## Branches

- `develop`: day-to-day work.
- `main`: what's live.
