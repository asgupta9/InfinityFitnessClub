"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { reelEmbed, reelUrls, site } from "@/lib/site";
import { IconInstagram, IconWhatsApp } from "./Icons";

/**
 * "Watch" — Instagram reels as animated cards.
 * Instagram's embed player autoplays MUTED (no music on the site by design);
 * cards load lazily (after first scroll into view) to protect page performance.
 */
export default function Reels() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reels = reelUrls.map(reelEmbed).filter((r): r is NonNullable<typeof r> => r !== null);

  return (
    <section id="watch" className="relative overflow-hidden border-y border-[var(--color-line-soft)] bg-[var(--color-ink-2)]">
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(231,188,129,0.08),transparent)]" />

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
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <IconInstagram className="h-[18px] w-[18px]" />
              Follow @infinityfitnessclubindia
              <span className="arr">→</span>
            </a>
          </Reveal>
        </div>

        <div ref={ref} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reels.length > 0
            ? reels.map((r, i) => (
                <Reveal key={r.code} delay={(i % 3) * 0.12} className="group">
                  <a
                    href={r.post}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card block overflow-hidden rounded-sm transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                  >
                    <div className="relative aspect-[9/16] overflow-hidden bg-[var(--color-ink-3)]">
                      {active && (
                        <iframe
                          src={`${r.embed}?hidecaption=true`}
                          title={`Infinity Fitness Club video ${i + 1}`}
                          /* zoom-crop: scales past Instagram's white header/footer
                             chrome so only the video fills the card */
                          className="absolute left-1/2 top-1/2 h-[128%] w-[128%] -translate-x-1/2 -translate-y-1/2 border-0"
                          loading="lazy"
                          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                          sandbox="allow-scripts allow-same-origin allow-presentation"
                          scrolling="no"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-[rgba(231,188,129,0.22)] transition-all duration-500 group-hover:ring-[rgba(231,188,129,0.55)]" />
                    </div>
                    <div className="flex items-center justify-between p-5">
                      <span className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.28em] text-[var(--color-mute)]">
                        Watch on Instagram
                      </span>
                      <IconInstagram className="h-4 w-4 text-[var(--color-gold)]" />
                    </div>
                  </a>
                </Reveal>
              ))
            : /* poster fallback until reel URLs are supplied */
              [0, 1, 2].map((i) => (
                <Reveal key={i} delay={i * 0.12} className="group">
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card block overflow-hidden rounded-sm transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                  >
                    <div className={`relative aspect-[9/14] overflow-hidden ${i === 1 ? "lg:mt-10" : ""}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={["/images/gallery/gym-03-thumb.webp", "/images/gallery/gym-08-thumb.webp", "/images/gallery/gym-11-thumb.webp"][i]}
                        alt="Infinity Fitness Club reel preview"
                        className="h-full w-full object-cover opacity-75 transition-all duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] group-hover:opacity-95"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,9,8,0.85)] via-transparent to-[rgba(10,9,8,0.2)]" />
                      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(231,188,129,0.65)] bg-[rgba(10,9,8,0.4)] text-[var(--color-gold)] backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-[rgba(231,188,129,0.22)]">
                        <IconInstagram className="h-6 w-6" />
                      </span>
                      <div className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-[rgba(231,188,129,0.22)] transition-all duration-500 group-hover:ring-[rgba(231,188,129,0.55)]" />
                    </div>
                    <div className="flex items-center justify-between p-5">
                      <span className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.28em] text-[var(--color-mute)]">
                        Watch on Instagram
                      </span>
                      <IconInstagram className="h-4 w-4 text-[var(--color-gold)]" />
                    </div>
                  </a>
                </Reveal>
              ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <a
            href={waLinkFallback()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <IconWhatsApp className="h-[18px] w-[18px]" />
            See it in person — book a visit
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function waLinkFallback() {
  return `${site.whatsapp}?text=${encodeURIComponent(
    "Hi Infinity Fitness Club! I saw your website and would love to book a visit."
  )}`;
}
