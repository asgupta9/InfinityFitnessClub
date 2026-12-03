import { nav, site, waLink } from "@/lib/site";
import { IconFacebook, IconInfinity, IconInstagram, IconMail, IconPhone, IconWhatsApp } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)] bg-[var(--color-ink-2)]">
      <div className="mx-auto max-w-[1280px] px-6 pb-10 pt-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          {/* brand */}
          <div>
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/brand/logo-gold-sm.png" alt="Infinity Fitness Club emblem" width={56} height={56} className="h-14 w-14 object-contain" />
              <div>
                <p className="font-[family-name:var(--font-display)] text-xl tracking-[0.12em] text-[var(--color-bone)]">
                  INFINITY FITNESS CLUB
                </p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-[0.58rem] uppercase tracking-[0.36em] text-[var(--color-gold)]">
                  Tapukara · Est. 2017
                </p>
              </div>
            </div>
            <IconInfinity className="mt-7 h-3 w-12 text-[rgba(231,188,129,0.4)]" />
            <p className="mt-5 max-w-[42ch] text-sm font-light leading-relaxed text-[var(--color-mute)]">
              Strong Body. Strong Mind. A serious training club built on premium
              equipment, expert coaching, and a culture where effort is respected.
            </p>
          </div>

          {/* nav */}
          <nav aria-label="Footer">
            <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.32em] text-[var(--color-gold)]">
              Explore
            </p>
            <ul className="mt-6 space-y-3.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm font-light text-[var(--color-bone-dim)] transition-colors duration-300 hover:text-[var(--color-gold)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-sm font-light text-[var(--color-bone-dim)] transition-colors duration-300 hover:text-[var(--color-gold)]"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </nav>

          {/* contact */}
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.32em] text-[var(--color-gold)]">
              Get in touch
            </p>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={waLink("Hi Infinity Fitness Club!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-light text-[var(--color-bone-dim)] transition-colors hover:text-[var(--color-gold)]"
                >
                  <IconWhatsApp className="h-4 w-4 text-[var(--color-wa)]" />
                  {site.phone} (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-sm font-light text-[var(--color-bone-dim)] transition-colors hover:text-[var(--color-gold)]"
                >
                  <IconMail className="h-4 w-4" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="flex items-center gap-3 text-sm font-light text-[var(--color-bone-dim)] transition-colors hover:text-[var(--color-gold)]"
                >
                  <IconPhone className="h-4 w-4" />
                  {site.phone}
                </a>
              </li>
            </ul>

            <div className="mt-7 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Infinity Fitness Club on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone-dim)] transition-all duration-400 hover:-translate-y-1 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              >
                <IconInstagram className="h-4 w-4" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Infinity Fitness Club on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-bone-dim)] transition-all duration-400 hover:-translate-y-1 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              >
                <IconFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="hairline mt-14 flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.24em] text-[var(--color-mute)]">
            © {new Date().getFullYear()} Infinity Fitness Club. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-mono)] text-[0.62rem] uppercase tracking-[0.24em] text-[var(--color-mute)]">
            Near HDFC Bank, Alwar Bypass Road, Tapukara 301707
          </p>
        </div>
      </div>
    </footer>
  );
}
