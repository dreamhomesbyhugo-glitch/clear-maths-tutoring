"use client";

import { useEffect, useRef, useState } from "react";

// Counts up from zero to `to` once the number scrolls into view. The final value is
// in the markup from the start, so search engines and no-JS visitors see it. Visitors
// who ask for reduced motion see the final value straight away.
export function RollingNumber({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1600,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;

    const run = () => {
      setValue(0);
      const begin = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - begin) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(to * eased);
        if (progress < 1) frame = requestAnimationFrame(tick);
        else setValue(to);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((entry) => entry.isIntersecting)) {
          started = true;
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  const text = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {text(value)}
      </span>
      <span className="sr-only">{text(to)}</span>
    </>
  );
}
