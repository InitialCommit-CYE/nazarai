"use client";

import { useEffect } from "react";

/**
 * Marks `[data-pause-offscreen]` sections with `data-offscreen` while none of them is on screen, so the CSS can
 * pause their endless loops (radar, orbit, heatmap, readings). Scroll-linked animations are not affected.
 */
export function PauseOffscreen() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-pause-offscreen]"));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
