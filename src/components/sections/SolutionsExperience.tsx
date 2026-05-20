"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import clsx from "clsx";
import { concepts } from "@/data/case-study";
import { Layers, Package, Snowflake } from "lucide-react";

const icons = {
  "cooling-cart": Snowflake,
  "cool-stack": Layers,
  "insulating-bag": Package,
} as const;

export function SolutionsExperience() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const sol = concepts.solutions[active];
  const Icon = icons[sol.id as keyof typeof icons];

  return (
    <div ref={ref}>
      <p className="max-w-2xl text-[16px] leading-relaxed text-[var(--text-muted)]">
        {concepts.intro}
      </p>

      <div className="mt-12 flex flex-wrap gap-2 border-b border-[var(--border)] pb-4">
        {concepts.solutions.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(i)}
            className={clsx(
              "rounded-lg px-4 py-2 text-[13px] font-medium transition-all",
              active === i
                ? "bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                : "text-[var(--text-dim)] hover:text-[var(--text-muted)]"
            )}
          >
            {s.name}
          </button>
        ))}
      </div>

      <motion.div
        key={sol.id}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12"
      >
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--accent)]/10 via-[var(--bg-card)] to-[var(--green)]/10">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 40%, rgba(232,93,76,0.25), transparent 50%)",
            }}
            aria-hidden
          />
          <Icon className="relative h-24 w-24 text-[var(--accent)]/40" strokeWidth={1} aria-hidden />
          <p
            className="absolute bottom-4 left-4 font-mono text-[10px] text-[var(--text-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Add render → public/images/{sol.id}.jpg
          </p>
        </div>

        <div>
          <p className="text-[13px] text-[var(--accent-soft)]">{sol.tagline}</p>
          <h3
            className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-semibold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {sol.name}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">{sol.description}</p>
          <ul className="mt-6 space-y-2">
            {sol.features.map((f) => (
              <li key={f} className="text-[14px] text-[var(--text-muted)]">
                — {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-[var(--green)]">{sol.impact}</p>

          {"fmea" in sol && sol.fmea && (
            <div className="mt-10 rounded-xl border border-[var(--border)] p-5">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                FMEA highlights
              </p>
              <ul className="mt-4 space-y-3">
                {sol.fmea.map((row) => (
                  <li key={row.risk} className="grid gap-1 text-[13px] sm:grid-cols-[1fr_auto]">
                    <span className="text-[var(--text-muted)]">
                      <span className="text-[var(--text)]">{row.risk}</span> → {row.action}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--accent-soft)]">
                      RPN {row.rpn}
                    </span>
                  </li>
                ))}
              </ul>
              {"triz" in sol && (
                <p className="mt-4 border-t border-[var(--border)] pt-4 text-[13px] italic text-[var(--text-dim)]">
                  TRIZ: {sol.triz}
                </p>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
