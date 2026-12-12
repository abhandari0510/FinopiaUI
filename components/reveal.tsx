"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      // Keep server rendered content readable if Safari delays hydration or
      // IntersectionObserver misses an initial viewport update.
      initial={false}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}
    >{children}</motion.div>
  );
}
