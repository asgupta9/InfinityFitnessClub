import Reveal from "./Reveal";
import { googleReviews, reviewTopics, site } from "@/lib/site";
import { IconStar } from "./Icons";

/**
 * "Reviews" — real Google reviews in the physiqueascension.club style:
 * source badge (Google G + rating summary), masonry quote cards with stars,
 * avatar initial, name and date, and topic chips from the Google page.
 * Every quote is verbatim from the club's Google Maps listing — never edited.
 */
export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full glow-gold" />

      <div className="relative mx-auto max-w-[1280px] px-6 py-[clamp(80px,9vw,128px)] md:px-10">
        <Reveal className="max-w-[680px]">
          <p className="eyebrow">Reviews</p>
          <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)]">
            What members are <span className="italic-accent">saying.</span>
          </h2>
          <p className="reviews-source mt-6 flex flex-wrap items-center gap-3">
            {/* Google G — official four-colour mark */}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.26em] text-[var(--color-mute)]">
              5.0 average · 84 reviews on Google
            </span>
            <span className="flex items-center gap-1 text-[var(--color-gold)]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} className="h-3.5 w-3.5" />
              ))}
            </span>
          </p>
        </Reveal>

        {/* topic chips — Google's own review keywords */}
        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {reviewTopics.map((t) => (
              <li
                key={t}
                className="rounded-full border border-[var(--color-line)] bg-[rgba(231,188,129,0.06)] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.22em] text-[var(--color-gold)]"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* masonry quote cards */}
        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {googleReviews.map((r, i) => (
            <Reveal
              key={r.name}
              delay={(i % 3) * 0.1}
              as="article"
              className="card mb-6 inline-block w-full break-inside-avoid rounded-sm p-8"
            >
              <div className="flex items-center gap-1 text-[var(--color-gold)]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <IconStar key={s} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-5 whitespace-pre-line text-[0.98rem] font-light leading-[1.8] text-[var(--color-bone-dim)]">
                {r.text}
              </p>
              <footer className="mt-7 flex items-center gap-4 border-t border-[var(--color-line)] pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(231,188,129,0.35)] bg-[rgba(231,188,129,0.1)] font-[family-name:var(--font-display)] text-[1.05rem] text-[var(--color-gold)]"
                >
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[1.02rem] text-[var(--color-bone)]">{r.name}</p>
                  <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[0.58rem] uppercase tracking-[0.22em] text-[var(--color-mute)]">
                    {r.date}{r.meta ? ` · ${r.meta.split(" · ")[0]}` : ""}
                  </p>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-6 text-center">
          <a
            href={site.mapShare}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Read all 84 reviews on Google
            <span className="arr">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
