import manifest from "./decks-manifest.json";
import { meta } from "./case-study";

export type Deck = {
  id: string;
  title: string;
  sourcePdf: string;
  slideCount: number;
  slides: string[];
};

export const decks = manifest.decks as Deck[];
export const totalSlides = manifest.totalSlides;

/** Short bridges between decks — edit these to fill narrative gaps */
export const deckBridges: Record<
  string,
  { title: string; body: string; placeholder?: boolean }
> = {
  "01-finding-opportunity": {
    title: "Entering the habitat",
    body: "We begin inside KR Market—observation, roleplay, and interviews mapping invisible labor across florists, makers, and porters.",
  },
  "02-requirements": {
    title: "Into engineering language",
    body: "Qualitative pain became measurable targets: temperature, humidity, ethylene, damage rate, and stall-scale ergonomics.",
  },
  "03-qfd-snps": {
    title: "Prioritizing attributes",
    body: "QFD and competitive benchmarking against RipeLocker and Procona shaped what “good” means for a market-practical cold-chain.",
  },
  "04-ideation": {
    title: "Ideation convergence",
    body: "Function structure and team scoring narrowed hundreds of ideas into transport, packaging, display, and freshness themes.",
  },
  "05-fmea": {
    title: "Risk before prototype",
    body: "FMEA on the Modular Flower Cooling Cart, Cool Stack, and Insulating Bag—highest RPN items drove structural and cooling decisions.",
  },
  "06-triz": {
    title: "Resolving contradictions",
    body: "TRIZ addressed cooling vs. accessibility vs. weight—ideal solutions fed the final concept directions in the slides that follow.",
  },
};

export const projectIntro = {
  ...meta,
  headline: "KR Flower Market",
  subline:
    "Your six CED decks—exported slide by slide—grouped, navigable, and ready for the gaps only you need to fill.",
  instruction: "Present mode or full scroll · ← → · swipe on mobile",
};
