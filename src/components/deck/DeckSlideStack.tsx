"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Maximize2,
  Presentation,
} from "lucide-react";
import clsx from "clsx";
import type { Deck } from "@/data/decks";

type ViewMode = "present" | "scroll";

type DeckSlideStackProps = {
  deck: Deck;
  deckIndex: number;
};

export function DeckSlideStack({ deck, deckIndex }: DeckSlideStackProps) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [mode, setMode] = useState<ViewMode>("present");
  const sectionRef = useRef<HTMLElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      setCurrent((c) => Math.max(0, Math.min(deck.slideCount - 1, c + delta)));
    },
    [deck.slideCount]
  );

  useEffect(() => {
    const activeThumb = thumbRef.current?.querySelector("[data-active=true]");
    activeThumb?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.15;
      if (!inView) return;

      if (lightbox) {
        if (e.key === "Escape") setLightbox(false);
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
        return;
      }

      if (mode !== "present") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, lightbox, mode]);

  const slideSrc = deck.slides[current];
  const progress = ((current + 1) / deck.slideCount) * 100;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null || mode !== "present") return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section
      ref={sectionRef}
      id={`deck-${deck.id}`}
      className="scroll-mt-20 border-t border-[var(--border)] py-14 md:scroll-mt-24 md:py-20"
    >
      <div className="section-pad">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-soft)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Deck {String(deckIndex).padStart(2, "0")} · {deck.slideCount} slides
            </p>
            <h2
              className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {deck.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] p-1">
            <button
              type="button"
              onClick={() => setMode("present")}
              className={clsx(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] transition",
                mode === "present"
                  ? "bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                  : "text-[var(--text-dim)] hover:text-[var(--text-muted)]"
              )}
            >
              <Presentation className="h-3.5 w-3.5" aria-hidden />
              Present
            </button>
            <button
              type="button"
              onClick={() => setMode("scroll")}
              className={clsx(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12px] transition",
                mode === "scroll"
                  ? "bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                  : "text-[var(--text-dim)] hover:text-[var(--text-muted)]"
              )}
            >
              <Grid2X2 className="h-3.5 w-3.5" aria-hidden />
              All slides
            </button>
          </div>
        </div>

        {mode === "present" ? (
          <>
            <div
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[#0f0e0d] shadow-2xl"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div className="h-1 w-full bg-[var(--border)]">
                <motion.div
                  className="h-full bg-[var(--accent)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25 }}
                />
              </div>

              <div className="relative aspect-[16/10] w-full md:aspect-[16/9]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideSrc}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={slideSrc}
                      alt={`${deck.title} slide ${current + 1}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      priority={current < 2}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => go(-1)}
                disabled={current === 0}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg)]/90 text-[var(--text)] transition hover:border-[var(--accent)] disabled:opacity-25 md:left-4"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={current === deck.slideCount - 1}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg)]/90 text-[var(--text)] transition hover:border-[var(--accent)] disabled:opacity-25 md:right-4"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="absolute bottom-3 left-3 z-10 rounded-full border border-[var(--border-soft)] bg-[var(--bg)]/90 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-sm">
                {String(current + 1).padStart(2, "0")} / {String(deck.slideCount).padStart(2, "0")}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(true)}
                className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--bg)]/90 px-3 py-1.5 text-[11px] text-[var(--text-muted)] backdrop-blur-sm transition hover:text-[var(--text)]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                Expand
              </button>
            </div>

            <div
              ref={thumbRef}
              className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-thin"
            >
              {deck.slides.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  data-active={current === i}
                  onClick={() => setCurrent(i)}
                  className={clsx(
                    "relative h-16 w-[4.5rem] shrink-0 overflow-hidden rounded-md border transition md:h-[4.25rem] md:w-24",
                    current === i
                      ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/40"
                      : "border-[var(--border)] opacity-55 hover:opacity-100"
                  )}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={current === i}
                >
                  <Image src={src} alt="" fill className="object-cover" sizes="96px" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="deck-scroll-gallery flex flex-col gap-5 md:gap-6">
            {deck.slides.map((src, i) => (
              <figure
                key={src}
                className="deck-scroll-slide overflow-hidden rounded-xl border border-[var(--border)] bg-[#0f0e0d]"
              >
                <div className="relative w-full">
                  <Image
                    src={src}
                    alt={`${deck.title} — slide ${i + 1}`}
                    width={1920}
                    height={1080}
                    className="h-auto w-full"
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    loading={i < 4 ? "eager" : "lazy"}
                  />
                </div>
                <figcaption
                  className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 font-mono text-[10px] text-[var(--text-dim)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <span>
                    Slide {i + 1} of {deck.slideCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrent(i);
                      setMode("present");
                    }}
                    className="text-[var(--accent-soft)] transition hover:text-[var(--text)]"
                  >
                    Open in presenter →
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/96 p-4" role="dialog" aria-modal>
          <button type="button" className="absolute inset-0" onClick={() => setLightbox(false)} aria-label="Close" />
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={current === 0}
            className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-30"
            aria-label="Previous"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="relative z-10 max-h-[92vh] max-w-[96vw]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideSrc}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src={slideSrc}
                  alt={`${deck.title} slide ${current + 1}`}
                  width={1920}
                  height={1080}
                  className="max-h-[92vh] w-auto object-contain"
                />
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 text-center font-mono text-[12px] text-white/60">
              {current + 1} / {deck.slideCount} · Esc to close
            </p>
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={current === deck.slideCount - 1}
            className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white disabled:opacity-30"
            aria-label="Next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
