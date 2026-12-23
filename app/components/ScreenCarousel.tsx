"use client";

import { Children, useRef, useState, type ReactNode } from "react";

export default function ScreenCarousel({ label, children }: { label: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  function move(step: number) {
    setIndex(i => (i + step + slides.length) % slides.length);
  }

  return (
    <div className="screen-carousel" role="region" aria-label={label} aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={event => { start.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        if (start.current === null) return;
        const delta = event.changedTouches[0].clientX - start.current;
        if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
        start.current = null;
      }}>
      <div className="screen-controls">
        <button type="button" aria-label="Previous screen" onClick={() => move(-1)}>←</button>
        <span aria-live="polite" aria-atomic="true">{index + 1} / {slides.length}</span>
        <button type="button" aria-label="Next screen" onClick={() => move(1)}>→</button>
      </div>
      {slides[index]}
    </div>
  );
}
