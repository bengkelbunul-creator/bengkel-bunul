import {
  AlertCircle,
  FlaskConical,
  Monitor,
  Move,
  SlidersVertical,
  Zap,
} from "lucide-react";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { BUSINESS_INFO } from "@/lib/site";

const FEATURED_SERVICES = [
  {
    title: "Ganti Oli",
    subtitle: "Mesin, Transmisi & Gardan",
    image: "/images/services/berkala.webp",
    alt: `Layanan Ganti Oli Mesin, Transmisi dan Gardan di ${BUSINESS_INFO.legalName}`,
    icon: FlaskConical,
  },
  {
    title: "Engine Tune Up",
    subtitle: "& Carbon Cleaning",
    image: "/images/services/mesin.webp",
    alt: `Layanan Engine Tune Up dan Carbon Cleaning di ${BUSINESS_INFO.legalName}`,
    icon: Zap,
  },
  {
    title: "Engine Scanning",
    subtitle: "(Diagnosa OBD-2)",
    image: "/images/about/about-scanner.webp",
    alt: `Layanan Engine Scanning Diagnosa OBD-2 di ${BUSINESS_INFO.legalName}`,
    icon: Monitor,
  },
  {
    title: "Perawatan",
    subtitle: "& Perbaikan AC Mobil",
    image: "/images/services/ac.webp",
    alt: `Layanan Perawatan dan Perbaikan AC Mobil di ${BUSINESS_INFO.legalName}`,
    icon: Move,
  },
  {
    title: "Cek & Perbaikan Rem",
    subtitle: "(Bubut Disc/Tromol)",
    image: "/images/services/rem.webp",
    alt: `Layanan Cek dan Perbaikan Rem di ${BUSINESS_INFO.legalName}`,
    icon: AlertCircle,
  },
  {
    title: "Perbaikan Transmisi",
    subtitle: "Manual & Matic",
    image: "/images/services/transmisi.webp",
    alt: `Layanan Perbaikan Transmisi Manual dan Matic di ${BUSINESS_INFO.legalName}`,
    icon: SlidersVertical,
  },
] as const;

export function FeaturedServicesSection() {
  return (
    <section
      id="layanan-unggulan"
      aria-labelledby="layanan-unggulan-heading"
      className="w-full bg-surface pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Decorative Amber Lines */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-7 sm:mb-10">
          <span
            aria-hidden="true"
            className="h-0.5 w-8 sm:w-16 bg-tertiary-accent rounded-full shrink-0"
          />
          <h2
            id="layanan-unggulan-heading"
            className="font-headline text-xl sm:text-3xl font-extrabold text-secondary text-center"
          >
            Layanan Unggulan Kami
          </h2>
          <span
            aria-hidden="true"
            className="h-0.5 w-8 sm:w-16 bg-tertiary-accent rounded-full shrink-0"
          />
        </div>

        {/* 6 Featured Service Cards Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
          {FEATURED_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-border-light bg-surface-container-lowest shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(29,21,131,0.14)]"
              >
                <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-surface-container">
                  <FallbackImage
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 17vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative flex flex-1 flex-col items-center px-2.5 sm:px-3 pt-6 sm:pt-7 pb-4 sm:pb-5 text-center">
                  <div className="absolute -top-5 sm:-top-6 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-4 border-surface-container-lowest bg-tertiary-accent text-white shadow-md">
                    <Icon
                      className="h-4 w-4 sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-headline text-[13px] sm:text-sm font-bold text-secondary leading-snug">
                    <span className="block">{service.title}</span>{" "}
                    <span className="mt-1 block font-body text-[11px] sm:text-xs font-normal text-on-surface-variant leading-snug">
                      {service.subtitle}
                    </span>
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
