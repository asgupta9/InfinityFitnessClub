"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** Counts up to `to` when scrolled into view. */
export default function Counter({
  to,
  prefix = "",
  suffix = "",
  raw = false,
  duration = 1.8,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  raw?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!inView) return;
    if (reduced || raw) {
      el.textContent = `${prefix}${to.toLocaleString("en-IN")}${suffix}`;
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${Math.round(v).toLocaleString("en-IN")}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix, raw, duration, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{raw ? to.toLocaleString("en-IN") : 0}{suffix}
    </span>
  );
}
