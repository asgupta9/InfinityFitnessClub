/**
 * Single source of truth for site content & contact details.
 * Provenance for every fact: docs/00-PROJECT-OVERVIEW.md + docs/02-DECISIONS.md (D11).
 */

export const site = {
  name: "Infinity Fitness Club",
  tagline: "Strong Body. Strong Mind.",
  url: "https://infinityfitnessclubs.com",
  description:
    "Infinity Fitness Club — a premium gym in Tapukara, Rajasthan. Serious training, expert coaching, international equipment, and a recovery suite with steam bath and cold plunge. Established 2017.",
  email: "contact@infinityfitnessclubs.com",
  phone: "+91 7300096010",
  phoneRaw: "+917300096010",
  whatsapp: "https://wa.me/917300096010",
  address: {
    line1: "Near HDFC Bank, Alwar Bypass Road",
    line2: "Tapukara, Rajasthan 301707",
    locality: "Tapukara",
    region: "Rajasthan",
    postal: "301707",
    country: "IN",
  },
  geo: { lat: 28.1118032, lng: 76.8284748 },
  // Full Google Maps place URL (the old maps.app.goo.gl short link opened a
  // limited view without the place details).
  mapShare:
    "https://www.google.com/maps/place/INFINITY+FITNESS+CLUB/@28.1118032,76.8284748,17z/data=!3m1!4b1!4m6!3m5!1s0x390d35b77a40bb2b:0xeda8a70810f5da45!8m2!3d28.1118032!4d76.8284748!16s%2Fg%2F11n52nz36c",
  mapEmbed:
    "https://maps.google.com/maps?q=28.1118032,76.8284748+(Infinity+Fitness+Club)&z=17&output=embed",
  instagram: "https://www.instagram.com/infinityfitnessclubindia/",
  facebook:
    "https://www.facebook.com/profile.php?id=61587777463829&mibextid=wwXIfr",
  established: 2017,
} as const;

/** Prefilled WhatsApp enquiry — plan-specific source markers for tracking. */
export function waLink(message: string): string {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#facilities", label: "Facilities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#plans", label: "Membership" },
  { href: "#visit", label: "Visit" },
] as const;

export type HeroStat = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  raw?: boolean;
};

export const heroStats: HeroStat[] = [
  { value: 2017, label: "Established", prefix: "EST. ", raw: true },
  { value: 5, label: "International Equipment Brands", suffix: "+" },
  { value: 6, label: "Training & Recovery Zones", suffix: "" },
  { value: 500, label: "Per Day", prefix: "₹" },
];

export const pillars = [
  {
    title: "Certified Coaches",
    body: "Friendly, certified trainers focused on safe, progressive improvement — technique first, ego never.",
    icon: "coach",
  },
  {
    title: "Premium Equipment",
    body: "Strength, cardio and functional training zones outfitted with international brands under one roof.",
    icon: "equipment",
  },
  {
    title: "Flexible Timings",
    body: "Early morning to late evening slots designed to fit around work, family and everything between.",
    icon: "clock",
  },
  {
    title: "A Culture That Respects Effort",
    body: "First day in a gym or chasing a new personal best — you train in a space where growth is shared.",
    icon: "community",
  },
] as const;

