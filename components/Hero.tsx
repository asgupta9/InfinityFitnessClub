"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { heroStats, waLink } from "@/lib/site";
import Counter from "./Counter";
import { IconArrow, IconInfinity } from "./Icons";

const slides = [
  { src: "/images/gallery/gym-01-hero.webp", alt: "Infinity Fitness Club main training floor with dumbbells and treadmills" },
  { src: "/images/gallery/gym-04-hero.webp", alt: "Group training studio at Infinity Fitness Club" },
  { src: "/images/gallery/gym-10-hero.webp", alt: "Functional training sled track at Infinity Fitness Club" },
  { src: "/images/gallery/gym-02-hero.webp", alt: "Free weights area at Infinity Fitness Club" },
  { src: "/images/gallery/gym-12-hero.webp", alt: "Infinity Fitness Club training floor with free weights and machine stations" },
  { src: "/images/gallery/gym-13-hero.webp", alt: "Infinity Fitness Club reception and entrance with member turnstiles" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [reduced]);

  const words = ["Strong", "Body.", "Strong", "Mind."];

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden" aria-label="Welcome">
      {/* slideshow */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div key={s.src} className={`hero-slide ${i === current ? "is-active" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} />
          </div>
        ))}
        <div className="hero-veil absolute inset-0" />
      </div>

      {/* gold hairline frame */}
      <div className="pointer-events-none absolute inset-4 rounded-[2px] border border-[rgba(231,188,129,0.16)] md:inset-6" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-end px-6 pb-14 pt-32 md:px-10 md:pb-20">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow mb-6 flex items-center gap-3"
        >
          <IconInfinity className="h-3 w-8 text-[var(--color-gold)]" />
          Tapukara · Rajasthan · Est. 2017
        </motion.p>

        <h1 className="display max-w-[16ch] text-[clamp(3.2rem,9vw,7.5rem)]">
          {words.map((w, i) => (
            <motion.span
              key={w + i}
              initial={reduced ? false : { opacity: 0, y: 60, rotate: 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block ${i === 1 || i === 3 ? "italic-accent mr-[0.22em]" : "mr-[0.22em]"}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-[52ch] text-lg font-light leading-relaxed text-[var(--color-bone-dim)]"
        >
          A serious training club with premium international equipment, expert
          coaching, and a recovery suite built for people who show up. High-energy
          space, real guidance — for every fitness level.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href={waLink("Hi Infinity Fitness Club! I'd like to start my fitness journey — please share membership details.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Start Your Transformation
            <IconArrow className="arr h-[18px] w-[18px]" />
          </a>
          <a href="#about" className="btn btn-ghost">
            Explore the Club
            <span className="arr">↓</span>
          </a>
        </motion.div>

        {/* stat strip */}
        <motion.dl
          initial={reduced ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.label} className="bg-[rgba(10,9,8,0.72)] px-5 py-5 backdrop-blur-md">
              <dt className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.28em] text-[var(--color-mute)]">
                {s.label}
              </dt>
              <dd className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--color-gold)] md:text-4xl">
                <Counter to={s.value} prefix={s.prefix ?? ""} suffix={s.suffix ?? ""} raw={s.raw ?? false} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-2 md:flex">
        <span className="font-[family-name:var(--font-mono)] text-[0.58rem] uppercase tracking-[0.4em] text-[var(--color-mute)] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="h-12 w-px animate-pulse bg-gradient-to-b from-[var(--color-gold)] to-transparent" />
      </div>

      {/* slide dots */}
      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:left-auto md:right-24 md:translate-x-0">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === current ? "w-8 bg-[var(--color-gold)]" : "w-3 bg-[rgba(244,239,231,0.3)]"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
