"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import clsx from "clsx";
import { chapters } from "@/data/case-study";
import { useActiveChapter } from "@/hooks/useActiveChapter";

export function ProjectChrome() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const active = useActiveChapter();
  const activeIndex = chapters.findIndex((c) => c.id === active);

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX }}
        aria-hidden
      />

      <div className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2 md:flex">
        {chapters.map((ch, i) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className="group flex items-center justify-end gap-2"
            aria-label={`Go to ${ch.label}`}
            aria-current={active === ch.id ? "true" : undefined}
          >
            <span
              className={clsx(
                "max-w-0 overflow-hidden whitespace-nowrap text-[10px] text-[var(--text-muted)] opacity-0 transition-all duration-300 group-hover:max-w-[80px] group-hover:opacity-100",
                active === ch.id && "max-w-[80px] opacity-100"
              )}
            >
              {ch.label}
            </span>
            <span
              className={clsx(
                "block h-2 w-2 rounded-full border transition-all duration-300",
                active === ch.id
                  ? "scale-125 border-[var(--accent)] bg-[var(--accent)]"
                  : "border-[var(--border-soft)] bg-transparent group-hover:border-[var(--text-dim)]"
              )}
            />
          </a>
        ))}
      </div>

      <div
        className="fixed bottom-6 left-6 z-50 hidden font-mono text-[10px] text-[var(--text-dim)] md:block"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {String(activeIndex + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
      </div>
    </>
  );
}
