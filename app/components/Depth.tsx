"use client";

import { useEffect, useRef } from "react";

function label(value: number) {
  return (value ? "−" : "") + value + " M";
}

export default function Depth({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const meter = ref.current;
    const heading = meter?.parentElement;
    if (!meter || !heading || !("IntersectionObserver" in window)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let reveal: Animation | undefined;
    let frame = 0;
    function update() {
      frame = 0;
      if (!meter) return;
      // Finish before the label reaches reading height, even at the page end.
      const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
      const distance = Math.min(innerHeight - meter.getBoundingClientRect().top, innerHeight);
      const progress = reduced.matches ? 1 : Math.max(0, Math.min(1,
        distance / Math.max(1, Math.min(innerHeight * 0.3, distance + remaining))));
      const text = label(Math.round(from + (to - from) * progress));
      if (meter.textContent !== text) meter.textContent = text;
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const preference = () => {
      if (reduced.matches) reveal?.cancel();
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener("scroll", schedule);
      schedule();
      if (!entry.isIntersecting) return;
      window.addEventListener("scroll", schedule, { passive: true });
      if (reduced.matches || reveal || entry.boundingClientRect.top < innerHeight * 0.5) return;
      reveal = heading.animate([
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 480, easing: getComputedStyle(heading).getPropertyValue("--ease-out").trim() });
    });
    observer.observe(heading);
    reduced.addEventListener("change", preference);
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      reveal?.cancel();
      reduced.removeEventListener("change", preference);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [from, to]);

  return <span aria-hidden="true" ref={ref}>{label(to)}</span>;
}
