"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

const links = [
  { href: "#context", label: "Context" },
  { href: "#problem", label: "Problem" },
  { href: "#research", label: "Research" },
  { href: "#insights", label: "Insights" },
  { href: "#solutions", label: "Solutions" },
  { href: "#process", label: "Process" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="section-pad flex h-16 items-center justify-between">
        <a
          href="#top"
          className="text-[13px] font-semibold tracking-[-0.02em] text-[var(--text)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          KR Market
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[12px] text-[var(--text-muted)] transition hover:text-[var(--text)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-dim)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          CED · PD203
        </p>
      </nav>
    </header>
  );
}
