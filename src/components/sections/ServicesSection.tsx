"use client";

import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
  type LucideIcon,
  Thermometer,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import servicesData from "@/data/services.json";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { smoothScrollTo } from "@/lib/scroll";
import {
  dispatchServiceCategorySelect,
  subscribeServiceItemSelect,
} from "@/lib/service-events";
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

const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  BatteryCharging,
  Zap,
  Disc,
  Wrench,
  Wind,
  Crosshair,
  Cog,
  Thermometer,
  ClipboardCheck,
  Hammer,
};

function getServiceIcon(iconName: string, className = "w-5 h-5") {
  const Icon = SERVICE_ICON_MAP[iconName] ?? Wrench;
  return <Icon className={className} aria-hidden="true" />;
}

function formatServiceCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, "0");
  const all = String(total).padStart(2, "0");
  return `${current} / ${all}`;
}

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

function subscribeDesktopMedia(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getDesktopServerSnapshot(): boolean {
  return true;
}

function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeDesktopMedia,
    getDesktopSnapshot,
    getDesktopServerSnapshot
  );
}

export function ServicesSection() {
  const isDesktop = useIsDesktop();
  const [activeIndex, setActiveIndex] = useState(0);
  const [openItems, setOpenItems] = useState<Record<string, boolean>>(() => ({
    [SERVICES[0]?.id ?? "berkala"]: true,
  }));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTriggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleSelectService = useCallback((category: string) => {
    dispatchServiceCategorySelect(category);
    smoothScrollTo("reservasi");
  }, []);

  const activateTabAt = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }, []);

  const handleToggleMobileItem = useCallback((serviceId: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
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

  useEffect(() => {
    return subscribeServiceItemSelect((serviceId) => {
      const idx = SERVICES.findIndex((service) => service.id === serviceId);
      if (idx === -1) return;

      setActiveIndex(idx);
      setOpenItems((prev) =>
        prev[serviceId] ? prev : { ...prev, [serviceId]: true }
      );

      if (window.matchMedia(DESKTOP_MEDIA_QUERY).matches) {
        tabRefs.current[idx]?.focus({ preventScroll: true });
      } else {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        requestAnimationFrame(() => {
          const trigger = mobileTriggerRefs.current[idx];
          trigger?.focus({ preventScroll: true });
          trigger?.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "center",
          });
        });
      }
    });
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

        <div className="lg:grid lg:grid-cols-12 lg:gap-7 xl:gap-8 lg:items-start">
          {/* Desktop Left Column: Concise Vertical Tab Selector (zero duplicated headings/descriptions/images) */}
          <div className="hidden lg:block lg:col-span-5">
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
                    aria-controls={`service-panel-${service.id}`}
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
                        isActive
                          ? "text-primary translate-x-0.5"
                          : "text-outline"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unified Single DOM: Stacked Height-Locked Panels (lg+) & Collapsible Accordion (< lg) */}
          <div className="flex flex-col gap-2.5 lg:col-span-7 lg:grid lg:gap-0 lg:rounded-2xl lg:bg-white lg:border lg:border-border-medium/80 lg:shadow-[0px_10px_28px_-6px_rgba(30,27,75,0.09)] lg:overflow-hidden">
            {SERVICES.map((service, idx) => {
              const isDesktopActive = idx === activeIndex;
              const isMobileOpen = Boolean(openItems[service.id]);
              const isPanelHidden = isDesktop
                ? !isDesktopActive
                : !isMobileOpen;
              const isAmberAccent = idx % 2 === 1;

              return (
                <div
                  key={service.id}
                  className={`rounded-xl bg-white border shadow-[0px_4px_14px_rgba(30,27,75,0.05)] overflow-hidden transition-colors duration-150 lg:col-start-1 lg:row-start-1 lg:rounded-none lg:bg-transparent lg:border-0 lg:shadow-none lg:flex lg:flex-col lg:transition-[opacity,filter,transform,visibility] lg:duration-200 lg:ease-[var(--ease-out)] ${
                    isMobileOpen ? "border-primary/40" : "border-border-light"
                  } ${
                    isDesktopActive
                      ? "lg:opacity-100 lg:blur-0 lg:translate-y-0 lg:z-10 lg:visible"
                      : "lg:opacity-0 lg:blur-[2px] lg:translate-y-1 lg:z-0 lg:pointer-events-none lg:select-none lg:invisible"
                  }`}
                >
                  {/* Mobile Accordion Header Trigger (hidden on lg+) */}
                  <button
                    ref={(el) => {
                      mobileTriggerRefs.current[idx] = el;
                    }}
                    type="button"
                    id={`service-accordion-${service.id}`}
                    aria-expanded={isMobileOpen}
                    aria-controls={`service-panel-${service.id}`}
                    onClick={() => handleToggleMobileItem(service.id)}
                    className="lg:hidden w-full min-h-[58px] px-4 py-3 flex items-center gap-3 text-left cursor-pointer select-none hover:bg-surface-container-low/60 active:scale-[0.99] transition-[transform,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                  >
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                        isMobileOpen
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
                      className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ease-[var(--ease-out)] ${
                        isMobileOpen ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Single Service Panel (collapsible on < lg, always full height in stacked grid on lg+) */}
                  <div
                    id={`service-panel-${service.id}`}
                    role={isDesktop ? "tabpanel" : "region"}
                    aria-labelledby={
                      isDesktop
                        ? `service-tab-${service.id}`
                        : `service-accordion-${service.id}`
                    }
                    aria-hidden={isPanelHidden || undefined}
                    inert={isPanelHidden}
                    className={`grid transition-[grid-template-rows,visibility] duration-200 ease-[var(--ease-out)] lg:flex-1 lg:grid-rows-[1fr] ${
                      isMobileOpen
                        ? "grid-rows-[1fr] max-lg:visible"
                        : "grid-rows-[0fr] max-lg:invisible"
                    }`}
                  >
                    <div className="overflow-hidden lg:overflow-visible flex flex-col lg:flex-1">
                      <div className="px-4 pb-4 pt-2 border-t border-border-light/80 lg:p-0 lg:border-t-0 lg:flex-1 lg:flex lg:flex-col">
                        {/* Single Cover Photo Header */}
                        <div className="relative w-full h-36 sm:h-44 lg:h-[270px] xl:h-[300px] rounded-lg lg:rounded-none bg-surface-container overflow-hidden mt-1 mb-3 lg:mt-0 lg:mb-0 shrink-0">
                          <FallbackImage
                            src={service.image}
                            alt={`Layanan ${service.title} di ${BUSINESS_INFO.legalName} Malang`}
                            fill
                            sizes="(min-width: 1024px) 58vw, 100vw"
                            className="object-cover"
                          />
                          <div
                            aria-hidden="true"
                            className="hidden lg:block absolute inset-0 bg-gradient-to-t from-secondary/50 via-transparent to-secondary/20 pointer-events-none"
                          />
                          <div
                            aria-hidden="true"
                            className={`absolute bottom-0 inset-x-0 h-[3px] z-10 ${
                              isAmberAccent
                                ? "bg-tertiary-accent"
                                : "bg-primary-container"
                            }`}
                          />
                          <span className="hidden lg:inline-block tabular-nums absolute top-4 right-4 z-20 font-label text-[11px] font-bold tracking-[0.08em] bg-secondary/85 backdrop-blur-sm text-white px-2.5 py-1 rounded border border-white/15">
                            {formatServiceCounter(idx, SERVICES.length)}
                          </span>
                          <div className="hidden lg:flex absolute bottom-4 left-6 z-20 w-11 h-11 rounded-xl bg-primary text-white border-2 border-white shadow-md items-center justify-center">
                            {getServiceIcon(service.icon, "w-5 h-5")}
                          </div>
                        </div>

                        {/* Single Detail Body */}
                        <div className="lg:p-6 xl:p-8 lg:flex-1 flex flex-col lg:justify-between lg:gap-6">
                          <div>
                            <div className="hidden lg:flex flex-wrap items-center gap-2.5 mb-3">
                              <span className="inline-block font-label text-[11px] font-extrabold uppercase tracking-[0.08em] px-2.5 py-1 rounded bg-primary-fixed text-primary">
                                {service.badge}
                              </span>
                              <span className="font-label text-xs font-semibold text-on-surface-variant">
                                Kategori: {service.category}
                              </span>
                            </div>

                            <h3 className="sr-only lg:not-sr-only font-headline text-2xl xl:text-[26px] font-extrabold text-primary leading-tight mb-3">
                              {service.title}
                            </h3>

                            <p className="font-body text-xs sm:text-sm lg:text-[15px] xl:text-base text-on-surface-variant leading-relaxed mb-4 lg:mb-0">
                              {service.description}
                            </p>
                          </div>

                          <div className="lg:pt-5 lg:border-t lg:border-border-light flex items-center lg:justify-between lg:gap-4">
                            <p className="hidden lg:block font-label text-xs font-medium text-on-surface-variant">
                              Estimasi biaya tertulis di awal setelah inspeksi
                              digital.
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectService(service.category)
                              }
                              className="w-full lg:w-auto min-h-[44px] lg:min-h-[48px] px-4 lg:px-6 py-2.5 lg:py-3 rounded-full bg-primary-container hover:bg-primary text-white font-label text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 lg:shadow-sm transition-[transform,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] group/btn cursor-pointer select-none whitespace-nowrap shrink-0"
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
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
