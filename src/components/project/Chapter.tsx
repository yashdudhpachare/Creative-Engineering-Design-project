"use client";

import { ReactNode } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";

type ChapterProps = {
  id?: string;
  label: string;
  title?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  full?: boolean;
};

export function Chapter({
  id,
  label,
  title,
  children,
  className,
  dark = false,
  full = false,
}: ChapterProps) {
  return (
    <section
      id={id ?? undefined}
      className={clsx(
        "chapter-section relative scroll-mt-0",
        full && "min-h-[100svh]",
        dark ? "bg-[var(--bg-elevated)]" : "bg-[var(--bg)]",
        className
      )}
    >
      <div className={clsx("section-pad", full ? "flex min-h-[100svh] flex-col justify-center py-28" : "py-24 md:py-32")}>
        {(label || title) && (
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {label && (
              <p
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-soft)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {label}
              </p>
            )}
            {title && (
              <h2
                className="mt-3 max-w-3xl text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h2>
            )}
          </motion.header>
        )}
        <div className={title || label ? "mt-12 md:mt-16" : ""}>{children}</div>
      </div>
    </section>
  );
}
