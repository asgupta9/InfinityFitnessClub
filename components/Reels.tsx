"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "./Reveal";
import { reelEmbed, reelUrls, site } from "@/lib/site";
import { IconInstagram, IconSoundOff, IconSoundOn, IconWhatsApp } from "./Icons";

/**
 * "Watch" — Instagram reels as a vibrant coverflow carousel.
 *
 * Behaviour:
 * - The active reel sits front-and-centre with its live player; peek reels fan
 *   behind as tilted poster cards.
 * - Reels are self-hosted <video> elements (the club's own footage, with
 *   original audio). Instagram's embed cannot inline-play on mobile — it
 *   serves a link card instead of a player — so the embed was replaced with
 *   local mp4s. Videos start muted (browsers block sound-before-gesture) and
 *   a sound button unmutes; the preference carries across slides.
 * - Exactly one player is mounted at a time: switching slides unmounts the old
 *   video, so the previous reel stops the moment a new one is shown.
 * - A reel plays through to its end before the carousel moves on: the next
 *   slide is triggered by the video's `ended` event, never by a fixed timer,
 *   so nothing is cut off mid-reel. The progress bar runs on the video's own
 *   clock, so it fills in step with the reel and freezes when playback pauses.
 *   Tapping the stage pauses the reel, which also holds the carousel.
 * - The player mounts once the section nears the viewport and stays mounted,
 *   but playback is tied to visibility: scrolling the stage off screen (up or
 *   down) pauses the video — and with it the audio — and scrolling back
 *   resumes the reel where it left off.
 */
