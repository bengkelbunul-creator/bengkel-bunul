import type { MetadataRoute } from "next";
import { getRobotsConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return getRobotsConfig();
}
