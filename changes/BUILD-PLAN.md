# ALLUVI — Build Plan

> Recreation of **corepeptides.com** structure for the brand **ALLUVI HEALTHCARE**,
> rendered in a **futuristic bio-laboratory** aesthetic: dark canvas, luminescent
> accents, molecular motion, glassmorphism, 3D-feel parallax & tilt.

---

## 1. Goal

Keep corepeptides.com's **structure, page set and section flow**, but replace all
content/images with ALLUVI's own and re-skin it as a motion-rich, 3D-feel,
futuristic site (no generic clean-white look).

- Reference site pages: Home, Peptides for Sale (Shop), About Us, Contact.
- Added: Product detail page (`/product/:slug`).
- Brand: **ALLUVI** (ALLUVI HEALTHCARE), site `alluvi.org`.

## 2. Stack

| Layer | Tool |
|-------|------|
| Build | Vite |
| Framework | React 18 + TypeScript |
| Styling | Tailwind CSS (CSS-variable tokens) |
| Routing | react-router-dom |
| UI animation | Motion (`motion/react`) |
| Scroll animation | GSAP + ScrollTrigger |
| Smooth scroll | Lenis |
| 3D-feel | Canvas particle/molecule field, CSS perspective tilt, parallax, glow, glass |

No three.js — "3D" is canvas 2D + CSS perspective.

## 3. Design direction — "Bio-luminescent lab"

- **Theme:** dark. Canvas `#070b14` deep lab-navy; layered radial glows.
- **Accent:** cyan-teal `#34f5e4` primary + violet `#9b6cff` → aurora gradient.
  Per-product tints (green / pink / amber / orange / sky) for accent variety.
- **Fonts:** Display = **Clash Display** (Fontshare); Body = **Hanken Grotesk**;
  Mono labels = **JetBrains Mono** (lab-data eyebrows).
- **Motifs:** hexagon/molecule grid, peptide-chain constellation canvas, DNA-ish
  flowing lines, scanline + grain overlays, glass panels with inner glow.

## 4. Structure

```
web_6/
├─ index.html, configs (vite/ts/tailwind/postcss)
├─ public/ favicon.svg, _redirects, vercel.json
├─ src/
│  ├─ main.tsx, App.tsx (routes), index.css (tokens)
│  ├─ lib/      constants, images (import.meta.glob), format, gsap
│  ├─ data/     products (8), reviews, faqs
│  ├─ hooks/    useLenis, useMediaQuery, useScrolled
│  ├─ context/  CartContext
│  ├─ components/  Layout, Header, Footer, BottomNav, SearchOverlay,
│  │              CartDrawer, Cursor, ScrollManager, Logo, MoleculeField,
│  │              Img, Placeholder, icons, ProductCard, ProductGallery,
│  │              Reveal, TiltCard, Magnetic, Counter, Stars,
│  │              SectionHeading, Accordion, MarqueeRow
│  ├─ sections/  Hero, FeatureTrio, CatalogPreview, CategorySplit,
│  │              StatsBand, ImageBand, Testimonials, Newsletter, AboutIntro
│  └─ pages/     Home, Shop, About, Contact, ProductPage
```

## 5. Pages & sections

**Home** — reviews ticker · hero (headline "Engineered Peptides For Precise
Research", product showcase) · feature trio (Free delivery / Highest quality /
Online support) · stats band (count-up) · catalog preview grid (8 products,
sort) · image band (parallax video) · category split (Peptides / Peptide Blends)
· testimonials · FAQ accordion · newsletter · contact CTA.

**Shop** (`/shop`) — full 8-product grid, sort + category filter, disclaimer.

**About** (`/about`) — intro · "Why Choose ALLUVI" 4-feature grid · stats ·
image band · disclaimer.

**Contact** (`/contact`) — contact details, form (WhatsApp submit), map-style
panel.

**Product** (`/product/:slug`) — gallery (4 thumbs + floating proof badges) ·
sticky add-to-cart bar · benefits · spec table · product FAQ · reviews · related.

## 6. Products (8)

bpc-157-tb-500-40mg, glow-70mg, nad-1000mg, retatrutide-20mg, retatrutide-40mg,
tirzepatide-5mg, tirzepatide-20mg, tirzepatide-40mg. Categories: Peptides &
Peptide Blends. Cart checks out via WhatsApp (no backend).

## 7. Animation catalogue

Lenis smooth scroll · molecule constellation canvas (hero + global bg) ·
staggered hero blur-in (Motion) · GSAP ScrollTrigger parallax bands · Reveal
on-scroll (fade/slide/blur, once) · 3D pointer-tilt cards · magnetic buttons ·
count-up stats · accordion spring · marquee tickers · cart drawer slide-in ·
custom glow cursor · route fade transitions · CSS keyframes (aurora, float,
shine, pulseglow, scan). All gated by `prefers-reduced-motion`.

## 8. Verification

`npm run build` + `tsc` clean · Playwright MCP walk-through of every route at
mobile + desktop · no console errors.
