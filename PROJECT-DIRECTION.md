# KR Flower Market — Live Project Experience (Direction)

## What this is (and is not)

| This is | This is not |
|---------|-------------|
| A **live, immersive project** — one case study, full screen | A portfolio website with many projects |
| Scroll-driven **chapters** with motion | A shrunk slide deck |
| **Interactive** exploration (stakeholders, solutions, process) | Static PDF on a page |
| Deployable URL (Vercel) — share one link | Behance or Keynote replacement |

Think: **product launch story** or **museum exhibition** for one project—not a personal homepage.

## Experience principles

1. **Enter the project** — short gate, then full immersion  
2. **Chapters, not pages** — progress rail shows where you are in the story  
3. **Full depth** — all six research phases visible; nothing cut for “portfolio brevity”  
4. **Motion with purpose** — scroll-linked progress, parallax hero, solution panels that respond  
5. **Human first, engineering second** — quote moments are full-viewport; QFD/FMEA appear as explorable layers  

## Chapter arc (full — not shrunk)

0. Enter  
1. Opening — hero + stats  
2. Context — market scale  
3. Problem — quote + pain clusters  
4. Ecosystem — stakeholder explorer  
5. Research — methods + personas  
6. Insights — four strategic frames  
7. Requirements — metrics + benchmark  
8. Solutions — three interactive concept panels (horizontal depth)  
9. Process — six-phase journey (scroll-activated)  
10. System — supply chain  
11. Impact & reflection  
12. Close  

## Visual language

- **Night market** — warm black, marigold accent, muted green for “freshness”  
- **Typography** — Fraunces (editorial) + DM Sans (UI) + JetBrains (data)  
- **Imagery** — when you add photos to `public/images/`, they fill chapter panels; until then, atmospheric gradients + diagrams  

## Go live

```bash
npm run build
npx vercel
```

One URL = one project. Link from main portfolio later as `/work/kr-flower-market` or external URL.

## Next upgrades (when you have assets)

- Export hero + solution renders from PDFs → `public/images/`  
- Optional ambient audio toggle (market soundscape)  
- Optional 3D or Lottie for cooling cart  
