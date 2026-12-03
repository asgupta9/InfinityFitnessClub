"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** Quick brand reveal on first load — emblem with gold shimmer sweep. */
export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // 2.2s presence (owner request) — gives the emblem time to read clearly
    const t = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--color-ink)]"
          aria-hidden="true"
        >
          <motion.img
            src="/images/brand/logo-gold-sm.png"
            alt=""
            width={110}
            height={110}
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="h-[110px] w-[110px] object-contain"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.5em] text-[var(--color-gold)]"
          >
            Infinity Fitness Club
          </motion.p>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.2, ease: "linear" }}
            className="mt-5 h-px w-28 origin-left bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
