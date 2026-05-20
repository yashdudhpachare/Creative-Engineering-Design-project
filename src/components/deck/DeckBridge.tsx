"use client";

import { motion } from "framer-motion";
type DeckBridgeProps = {
  title: string;
  body: string;
  deckIndex: number;
};

export function DeckBridge({ title, body, deckIndex }: DeckBridgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl text-center md:text-left"
    >
      <p
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Before deck {String(deckIndex).padStart(2, "0")}
      </p>
      <h3
        className="mt-3 text-[clamp(1.25rem,2.5vw,1.65rem)] font-semibold tracking-[-0.02em] text-[var(--text)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h3>
      <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--text-muted)] md:mx-0">
        {body}
      </p>
    </motion.div>
  );
}
