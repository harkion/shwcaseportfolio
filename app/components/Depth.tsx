"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";

function label(value: number) {
  return (value ? "−" : "") + value + " M";
}

export default function Depth({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const meter = ref.current;
    const heading = meter?.parentElement;
    if (!meter || !heading || reduced) return;
    let stop: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const reveal = heading.animate([
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 480, easing: getComputedStyle(heading).getPropertyValue("--ease-out").trim() });
      const count = animate(from, to, {
        duration: 0.48,
        ease: "linear",
        onUpdate: value => { meter.textContent = label(Math.round(value)); },
      });
      stop = () => {
        reveal.cancel();
        count.stop();
        meter.textContent = label(to);
      };
    });
    observer.observe(heading);
    return () => { observer.disconnect(); stop?.(); };
  }, [from, to, reduced]);

  return <span role="img" aria-label={label(to)} ref={ref}>{label(to)}</span>;
}
