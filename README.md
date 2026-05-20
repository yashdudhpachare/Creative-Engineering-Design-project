# KR Flower Market — Live Project Experience

**Not a portfolio website.** One immersive, animated, scroll-driven project you deploy and share as a single link.

## What you get

- **Enter gate** — cinematic project opening  
- **11 chapters** — full story, not a shrunk deck  
- **Interactions** — stakeholders, solution tabs, scroll-locked process journey  
- **Motion** — scroll progress, parallax quote, animated benchmarks  
- **Six-deck depth** — all phases with deck names and detail bullets  

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → click **Enter project** → scroll.

## Go live (Vercel)

```bash
npm run build
npx vercel
```

You’ll get a URL like `https://kr-flower-market-xxx.vercel.app` — share that as **the project**, not your main site.

## Creative direction

See [`PROJECT-DIRECTION.md`](PROJECT-DIRECTION.md).

## Edit content

All copy: `src/data/case-study.ts`

## Add images

Place files in `public/images/` (e.g. `cooling-cart.jpg`) — wire in `SolutionsExperience.tsx` when ready.

## Source PDFs

`Habitat Research/` — 6 original decks

## Optional compile kit

`compile/` — PDF/Behance export notes if you also want static exports
