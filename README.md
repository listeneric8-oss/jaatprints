# JaatPrints — printing house website

A fast, dependency-free marketing site for a print shop: flex banners, LED boards,
visiting cards, letterheads, stickers, vinyl, posters & pamphlets, standee & canopy,
rubber stamps and photo frames.

No build step, no framework, no npm install. Three files and a folder of images.

```
jaatprints/
├── index.html            all markup
├── assets/
│   ├── css/style.css     design system + every component
│   ├── js/main.js        catalogue data + all behaviour
│   └── img/              22 photos (Pexels) + favicon.svg
├── CREDITS.md            image licensing
└── README.md
```

## Run it locally

```bash
cd jaatprints && python3 -m http.server 4173
```

Then open <http://localhost:4173>. Any static server works — it is plain HTML.

## Deploy (Vercel)

This repo is the deploy root — `index.html` sits at the top level, so there is
nothing to compile.

In Vercel, **Add New → Project → import this GitHub repo**, then:

| Setting | Value |
|---|---|
| Framework Preset | **Other** |
| Root Directory | `./` |
| Build Command | *leave empty* |
| Output Directory | *leave empty* |
| Install Command | *leave empty* |

Every push to `main` redeploys. Pull requests get their own preview URL.

`vercel.json` sets a one-day browser cache on `/assets/*`. Image filenames are
not content-hashed, so do not raise that to a year — a replaced photo would stay
stale in visitors' browsers.

It also works unchanged on Netlify, Cloudflare Pages, GitHub Pages or plain
cPanel hosting.

---

## Before you go live — change these

The contact number is **real and live**: +91 93559 93877 (Prashant Jaat). It is
set in `assets/js/main.js` (`WA_NUMBER`, country code, no `+`) and in `index.html`
as the `tel:` links, the visible text, and `telephone` in the JSON-LD. Change it in
all four places or the WhatsApp buttons and the phone links will disagree.

Everything below is still placeholder content. Search and replace.

| What | Where | Current placeholder |
|---|---|---|
| Email | `index.html` — 2 places | `hello@jaatprints.in` |
| Shop address | `index.html` — footer, contact block, and the JSON-LD in `<head>` | Plot 14, Rohtak Road, Bahadurgarh |
| Domain | `index.html` — `<link rel="canonical">`, `og:*`, JSON-LD `url` | `https://jaatprints.in/` |
| Testimonials | `index.html` — `#voices` section | 4 invented customers |
| Stats (12 yrs / 4,200 jobs) | `index.html` — `.stats` block, `data-count` + visible text | invented |
| Machine list | `index.html` — `.kit` list | plausible but invented |

`WA_NUMBER` takes the country code with **no** `+` and no spaces.

### Prices

All rates live in one array — `PRODUCTS` at the top of `assets/js/main.js`. Each
entry drives the catalogue card *and* the estimate calculator, so changing a
number updates both.

```js
{
  id: 'flex',
  mode: 'area',   // 'area' = priced per sq.ft, 'qty' = priced per piece
  rate: 12,       // ₹ per sq.ft or per piece
  unit: 'sq.ft',
  min: 350,       // minimum order value in ₹
  price: 'from ₹12 / sq.ft'   // the badge printed on the card
}
```

Bulk discount slabs for per-piece items are in the `slab()` function right below
the array (currently 6% off at 1,000 · 12% at 2,000 · 20% at 5,000 · 28% at 10,000).

---

## What's wired up

- **Estimate calculator** — picks area or quantity mode per product, applies bulk
  slabs and minimum order value, then builds a prefilled WhatsApp message.
- **Contact form** — validates name and a 10-digit phone, then opens WhatsApp with
  the details typed in. It posts nowhere, so there is no backend to run. If you
  want email instead, swap the `window.open(wa(msg))` call for a `fetch()` to
  Formspree, Getform or your own endpoint.
- Product filters, FAQ accordion, testimonial slider, gallery lightbox, scroll
  reveals, animated counters, sticky header, mobile menu, scroll progress bar.

## Notes on the build

- **No JS, no problem.** Reveal animations are gated behind a `.js` class on
  `<html>`, so with scripting disabled every section is simply visible. The
  counters print their real values in the HTML and JS only animates up to them.
  The catalogue grid is the one part that needs JS — it is rendered from the
  `PRODUCTS` array so prices live in exactly one place.
- Respects `prefers-reduced-motion`.
- Fonts come from Google Fonts (Bricolage Grotesque, Inter, JetBrains Mono); the
  rest is local. Images are ~3 MB total and all lazy-loaded below the fold.
- Includes `LocalBusiness` JSON-LD, Open Graph and Twitter card tags.
