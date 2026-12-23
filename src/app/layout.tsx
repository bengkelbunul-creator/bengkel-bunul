import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, Public_Sans } from "next/font/google";
import Script from "next/script";
import servicesData from "@/data/services.json";
import videosData from "@/data/videos.json";
import { getGaMeasurementId } from "@/lib/analytics";
import { buildSiteJsonLdGraph } from "@/lib/json-ld";
import {
  BUSINESS_INFO,
  getGoogleMapsPlaceUrl,
  getSiteUrl,
  isIndexingAllowed,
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
const allowIndexing = isIndexingAllowed();
const gaMeasurementId = getGaMeasurementId();
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

const siteTitle = "Servis & Reparasi Mobil Malang | Bengkel Mobil Bunul";
const siteDescription =
  "Bengkel mobil terpercaya di Kota Malang dengan teknisi terlatih, scanner OBD-2, dan garansi 1.000 KM / 30 Hari. Reservasi cepat via WhatsApp.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fb" },
    { media: "(prefers-color-scheme: dark)", color: "#1E1B4B" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: BUSINESS_INFO.legalName }],
  alternates: {
    canonical: "/",
  },
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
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
  },
};

const jsonLd = buildSiteJsonLdGraph({
  siteUrl,
  googleMapsPlaceUrl,
  services: servicesData,
  videos: videosData,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable} ${publicSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased font-body bg-background text-on-surface">
        {children}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaMeasurementId)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
