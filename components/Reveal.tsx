"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

// Fades a block in as it scrolls into view. Content is visible on the server and
// before JavaScript runs; the hidden "armed" state is only added once the observer
// is ready. Motion is reduced by CSS when the visitor asks for reduced motion.
export function Reveal({
  children,
  className = "",
  as = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "li" | "article";
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as ElementType;
  const classes = [className, armed ? "reveal-armed" : "", inView ? "is-in" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag ref={ref} className={classes} id={id}>
      {children}
    </Tag>
  );
}
