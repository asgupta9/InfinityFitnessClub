"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** PAC fade-up DNA: translateY(42px) → 0, 1.2s ease-out-expo, staggered. */
export default function Reveal({
  children,
  delay = 0,
  y = 42,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span" | "li" | "article" | "section";
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
