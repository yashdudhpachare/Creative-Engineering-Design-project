"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { process } from "@/data/case-study";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessTimeline() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      <Reveal>
        <p className="max-w-2xl text-[16px] leading-relaxed text-[var(--text-muted)]">
          {process.intro}
        </p>
      </Reveal>
      {process.phases.map((phase, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={phase.step} delay={i * 0.05}>
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.02]"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="font-mono text-[11px] text-[var(--accent-soft)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {phase.step}
                  </span>
                  <span
                    className="text-[17px] font-medium text-[var(--text)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {phase.name}
                  </span>
                </div>
                <ChevronDown
                  className={clsx(
                    "h-4 w-4 shrink-0 text-[var(--text-dim)] transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="border-t border-[var(--border)] px-5 pb-5 pt-3">
                      <p
                        className="font-mono text-[11px] text-[var(--text-dim)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {phase.tools}
                      </p>
                      <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
                        → {phase.outcome}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
