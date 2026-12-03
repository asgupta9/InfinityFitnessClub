import Reveal from "./Reveal";
import { facilities, site } from "@/lib/site";

export default function Facilities() {
  return (
    <section id="facilities" className="mx-auto max-w-[1280px] px-6 py-[clamp(80px,9vw,128px)] md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <Reveal className="max-w-[620px]">
          <p className="eyebrow">The Club</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)]">
            One club. <span className="italic-accent">Every kind of session.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12} className="max-w-[380px]">
          <p className="text-base font-light leading-relaxed text-[var(--color-mute)]">
            From serious strength work to group energy and guided recovery — every
            zone is designed for one thing: your progress.
          </p>
        </Reveal>
      </div>

      {/* mobile: horizontal scroll-snap carousel (one long stack is too tall);
          sm+: the original grid. Focusable + role=group so keyboard users can
          scroll it (WCAG 2.1.1) */}
      <div
        role="group"
        aria-label="Facilities — scroll for more"
        tabIndex={0}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 -mx-6 px-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:snap-none sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
      >
        {facilities.map((f, i) => (
          <Reveal
            key={f.title}
            delay={(i % 3) * 0.1}
            as="article"
            className="card group relative w-[82%] min-w-[82%] shrink-0 snap-start overflow-hidden rounded-sm sm:w-auto sm:min-w-0"
          >
            <div className="relative h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={f.img}
                alt={f.alt}
                className={`h-full w-full object-cover ${f.pos} transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,9,8,0.88)] via-[rgba(10,9,8,0.18)] to-transparent" />
              <span className="absolute left-5 top-5 rounded-full border border-[rgba(231,188,129,0.4)] bg-[rgba(10,9,8,0.55)] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[0.58rem] uppercase tracking-[0.28em] text-[var(--color-gold)] backdrop-blur-sm">
                {f.tag}
              </span>
            </div>
            <div className="p-7">
              <h3 className="font-[family-name:var(--font-display)] text-[1.65rem] text-[var(--color-bone)]">{f.title}</h3>
              <p className="mt-2.5 text-[0.93rem] font-light leading-relaxed text-[var(--color-mute)]">{f.body}</p>
            </div>
            <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--color-gold)] transition-all duration-700 group-hover:w-full" />
          </Reveal>
        ))}

        {/* CTA card — completes the grid with a conversion prompt */}
        <Reveal
          delay={0.3}
          as="article"
          className="relative flex w-[82%] min-w-[82%] shrink-0 snap-start flex-col items-start justify-center overflow-hidden rounded-sm border border-[rgba(231,188,129,0.35)] tile-gold-gradient p-8 sm:w-auto sm:min-w-0"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full glow-gold-bright" />
          <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.32em] text-[var(--color-gold)]">
            See it in person
          </p>
          <h3 className="mt-4 font-[family-name:var(--font-display)] text-[1.9rem] leading-tight text-[var(--color-bone)]">
            The photos are good. <span className="italic-accent">The floor is better.</span>
          </h3>
          <p className="mt-3 text-[0.93rem] font-light leading-relaxed text-[var(--color-mute)]">
            Book a visit on WhatsApp — we&apos;ll walk you through every zone and help
            you pick the right plan.
          </p>
          <a
            href={`${site.whatsapp}?text=${encodeURIComponent("Hi Infinity Fitness Club! I'd like to book a visit and see the facilities.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-7"
          >
            Book a Visit
            <span className="arr">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