export default function Reels() {
  const reels = reelUrls.map(reelEmbed).filter((r): r is NonNullable<typeof r> => r !== null);
  const n = reels.length;

  const [idx, setIdx] = useState(0);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // mount the player once the section nears the viewport — and keep it mounted
  // after that, so scrolling away and back resumes the reel instead of
  // restarting it from the top
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // track on-screen visibility continuously: the reel's sound must not follow
  // the user past this section, in either scroll direction
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // pause off screen, resume on screen — unless the viewer paused it by hand
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!visible) {
      v.pause();
      return;
    }
    if (paused || reduced) return;
    void v.play().catch(() => {
      // autoplay with sound can be blocked — fall back to muted playback
      if (!v.muted) {
        v.muted = true;
        setSoundOn(false);
        void v.play().catch(() => {});
      }
    });
  }, [visible, paused, reduced, idx]);

  const go = useCallback(
    (next: number) => {
      // a fresh slide always plays — a manual pause belongs to the old reel only
      setPaused(false);
      setIdx(((next % n) + n) % n);
    },
    [n]
  );

  // shortest circular offset so the coverflow loops seamlessly
  const offsetOf = (i: number) => {
    let o = i - idx;
    const half = Math.floor(n / 2);
    if (o > half) o -= n;
    if (o < -half) o += n;
    return o;
  };

  return (
    <section id="watch" className="relative overflow-hidden border-y border-[var(--color-line-soft)] bg-[var(--color-ink-2)]">
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full glow-gold" />

      <div className="relative mx-auto max-w-[1280px] px-6 py-[clamp(80px,9vw,128px)] md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-[620px]">
            <p className="eyebrow flex items-center gap-3">
              <IconInstagram className="h-4 w-4" /> Straight from the floor
            </p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)]">
              Watch the <span className="italic-accent">energy.</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-base font-light leading-relaxed text-[var(--color-mute)]">
              Sessions, community and the little moments that make this club what it
              is — captured on our Instagram.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <IconInstagram className="h-[18px] w-[18px]" />
              Follow @infinityfitnessclubindia
              <span className="arr">→</span>
            </a>
          </Reveal>
        </div>

        {n > 0 ? (
          <div
            ref={stageRef}
            className="coverflow-stage relative mt-14 select-none"
          >
            {/* stage glow behind the active card */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full glow-gold-bright opacity-60 blur-2xl" />

            {reels.map((r, i) => {
              const o = offsetOf(i);
              const isActive = o === 0;
              const visible = Math.abs(o) <= 2;
              return (
                // shell carries the stacking order — its transform would scope a
                // z-index on the inner card to this shell only (cards must stack
                // against each other at this level instead)
                <div
                  key={r.code}
                  className="absolute left-1/2 top-0 h-full w-[min(310px,74vw)] -translate-x-1/2"
                  style={{ zIndex: 20 - Math.abs(o) }}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      x: `${o * 64}%`,
                      scale: isActive ? 1 : 0.84,
                      rotateY: o * -26,
                      opacity: !visible ? 0 : isActive ? 1 : 0.5,
                    }}
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 130, damping: 22 }}
                    style={{ transformPerspective: 1400 }}
                    className={`absolute top-0 w-full overflow-hidden rounded-sm border ${
                      isActive
                        ? "border-[rgba(231,188,129,0.55)] shadow-[0_36px_90px_-24px_rgba(231,188,129,0.45)]"
                        : "border-[var(--color-line)]"
                    } ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
                  >
                    {/* side cards: click to bring to front (active card lets
                        clicks reach the Instagram player directly) */}
                    {!isActive && (
                      <button
                        type="button"
                        aria-label={`Show reel ${i + 1} of ${n}`}
                        onClick={() => go(i)}
                        className="absolute inset-0 z-10 cursor-pointer"
                      />
                    )}

                    <div className="relative aspect-[9/16] overflow-hidden bg-[var(--color-ink-3)]">
                      {/* poster: always present — the card face and the
                          player's loading backdrop */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/images/reels/${r.code}.webp`}
                        alt={`Infinity Fitness Club reel ${i + 1}`}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                      {/* exactly one live player: the active card only.
                          Self-hosted video — plays inline on mobile. Starts
                          muted (browsers only allow sound after a user tap);
                          the sound button unmutes. No `loop` — the reel must
                          reach its end so `ended` can advance the carousel.
                          Keyboard-reachable play/pause layer satisfies
                          WCAG 2.2.2. */}
                      {isActive && armed && (
                        <>
                          <video
                            ref={videoRef}
                            key={r.code}
                            src={`/videos/reels/${r.code}.mp4`}
                            className="reel-frame"
                            poster={`/images/reels/${r.code}.webp`}
                            autoPlay={!reduced}
                            muted={!soundOn}
                            playsInline
                            preload="auto"
                            aria-label={`Infinity Fitness Club reel ${i + 1}`}
                            onEnded={() => go(i + 1)}
                            onTimeUpdate={(e) => {
                              // drive the progress bar from the video clock —
                              // no re-renders, and it tracks pause/resume for free
                              const v = e.currentTarget;
                              const bar = progressRef.current;
                              if (!bar) return;
                              const p = v.duration ? v.currentTime / v.duration : 0;
                              bar.style.transform = `scaleX(${p})`;
                            }}
                          />
                          <button
                            type="button"
                            aria-label={`Pause or play reel ${i + 1}`}
                            onClick={(e) => {
                              const v = e.currentTarget.parentElement?.querySelector("video");
                              if (!v) return;
                              if (v.paused) {
                                void v.play().catch(() => {});
                                setPaused(false);
                              } else {
                                v.pause();
                                setPaused(true);
                              }
                            }}
                            className="absolute inset-0 z-[3] cursor-pointer bg-transparent"
                          />
                          {/* tap for sound — videos carry their original audio */}
                          <button
                            type="button"
                            aria-label={soundOn ? "Mute reel" : "Unmute reel"}
                            aria-pressed={soundOn}
                            onClick={(e) => {
                              const v = e.currentTarget.parentElement?.querySelector("video");
                              if (!v) return;
                              const next = !soundOn;
                              v.muted = !next;
                              if (next && v.paused) {
                                // if the browser blocks sound+autoplay, fall back to muted
                                void v.play().catch(() => {
                                  v.muted = true;
                                  setSoundOn(false);
                                  void v.play();
                                });
                                setPaused(false);
                              }
                              setSoundOn(next);
                            }}
                            className="absolute bottom-4 right-4 z-[4] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(231,188,129,0.5)] bg-[rgba(10,9,8,0.65)] text-[var(--color-gold)] backdrop-blur-sm transition-colors hover:border-[var(--color-gold)] hover:bg-[rgba(10,9,8,0.85)]"
                          >
                            {soundOn ? <IconSoundOn className="h-4 w-4" /> : <IconSoundOff className="h-4 w-4" />}
                          </button>
                        </>
                      )}
                      {!isActive && (
                        <div className="absolute inset-0 bg-[rgba(10,9,8,0.35)] transition-colors duration-500 hover:bg-transparent" />
                      )}
                    </div>

                    <a
                      href={r.post}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 flex items-center justify-between px-5 py-4 transition-colors duration-300 hover:bg-[rgba(231,188,129,0.07)]"
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[0.58rem] uppercase tracking-[0.28em] text-[var(--color-mute)]">
                        {String(i + 1).padStart(2, "0")} · Watch on Instagram
                      </span>
                      <IconInstagram className="h-4 w-4 text-[var(--color-gold)]" />
                    </a>
                  </motion.div>
                </div>
              );
            })}

            {/* arrows */}
            <button
              type="button"
              aria-label="Previous reel"
              onClick={() => go(idx - 1)}
              className="absolute left-0 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone)] transition-all duration-400 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] sm:left-4"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next reel"
              onClick={() => go(idx + 1)}
              className="absolute right-0 top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone)] transition-all duration-400 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] sm:right-4"
            >
              →
            </button>

            {/* counter + reel progress (video-clock driven, see onTimeUpdate) */}
            <div className="absolute inset-x-0 bottom-0 z-30 mx-auto flex w-[min(310px,74vw)] flex-col items-center gap-3">
              <div className="flex w-full items-center gap-4">
                <span className="font-[family-name:var(--font-mono)] text-[0.62rem] tracking-[0.28em] text-[var(--color-gold)]">
                  {String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 overflow-hidden bg-[var(--color-line)]">
                  {/* remounts per slide so it always starts empty; the
                      transform is written directly from onTimeUpdate */}
                  <div
                    key={idx}
                    ref={progressRef}
                    className="h-full origin-left bg-[var(--color-gold)]"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* fallback if no reel URLs are configured */
          <div ref={stageRef} className="mt-14 text-center">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <IconInstagram className="h-[18px] w-[18px]" />
              Watch on Instagram
            </a>
          </div>
        )}

        <Reveal delay={0.2} className="mt-14 text-center">
          <a href={visitWaLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <IconWhatsApp className="h-[18px] w-[18px]" />
            See it in person — book a visit
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function visitWaLink() {
  return `${site.whatsapp}?text=${encodeURIComponent(
    "Hi Infinity Fitness Club! I saw your website and would love to book a visit."
  )}`;
}
