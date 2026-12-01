const DEFAULT_SITE_URL = "https://bengkelbunul.co.id";

/**
 * Returns the validated canonical production base URL without trailing slash.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return raw.replace(/\/+$/, "");
    }
  } catch {
    // Fall back to the canonical production URL if env value is malformed.
  }

  return DEFAULT_SITE_URL;
}

/**
 * Returns the canonical hostname (e.g. "bengkelbunul.co.id").
 */
export function getSiteHost(): string {
  return new URL(getSiteUrl()).host;
}
