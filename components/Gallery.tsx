"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal from "./Reveal";
import { IconPlus } from "./Icons";

// gym-07 / gym-08 (washroom shots) intentionally excluded per owner
// gym-04 / gym-05 (studio shots) off the wall per owner 2026-12-10 — gym-04
// still runs in the hero slideshow and the Group Studio facility card
// gym-13 (reception) leads the wall per owner 2026-12-09
const galleryNums = ["13", "01", "02", "03", "06", "09", "10", "11", "12", "14", "15", "16"];

// editorial rhythm: two feature tiles for a curated wall feel
const featureNums = new Set(["13", "14"]);

const photos = galleryNums.map((n, i) => ({
  thumb: `/images/gallery/gym-${n}-thumb.webp`,
  full: `/images/gallery/gym-${n}-hero.webp`,
  alt: `Infinity Fitness Club — facility view ${i + 1}`,
  span: featureNums.has(n) ? "sm:col-span-2 sm:row-span-2" : "",
  ratio: featureNums.has(n) ? "aspect-square sm:aspect-auto sm:h-full" : "aspect-[4/3]",
}));

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((o) => (o === null ? null : (o + dir + photos.length) % photos.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <section id="gallery" className="mx-auto max-w-[1280px] px-6 py-[clamp(80px,9vw,128px)] md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <p className="eyebrow">Inside the club</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)]">
            Walk the <span className="italic-accent">floor.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[36ch] text-base font-light leading-relaxed text-[var(--color-mute)]">
            Real shots of our space — no stock photos. Tap any frame to look closer.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <Reveal
            key={p.full}
            delay={(i % 4) * 0.08}
            className={`gallery-item group relative overflow-hidden rounded-sm border border-[var(--color-line-soft)] ${p.span}`}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="block h-full w-full cursor-zoom-in"
              aria-label={`Open photo ${i + 1} in full screen`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb} alt={p.alt} loading="lazy" className={`w-full object-cover ${p.ratio}`} />
              <span className="absolute inset-0 flex items-center justify-center bg-[rgba(10,9,8,0.35)] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(231,188,129,0.6)] text-[var(--color-gold)] backdrop-blur-sm">
                  <IconPlus className="h-5 w-5" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(6,5,4,0.94)] p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
            >
              ✕
            </button>

            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] md:left-8"
            >
              ←
            </button>

            <motion.figure
              key={open}
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-[92vw]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[open].full}
                alt={photos[open].alt}
                className="max-h-[78vh] w-auto max-w-full rounded-sm border border-[var(--color-line)] object-contain"
              />
              <figcaption className="mt-4 text-center font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.32em] text-[var(--color-mute)]">
                {String(open + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} — Infinity Fitness Club
              </figcaption>
            </motion.figure>

            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] md:right-8"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
