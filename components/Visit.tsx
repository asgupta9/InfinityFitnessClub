import Reveal from "./Reveal";
import { site, waLink } from "@/lib/site";
import { IconArrow, IconFacebook, IconInstagram, IconMail, IconPhone, IconPin, IconWhatsApp } from "./Icons";

export default function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(231,188,129,0.07),transparent)]" />

      <div className="relative mx-auto max-w-[1280px] px-6 py-[clamp(80px,9vw,128px)] md:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* map card — stretches to match the contact column height */}
          <Reveal className="h-full">
            <a
              href={site.mapShare}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full overflow-hidden rounded-sm border border-[var(--color-line)] transition-colors duration-500 hover:border-[rgba(231,188,129,0.5)]"
              aria-label="Open Infinity Fitness Club location in Google Maps"
            >
              <div className="relative h-full min-h-[380px] w-full sm:min-h-[520px]">
                <iframe
                  src={site.mapEmbed}
                  title="Infinity Fitness Club on Google Maps"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.25] transition-all duration-700 group-hover:grayscale-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                {/* tap affordance */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[rgba(10,9,8,0.92)] to-transparent p-5">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[0.6rem] uppercase tracking-[0.3em] text-[var(--color-gold)]">
                      Tap for directions
                    </p>
                    <p className="mt-1.5 text-sm text-[var(--color-bone)]">
                      Near HDFC Bank, Alwar Bypass Road, Tapukara
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(231,188,129,0.5)] text-[var(--color-gold)] transition-transform duration-500 group-hover:translate-x-1">
                    <IconArrow className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>

          {/* contact */}
          <div>
            <Reveal>
              <p className="eyebrow">Visit / Contact</p>
              <h2 className="display mt-5 text-[clamp(2.4rem,5vw,4rem)]">
                Your next chapter <span className="italic-accent">starts here.</span>
              </h2>
              <p className="mt-6 max-w-[48ch] text-base font-light leading-relaxed text-[var(--color-mute)]">
                Walk in for a look around, or message us on WhatsApp — we&apos;ll help
                you pick the right plan and get you started.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10">
              <a
                href={waLink("Hi Infinity Fitness Club! I'd like to book a visit / consultation.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full justify-center sm:w-auto"
              >
                <IconWhatsApp className="h-[18px] w-[18px]" />
                Book a Visit on WhatsApp
                <IconArrow className="arr h-[18px] w-[18px]" />
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 space-y-px overflow-hidden rounded-sm border border-[var(--color-line)]">
                {[
                  {
                    icon: <IconPin className="h-[18px] w-[18px]" />,
                    label: "Address",
                    value: `${site.address.line1}, ${site.address.line2}`,
                    href: site.mapShare,
                  },
                  {
                    icon: <IconPhone className="h-[18px] w-[18px]" />,
                    label: "Phone / WhatsApp",
                    value: site.phone,
                    href: `tel:${site.phoneRaw}`,
                  },
                  {
                    icon: <IconMail className="h-[18px] w-[18px]" />,
                    label: "Email",
                    value: site.email,
                    href: `mailto:${site.email}`,
                  },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-4 bg-[var(--color-ink-2)] px-6 py-5">
                    <span className="text-[var(--color-gold)]">{row.icon}</span>
                    <div>
                      <dt className="font-[family-name:var(--font-mono)] text-[0.58rem] uppercase tracking-[0.3em] text-[var(--color-mute)]">
                        {row.label}
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={row.href}
                          target={row.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="text-[0.95rem] text-[var(--color-bone)] underline decoration-[var(--color-line)] underline-offset-4 transition-colors hover:text-[var(--color-gold)] hover:decoration-[var(--color-gold)]"
                        >
                          {row.value}
                        </a>
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost !py-2.5 !px-5 !text-[0.78rem]"
                >
                  <IconInstagram className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost !py-2.5 !px-5 !text-[0.78rem]"
                >
                  <IconFacebook className="h-4 w-4" />
                  Facebook
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
