import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Public_Sans } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-public-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

const siteTitle =
  "Bengkel Mobil Bunul: Spesialis Servis & Reparasi Mobil Terpercaya";
const siteDescription =
  "Bengkel mobil terpercaya di Kota Malang dengan mekanik tersertifikasi, scanner OBD-2, dan garansi 1.000 KM / 30 Hari. Reservasi cepat via WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "bengkel mobil malang",
    "bengkel mobil bunul",
    "servis mobil malang",
    "tune up mobil malang",
    "overhaul mesin malang",
    "bengkel spesialis ac mobil",
    "spooring balancing malang",
    "bengkel mobil bunulrejo",
  ],
  authors: [{ name: "Bengkel Mobil Bunul" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Bengkel Mobil Bunul",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  verification: googleVerification ? { google: googleVerification } : undefined,
  icons: {
    icon: "/images/logo-bengkel-bunul.png",
    apple: "/images/logo-bengkel-bunul.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Bengkel Mobil Bunul",
  description:
    "Bengkel spesialis perbaikan dan servis mobil di Kota Malang dengan mekanik tersertifikasi, scanner OBD-2, dan garansi 1.000 KM / 30 Hari.",
  image: `${siteUrl}/images/hero/hero-workshop.webp`,
  logo: `${siteUrl}/images/logo-bengkel-bunul.png`,
  telephone: "+6285100207777",
  url: siteUrl,
  sameAs: [
    "https://maps.google.com/?q=Bengkel+Mobil+Bunul+Malang",
    "https://www.tiktok.com/@bengkelmobilbunul",
    "https://www.instagram.com/bengkelmobilbunul",
    "https://www.youtube.com/@bengkelbunul",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Warinoi III, Bunulrejo",
    addressLocality: "Kec. Blimbing, Kota Malang",
    addressRegion: "Jawa Timur",
    postalCode: "65126",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -7.9623831,
    longitude: 112.6372074,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "565",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable} ${publicSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased font-body bg-background text-on-surface">
        {children}
      </body>
    </html>
  );
}
