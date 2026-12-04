/** Minimal stroke icon set (inherit currentColor). */

type P = { className?: string };

export const IconWhatsApp = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export const IconArrow = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="M4 12h16m0 0-6-6m6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconChevron = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconMail = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconPhone = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
  </svg>
);

export const IconPin = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const IconInstagram = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFacebook = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v4h4v-4h3.2l.8-4H13V9c0-.6.4-1 1-1Z" />
  </svg>
);

export const IconCoach = ({ className = "" }: P) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
    <circle cx="16" cy="10" r="4.2" />
    <path d="M7.5 27c.8-5.2 4.3-8 8.5-8s7.7 2.8 8.5 8" strokeLinecap="round" />
    <path d="m22.5 12.5 2 2 3.5-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconEquipment = ({ className = "" }: P) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
    <rect x="3" y="12" width="4" height="8" rx="1" />
    <rect x="25" y="12" width="4" height="8" rx="1" />
    <rect x="8" y="9.5" width="4.5" height="13" rx="1" />
    <rect x="19.5" y="9.5" width="4.5" height="13" rx="1" />
    <path d="M12.5 16h7" strokeLinecap="round" />
  </svg>
);

export const IconClock = ({ className = "" }: P) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="11" />
    <path d="M16 9.5V16l4.5 3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconCommunity = ({ className = "" }: P) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" className={className} aria-hidden="true">
    <circle cx="11" cy="12" r="3.4" />
    <circle cx="21.5" cy="13.5" r="2.8" />
    <path d="M4.5 25c.6-4.2 3.2-6.5 6.5-6.5s5.9 2.3 6.5 6.5M18 25c.5-3.3 2.3-5.2 4.8-5.2 2.2 0 3.8 1.4 4.4 4.2" strokeLinecap="round" />
  </svg>
);

export const IconInfinity = ({ className = "" }: P) => (
  <svg viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="M24 12c-3.2 4.4-6 6.6-9.6 6.6C9.6 18.6 6 15.7 6 12s3.6-6.6 8.4-6.6C18 5.4 20.8 7.6 24 12Zm0 0c3.2 4.4 6 6.6 9.6 6.6 4.8 0 8.4-2.9 8.4-6.6s-3.6-6.6-8.4-6.6C30 5.4 27.2 7.6 24 12Z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconPlus = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
);

export const IconQuote = ({ className = "" }: P) => (
  <svg viewBox="0 0 48 36" fill="currentColor" className={className} aria-hidden="true">
    <path d="M0 36V20.7C0 9.3 6.2 2.2 17.2 0l2 4.3C12.8 6.5 9.5 10.4 9.2 16H18v20H0Zm30 0V20.7C30 9.3 36.2 2.2 47.2 0l2 4.3c-6.4 2.2-9.7 6.1-10 11.7H48v20H30Z" />
  </svg>
);

export const IconStar = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.5l2.79 6.23 6.71.7-5.05 4.5 1.5 6.7L12 17.27l-5.95 3.36 1.5-6.7L2.5 9.43l6.71-.7L12 2.5z" />
  </svg>
);

export const IconSoundOn = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);

export const IconSoundOff = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4V5z" />
    <path d="m16 9 6 6M22 9l-6 6" />
  </svg>
);
