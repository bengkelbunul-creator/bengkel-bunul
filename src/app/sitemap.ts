import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-01T00:00:00+07:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
