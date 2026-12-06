"use client";

import { type KeyboardEvent, useCallback, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Cog,
  Crosshair,
  Disc,
  Hammer,
  Thermometer,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import servicesData from "@/data/services.json";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { smoothScrollTo } from "@/lib/scroll";
import { BUSINESS_INFO } from "@/lib/site";

interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  icon: string;
  category: string;
  image: string;
  description: string;
}

const SERVICES = servicesData as ServiceItem[];

function getServiceIcon(iconName: string, className = "w-5 h-5") {
  switch (iconName) {
    case "BatteryCharging":
      return <BatteryCharging className={className} aria-hidden="true" />;
    case "Zap":
      return <Zap className={className} aria-hidden="true" />;
    case "Disc":
      return <Disc className={className} aria-hidden="true" />;
    case "Wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "Wind":
      return <Wind className={className} aria-hidden="true" />;
    case "Crosshair":
      return <Crosshair className={className} aria-hidden="true" />;
    case "Cog":
      return <Cog className={className} aria-hidden="true" />;
    case "Thermometer":
      return <Thermometer className={className} aria-hidden="true" />;
    case "ClipboardCheck":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "Hammer":
      return <Hammer className={className} aria-hidden="true" />;
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}

function formatServiceCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, "0");
  const all = String(total).padStart(2, "0");
  return `${current} / ${all}`;
}

interface DesktopServiceInspectorProps {
  onSelectService: (category: string) => void;
}

