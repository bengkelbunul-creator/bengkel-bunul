import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Public_Sans } from "next/font/google";
import {
  BUSINESS_INFO,
  getGoogleMapsPlaceUrl,
  getSiteUrl,
  OFFICIAL_SOCIAL_LINKS,
} from "@/lib/site";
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
const googleMapsPlaceUrl = getGoogleMapsPlaceUrl();
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

const siteTitle = "Servis & Reparasi Mobil Malang | Bengkel Mobil Bunul";
const siteDescription =
  "Bengkel mobil terpercaya di Kota Malang dengan mekanik tersertifikasi, scanner OBD-2, dan garansi 1.000 KM / 30 Hari. Reservasi cepat via WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: BUSINESS_INFO.legalName }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: BUSINESS_INFO.legalName,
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
  "@id": `${siteUrl}/#autorepair`,
  name: BUSINESS_INFO.legalName,
  description:
    "Bengkel spesialis perbaikan dan servis mobil di Kota Malang dengan mekanik tersertifikasi, scanner OBD-2, dan garansi 1.000 KM / 30 Hari.",
  image: `${siteUrl}/images/hero/hero-workshop.webp`,
  logo: `${siteUrl}/images/logo-bengkel-bunul.png`,
  telephone: BUSINESS_INFO.phoneE164,
  url: siteUrl,
  hasMap: googleMapsPlaceUrl,
  areaServed: [
    {
      "@type": "City",
      name: "Kota Malang",
    },
    {
      "@type": "AdministrativeArea",
      name: "Malang Raya",
    },
  ],
  sameAs: [
    googleMapsPlaceUrl,
    ...OFFICIAL_SOCIAL_LINKS.map((social) => social.url),
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_INFO.streetAddress,
    addressLocality: BUSINESS_INFO.addressLocality,
    addressRegion: BUSINESS_INFO.addressRegion,
    postalCode: BUSINESS_INFO.postalCode,
    addressCountry: BUSINESS_INFO.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS_INFO.coordinates.latitude,
    longitude: BUSINESS_INFO.coordinates.longitude,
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
