import { BUSINESS_INFO, OFFICIAL_SOCIAL_LINKS } from "./site.ts";
import { parseVideoEmbed } from "./video-embed.ts";

export interface JsonLdServiceItem {
  title: string;
  description: string;
  category: string;
}

export interface JsonLdVideoItem {
  id: string;
  title: string;
  description: string;
  platformUrl: string;
  thumbnail?: string;
  uploadDate?: string;
}

export interface BuildSiteJsonLdGraphParams {
  siteUrl: string;
  googleMapsPlaceUrl: string;
  services: readonly JsonLdServiceItem[];
  videos: readonly JsonLdVideoItem[];
}

/**
 * Builds the canonical Schema.org JSON-LD @graph for Bengkel Mobil Bunul.
 * Only verified VideoObject items with an explicit uploadDate are emitted;
 * FAQPage, AggregateRating, Review, HowTo, and SearchAction are intentionally excluded.
 */
export function buildSiteJsonLdGraph({
  siteUrl,
  googleMapsPlaceUrl,
  services,
  videos,
}: BuildSiteJsonLdGraphParams) {
  const autoRepairId = `${siteUrl}/#autorepair`;
  const webSiteId = `${siteUrl}/#website`;

  const autoRepairNode = {
    "@type": "AutoRepair",
    "@id": autoRepairId,
    name: BUSINESS_INFO.legalName,
    description:
      "Bengkel spesialis perbaikan dan servis mobil di Kota Malang dengan teknisi terlatih, scanner OBD-2, dan garansi 1.000 KM / 30 Hari.",
    foundingDate: "2016",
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
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_INFO.marketingPhoneE164,
        contactType: "marketing",
        areaServed: "ID",
        availableLanguage: "id",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Katalog Layanan Spesialis",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          serviceType: service.category,
          provider: { "@id": autoRepairId },
        },
      })),
    },
  };

  const webSiteNode = {
    "@type": "WebSite",
    "@id": webSiteId,
    url: siteUrl,
    name: BUSINESS_INFO.legalName,
    inLanguage: "id-ID",
    publisher: { "@id": autoRepairId },
  };

  const videoObjectNodes = videos.flatMap((video) => {
    const uploadDate = video.uploadDate?.trim();
    if (!uploadDate) return [];

    const parsed = parseVideoEmbed(video.platformUrl);
    const embedUrl =
      parsed.platform === "youtube" && parsed.videoId
        ? `https://www.youtube.com/embed/${parsed.videoId}`
        : undefined;

    return [
      {
        "@type": "VideoObject",
        "@id": `${siteUrl}/#video-${video.id}`,
        name: video.title,
        description: video.description,
        thumbnailUrl: video.thumbnail,
        uploadDate,
        contentUrl: video.platformUrl,
        ...(embedUrl ? { embedUrl } : {}),
        publisher: { "@id": autoRepairId },
      },
    ];
  });

  return {
    "@context": "https://schema.org",
    "@graph": [autoRepairNode, webSiteNode, ...videoObjectNodes],
  };
}
