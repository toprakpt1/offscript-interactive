# Offscript Interactive

The website for Offscript Interactive, a solo game studio. It is a small indie game
catalogue built for search: three game landing pages, a game journal, and links out to
itch.io.

Live URL (after deploy): <https://offscript-interactive.netlify.app>

---

## Stack

| Piece | What it is |
| --- | --- |
| **Astro 7** | Static site generator. Every page is pre-rendered to plain HTML at build time. |
| **No UI framework** | No React, no hydration. One ~1 KB TypeScript file handles the header, mobile nav and screenshot lightbox. |
| **CSS** | Two hand-written stylesheets (`src/styles/tokens.css`, `src/styles/global.css`). No Tailwind, no CSS-in-JS. |
| **Fonts** | Instrument Sans (variable), Instrument Serif Italic, IBM Plex Mono. Self-hosted from `public/fonts/`, latin subset only. |
| **Images** | `astro:assets` + sharp. Source PNGs in `src/assets/`, optimised to WebP at several widths at build time. |
| **Analytics** | GoatCounter, cookieless, live for site code `toprak`. |
| **Hosting** | Netlify. Build command `npm run build`, publish directory `dist`. |

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

Production build and local preview:

```bash
npm run build      # writes dist/
npm run preview    # serves dist/ on http://localhost:4321
```

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload. |
| `npm run build` | Builds the site. Runs `prebuild` first, which regenerates OG images, the hero crop and icons. |
| `npm run preview` | Serves the built site locally. |
| `npm run check` | Static audit of `dist/` — broken internal links, duplicate titles/descriptions, heading counts, image `alt`/dimensions, JSON-LD validity, sitemap coverage. |
| `npm run assets` | Re-downloads the game artwork from the itch.io CDN into `src/assets/games/`. Only needed if an image is missing. |

---

## Project structure

```
src/
├─ config.ts             Site name, URL, contact links, analytics switch
├─ data/games.ts         Every game: copy, features, controls, FAQ, screenshots
├─ content/journal/*.md  Articles (title, description, date, optional seoTitle + game)
├─ content.config.ts     Journal frontmatter schema
├─ lib/schema.ts         JSON-LD builders (WebSite, VideoGame, Breadcrumb, Article, FAQ)
├─ layouts/              BaseLayout, GameLayout, ArticleLayout
├─ components/           Seo, SiteHeader, SiteFooter, GameRow, ScreenshotGallery, Lightbox
├─ pages/
│  ├─ index.astro                     /
│  ├─ games/index.astro               /games/
│  ├─ games/{the-taco,anomaly-shift,1mb}.astro
│  ├─ journal/index.astro             /journal/
│  ├─ journal/[...slug].astro         /journal/<slug>/
│  ├─ about.astro, privacy.astro, 404.astro
├─ styles/tokens.css     Palette, type scale, spacing scale
└─ styles/global.css     All component and layout CSS
public/
├─ robots.txt, favicon.svg, icon-512.png, apple-touch-icon.png
├─ fonts/                Self-hosted woff2 files
└─ og/*.jpg              1200×630 social images (generated)
scripts/
├─ fetch-assets.mjs      Pulls original artwork from img.itch.zone
├─ build-og.mjs          OG images, hero crop, favicon raster
└─ check-site.mjs        Post-build audit
```

### Adding a game

1. Add an entry to `GAMES` in `src/data/games.ts` (import the cover and screenshots from
   `src/assets/games/<slug>/`).
2. Create `src/pages/games/<slug>.astro`:

   ```astro
   ---
   import GameLayout from '../../layouts/GameLayout.astro';
   import { gameBySlug } from '../../data/games';
   const game = gameBySlug('<slug>')!;
   ---
   <GameLayout game={game} />
   ```

That page automatically gets the hero, features, gallery, controls, FAQ, `VideoGame` and
`BreadcrumbList` JSON-LD, and is added to the sitemap on the next build.

### Adding an article

Drop a Markdown file into `src/content/journal/`:

```md
---
title: What Makes a Good PSX-Style Horror Game?
seoTitle: Optional shorter <title> tag
description: One or two sentences used for the meta description and the index cards.
date: 2026-11-05
updated: 2026-11-10        # optional
game: the-taco             # optional: links the article to a game page
---

Body copy. `##` headings become section headings.
```

No component changes needed. The article gets `Article` + `BreadcrumbList` schema, a reading
time estimate, and a related-articles sidebar.

---

## Configuration

### `src/config.ts`

| Field | State | Notes |
| --- | --- | --- |
| `links.itch` | set | <https://toprakpt1.itch.io> |
| `links.github` | **empty** | Fill in to show GitHub in the footer. Hidden while empty. |
| `links.email` | **empty** | Fill in to show Contact in the footer and the privacy page. Hidden while empty. |
| `developer` | set | Shown on the About page. |
| `analytics.goatcounterCode` | from env | See below. |
| `verification.google` | from env | Search Console HTML tag value. |

Setting these in `src/config.ts` is enough — every footer link renders conditionally, so an
empty value never produces a dead link.

### Domain

The canonical URL lives in two places and both must match:

- `site` in `astro.config.mjs` (used for canonicals and the sitemap)
- `url` in `src/config.ts` (used for OG URLs and JSON-LD)

Change both if you move to a custom domain, then rebuild. Nothing else hardcodes the domain.

---

## Analytics (visitor counts)

Analytics are **enabled** with the GoatCounter site code `toprak`:

```html
<script data-goatcounter="https://toprak.goatcounter.com/count"
        async src="https://gc.zgo.at/count.js"></script>
