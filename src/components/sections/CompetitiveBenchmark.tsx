"use client";

import { motion } from "framer-motion";
import { competitive } from "@/data/case-study";

const attrs = ["freshness", "transport", "display", "stack"] as const;
const labels: Record<(typeof attrs)[number], string> = {
  freshness: "Freshness",
  transport: "Transport",
  display: "Display",
  stack: "Stack",
};

export function CompetitiveBenchmark() {
  return (
    <div>
      <p className="mb-8 max-w-xl text-[15px] text-[var(--text-muted)]">{competitive.note}</p>
      <div className="space-y-6">
        {competitive.products.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={
              "highlight" in p && p.highlight
                ? "rounded-xl border border-[var(--accent)]/50 bg-[var(--accent)]/5 p-5"
                : "rounded-xl border border-[var(--border)] p-5"
            }
          >
            <div className="mb-4 flex justify-between text-[14px] font-medium">
              <span style={{ fontFamily: "var(--font-display)" }}>{p.name}</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {attrs.map((key) => (
                <div key={key}>
                  <p className="mb-2 text-[10px] text-[var(--text-dim)]">{labels[key]}</p>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                    <motion.div
                      className="h-full rounded-full bg-[var(--accent-soft)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(p[key] / 5) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
