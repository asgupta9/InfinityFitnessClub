import Reveal from "./Reveal";
import { equipmentBrands } from "@/lib/site";

/** PAC "equipment partners" wall — white silhouette marquee on dark. */
export default function Equipment() {
  const row = [...equipmentBrands, ...equipmentBrands];
  return (
    <section className="border-y border-[var(--color-line-soft)] bg-[var(--color-ink-2)] py-[clamp(56px,6vw,88px)]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Train on the best</p>
          <h2 className="display mx-auto mt-4 max-w-[24ch] text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Outfitted with <span className="italic-accent">international equipment brands</span>
          </h2>
        </Reveal>
      </div>

      <div className="marquee-mask mt-12 overflow-hidden">
        <div className="marquee-track items-center" style={{ ["--marquee-duration" as string]: "34s" }}>
          {row.map((b, i) => (
            <div key={i} className="mx-4">
              <div className="flex h-[88px] w-[132px] items-center justify-center rounded-md border border-[var(--color-line)] bg-[#f4efe7] px-4 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 hover:border-[rgba(231,188,129,0.7)] sm:h-[96px] sm:w-[150px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.img}
                  alt={`${b.name} — equipment partner`}
                  className="max-h-[58px] max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.32em] text-[var(--color-mute)]">
        Tunturi · Impulse · Fitline · Viva Fitness · California Fitness
      </p>
    </section>
  );
}
