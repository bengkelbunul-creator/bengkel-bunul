"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowRight, MessageSquare, Phone } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { smoothScrollTo } from "@/lib/scroll";
import { motionTokens } from "@/lib/motion";
import { BUSINESS_INFO } from "@/lib/site";
import { TrackedLink } from "@/components/ui/TrackedLink";

const emptySubscribe = () => () => {};

const NAV_ITEMS = [
  { id: "hero", label: "Beranda" },
  { id: "tentang-kami", label: "Tentang Kami" },
  { id: "layanan", label: "Layanan" },
  { id: "portofolio", label: "Portofolio" },
  { id: "testimoni", label: "Testimoni" },
  { id: "lokasi", label: "Lokasi" },
];

const SCROLL_SPY_IDS = [
  "hero",
  "layanan-unggulan",
  "tentang-kami",
  "layanan",
  "portofolio",
  "testimoni",
  "faq",
  "reservasi",
  "lokasi",
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const skipRestoreFocusRef = useRef(false);
  const navScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const rawActiveSection = useScrollSpy(SCROLL_SPY_IDS, "-20% 0px -60% 0px");
  const activeSection =
    rawActiveSection === "layanan-unggulan" ? "layanan" : rawActiveSection;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      if (navScrollTimerRef.current) clearTimeout(navScrollTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Manage Escape key, focus trap, background inertness, and focus restoration when drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const mainEl = document.querySelector("main");
    const footerEl = document.querySelector("footer");
    if (mainEl) mainEl.inert = true;
    if (footerEl) footerEl.inert = true;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const triggerToRestore = menuTriggerRef.current;

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      if (mainEl) mainEl.inert = false;
      if (footerEl) footerEl.inert = false;
      document.body.style.overflow = "unset";

      if (!skipRestoreFocusRef.current) {
        triggerToRestore?.focus();
      }
      skipRestoreFocusRef.current = false;
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    skipRestoreFocusRef.current = true;
    setMobileMenuOpen(false);
    if (navScrollTimerRef.current) clearTimeout(navScrollTimerRef.current);
    navScrollTimerRef.current = setTimeout(() => {
      smoothScrollTo(id);
    }, 100);
  };

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 inset-x-0 z-40 pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color,box-shadow] duration-300 ease-industrial ${
          isScrolled
            ? "bg-surface/92 backdrop-blur-md shadow-sm border-b border-border-light"
            : "bg-transparent border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Logo & Wordmark */}
          <Link
            href="#hero"
            onClick={(e) => smoothScrollTo("hero", e)}
            className="min-w-0 min-h-[44px] flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-accent rounded-lg py-0.5 px-1 cursor-pointer select-none"
            aria-label={`${BUSINESS_INFO.legalName} Beranda`}
          >
            <div
              className={`relative w-10 h-10 shrink-0 rounded-xl bg-white p-1.5 transition-[border-color,box-shadow] duration-200 ${
                isScrolled
                  ? "border border-border-light shadow-xs"
                  : "border border-border-light/60 shadow-md"
              }`}
            >
              <Image
                src="/images/logo-bengkel-bunul.png"
                alt={`Logo ${BUSINESS_INFO.legalName}`}
                fill
                sizes="40px"
                className="object-contain p-0.5 pointer-hover-zoom transition-transform duration-200 ease-industrial"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span
                className={`font-headline font-extrabold text-base sm:text-lg uppercase tracking-tight leading-none truncate transition-colors duration-200 ${
                  isScrolled ? "text-primary-container" : "text-white"
                }`}
              >
                {BUSINESS_INFO.shortName}
              </span>
              <span
                className={`font-label text-[9px] sm:text-[10px] uppercase tracking-widest font-bold mt-1 truncate transition-colors duration-200 ${
                  isScrolled
                    ? "text-on-tertiary-fixed-variant"
                    : "text-tertiary-accent"
                }`}
              >
                Spesialis Servis &amp; Reparasi
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links (visible starting at lg: 1024px) */}
          <nav
            role="navigation"
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center lg:gap-5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => smoothScrollTo(item.id, e)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-1.5 font-label text-sm tracking-[0.01em] border-b-2 transition-[color,border-color] duration-200 cursor-pointer whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary-accent rounded-xs ${
                    isScrolled
                      ? isActive
                        ? "text-primary-container font-bold border-primary-container"
                        : "text-on-surface-variant hover:text-primary-container font-semibold border-transparent hover:border-primary-container/30"
                      : isActive
                        ? "text-white font-bold border-tertiary-accent"
                        : "text-white/85 hover:text-white font-semibold border-transparent hover:border-white/40"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button & Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="#reservasi"
              onClick={(e) => smoothScrollTo("reservasi", e)}
              className="hidden sm:inline-flex items-center justify-center bg-tertiary-accent hover:bg-tertiary-fixed-dim text-secondary font-label text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 rounded-full transition-[transform,background-color,box-shadow] duration-150 ease-industrial active:scale-[0.97] shadow-md hover:shadow-lg group cursor-pointer select-none whitespace-nowrap"
            >
              <span>Reservasi Sekarang</span>
              <ArrowRight
                className="w-4 h-4 ml-1.5 inline-block arrow-nudge shrink-0"
                aria-hidden="true"
              />
            </Link>

            {/* Mobile Hamburger Button (Min 44x44px Touch Target) */}
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden min-w-[44px] min-h-[44px] p-2.5 rounded-lg border transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-accent flex items-center justify-center cursor-pointer select-none ${
                isScrolled
                  ? "text-primary-container hover:bg-surface-container border-border-light"
                  : "text-white hover:bg-white/10 border-white/25"
              }`}
              aria-label={
                mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Teleported to document.body via Portal) */}
      {isMounted &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div className="lg:hidden">
                {/* Full-Screen Backdrop Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className="fixed inset-0 bg-secondary/70 backdrop-blur-sm z-50 cursor-pointer"
                  aria-hidden="true"
                />

                {/* Full-Height Slide-in Sheet Drawer */}
                <motion.div
                  ref={drawerRef}
                  id="mobile-nav-drawer"
                  initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { type: "spring", ...motionTokens.spring.drawer }
                  }
                  className="fixed top-0 right-0 bottom-0 w-[84vw] max-w-sm bg-white z-[60] shadow-2xl px-6 pt-[calc(1.5rem+env(safe-area-inset-top,0px))] pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] flex flex-col justify-between overflow-y-auto overscroll-contain border-l border-border-light"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu Navigasi Mobile"
                >
                  <div>
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between pb-4 border-b border-border-light">
                      <div className="flex items-center gap-2.5">
                        <div className="relative w-7 h-7">
                          <Image
                            src="/images/logo-bengkel-bunul.png"
                            alt={`Logo ${BUSINESS_INFO.legalName}`}
                            fill
                            sizes="28px"
                            className="object-contain"
                          />
                        </div>
                        <span className="font-headline font-bold text-base text-primary-container uppercase">
                          {BUSINESS_INFO.shortName}
                        </span>
                      </div>
                      <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                        }}
                        className="min-w-[44px] min-h-[44px] p-2 rounded-lg text-on-surface-variant hover:text-primary-container hover:bg-surface-container flex items-center justify-center focus-visible:outline-2 focus-visible:outline-primary-container active:scale-[0.97] transition-[transform,background-color,color] duration-150 cursor-pointer select-none"
                        aria-label="Tutup menu"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Mobile Navigation Links */}
                    <nav
                      className="mt-6 flex flex-col space-y-2"
                      aria-label="Navigasi Mobile"
                    >
                      {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNavClick(item.id)}
                            className={`w-full min-h-[48px] px-4 py-3 rounded-lg font-label text-sm flex items-center justify-between transition-[background-color,color,transform] duration-150 active:scale-[0.98] text-left cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-primary-container ${
                              isActive
                                ? "bg-primary-container text-white font-bold"
                                : "text-on-surface hover:bg-surface-container font-medium"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              className="w-4 h-4 opacity-70 shrink-0"
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Drawer Footer Actions */}
                  <div className="pt-6 border-t border-border-light space-y-3">
                    <button
                      type="button"
                      onClick={() => handleNavClick("reservasi")}
                      className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-tertiary-accent hover:bg-tertiary-fixed-dim text-secondary font-label text-sm font-bold py-3.5 px-4 rounded-full shadow-md active:scale-[0.97] transition-[transform,background-color] duration-150 cursor-pointer select-none"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Reservasi Jadwal Servis</span>
                    </button>

                    <TrackedLink
                      href={BUSINESS_INFO.phoneHref}
                      eventName="phone_click"
                      eventLocation="navbar_mobile"
                      className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-surface-container text-on-surface font-label text-sm font-semibold py-3 px-4 rounded-full border border-border-light hover:border-whatsapp-green active:scale-[0.97] transition-[transform,border-color] duration-150 select-none"
                    >
                      <Phone
                        className="w-4 h-4 text-whatsapp-green"
                        aria-hidden="true"
                      />
                      <span>Telepon: {BUSINESS_INFO.phoneDisplay}</span>
                    </TrackedLink>

                    <p className="text-center text-xs text-outline font-body pt-1">
                      {BUSINESS_INFO.openingHoursLabel}
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
