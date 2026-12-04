# NJB Training

Static site for https://njbtraining.com, built with [Astro](https://astro.build)
and React. It replaces the WordPress site in `NJB-Training`, with the same pages,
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
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check` | Type-check `.astro`, `.ts` and `.tsx` files |

## Where things live

| Path | What |
| --- | --- |
| `src/pages/` | One file per URL: `index`, `services`, `about`, `book-online`, `contact`, `privacy-policy`, `404` |
| `src/layouts/Base.astro` | `<head>` (SEO tags, JSON-LD, GTM), header, footer, mobile booking bar |
| `src/components/` | `.astro` parts rendered at build time; `.tsx` React islands that run in the browser |
| `src/data/business.ts` | Phone, email, address, Google Place ID, booking URL, menu. Replaces the NJB Pro settings screen |
| `src/data/seo.ts` | Page titles and meta descriptions |
| `src/data/images.ts` | Photos and their alt text |
| `src/lib/schema.ts` | LocalBusiness structured data, previously added through Yoast |
| `src/scripts/site.ts` | Header-on-scroll and fade-in effects |
| `src/styles/main.css` | Site styles, carried over from the WordPress theme |
| `public/` | Files copied as-is: favicon, share image, `robots.txt` |

Images in `src/assets/images` are resized and converted to WebP at build time.

## React

Only the interactive pieces ship React to the browser: the mobile menu button
(`NavToggle.tsx`) and the high-contrast toggle (`ContrastToggle.tsx`). Everything
else is rendered to HTML at build time. To add another interactive piece, write a
`.tsx` component and use it with a `client:` directive, such as
`<Thing client:visible />`.

## Production vs. previews

Builds are non-production unless `SITE_ENV=production` is set. Non-production
builds tell search engines not to index the site and leave out Google Tag Manager.
Set `SITE_ENV=production` only for the production deploy of `main`.

## Branches

- `develop`: day-to-day work.
- `main`: what's live.
