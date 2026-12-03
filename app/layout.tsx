import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Premium Gym in Tapukara, Rajasthan`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "gym in Tapukara",
    "fitness club Tapukara",
    "Infinity Fitness Club",
    "gym Alwar Bypass Road",
    "personal training Tapukara",
    "Zumba classes Tapukara",
    "steam bath cold plunge gym Rajasthan",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Strong Body. Strong Mind.`,
    description: site.description,
    images: [{ url: "/images/gallery/gym-01-hero.webp", width: 2560, height: 1707, alt: "Infinity Fitness Club training floor" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Strong Body. Strong Mind.`,
    description: site.description,
    images: ["/images/gallery/gym-01-hero.webp"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/images/brand/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/images/brand/apple-icon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0908",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "@id": `${site.url}/#gym`,
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/brand/logo-gold.png`,
  image: `${site.url}/images/gallery/gym-01-hero.webp`,
  telephone: site.phoneRaw,
  email: site.email,
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapShare,
  sameAs: [site.instagram, site.facebook],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Strength training floor", value: true },
    { "@type": "LocationFeatureSpecification", name: "Cardio zone", value: true },
    { "@type": "LocationFeatureSpecification", name: "Group fitness studio", value: true },
    { "@type": "LocationFeatureSpecification", name: "Steam bath", value: true },
    { "@type": "LocationFeatureSpecification", name: "Cold plunge", value: true },
  ],
  priceRange: "₹500–₹20000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
