/** Minimal stroke icon set (inherit currentColor). */

type P = { className?: string };

export const IconWhatsApp = ({ className = "" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.28-.1-.48-.15-.68.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.480 1.47 1.07 1.69 1.27 2.02 1.42.3.15 1.76.87 2.03.97.28.1.48.15.68-.15.2-.3.77-.96.95-1.16.17-.2.35-.22.65-.07.3.15 1.26.46 2.4 1.48.89.79 1.49 1.76 1.66 2.06.17.3.02.46-.13.61-.13.13-.3.35-.45.52-.15.17-.2.3-.3.5-.1.2-.05.37.02.52.08.15.68 1.64.93 2.24.24.58.49.5.68.51h.57c.2 0 .52-.07.79-.37.27-.3 1.04-1.02 1.04-2.48 0-1.47-1.07-1.69-1.42-2.02Z" />
    <path d="M12.04 2C6.6 2 2.17 6.43 2.17 11.87c0 1.74.46 3.44 1.32 4.94L2 22l5.35-1.4a9.83 9.83 0 0 0 4.69 1.19h.01c5.44 0 9.86-4.43 9.86-9.87 0-2.64-1.02-5.12-2.89-6.99A9.82 9.82 0 0 0 12.04 2Zm0 18.09h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.16 8.16 0 0 1-1.25-4.37c0-4.53 3.69-8.21 8.22-8.21 2.2 0 4.26.86 5.81 2.41a8.16 8.16 0 0 1 2.4 5.81c0 4.53-3.69 8.21-8.22 8.21Z" />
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
