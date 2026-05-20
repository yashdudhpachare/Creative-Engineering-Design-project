"use client";

import clsx from "clsx";
import { decks } from "@/data/decks";
import { useActiveDeck } from "@/hooks/useActiveDeck";

export function MobileDeckBar() {
  const active = useActiveDeck(decks.map((d) => d.id));

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-xl xl:hidden"
      aria-label="Deck navigation"
    >
      <div className="flex gap-1 overflow-x-auto px-2 py-2.5 scrollbar-none">
        <a
          href="#intro"
          className="shrink-0 rounded-lg px-3 py-2 text-[11px] text-[var(--text-dim)]"
        >
          Intro
        </a>
        {decks.map((d, i) => (
          <a
            key={d.id}
            href={`#deck-${d.id}`}
            className={clsx(
              "shrink-0 rounded-lg px-3 py-2 text-[11px] transition",
              active === d.id
                ? "bg-[var(--accent)]/15 font-medium text-[var(--accent-soft)]"
                : "text-[var(--text-dim)]"
            )}
          >
            <span className="font-mono text-[9px] opacity-70">
              {String(i + 1).padStart(2, "0")}{" "}
            </span>
            {d.title.split(" ")[0]}
          </a>
        ))}
      </div>
    </nav>
  );
}
