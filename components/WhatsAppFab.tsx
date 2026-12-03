"use client";

import { useEffect, useState } from "react";
import { site, waLink } from "@/lib/site";
import { IconPin, IconWhatsApp } from "./Icons";

/** Floating WhatsApp FAB (wa-pulse) + mobile action bar. */
export default function WhatsAppFab() {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* mobile sticky action bar */}
      <div
        className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 overflow-hidden rounded-full border border-[var(--color-line)] bg-[rgba(15,13,11,0.92)] shadow-[0_18px_50px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-500 sm:hidden ${
          showBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <a
          href={`tel:${site.phoneRaw}`}
          className="flex items-center justify-center gap-2 py-3.5 text-[0.72rem] font-medium text-[var(--color-bone)] transition-colors active:bg-[rgba(231,188,129,0.12)]"
        >
          Call
        </a>
        <a
          href={waLink("Hi Infinity Fitness Club!")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 border-x border-[var(--color-line)] bg-[rgba(37,211,102,0.12)] py-3.5 text-[0.72rem] font-medium text-[var(--color-wa)] transition-colors active:bg-[rgba(37,211,102,0.22)]"
        >
          <IconWhatsApp className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={site.mapShare}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 text-[0.72rem] font-medium text-[var(--color-bone)] transition-colors active:bg-[rgba(231,188,129,0.12)]"
        >
          <IconPin className="h-4 w-4" />
          Directions
        </a>
      </div>

      {/* floating WhatsApp button — golden theme, raised above the mobile bar */}
      <a
        href={waLink("Hi Infinity Fitness Club! I'd like to know more about memberships.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Infinity Fitness Club on WhatsApp"
        className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-gold-bright),var(--color-gold) 55%,var(--color-gold-deep))] text-[var(--color-ink)] shadow-[0_16px_44px_-10px_rgba(231,188,129,0.6)] transition-transform duration-400 hover:scale-110 sm:bottom-10 sm:right-7 sm:h-16 sm:w-16"
        style={{ animation: "gold-pulse 2.6s cubic-bezier(0.16,1,0.3,1) infinite" }}
      >
        <IconWhatsApp className="h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </>
  );
}
