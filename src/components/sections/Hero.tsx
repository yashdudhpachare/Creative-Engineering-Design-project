"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flower2, Moon } from "lucide-react";
import { hero, meta } from "@/data/case-study";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="opening"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-20 pt-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 60% -10%, rgba(232,93,76,0.22), transparent 55%), radial-gradient(ellipse 60% 50% at 0% 100%, rgba(107,143,113,0.14), transparent 45%)",
        }}
      />

      <motion.div style={{ y, opacity }} className="section-pad relative z-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)]/60 px-3 py-1 text-[11px] text-[var(--text-muted)]">
            <Moon className="h-3 w-3 text-[var(--accent-soft)]" aria-hidden />
            {meta.habitat}
          </span>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {meta.tag}
          </span>
        </div>

        <h1
          className="mt-8 max-w-4xl whitespace-pre-line text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--text)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {hero.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--text-muted)]">
          {hero.dek}
        </p>

        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border)] pt-8 md:max-w-xl">
          {hero.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.7 }}
            >
              <p
                className="text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-[-0.03em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.value}
              </p>
              <p className="mt-1 text-[12px] text-[var(--text-dim)]">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 flex items-center gap-2 text-[13px] text-[var(--text-dim)]">
          <Flower2 className="h-4 w-4 text-[var(--green)]" aria-hidden />
          {meta.team.join(" · ")}
        </p>
      </motion.div>
    </section>
  );
}
