"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

type SectionProps = {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
};

export function Section({
  id,
  label,
  title,
  children,
  className,
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative py-24 md:py-32",
        dark && "bg-[var(--bg-elevated)]",
        className
      )}
    >
      <div className="section-pad">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-soft)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {label}
          </p>
          <h2
            className="mt-3 max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h2>
        </motion.div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
