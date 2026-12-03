"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { faqs } from "@/lib/site";
import { IconPlus } from "./Icons";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[880px] px-6 py-[clamp(80px,9vw,128px)]">
      <Reveal className="text-center">
        <p className="eyebrow">Questions</p>
        <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)]">
          Good to <span className="italic-accent">know.</span>
        </h2>
      </Reveal>

      <div className="mt-12">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.06}>
            <div className={`faq-item border-b border-[var(--color-line)] ${open === i ? "is-open" : ""}`}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span className="font-[family-name:var(--font-display)] text-[1.45rem] leading-snug text-[var(--color-bone)] transition-colors duration-300 hover:text-[var(--color-gold)]">
                  {f.q}
                </span>
                <IconPlus className="faq-plus h-5 w-5 shrink-0 text-[var(--color-mute)] transition-all duration-400" />
              </button>
              <div className="faq-body">
                <div>
                  <p className="pb-7 pr-10 text-[0.98rem] font-light leading-[1.85] text-[var(--color-mute)]">
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
