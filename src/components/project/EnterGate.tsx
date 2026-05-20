"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { enter, meta } from "@/data/case-study";

type EnterGateProps = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  cta?: string;
  hint?: string;
};

export function EnterGate({
  children,
  title = enter.title,
  subtitle = enter.subtitle,
  cta = enter.cta,
  hint = enter.hint,
}: EnterGateProps) {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] px-6"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-soft)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {meta.course}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-6 text-center text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-4 text-[15px] text-[var(--text-muted)]"
            >
              {subtitle}
            </motion.p>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              onClick={() => setEntered(true)}
              className="mt-12 rounded-full border border-[var(--border-soft)] bg-[var(--bg-card)] px-8 py-3.5 text-[14px] font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/10"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {cta}
            </motion.button>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 flex items-center gap-2 text-[11px] text-[var(--text-dim)]"
            >
              <ArrowDown className="h-3 w-3" aria-hidden />
              {hint}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={entered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: entered ? 0.1 : 0 }}
      >
        {entered ? children : null}
      </motion.div>
    </>
  );
}
