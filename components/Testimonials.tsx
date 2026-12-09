"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export type Review = { name: string; text: string };

// Time a review rests on screen after it has pushed in.
const HOLD_MS = 3000;
// Length of the push transition in globals.css (.testimonial-track).
const PUSH_MS = 450;

// Reviews push in one at a time from the right. Each one rests for three seconds,
// with a slow drift, then the next pushes in. Auto-advance pauses on hover or focus,
// can be stopped with the pause button, and is off for reduced-motion visitors.
export function Testimonials({ reviews }: { reviews: Review[] }) {
  const count = reviews.length;
  const [index, setIndex] = useState(0);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  const paused = pausedByUser || hovering || focusWithin || reducedMotion;

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), PUSH_MS + HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  const go = (target: number) => setIndex(((target % count) + count) % count);

  return (
    <div
      className="testimonials"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
      }}
    >
      <div className="testimonial-viewport">
        <ul className="testimonial-track" style={{ width: `${count * 100}%`, transform: `translateX(-${(index * 100) / count}%)` }}>
          {reviews.map((review, i) => (
            <li
              key={review.name}
              className="testimonial-slide"
              style={{ width: `${100 / count}%` }}
              aria-hidden={i !== index}
            >
              <figure className={`card p-6 testimonial-card ${i === index && !paused ? "testimonial-drifting" : ""}`}>
                <blockquote>
                  <p className="text-lg">&ldquo;{review.text}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 font-semibold">{review.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost px-4 py-2" onClick={() => go(index - 1)}>
            Previous review
          </button>
          <button type="button" className="btn btn-ghost px-4 py-2" onClick={() => go(index + 1)}>
            Next review
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-2" role="group" aria-label="Choose a review">
            {reviews.map((review, i) => (
              <button
                key={review.name}
                type="button"
                aria-label={`Show review ${i + 1} of ${count}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`h-3 w-3 rounded-full transition ${i === index ? "bg-primary" : "bg-primary/25 hover:bg-primary/50"}`}
              />
            ))}
          </div>
          {!reducedMotion && (
            <button
              type="button"
              className="btn btn-ghost px-4 py-2"
              aria-pressed={pausedByUser}
              onClick={() => setPausedByUser((p) => !p)}
            >
              {pausedByUser ? "Play" : "Pause"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
