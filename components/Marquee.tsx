import { marqueeWords } from "@/lib/site";
import { IconInfinity } from "./Icons";

/** PAC ticker DNA, vibrancy pass: gold shimmer words, glow, animated divider lines. */
export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative overflow-hidden bg-[var(--color-ink-2)]">
      <div className="shimmer-line" />
      <div className="marquee-mask relative overflow-hidden py-8">
        {/* ambient gold glow behind the ticker */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_120%_at_50%_50%,rgba(231,188,129,0.09),transparent)]" />
        <div className="marquee-track items-center gap-12" style={{ ["--marquee-duration" as string]: "42s" }}>
          {row.map((word, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="marquee-word display text-[clamp(1.9rem,4.2vw,3.2rem)] uppercase tracking-[0.16em]">
                {word}
              </span>
              <IconInfinity className="h-3.5 w-12 shrink-0 text-[var(--color-gold)] opacity-80" />
            </span>
          ))}
        </div>
      </div>
      <div className="shimmer-line" />
    </div>
  );
}
