"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { EnterGate } from "@/components/project/EnterGate";
import { DeckBridge } from "@/components/deck/DeckBridge";
import { DeckCard } from "@/components/deck/DeckCard";
import { DeckNav } from "@/components/deck/DeckNav";
import { DeckSlideStack } from "@/components/deck/DeckSlideStack";
import { MobileDeckBar } from "@/components/deck/MobileDeckBar";
import { decks, deckBridges, projectIntro, totalSlides } from "@/data/decks";
import { enter } from "@/data/case-study";

export function DeckProjectExperience() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <EnterGate
      title={enter.title}
      subtitle="Six original decks · 202 slides · Your work as-is"
      cta="Enter project"
      hint="Swipe slides on mobile · ← → on desktop"
    >
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX }}
        aria-hidden
      />
      <DeckNav />
      <MobileDeckBar />

      <main className="pb-20 xl:pb-0">
        <section
          id="intro"
          className="flex min-h-[90svh] flex-col justify-end pb-16 pt-28"
        >
          <div className="section-pad">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-soft)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {projectIntro.course} · {projectIntro.habitat}
            </p>
            <h1
              className="mt-6 max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {projectIntro.headline}
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--text-muted)]">
              {projectIntro.subline}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-[12px] text-[var(--text-dim)]">
              <span>{decks.length} decks</span>
              <span>·</span>
              <span>{totalSlides} slides</span>
              <span>·</span>
              <span>{projectIntro.instruction}</span>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {decks.map((d, i) => (
                <DeckCard key={d.id} deck={d} index={i} />
              ))}
            </div>
          </div>
        </section>

        {decks.map((deck, index) => (
          <div key={deck.id}>
            {deckBridges[deck.id] && (
              <div className="section-pad border-t border-[var(--border)]/50 py-14">
                <DeckBridge
                  title={deckBridges[deck.id].title}
                  body={deckBridges[deck.id].body}
                  deckIndex={index + 1}
                />
              </div>
            )}
            <DeckSlideStack deck={deck} deckIndex={index + 1} />
          </div>
        ))}

        <footer className="section-pad border-t border-[var(--border)] py-20">
          <p
            className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            End of KR Flower Market
          </p>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[var(--text-muted)]">
            Creative Engineering Design · Team: {projectIntro.team.join(", ")}
          </p>
        </footer>
      </main>
    </EnterGate>
  );
}
