"use client";

import { useEffect, useRef, type ComponentProps } from "react";

export default function DemoVideo({ autoPlay, ...props }: ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !autoPlay) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches) void video.play().catch(() => {
      // Autoplay may be blocked; native controls remain available.
    });
    const pauseOnReduce = () => {
      if (reduced.matches) video.pause();
    };
    reduced.addEventListener("change", pauseOnReduce);
    return () => reduced.removeEventListener("change", pauseOnReduce);
  }, [autoPlay]);

  return <video {...props} ref={ref} controls muted playsInline preload="none" />;
}
