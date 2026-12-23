import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS_INFO.legalName,
    short_name: BUSINESS_INFO.shortName,
    description:
      "Bengkel mobil terpercaya di Kota Malang dengan teknisi terlatih, scanner OBD-2, dan garansi 1.000 KM / 30 Hari.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f9fb",
    theme_color: "#1E1B4B",
    lang: "id",
    icons: [
      {
        src: "/images/logo-bengkel-bunul.png",
        sizes: "360x360",
        type: "image/png",
      },
    ],
  };
}
