"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { stakeholders } from "@/data/case-study";

export function StakeholderExplorer() {
  const [active, setActive] = useState(stakeholders[0].id);
  const current = stakeholders.find((s) => s.id === active)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-3">
        {stakeholders.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(s.id)}
            className={clsx(
              "rounded-xl border px-5 py-4 text-left transition-all duration-300",
              active === s.id
                ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--text)]"
                : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-soft)]"
            )}
          >
            <span
              className="text-[16px] font-medium"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {s.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[280px] flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-8 md:p-10"
        >
          <p
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-dim)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Pain
          </p>
          <p className="mt-3 text-[18px] leading-relaxed text-[var(--text)]">{current.pain}</p>
          <p
            className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--green)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Design need
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-[var(--text-muted)]">{current.need}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
