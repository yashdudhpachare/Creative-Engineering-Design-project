"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Deck } from "@/data/decks";

type DeckCardProps = {
  deck: Deck;
  index: number;
};

export function DeckCard({ deck, index }: DeckCardProps) {
  const cover = deck.slides[0];

  return (
    <motion.a
      href={`#deck-${deck.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition-colors hover:border-[var(--accent)]/45"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0f0e0d]">
        <Image
          src={cover}
          alt={`${deck.title} cover`}
          fill
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent opacity-90"
          aria-hidden
        />
        <span
          className="absolute left-3 top-3 rounded-full border border-[var(--border-soft)] bg-[var(--bg)]/80 px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)] backdrop-blur-sm"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative p-5">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--text)] transition group-hover:text-[var(--accent-soft)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {deck.title}
          </h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--text-dim)] transition group-hover:text-[var(--accent)]"
            aria-hidden
          />
        </div>
        <p className="mt-2 text-[12px] text-[var(--text-dim)]">
          {deck.slideCount} slides · {deck.sourcePdf.replace("KR Flower Market ", "Deck ")}
        </p>
      </div>
    </motion.a>
  );
}
