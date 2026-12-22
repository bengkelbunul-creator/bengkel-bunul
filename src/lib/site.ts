const DEFAULT_SITE_URL = "https://bengkelbunul.co.id";
const CANONICAL_HOST = "bengkelbunul.co.id";
const DEFAULT_GMAPS_PLACE_URL = "https://maps.app.goo.gl/QLF9aaYVhBQ5PJUR6";
const DEFAULT_WA_NUMBER = "6285100207777";
const WA_NUMBER_PATTERN = /^62\d{8,13}$/;

export interface SiteEnv {
  NODE_ENV?: string;
  CONTEXT?: string;
  URL?: string;
  DEPLOY_PRIME_URL?: string;
  NEXT_PUBLIC_SITE_URL?: string;
}

function isCanonicalRootUrl(raw: string | undefined): boolean {
  const trimmed = raw?.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "https:" &&
      parsed.host === CANONICAL_HOST &&
      parsed.pathname === "/"
    );
  } catch {
    return false;
  }
}

/**
 * Allows search engine indexing only on canonical Netlify production deployments.
 */
export function isIndexingAllowed(env: SiteEnv = process.env): boolean {
  const isProdEnv = env.CONTEXT
    ? env.CONTEXT === "production"
    : env.NODE_ENV === "production";
  if (!isProdEnv) return false;

  if (!isCanonicalRootUrl(env.NEXT_PUBLIC_SITE_URL)) return false;

  // On Netlify, URL stays *.netlify.app until the custom domain is attached.
  // DEPLOY_PRIME_URL always uses the deploy-specific *.netlify.app subdomain even in production.
  if (env.URL?.trim() && !isCanonicalRootUrl(env.URL)) return false;

  return true;
}

export interface RobotsConfig {
  rules: {
    userAgent: string;
    allow?: string;
    disallow?: string;
  };
  sitemap?: string;
}

/**
 * Generates robots.txt directives, blocking crawlers outside canonical production.
 */
export function getRobotsConfig(env: SiteEnv = process.env): RobotsConfig {
  if (!isIndexingAllowed(env)) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${DEFAULT_SITE_URL}/sitemap.xml`,
  };
}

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
  return resolveEnvUrl(
    process.env.NEXT_PUBLIC_SITE_URL,
    DEFAULT_SITE_URL,
    true
  );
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

/**
 * Normalizes and validates the WhatsApp admin number from env (international 62... format),
 * falling back to DEFAULT_WA_NUMBER when unset or malformed.
 */
export function getWhatsAppNumber(
  rawNumber: string | undefined = process.env.NEXT_PUBLIC_WA_ADMIN_NUMBER
): string {
  const trimmed = rawNumber?.trim();
  if (!trimmed) return DEFAULT_WA_NUMBER;

  const normalized = trimmed.replace(/[\s\-()+]/g, "");
  if (!WA_NUMBER_PATTERN.test(normalized)) {
    return DEFAULT_WA_NUMBER;
  }

  return normalized;
}

/**
 * Builds a verified wa.me URL, optionally pre-filling a UTF-8 encoded message.
 */
export function getWhatsAppUrl(message?: string, rawNumber?: string): string {
  const base = `https://wa.me/${getWhatsAppNumber(rawNumber)}`;
  const trimmedMessage = message?.trim();
  if (!trimmedMessage) return base;
  return `${base}?text=${encodeURIComponent(trimmedMessage)}`;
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
  phoneHref: `tel:+${DEFAULT_WA_NUMBER}`,
  phoneE164: `+${DEFAULT_WA_NUMBER}`,
  whatsappUrl: getWhatsAppUrl(),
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
