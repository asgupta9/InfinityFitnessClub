import Reveal from "./Reveal";
import { pillars } from "@/lib/site";
import { IconCoach, IconCommunity, IconEquipment, IconClock } from "./Icons";

const icons: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  coach: IconCoach,
  equipment: IconEquipment,
  clock: IconClock,
  community: IconCommunity,
};

export default function Pillars() {
  return (
    <section className="relative border-y border-[var(--color-line-soft)] bg-[var(--color-ink-2)]">
      <div className="mx-auto max-w-[1280px] px-6 py-[clamp(72px,8vw,120px)] md:px-10">
        <Reveal className="max-w-[640px]">
          <p className="eyebrow">Why Choose Us</p>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)]">
            Everything you need. <span className="italic-accent">Nothing you don&apos;t.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <Reveal key={p.title} delay={i * 0.1} as="article" className="card group rounded-sm p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(231,188,129,0.3)] text-[var(--color-gold)] transition-colors duration-500 group-hover:border-[var(--color-gold)] group-hover:bg-[rgba(231,188,129,0.1)]">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-7 font-[family-name:var(--font-display)] text-2xl text-[var(--color-bone)]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-[var(--color-mute)]">
                  {p.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