```

- Dashboard: <https://toprak.goatcounter.com>
- Every page loads `count.js` once, async, at the end of `<body>`.

The code lives in `src/config.ts` (`analytics.goatcounterCode`) and can be overridden per
environment with the Netlify variable `PUBLIC_GOATCOUNTER_CODE`. Set that variable to an empty
string to remove the script from the HTML entirely.

The dashboard shows:

- visitors and page views per day
- top pages and referrers
- countries and screen sizes
- **outbound clicks to itch.io** — every game CTA carries `data-goatcounter-click`, so you
  can see which game the traffic actually downloads

GoatCounter sets no cookies and needs no consent banner. If the variable is unset, no
analytics script is included in the HTML at all.

Other privacy-friendly options if you prefer them: Umami Cloud, Cloudflare Web Analytics.
If you switch, replace the snippet in `src/layouts/BaseLayout.astro` and update
`src/pages/privacy.astro`.

---

## Deployment

### Option A — connect a Git repository (recommended)

1. Push this folder to GitHub (or GitLab/Bitbucket).
2. Netlify → **Add new site → Import an existing project** → pick the repository.
3. Settings are read from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node: 22
4. Deploy. Add `PUBLIC_GOATCOUNTER_CODE` if you want analytics.

### Option B — Netlify CLI

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option C — drag and drop

Run `npm run build` and drag the `dist` folder onto <https://app.netlify.com/drop>.

### After the first deploy

1. Open <https://offscript-interactive.netlify.app/robots.txt> and confirm it points at
   `sitemap-index.xml`.
2. Google Search Console → add the property → verify ownership. Either paste the verification
   value into `PUBLIC_GSC_VERIFICATION` on Netlify, or drop the provided
   `googleXXXXXXXX.html` file into `public/` and redeploy.
3. In Search Console, submit `https://offscript-interactive.netlify.app/sitemap-index.xml`.
4. Request indexing for `/`, `/games/the-taco/`, `/games/anomaly-shift/`, `/games/1mb/`.

The site is *prepared* for indexing; it is not indexed until Google crawls it. Nothing in
this project reports or guarantees rankings.

---

## What is implemented for SEO

- Unique `<title>` and meta description on all 13 pages (checked by `npm run check`)
- Canonical URLs, `index, follow, max-image-preview:large` (except the 404, which is `noindex`)
- Open Graph + Twitter card metadata with 1200×630 images
- One `<h1>` per page, descriptive `h2`/`h3` structure
- Descriptive image `alt` text on every screenshot
- JSON-LD: `WebSite` + `ItemList` (home), `VideoGame` + `BreadcrumbList` + `FAQPage`
  (game pages), `Article` + `BreadcrumbList` (journal)
- `sitemap-index.xml` via `@astrojs/sitemap`, `robots.txt` with the sitemap directive
- Clean URLs (`/games/the-taco/`), internal cross-linking between games and articles
- Lazy loading + intrinsic `width`/`height` on every below-the-fold image

Deliberately **not** included: ratings, review counts, player numbers, testimonials, discounts
or download counts. The games are too new for that data to exist, and inventing it would be
both dishonest and against Google's structured-data rules.

---

## Game artwork

Covers and screenshots in `src/assets/games/` are the studio's own uploads from its itch.io
pages, downloaded with `npm run assets`:

- The Taco (Remastered) — `https://toprakpt1.itch.io/the-taco`
- Anomaly Shift — `https://toprakpt1.itch.io/anomaly-shift`
- 1MB — `https://toprakpt1.itch.io/1mb`

They are committed to the repository so the build does not depend on the itch CDN. If you
replace a screenshot, keep the filename or update `src/data/games.ts` — the `alt` text lives
next to each image in that file and should be rewritten to match the new frame.

The homepage hero is a crop of `the-taco/01-street.png` (the baked-in objective line and
subtitle are cut off in `scripts/build-og.mjs`).

---

## Testing

```bash
npm run build
npm run check        # link / metadata / JSON-LD / sitemap audit

npx lighthouse http://localhost:4321/ --preset=desktop
npx lighthouse http://localhost:4321/ --preset=mobile
```

Last measured on this machine (Chromium 156, local static server, no CDN compression):

| Page | Perf | A11y | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` desktop | 100 | 100 | 100 | 100 |
| `/` mobile | 100 | 100 | 100 | 100 |
| `/games/the-taco/` mobile | 99 | 100 | 100 | 100 |

Netlify adds gzip/brotli and long-lived cache headers for `/_astro/*` and `/fonts/*`
(configured in `netlify.toml`), so production should be at or above these numbers.

### Manual checks still worth doing

- Open all three game pages and confirm each CTA lands on the right itch.io page.
- Tab through the header, the mobile menu, a game page and the screenshot lightbox (arrow
  keys move, `Esc` closes, focus returns to the thumbnail).
- Resize to 320 / 375 / 768 / 1024 / 1440 and check the catalogue rows and the control tables.

---

## Known limitations / next steps

- `links.email` and `links.github` are empty — fill them in `src/config.ts`.
- Analytics is live under the GoatCounter code `toprak`. After the first deploy, load the site
  once and check the dashboard at <https://toprak.goatcounter.com> shows a page view.
- Search Console verification and sitemap submission are manual, post-deploy steps.
- Anomaly Shift and 1MB are listed as "In development" because that is their itch.io status.
  Update `status` in `src/data/games.ts` when they are released.
- The 1MB page has a content-warning block sourced from the itch page. If the system pranks
  change, update both places.
- No RSS feed yet. Astro can generate one from the journal collection if you want it later.
