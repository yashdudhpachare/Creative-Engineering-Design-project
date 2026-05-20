"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type CinematicQuoteProps = {
  text: string;
  attribution: string;
};

export function CinematicQuote({ text, attribution }: CinematicQuoteProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.3, 1, 1, 0.3]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[85svh] items-center justify-center overflow-hidden py-24"
    >
      <motion.div
        style={{ y, opacity }}
        className="section-pad relative z-10 max-w-4xl text-center"
      >
        <p
          className="text-[clamp(1.5rem,4.5vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[var(--text)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          &ldquo;{text}&rdquo;
        </p>
        <footer className="mt-8 text-[14px] text-[var(--text-dim)]">— {attribution}</footer>
      </motion.div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-transparent to-[var(--bg)]"
        aria-hidden
      />
    </section>
  );
}
