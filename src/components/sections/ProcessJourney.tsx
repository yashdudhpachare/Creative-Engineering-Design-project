"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import clsx from "clsx";
import { process } from "@/data/case-study";

export function ProcessJourney() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "-20% 0px -30% 0px" });

  useEffect(() => {
    if (!inView || !containerRef.current) return;
    const steps = containerRef.current.querySelectorAll("[data-phase]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.phase);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0.5 }
    );
    steps.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [inView]);

  const phase = process.phases[active];

  return (
    <div ref={containerRef}>
      <p className="max-w-2xl text-[16px] leading-relaxed text-[var(--text-muted)]">{process.intro}</p>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,280px)_1fr]">
        <div className="sticky top-28 hidden h-fit space-y-1 lg:block">
          {process.phases.map((p, i) => (
            <button
              key={p.step}
              type="button"
              onClick={() => {
                document.getElementById(`phase-${i}`)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={clsx(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition",
                active === i
                  ? "bg-[var(--accent)]/10 text-[var(--text)]"
                  : "text-[var(--text-dim)] hover:text-[var(--text-muted)]"
              )}
            >
              <span className="font-mono text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>
                {p.step}
              </span>
              <span className="text-[13px]">{p.name}</span>
            </button>
          ))}
        </div>

        <div className="space-y-[60vh]">
          {process.phases.map((p, i) => (
            <article
              key={p.step}
              id={`phase-${i}`}
              data-phase={i}
              className="min-h-[50vh] scroll-mt-32"
            >
              <motion.div
                initial={{ opacity: 0.4 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className={clsx(
                  "rounded-2xl border p-8 transition-colors duration-500 md:p-10",
                  active === i
                    ? "border-[var(--accent)]/40 bg-[var(--bg-card)]"
                    : "border-[var(--border)] bg-[var(--bg)]/50"
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span
                    className="font-mono text-[11px] text-[var(--accent-soft)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Deck · {p.deck}
                  </span>
                  <span className="font-mono text-[32px] font-light text-[var(--border-soft)]">
                    {p.step}
                  </span>
                </div>
                <h3
                  className="mt-4 text-[28px] font-semibold tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.name}
                </h3>
                <p className="mt-2 text-[13px] text-[var(--text-dim)]">{p.tools}</p>
                <p className="mt-6 text-[15px] font-medium text-[var(--green)]">→ {p.outcome}</p>
                <ul className="mt-8 space-y-3 border-t border-[var(--border)] pt-8">
                  {p.detail.map((d) => (
                    <li key={d} className="text-[14px] leading-relaxed text-[var(--text-muted)]">
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
