"use client";

import clsx from "clsx";
import { decks, totalSlides } from "@/data/decks";
import { useActiveDeck } from "@/hooks/useActiveDeck";

export function DeckNav() {
  const active = useActiveDeck(decks.map((d) => d.id));

  return (
    <>
      <aside className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <nav className="flex flex-col gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg)]/90 p-2 backdrop-blur-md">
          <a
            href="#intro"
            className="rounded-lg px-3 py-2 text-[11px] text-[var(--text-dim)] transition hover:bg-white/5 hover:text-[var(--text)]"
          >
            Intro
          </a>
          {decks.map((d, i) => (
            <a
              key={d.id}
              href={`#deck-${d.id}`}
              className={clsx(
                "rounded-lg px-3 py-2 transition",
                active === d.id
                  ? "bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                  : "text-[var(--text-dim)] hover:bg-white/5 hover:text-[var(--text-muted)]"
              )}
            >
              <span className="font-mono text-[9px]" style={{ fontFamily: "var(--font-mono)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block text-[11px] leading-tight">{d.title}</span>
            </a>
          ))}
        </nav>
      </aside>

      <p
        className="fixed bottom-6 right-6 z-40 hidden font-mono text-[10px] text-[var(--text-dim)] md:block"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {totalSlides} slides · 6 decks
      </p>
    </>
  );
}