export const facilities = [
  {
    title: "Strength Floor",
    tag: "Train",
    body: "State-of-the-art free weights and machines for serious, progressive strength work.",
    img: "/images/gallery/gym-10.webp",
    pos: "object-center",
    alt: "Machine stations and the numbered training lane on the strength floor at Infinity Fitness Club",
  },
  {
    title: "Cardio Zone",
    tag: "Endure",
    body: "A dedicated cardio section to build endurance, warm up right, and cool down properly.",
    img: "/images/gallery/gym-11.webp",
    pos: "object-center",
    alt: "Cardio zone with treadmills at Infinity Fitness Club",
  },
  {
    title: "Group Studio",
    tag: "Move",
    body: "Zumba, strength circuits and mobility work — coached group sessions with real energy.",
    img: "/images/gallery/gym-04.webp",
    pos: "object-center",
    alt: "Group training studio at Infinity Fitness Club",
  },
  {
    title: "Functional Training",
    tag: "Perform",
    body: "Sled tracks, open space and tools for circuits, mobility and athletic conditioning.",
    img: "/images/gallery/gym-10.webp",
    pos: "object-center",
    alt: "Functional training sled track at Infinity Fitness Club",
  },
  {
    title: "Recovery Suite",
    tag: "Recover",
    body: "Optional paid recovery access — steam baths to unwind deeper and a guided cold plunge for sharper recovery.",
    img: "/images/cards/cold-plunge.webp",
    pos: "object-center",
    alt: "Cold plunge recovery",
  },
] as const;

export const equipmentBrands = [
  { name: "Tunturi", img: "/images/brand/tunturi.png" },
  { name: "Impulse", img: "/images/brand/impulse.png" },
  { name: "Fitline", img: "/images/brand/fitline.png" },
  { name: "Viva Fitness", img: "/images/brand/vivafitness.png" },
  { name: "California Fitness", img: "/images/brand/californiafitness.png" },
] as const;

export type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  was?: string;
  badge?: string;
  note?: string;
  features: string[];
  waMessage: string;
};

const planFeatures = [
  "Unlimited access to state-of-the-art training zones and equipment",
  "Group fitness sessions — Zumba, strength circuits and mobility work",
  "Optional paid recovery access — steam bath and guided cold plunge",
];

export const plans: Plan[] = [
  {
    id: "annual",
    name: "Annual Membership",
    price: "₹20,000",
    period: "/ year",
    was: "₹32,000",
    badge: "Best Value",
    note: "≈ ₹55 per day",
    features: planFeatures,
    waMessage: "Hi Infinity Fitness Club! I'm interested in the Annual Membership (₹20,000/year). Please share details.",
  },
  {
    id: "six-month",
    name: "6-Month Membership",
    price: "₹12,500",
    period: "/ 6 months",
    was: "₹19,000",
    note: "≈ ₹69 per day",
    features: planFeatures,
    waMessage: "Hi Infinity Fitness Club! I'm interested in the 6-Month Membership (₹12,500). Please share details.",
  },
  {
    id: "three-month",
    name: "3-Month Membership",
    price: "₹7,500",
    period: "/ 3 months",
    was: "₹12,000",
    note: "≈ ₹83 per day",
    features: planFeatures,
    waMessage: "Hi Infinity Fitness Club! I'm interested in the 3-Month Membership (₹7,500). Please share details.",
  },
  {
    id: "monthly",
    name: "Monthly Membership",
    price: "₹3,000",
    period: "/ month",
    features: planFeatures,
    waMessage: "Hi Infinity Fitness Club! I'm interested in the Monthly Membership (₹3,000/month). Please share details.",
  },
  {
    id: "week-pass",
    name: "1-Week Pass",
    price: "₹1,500",
    period: "/ week",
    features: planFeatures,
    waMessage: "Hi Infinity Fitness Club! I'd like a 1-Week Pass (₹1,500). Please share details.",
  },
  {
    id: "day-pass",
    name: "Day Pass",
    price: "₹500",
    period: "/ day",
    features: planFeatures,
    waMessage: "Hi Infinity Fitness Club! I'd like a Day Pass (₹500). Please share details.",
  },
];

