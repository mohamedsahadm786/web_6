# ALLUVI HEALTHCARE

Futuristic recreation of the `corepeptides.com` structure for the brand
**ALLUVI HEALTHCARE** — a research-peptide e-commerce site rendered in a
bio-laboratory aesthetic with motion, 3D-feel and a molecular-constellation
canvas.

## Run

```bash
npm install      # first time only
npm run dev      # dev server  → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
npm run typecheck
```

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · React Router · Motion · GSAP
(ScrollTrigger) · Lenis. No three.js — "3D" is CSS perspective + a 2D canvas
particle field.

## Where things live

| Want to change… | Open |
|-----------------|------|
| Products, prices, copy | `src/data/products.ts` |
| Brand info / nav / disclaimer | `src/lib/constants.ts` |
| Testimonials / FAQs | `src/data/reviews.ts`, `src/data/faqs.ts` |
| Colours, fonts, animation tokens | `src/index.css`, `tailwind.config.js` |
| A home section | `src/sections/`, ordered in `src/pages/Home.tsx` |
| A page | `src/pages/` (routes in `src/App.tsx`) |
| Swap a photo | drop a file into `src/images/<folder>/` (see that folder's README) |

Full plan: `changes/BUILD-PLAN.md` · Build log: `changes/changes.md`.
