const DEFAULT_SITE_URL = "https://bengkelbunul.co.id";
const DEFAULT_GMAPS_PLACE_URL = "https://maps.app.goo.gl/QLF9aaYVhBQ5PJUR6";

function resolveEnvUrl(
  raw: string | undefined,
  fallback: string,
  stripTrailingSlash = false
): string {
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return stripTrailingSlash ? trimmed.replace(/\/+$/, "") : trimmed;
    }
  } catch {
    // Fall back to the default URL if env value is malformed.
  }

  return fallback;
}

/**
 * Returns the validated canonical production base URL without trailing slash.
 */
export function getSiteUrl(): string {
  return resolveEnvUrl(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL, true);
}

/**
 * Returns the canonical hostname (e.g. "bengkelbunul.co.id").
 */
export function getSiteHost(): string {
  return new URL(getSiteUrl()).host;
}

/**
 * Returns the verified Google Business Profile Place URL.
 */
export function getGoogleMapsPlaceUrl(): string {
  return resolveEnvUrl(
    process.env.NEXT_PUBLIC_GMAPS_PLACE_URL,
    DEFAULT_GMAPS_PLACE_URL
  );
}

export const BUSINESS_INFO = {
  legalName: "Bengkel Mobil Bunul",
  shortName: "Bengkel Bunul",
  streetAddress: "Jl. Warinoi III, Bunulrejo, Kec. Blimbing",
  addressLocality: "Kota Malang",
  addressRegion: "Jawa Timur",
  postalCode: "65126",
  addressCountry: "ID",
  fullAddress:
    "Jl. Warinoi III, Bunulrejo, Kec. Blimbing, Kota Malang, Jawa Timur 65126",
  phoneDisplay: "0851-0020-7777",
  phoneHref: "tel:+6285100207777",
  phoneE164: "+6285100207777",
  whatsappUrl: "https://wa.me/6285100207777",
  openingHoursLabel: "Setiap Hari: 08:00 - 17:00 WIB",
  coordinates: {
    latitude: -7.9623831,
    longitude: 112.6372074,
  },
} as const;

export type SocialPlatform = "tiktok" | "instagram" | "youtube";

export interface SocialLink {
  id: SocialPlatform;
  name: string;
  handle: string;
  url: string;
}

/**
 * Verified official social media channels shared between Footer and JSON-LD metadata.
 */
export const OFFICIAL_SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@bengkelmobilbunul",
    url: "https://www.tiktok.com/@bengkelmobilbunul",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@bengkelmobilbunul",
    url: "https://www.instagram.com/bengkelmobilbunul",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@bengkelbunul",
    url: "https://www.youtube.com/@bengkelbunul",
  },
];
