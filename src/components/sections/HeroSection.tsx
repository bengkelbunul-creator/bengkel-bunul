"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Settings,
  ShieldCheck,
  Star,
} from "lucide-react";
import { smoothScrollTo } from "@/lib/scroll";
import { BUSINESS_INFO } from "@/lib/site";
import { TrackedLink } from "@/components/ui/TrackedLink";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.656 2.047 1.141 1.016 2.094 1.328 2.406 1.484.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.25.688-.156.281.094 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

const VALUE_PILLARS = [
  {
    icon: ShieldCheck,
    line1: "Teknisi",
    line2: "Berpengalaman & Terlatih",
  },
  {
    icon: Settings,
    line1: "Peralatan",
    line2: "Modern & Lengkap",
  },
  {
    icon: ClipboardCheck,
    line1: "Proses Rapi &",
    line2: "Transparan",
  },
  {
    icon: CheckCircle2,
    line1: "Garansi",
    line2: "Pekerjaan",
  },
] as const;

export function HeroSection() {
  const [heroImgSrc, setHeroImgSrc] = useState(
    "/images/hero/hero-workshop.webp"
  );
  const [hasError, setHasError] = useState(false);

  return (
    <section id="hero" className="relative w-full bg-surface">
      {/* Upper Diagonal Indigo Hero with Full-Bleed Mobile & Masked Desktop Photo */}
      <div
        className="bg-secondary hero-bg-gradient relative overflow-hidden pt-16"
        style={{
          background:
            "linear-gradient(135deg, #1e1b4b 0%, #1d1583 55%, #353299 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[58%] overflow-hidden">
          <Image
            src={heroImgSrc}
            alt={`Teknisi terlatih memeriksa kendaraan di workshop ${BUSINESS_INFO.legalName}`}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 58vw"
            className={`hero-image-mask h-full w-full object-cover object-[32%_40%] sm:object-[38%_42%] lg:object-center lg:opacity-95 ${
              hasError ? "p-12 object-contain bg-secondary opacity-30" : ""
            }`}
            onError={() => {
              setHasError(true);
              setHeroImgSrc("/images/logo-bengkel-bunul.png");
            }}
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(30,27,75,0.82) 0%, rgba(30,27,75,0.48) 28%, rgba(29,21,131,0.80) 58%, rgba(30,27,75,0.96) 88%, #1E1B4B 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-14 lg:pb-28">
          <div className="relative z-10 max-w-xl">
            {/* Location & Operational Hours Badge */}
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-label text-xs font-bold text-tertiary-fixed backdrop-blur-xs">
              <MapPin
                className="h-3.5 w-3.5 text-tertiary-accent shrink-0"
                aria-hidden="true"
              />
              <span>{BUSINESS_INFO.addressLocality}</span>
              <span className="text-white/40" aria-hidden="true">
                &bull;
              </span>
              <span className="text-white">
                {BUSINESS_INFO.openingHoursLabel}
              </span>
            </div>

            {/* Hero Display Headline */}
            <h1 className="font-headline text-[34px] min-[390px]:text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] leading-[1.15]">
              Servis Hemat,
              <br />
              <span className="mt-2 inline-block rounded-lg bg-tertiary-accent px-3.5 py-1 sm:px-4 text-secondary shadow-lg shadow-tertiary-accent/20">
                Mobil Sehat.
              </span>
            </h1>

            {/* Value Proposition Subtitle */}
            <p className="mt-5 font-body text-[15px] text-slate-200 sm:text-lg leading-relaxed max-w-lg text-pretty">
              Perawatan dan perbaikan mobil oleh 13 teknisi terlatih dengan
              scanner diagnostik OBD-2 di{" "}
              <strong className="font-semibold text-white">
                {BUSINESS_INFO.legalName}
              </strong>
              . Estimasi biaya tertulis di awal sebelum pengerjaan.
            </p>

            {/* Dual CTAs (stacked full-width on < sm, inline row on sm+) */}
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <Link
                href="#reservasi"
                onClick={(e) => smoothScrollTo("reservasi", e)}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-tertiary-accent hover:bg-tertiary-fixed-dim px-6 py-3.5 font-label text-sm sm:text-base font-bold text-secondary shadow-xl shadow-tertiary-accent/25 transition-[transform,background-color,box-shadow] duration-150 ease-industrial active:scale-[0.97] whitespace-nowrap group"
              >
                <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Reservasi Jadwal Servis</span>
                <span aria-hidden="true" className="arrow-nudge inline-block">
                  &rarr;
                </span>
              </Link>

              <TrackedLink
                href={BUSINESS_INFO.phoneHref}
                eventName="phone_click"
                eventLocation="hero"
                aria-label={`Telepon ${BUSINESS_INFO.legalName} di ${BUSINESS_INFO.phoneDisplay}`}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/75 bg-secondary/45 hover:bg-white/15 px-5 py-3.5 font-label text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-[transform,background-color] duration-150 active:scale-[0.97] whitespace-nowrap"
              >
                <WhatsAppGlyph className="h-4 w-4 fill-current text-tertiary-accent shrink-0" />
                <span className="tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </TrackedLink>
            </div>

            {/* Compact Google Rating & Warranty Telemetry Pill */}
            <Link
              href="#testimoni"
              onClick={(e) => smoothScrollTo("testimoni", e)}
              className="mt-6 inline-flex flex-wrap items-center gap-2.5 sm:gap-3 rounded-xl border border-white/15 bg-secondary/70 px-3.5 sm:px-4 py-2 text-xs text-white/90 backdrop-blur-sm hover:border-tertiary-accent/60 transition-colors"
            >
              <span className="inline-flex items-center gap-1 font-headline font-extrabold text-white tabular-nums">
                <Star
                  className="h-3.5 w-3.5 fill-tertiary-accent text-tertiary-accent"
                  aria-hidden="true"
                />
                4.9/5
              </span>
              <span className="text-white/40" aria-hidden="true">
                |
              </span>
              <span>500+ Ulasan Google</span>
              <span
                className="hidden sm:inline text-white/40"
                aria-hidden="true"
              >
                |
              </span>
              <span className="basis-full sm:basis-auto">
                Garansi 30 Hari / 1.000 KM
              </span>
            </Link>
          </div>
        </div>

        {/* Subtle Bottom Curve Divider */}
        <div className="h-8 sm:h-10 w-full bg-surface rounded-t-[2rem] sm:rounded-t-[2.5rem] relative z-10" />
      </div>

      {/* Floating Value Propositions Bar */}
      <div className="relative z-20 mx-auto -mt-12 sm:-mt-16 max-w-6xl px-4 sm:px-6 lg:px-8 pb-4">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 rounded-2xl border border-border-light bg-surface-container-lowest p-3.5 sm:p-5 shadow-xl shadow-secondary/10 lg:grid-cols-4 lg:rounded-full lg:px-8 lg:py-4">
          {VALUE_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            const hasBorderRight = idx < VALUE_PILLARS.length - 1;
            return (
              <div
                key={item.line1}
                className={`flex items-center gap-2.5 sm:gap-3 ${
                  hasBorderRight
                    ? "lg:border-r lg:border-border-light lg:pr-4"
                    : ""
                }`}
              >
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-primary-container/10 text-primary-container">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <span className="font-label text-[11px] min-[390px]:text-xs sm:text-sm font-semibold text-secondary leading-snug">
                  {item.line1}
                  <br />
                  {item.line2}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