export const faqs = [
  {
    q: "Where is Infinity Fitness Club located?",
    a: "You'll find us near HDFC Bank, Alwar Bypass Road, Tapukara, Rajasthan 301707. Tap the map card on this page to open directions directly in Google Maps.",
  },
  {
    q: "How do I join or book a visit?",
    a: "The fastest way is WhatsApp — tap any “Join” button on this page and we'll respond with membership details and a good time for your visit. You can also email us at contact@infinityfitnessclubs.com.",
  },
  {
    q: "What's included in a membership?",
    a: "Every membership includes unlimited access to our training zones and equipment, plus group fitness sessions including Zumba, strength circuits and mobility work. Recovery access (steam bath and guided cold plunge) is available as an optional paid add-on.",
  },
  {
    q: "I'm new to the gym — will I feel out of place?",
    a: "Not at all. Our coaches specialise in safe, progressive training for every level. Whether it's your first day or your next performance goal, you'll be guided, not judged.",
  },
  {
    q: "Do you offer short-term passes?",
    a: "Yes — we offer a Day Pass (₹500) and a 1-Week Pass (₹2,000) alongside monthly and long-term memberships.",
  },
  {
    q: "What equipment brands do you train on?",
    a: "Our floors are outfitted with international equipment brands including Tunturi, Impulse, Fitline, Viva Fitness and California Fitness.",
  },
] as const;

export const marqueeWords = [
  "Train",
  "Transform",
  "Transcend",
  "Discipline",
  "Strength",
  "Focus",
  "Recover",
  "Repeat",
] as const;

/**
 * Instagram reels for the "Watch" animated cards (owner-supplied, 2026-12-03).
 * Videos are self-hosted in /videos/reels/{code}.mp4 and play MUTED (no music
 * on site) — Instagram's embed serves mobile browsers a link card instead of a
 * player, so it can't be relied on. Post links still point at Instagram.
 */
export const reelUrls: string[] = [
  "https://www.instagram.com/p/DgSVaPGTbj_/",
  "https://www.instagram.com/p/DgHUmRrzVlT/",
  "https://www.instagram.com/p/DcA20mQTYD2/",
  "https://www.instagram.com/p/DaXmxemsEuO/",
  "https://www.instagram.com/p/DZCPvDRTgsn/",
  "https://www.instagram.com/p/DYqw3y1zVkZ/",
];

/** Parse an Instagram post/reel URL into its embeddable parts. */
export function reelEmbed(url: string): { code: string; embed: string; post: string } | null {
  const m = url.match(/instagram\.com\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!m) return null;
  return {
    code: m[2],
    embed: `https://www.instagram.com/${m[1]}/${m[2]}/embed/`,
    post: `https://www.instagram.com/${m[1]}/${m[2]}/`,
  };
}

/**
 * Google reviews — REAL quotes scraped verbatim from the club's public Google
 * Maps place page on 2026-12-03 (5★ reviews only, as displayed; wording and
 * emojis preserved — the no-fabrication rule forbids edits or invented quotes).
 * Full rating picture on Google: 5.0 average, 84 reviews (83 five-star).
 */
export const googleReviews = [
  {
    name: "Shad Khan",
    meta: "3 reviews · 1 photo",
    text: "Budget friendly gym and give uss more facilities and good experience with infinity team",
    date: "2 months ago",
  },
  {
    name: "Abhishek",
    meta: "2 reviews · 1 photo",
    text: "excellent gym , well maintained machine\nGood trainer behaviour over all experience is best at this gym",
    date: "2 months ago",
  },
  {
    name: "Riyan Habib",
    meta: "1 review · 1 photo",
    // ellipsis is Google's own truncation marker — kept verbatim
    text: "Best gym in town 🔥 …",
    date: "2 weeks ago",
  },
  {
    name: "SAMEEN GAMERZ",
    meta: "2 reviews · 1 photo",
    text: "Infinity fitness club are very budget friendly gym and give us better experience with our workout and all machines are improtes other country",
    date: "2 months ago",
  },
  {
    name: "Chanchal Goyal",
    meta: "4 reviews · 16 photos",
    text: "Best Gym Of our area with best equipments\nTrainers are also very good well environment",
    date: "2 months ago",
  },
] as const;

/** Google's own review topic chips shown on the place page (real counts). */
export const reviewTopics = [
  "clean environment",
  "knowledgeable trainers",
  "friendly staff",
  "zumba instructor",
  "well maintained",
  "excellent equipment",
] as const;