function DesktopServiceInspector({
  onSelectService,
}: DesktopServiceInspectorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activateTabAt = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }, []);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const total = SERVICES.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      activateTabAt(nextIndex);
    }
  };

  return (
    <div className="hidden lg:grid lg:grid-cols-12 lg:gap-7 xl:gap-8 lg:items-start">
      {/* Left: Compact 9-Item Service Index with fixed spacing (zero Y-shift) */}
      <div className="lg:col-span-5">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Pilih layanan spesialis bengkel"
          className="rounded-2xl bg-white border border-border-light p-2 shadow-[0px_8px_24px_-6px_rgba(30,27,75,0.06)] flex flex-col gap-1.5"
        >
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={service.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`service-tab-${service.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`w-full min-h-[58px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-left border-l-[3px] transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.985] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                  isActive
                    ? "bg-primary-fixed/45 border-l-primary text-primary shadow-[inset_0_0_0_1px_rgba(29,21,131,0.12)]"
                    : "bg-transparent border-l-transparent text-on-surface hover:bg-surface-container-low/80"
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                    isActive
                      ? "bg-primary-container text-white shadow-xs"
                      : "bg-primary-fixed/75 text-primary"
                  }`}
                >
                  {getServiceIcon(service.icon, "w-4 h-4")}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-headline text-sm xl:text-[15px] font-bold text-primary leading-snug truncate">
                    {service.title}
                  </span>
                  <span className="block font-label text-[10px] font-bold uppercase tracking-[0.07em] text-on-surface-variant truncate mt-0.5">
                    {service.badge}
                  </span>
                </span>

                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-transform duration-150 ease-[var(--ease-out)] ${
                    isActive ? "text-primary translate-x-0.5" : "text-outline"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Single stacked grid cell locks height to tallest service across all tabs */}
      <div className="lg:col-span-7 grid rounded-2xl bg-white border border-border-medium/80 shadow-[0px_10px_28px_-6px_rgba(30,27,75,0.09)] overflow-hidden">
        {SERVICES.map((service, idx) => {
          const isActive = idx === activeIndex;
          const isAmberAccent = idx % 2 === 1;

          return (
            <div
              key={service.id}
              role="tabpanel"
              id={`service-panel-${service.id}`}
              aria-labelledby={`service-tab-${service.id}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`col-start-1 row-start-1 flex flex-col transition-[opacity,filter,transform] duration-200 ease-[var(--ease-out)] ${
                isActive
                  ? "opacity-100 blur-0 translate-y-0 z-10"
                  : "opacity-0 blur-[2px] translate-y-1 z-0 pointer-events-none select-none"
              }`}
            >
              {/* Fixed-height Cover Photo Header */}
              <div className="relative w-full h-[270px] xl:h-[300px] bg-surface-container overflow-hidden shrink-0">
                <FallbackImage
                  src={service.image}
                  alt={`Layanan ${service.title} di ${BUSINESS_INFO.legalName} Malang`}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-secondary/50 via-transparent to-secondary/20 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 inset-x-0 h-[3px] z-10 ${
                    isAmberAccent
                      ? "bg-tertiary-accent"
                      : "bg-primary-container"
                  }`}
                />
                <span className="tabular-nums absolute top-4 right-4 z-20 font-label text-[11px] font-bold tracking-[0.08em] bg-secondary/85 backdrop-blur-sm text-white px-2.5 py-1 rounded border border-white/15">
                  {formatServiceCounter(idx, SERVICES.length)}
                </span>
                <div className="absolute bottom-4 left-6 z-20 w-11 h-11 rounded-xl bg-primary text-white border-2 border-white shadow-md flex items-center justify-center">
                  {getServiceIcon(service.icon, "w-5 h-5")}
                </div>
              </div>

              {/* Detail Body pinned to identical bottom CTA baseline */}
              <div className="p-6 xl:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="inline-block font-label text-[11px] font-extrabold uppercase tracking-[0.08em] px-2.5 py-1 rounded bg-primary-fixed text-primary">
                      {service.badge}
                    </span>
                    <span className="font-label text-xs font-semibold text-on-surface-variant">
                      Kategori: {service.category}
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl xl:text-[26px] font-extrabold text-primary leading-tight mb-3">
                    {service.title}
                  </h3>

                  <p className="font-body text-[15px] xl:text-base text-on-surface-variant leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-border-light flex items-center justify-between gap-4">
                  <p className="font-label text-xs font-medium text-on-surface-variant">
                    Estimasi biaya tertulis di awal setelah inspeksi digital.
                  </p>
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onSelectService(service.category)}
                    className="min-h-[48px] px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-white font-label text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-[transform,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] group/btn cursor-pointer select-none whitespace-nowrap shrink-0"
                  >
                    <span>Konsultasi Layanan Ini</span>
                    <ArrowRight
                      className="w-4 h-4 arrow-nudge shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface MobileServiceAccordionProps {
  onSelectService: (category: string) => void;
}

function MobileServiceAccordion({
  onSelectService,
}: MobileServiceAccordionProps) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>(() => ({
    [SERVICES[0]?.id ?? "berkala"]: true,
  }));

  return (
    <div className="lg:hidden service-accordion space-y-2.5">
      {SERVICES.map((service, idx) => {
        const isOpen = Boolean(openItems[service.id]);
        const isAmberAccent = idx % 2 === 1;

        return (
          <details
            key={service.id}
            open={isOpen}
            onToggle={(e) => {
              const nextOpen = e.currentTarget.open;
              setOpenItems((prev) =>
                Boolean(prev[service.id]) === nextOpen
                  ? prev
                  : { ...prev, [service.id]: nextOpen }
              );
            }}
            className="rounded-xl bg-white border border-border-light shadow-[0px_4px_14px_rgba(30,27,75,0.05)] overflow-hidden transition-colors duration-150 open:border-primary/40"
          >
            <summary className="service-summary min-h-[58px] px-4 py-3 flex items-center gap-3 cursor-pointer select-none hover:bg-surface-container-low/60 active:scale-[0.99] transition-[transform,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
              <span
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                  isOpen
                    ? "bg-primary-container text-white"
                    : "bg-primary-fixed/80 text-primary"
                }`}
              >
                {getServiceIcon(service.icon, "w-4 h-4")}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-headline text-sm sm:text-base font-bold text-primary leading-snug">
                  {service.title}
                </span>
                <span className="block font-label text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.07em] text-on-surface-variant mt-0.5">
                  {service.badge}
                </span>
              </span>

              <ChevronDown
                className="service-chevron w-4 h-4 text-primary shrink-0"
                aria-hidden="true"
              />
            </summary>

            <div className="px-4 pb-4 pt-2 border-t border-border-light/80">
              <h3 className="sr-only">{service.title}</h3>

              <div className="relative w-full h-36 sm:h-44 rounded-lg overflow-hidden bg-surface-container mt-1 mb-3">
                <FallbackImage
                  src={service.image}
                  alt={`Layanan ${service.title} di ${BUSINESS_INFO.legalName} Malang`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className={`absolute bottom-0 inset-x-0 h-[3px] z-10 ${
                    isAmberAccent
                      ? "bg-tertiary-accent"
                      : "bg-primary-container"
                  }`}
                />
              </div>

              <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4">
                {service.description}
              </p>

              <button
                type="button"
                onClick={() => onSelectService(service.category)}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-primary-container hover:bg-primary text-white font-label text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] group/btn cursor-pointer select-none"
              >
                <span>Konsultasi Layanan Ini</span>
                <ArrowRight
                  className="w-4 h-4 arrow-nudge shrink-0"
                  aria-hidden="true"
                />
              </button>
            </div>
          </details>
        );
      })}
    </div>
  );
}

export function ServicesSection() {
  const handleSelectService = useCallback((category: string) => {
    window.dispatchEvent(
      new CustomEvent("select-service-category", {
        detail: { category },
      })
    );
    smoothScrollTo("reservasi");
  }, []);

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="w-full py-14 sm:py-20 bg-surface-container-low"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="font-label text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed px-3.5 py-1.5 rounded tracking-widest uppercase mb-3">
            KATALOG RESMI SPESIALIS
          </span>
          <h2
            id="layanan-heading"
            className="font-headline text-2xl sm:text-3xl md:text-4xl text-primary font-extrabold tracking-tight"
          >
            Katalog Layanan Spesialis
          </h2>
          <p className="font-body text-sm sm:text-base text-on-surface-variant mt-2.5 max-w-xl leading-relaxed">
            Penanganan presisi standar pabrikan dengan estimasi biaya tertulis
            di awal setelah inspeksi digital oleh teknisi terlatih.
          </p>
        </ScrollReveal>

        <DesktopServiceInspector onSelectService={handleSelectService} />
        <MobileServiceAccordion onSelectService={handleSelectService} />
      </div>
    </section>
  );
}
