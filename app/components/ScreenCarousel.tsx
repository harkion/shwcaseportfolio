"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export default function ScreenCarousel({ label, children, minWidth = 205 }: { minWidth?: number; label: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const count = slides.length;
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setCompact(count > 1 && entry.contentRect.width < count * minWidth);
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [count, minWidth]);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      setPlaying(current => current ?? !reduced.matches);
    });
    function stopIfReduced() {
      if (reduced.matches) setPlaying(false);
    }
    observer.observe(element);
    reduced.addEventListener("change", stopIfReduced);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", stopIfReduced);
    };
  }, []);

  useEffect(() => {
    if (!compact || !playing || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !container.current?.matches(":hover:not(:has(.screen-playback:hover))")) {
        setIndex(i => (i + 1) % count);
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [compact, playing, visible, count]);

  const start = useRef<number | null>(null);
  function move(step: number) {
    if (!compact) return;
    setPlaying(false);
    setIndex(i => (i + step + slides.length) % slides.length);
  }

  return (
    <div ref={container} className="screen-carousel" role="region" aria-label={label} aria-roledescription={compact ? "carousel" : undefined}
      onFocus={event => {
        if (event.target.matches(":focus-visible")) setPlaying(false);
      }}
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
      {compact && <div className="screen-controls">
        <button type="button" aria-label="Previous screen" onClick={() => move(-1)}>←</button>
        <span aria-live={playing ? "off" : "polite"} aria-atomic="true">{index + 1} / {slides.length}</span>
        <button type="button" aria-label="Next screen" onClick={() => move(1)}>→</button>
        <button type="button" className="screen-playback"
          onClick={() => setPlaying(current => !current)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>}
      {compact ? slides[index] : <div className="screen-grid">{slides}</div>}
    </div>
  );
}
