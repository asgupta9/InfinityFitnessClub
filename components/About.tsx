import Reveal from "./Reveal";
import { IconInfinity, IconQuote } from "./Icons";

/**
 * Founder story — copy preserved from the existing site (verbatim provenance).
 * Collage: Faisal Kha photos sourced from the club's Instagram (owner-selected
 * posts DS22y-3k5hI, DRpHbuOk3-2, C5tTVTNvlco, DSH5JRiE3fd).
 */
const collage = [
  { src: "/images/faisal/faisal-01.webp", alt: "Faisal Kha — Infinity Fitness Club founder", span: "row-span-2", ratio: "aspect-[3/4]" },
  { src: "/images/faisal/faisal-02.webp", alt: "Faisal Kha training at the club", span: "", ratio: "aspect-square" },
  { src: "/images/faisal/faisal-03.webp", alt: "Faisal Kha with a fellow athlete", span: "", ratio: "aspect-square" },
  { src: "/images/faisal/faisal-04.webp", alt: "Faisal Kha — physique athlete", span: "", ratio: "aspect-square" },
  { src: "/images/founder.webp", alt: "Faisal at Infinity Fitness Club", span: "", ratio: "aspect-square" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1280px] px-6 py-[clamp(80px,10vw,140px)] md:px-10">
      <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* collage */}
        <Reveal className="relative">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {collage.map((c, i) => (
              <div
                key={c.src}
                className={`group relative overflow-hidden rounded-sm border border-[var(--color-line)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[rgba(231,188,129,0.5)] hover:shadow-[0_24px_60px_-18px_rgba(231,188,129,0.35)] ${c.span} ${i === 0 ? "mt-6" : ""} ${i === 3 ? "-mt-6" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.src}
                  alt={c.alt}
                  className={`w-full object-cover object-top ${c.ratio} transition-transform duration-[1.3s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]`}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(10,9,8,0.5)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-[rgba(231,188,129,0)] transition-all duration-500 group-hover:ring-[rgba(231,188,129,0.35)]" />
              </div>
            ))}
            {/* gold accent tile */}
            <div className="flex flex-col items-center justify-center rounded-sm border border-[rgba(231,188,129,0.35)] bg-[linear-gradient(150deg,rgba(231,188,129,0.14),rgba(231,188,129,0.02))] p-5 text-center">
              <IconInfinity className="h-3 w-10 text-[var(--color-gold)]" />
              <p className="mt-3 font-[family-name:var(--font-display)] text-[1.35rem] italic leading-snug text-[var(--color-gold)]">
                Built by the standard he trains by.
              </p>
            </div>
          </div>
          {/* offset gold frame */}
          <div className="pointer-events-none absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-sm border border-[rgba(231,188,129,0.22)]" />
        </Reveal>

        {/* story */}
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <IconInfinity className="h-3 w-8" /> Our Motive
            </p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5.2vw,4.2rem)]">
              Faisal&apos;s Fitness <span className="italic-accent">Journey</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative mt-8">
              <IconQuote className="absolute -left-1 -top-3 h-8 w-11 text-[rgba(231,188,129,0.18)]" />
              <p className="relative text-lg font-light leading-[1.85] text-[var(--color-bone-dim)]">
                Infinity Fitness Club was born from Faisal&apos;s belief that fitness
                should be transformative, not intimidating. His journey started with a
                simple goal: become stronger in body, discipline, and mindset. Through
                years of training, setbacks, and consistent effort, he discovered that
                real progress happens when people feel supported, educated, and inspired
                every single day.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-6 text-lg font-light leading-[1.85] text-[var(--color-bone-dim)]">
              This club exists to create that exact environment for our community. We
              aim to help every member build confidence, train with purpose, and sustain
              healthy habits for life. Whether someone is stepping into a gym for the
              first time or preparing for the next performance level, our mission is the
              same: deliver world-class facilities, practical coaching, and a culture
              where effort is respected and growth is shared.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-9 flex items-center gap-5">
              <span className="h-px w-14 bg-[var(--color-gold)]" />
              <p className="font-[family-name:var(--font-display)] text-2xl italic text-[var(--color-bone)]">
                Strong Body. Strong Mind.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
