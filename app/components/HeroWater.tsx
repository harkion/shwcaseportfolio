"use client";

import { useEffect, useRef } from "react";

// Relative depth, amplitude, wavelength and ink, following the original tidal artwork.
const levels = {
  hero: [[.105,9,.72,.32],[.418,6,1,.23],[.509,7,.833,.19],[.6,5,1.08,.16],[.692,4,1,.12]],
  about: [[.15,6,.61,.16],[.397,5,.61,.15],[.644,4,.61,.14],[.892,3,.61,.12]],
  contact: [[.196,6,.676,.16],[.411,5,.676,.14],[.625,4,.676,.12],[.839,3,.676,.1]],
};

export default function HeroWater({ zone = "hero" }: { zone?: keyof typeof levels }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover:hover) and (pointer:fine)");
    const lines = levels[zone].map(([depth, amplitude, period, ink], i) => ({
      depth, amplitude, period, ink, speed: 1 / (14 + i * 3),
      hit: -Infinity, center: 0, direction: 1,
    }));
    let width = 0, height = 0, frame = 0, visible = false;
    let previous: number | undefined;
    const base = (line: typeof lines[number], x: number, time: number) => {
      const phase = x / (width * line.period) - time * line.speed;
      return height * line.depth - line.amplitude * Math.sin(2 * Math.PI * phase);
    };

    const draw = (stamp: number) => {
      const time = stamp / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = zone === "contact" ? "#eff8fa" : "#45bdd8";
      ctx.lineWidth = .85;
      for (const line of lines) {
        const age = time - line.hit;
        const strength = age < 1.4 ? Math.exp(-3.6 * age) : 0;
        ctx.globalAlpha = line.ink + strength * .14;
        ctx.beginPath();
        for (let x = 0; x <= width + 5; x += 5) {
          let y = base(line, x, time);
          if (strength) {
            // A pair of damped pulses travel out from the crossing point.
            const distance = Math.abs(x - line.center) - age * 190;
            y += line.direction * 28 * strength * Math.exp(-((distance / 83) ** 2))
              * Math.cos(distance / 34 - age * 9);
          }
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    };
    const reset = () => { previous = undefined; };
    const sync = () => {
      cancelAnimationFrame(frame);
      reset();
      if (reduced.matches) lines.forEach(line => { line.hit = -Infinity; });
      if (visible && width) draw(reduced.matches ? 0 : performance.now());
    };
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const move = (event: PointerEvent) => {
      if (!visible || !width || reduced.matches || !mouse.matches || event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const time = performance.now() / 1000;
      for (const line of lines) {
        const center = base(line, x, time);
        const crossed = previous !== undefined && (previous - center) * (y - center) <= 0;
        if ((crossed || Math.abs(y - center) < 10) && time - line.hit > .32) {
          line.hit = time;
          line.center = x;
          line.direction = y >= (previous ?? y) ? 1 : -1;
        }
      }
      previous = y;
    };
    resize.observe(canvas);
    observer.observe(canvas);
    reduced.addEventListener("change", sync);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
    };
  }, [zone]);

  return (
    <div className="hero-water" aria-hidden="true">
      <canvas ref={ref} />
      {zone === "hero" && <><span /><span /><span /><span /><span /></>}
    </div>
  );
}
