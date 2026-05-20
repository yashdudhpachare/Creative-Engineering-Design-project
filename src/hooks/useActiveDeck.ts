"use client";

import { useEffect, useState } from "react";

export function useActiveDeck(deckIds: string[]) {
  const [active, setActive] = useState(deckIds[0] ?? "");

  useEffect(() => {
    const elements = deckIds
      .map((id) => document.getElementById(`deck-${id}`))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id.replace("deck-", ""));
        }
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: [0, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [deckIds]);

  return active;
}
