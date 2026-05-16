# Changes log

## Build 2 — ALLUVI site recreation (Core Peptides reference)

Fresh build in `web_6/`. Recreated the **structure, page set and section flow**
of `corepeptides.com` for the brand **ALLUVI HEALTHCARE**, rendered in a
**futuristic bio-laboratory** aesthetic — dark canvas, luminescent cyan/violet
accents, molecular-constellation canvas, glassmorphism, 3D-feel tilt/parallax.
Plan: `changes/BUILD-PLAN.md`.

**Stack:** Vite + React 18 + TypeScript + Tailwind + React Router + Motion +
GSAP (ScrollTrigger) + Lenis. No three.js — "3D" is 2D canvas + CSS perspective.

### Pages
- **Home** — reviews ticker, hero (headline + 3D product showcase + featured
  strip), feature trio, count-up stats band, catalogue grid (8 products, sort),
  parallax video band, category split (Peptides / Blends), parallax banner,
  testimonials, FAQ accordion, newsletter, contact CTA.
- **Shop** (`/shop`) — page header, category filter pills, sortable 8-product
  grid, research-use disclaimer.
- **About** (`/about`) — intro split, "Why Choose ALLUVI" 4-feature grid,
  4-step process timeline, stats, image band, legal disclaimer.
- **Contact** (`/contact`) — WhatsApp-submit enquiry form, contact cards,
  map-style radar panel, FAQ.
- **Product** (`/product/:slug`) — gallery (4 thumbs + floating proof badges),
  sticky add-to-cart bar, price/qty, spec table, benefits, review block,
  product FAQ, related products, not-found state.

### Content
- 8 ALLUVI products (Retatrutide 20/40, Tirzepatide 5/20/40, BPC-157&TB-500,
  Glow GHK-CU, NAD+) with own copy. Brand: ALLUVI HEALTHCARE, `alluvi.org`.
- Cart checks out via WhatsApp (no backend).

### Animation
Lenis smooth scroll, molecular constellation canvas, staggered hero blur-in,
GSAP parallax bands, on-scroll Reveal, 3D tilt cards, magnetic buttons,
count-up stats, marquee tickers, cart/search/route transitions, glow cursor.
All gated by `prefers-reduced-motion`.

### Verified
- `tsc` clean, `npm run build` succeeds, 0 console errors.
- Playwright walk-through of all routes at desktop (1440) and mobile (390).
- SPA fallbacks: `public/_redirects`, `vercel.json`.

### Known follow-ups
- Some product/gallery source images are large (1–3 MB) — compressing them
  would speed mobile loads. Non-hero images already lazy-load.

---

## Build 1 — ALLUVI site recreation (BodyPharm UAE reference)

Recreated `bodypharm.ae/uae` as the brand **ALLUVI**, with a futuristic /
vibrant / 3D-feel layer on top (see `action/action.md`).

**Stack:** Vite + React 18 + TypeScript + Tailwind CSS + React Router +
Motion + GSAP (ScrollTrigger) + Lenis. No three.js — 3D is done as 3D-feel
(CSS perspective tilt, parallax, glow, glass).

### Scaffolding
- Vite/TS/Tailwind/PostCSS configs, `index.html`, favicon.
- Design tokens (base theme + futuristic accents) in `index.css` + Tailwind.
- `lib/`: `gsap.ts`, `images.ts` (import.meta.glob resolver), `format.ts`,
  `constants.ts`. `data/`: `products.ts` (8 products), `reviews.ts`, `faqs.ts`.
- `<Img>` + `<Placeholder>` — real image / video / graceful placeholder.

### Shared shell
- Header (transparent → glass on scroll, scroll promo, search, cart),
  SearchOverlay, floating BottomNav, Footer, WhatsappButton, CookieBanner,
  CartDrawer (+ CartContext), Cursor (glow follower), Layout, ScrollManager.
- Helpers: `Reveal`, `TiltCard`, `Magnetic`, `Counter`, `Stars`,
  `SectionHeading`, `Accordion`, `ProductCard`, `Logo`.

### Pages
- **Home** — reviews ticker, hero (8-product strip), image bands, Why ALLUVI
  feature trio + count-up stats, featured products, FAQ accordion, trust
  badges, contact CTA.
- **Shop** — All Products grid (8 cards, compare icon), disclaimer strip.
- **Product detail** — gallery with floating proof badges + 4 thumbnails,
  sticky add-to-cart bar, benefit rows, product FAQ, "What Researchers Say"
  review grid, related products, not-found state.

### Content
- All copy is ALLUVI's own (from `changes/content-and-assets.md`) or freshly
  written for ALLUVI (home/product FAQs, trust badges, benefit rows, extra
  testimonials). No BodyPharm copy reused.
- Brand: ALLUVI. Email kept as `sales@lumauae.com` per user instruction.

### Verified
- `tsc` clean, `npm run build` succeeds, no console errors/warnings.
- Checked at mobile (390), tablet/desktop widths. `prefers-reduced-motion`
  block neutralises animation. SPA fallback added (`_redirects`, `vercel.json`).

### Known follow-ups
- Some product/gallery source images are large (1–3 MB). Recommend
  compressing them for faster loads — `<Img>` already lazy-loads non-hero
  images, but smaller files would help mobile performance.
