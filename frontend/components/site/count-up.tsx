"use client";

import { useEffect, useRef } from "react";

/**
 * A number that counts up from 0 once it scrolls into view, then rests on the real value.
 * The server renders the real value, so without JavaScript (or for screen readers, via srText) the figure is
 * always correct; the count only runs in the browser and always finishes on `value`.
 */
export function CountUp({
  value,
  decimals = 0,
  duration = 1500,
  srText,
  className,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  srText?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const show = (v: number) => {
      el.textContent = v.toFixed(decimals);
    };
    show(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - start) / duration);
          show(value * (1 - Math.pow(1 - k, 3)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      show(value);
    };
  }, [value, decimals, duration]);

  const final = value.toFixed(decimals);
  return (
    <>
      <span className="sr-only">{srText ?? final}</span>
      <span ref={ref} aria-hidden="true" className={`inline-block text-right tabular-nums ${className ?? ""}`}>
        {final}
      </span>
    </>
  );
}
