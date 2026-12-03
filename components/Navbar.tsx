"use client";

import { useEffect, useState } from "react";
import { nav, site, waLink } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(10,9,8,0.82)] backdrop-blur-xl border-b border-[var(--color-line-soft)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-[var(--gutter,20px)] md:px-10">
        <a href="#home" className="flex items-center gap-3" aria-label="Infinity Fitness Club — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/logo-gold-sm.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 object-contain transition-transform duration-500 hover:rotate-[8deg]"
          />
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-[1.05rem] tracking-[0.12em] text-[var(--color-bone)]">
              INFINITY FITNESS CLUB
            </span>
            <span className="block font-[family-name:var(--font-mono)] text-[0.58rem] tracking-[0.42em] text-[var(--color-gold)]">
              EST. 2017 · TAPUKARA
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.26em] transition-colors duration-300 ${
                active === item.href ? "text-[var(--color-gold)]" : "text-[var(--color-bone-dim)] hover:text-[var(--color-bone)]"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-2 left-0 h-px bg-[var(--color-gold)] transition-all duration-400 ${
                  active === item.href ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
          <a
            href={waLink("Hi Infinity Fitness Club! I'd like to book a visit / consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !py-3 !px-6 !text-[0.8rem]"
          >
            Book a Visit
            <span className="arr">→</span>
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-[var(--color-line)] lg:hidden"
        >
          <span className={`h-px w-5 bg-[var(--color-bone)] transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-[var(--color-bone)] transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-5 bg-[var(--color-bone)] transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 top-0 z-40 bg-[rgba(10,9,8,0.97)] backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-7">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-[family-name:var(--font-display)] text-4xl text-[var(--color-bone)] transition-colors hover:text-[var(--color-gold)]"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={waLink("Hi Infinity Fitness Club! I'd like to book a visit / consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-4"
            onClick={() => setOpen(false)}
          >
            Book a Visit on WhatsApp
            <span className="arr">→</span>
          </a>
          <a href={`mailto:${site.email}`} className="mt-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[var(--color-mute)]">
            {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}
