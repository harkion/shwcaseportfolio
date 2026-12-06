"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function CaseReveal({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div initial={false}
      whileInView={reducedMotion ? { opacity: 1, y: 0 } : { opacity: [0.85, 1], y: [8, 0] }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reducedMotion ? 0 : 0.35, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
