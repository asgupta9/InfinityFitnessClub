import Reveal from "./Reveal";
import { plans, waLink } from "@/lib/site";
import { IconArrow, IconWhatsApp } from "./Icons";

export default function Pricing() {
  return (
    <section id="plans" className="relative overflow-hidden border-y border-[var(--color-line-soft)] bg-[var(--color-ink-2)]">
      {/* ambient gold glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full glow-gold" />

      <div className="relative mx-auto max-w-[1280px] px-6 py-[clamp(80px,9vw,128px)] md:px-10">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="eyebrow">Membership</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)]">
            Simple plans. <span className="italic-accent">Serious results.</span>
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-[var(--color-mute)]">
            Every membership includes unlimited access to our training zones and
            equipment, plus group fitness sessions — Zumba, strength circuits and
            mobility work. Recovery access (steam bath &amp; guided cold plunge) is an
            optional paid add-on.
          </p>
        </Reveal>

        {/* mobile: horizontal scroll-snap carousels (stacked cards make the
            section endless on phones); md+: the original grid.
            Focusable + role=group so keyboard users can scroll (WCAG 2.1.1) */}
        <div
          role="group"
          aria-label="Membership plans — scroll for more"
          tabIndex={0}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 pt-4 -mx-6 md:mx-0 md:grid md:grid-cols-3 md:snap-none md:overflow-visible md:px-0 md:pb-0 md:pt-0"
        >
          {plans.slice(0, 3).map((plan, i) => (
            <Reveal
              key={plan.id}
              delay={i * 0.12}
              as="article"
              className={`card relative flex w-[82%] min-w-[82%] shrink-0 snap-start flex-col rounded-sm p-8 md:w-auto md:min-w-0 ${plan.badge ? "gold-ring !border-[rgba(231,188,129,0.5)]" : ""}`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--color-gold-bright)] to-[var(--color-gold-deep)] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[0.6rem] font-medium uppercase tracking-[0.24em] text-[var(--color-ink)]">
                  {plan.badge}
                </span>
              )}
              <h3 className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.3em] text-[var(--color-mute)]">
                {plan.name}
              </h3>
              <div className="mt-6 flex items-baseline gap-3">
                {plan.was && (
                  <span className="text-lg text-[var(--color-mute)] line-through decoration-[var(--color-gold-deep)]/70">
                    {plan.was}
                  </span>
                )}
                <span className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,4.5vw,3.4rem)] leading-none text-[var(--color-bone)]">
                  {plan.price}
                </span>
              </div>
              <p className="mt-2 font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.22em] text-[var(--color-gold)]">
                {plan.period}{plan.note ? ` · ${plan.note}` : ""}
              </p>

              <ul className="mt-8 flex-1 space-y-3.5 border-t border-[var(--color-line)] pt-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.9rem] font-light leading-relaxed text-[var(--color-bone-dim)]">
                    <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-gold)]" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={waLink(plan.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn mt-8 w-full justify-center ${plan.badge ? "btn-primary" : "btn-ghost"}`}
              >
                <IconWhatsApp className="h-[18px] w-[18px]" />
                Join on WhatsApp
              </a>
            </Reveal>
          ))}
        </div>

        {/* passes row */}
        <div
          role="group"
          aria-label="Passes — scroll for more"
          tabIndex={0}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 -mx-6 md:mx-0 md:grid md:grid-cols-3 md:snap-none md:overflow-visible md:px-0 md:pb-0"
        >
          {plans.slice(3).map((plan, i) => (
            <Reveal
              key={plan.id}
              delay={i * 0.1}
              as="article"
              className="card flex w-[82%] min-w-[82%] shrink-0 snap-start flex-col rounded-sm p-8 md:w-auto md:min-w-0"
            >
              <h3 className="font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.3em] text-[var(--color-mute)]">
                {plan.name}
              </h3>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-[family-name:var(--font-display)] text-[clamp(2.2rem,3.6vw,2.8rem)] leading-none text-[var(--color-bone)]">
                  {plan.price}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[0.66rem] uppercase tracking-[0.22em] text-[var(--color-gold)]">
                  {plan.period}
                </span>
              </div>
              <ul className="mt-7 flex-1 space-y-3 border-t border-[var(--color-line)] pt-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.86rem] font-light leading-relaxed text-[var(--color-bone-dim)]">
                    <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--color-gold)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(plan.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-7 w-full justify-center"
              >
                <IconWhatsApp className="h-[18px] w-[18px]" />
                Get this pass
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-12 text-center">
          <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.28em] text-[var(--color-mute)]">
            * Per-day figure is the annual plan amortised over 365 days
          </p>
          <a
            href={waLink("Hi Infinity Fitness Club! I have a question about memberships.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-7"
          >
            Talk to us on WhatsApp
            <IconArrow className="arr h-[18px] w-[18px]" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
