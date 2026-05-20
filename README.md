# KR Flower Market — Live Deck Presentation

**Your original PDF slides, presented as-is** — grouped into 6 decks with light interaction. Not rewritten copy.

## Structure

```
Habitat Research/          ← Source PDFs (unchanged)
public/decks/
  01-finding-opportunity/  ← 001.jpg … 038.jpg
  02-requirements/
  03-qfd-snps/
  04-ideation/
  05-fmea/
  06-triz/
src/data/
  decks-manifest.json      ← Auto-generated slide paths
  decks.ts                 ← Bridges between decks (you fill gaps here)
```

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 → **View decks**

## Interactions

- **6 deck groups** from intro grid or left nav (desktop)
- **Slide viewer** — prev/next buttons, thumbnail strip, ← → keys
- **Expand** — fullscreen current slide
- **Scroll gallery** — “View all slides” shows every slide from that PDF, as-is
- **Bridge cards** — short narrative between decks (edit in `src/data/decks.ts`)

## Re-export slides from PDFs

After updating PDFs in `Habitat Research/`:

```bash
pip3 install pymupdf --user
python3 scripts/export-decks.py
```

## Fill your gaps

Edit `deckBridges` in `src/data/decks.ts` — only places with custom copy between original slides.

## Deploy

```bash
npm run build
npx vercel
```

Note: `public/decks/` is ~202 images — repo size will be large; normal for slide-based projects.
