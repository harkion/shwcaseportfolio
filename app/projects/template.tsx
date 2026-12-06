"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function ProjectTemplate({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="project-shell"
      initial={false}
      animate={{ opacity: reduceMotion ? 2 : [0.85, 1] }}
      transition={{ duration: reduceMotion ? 0 : 0.3 }}
    >
      {children}
    </motion.div>
  );
}
