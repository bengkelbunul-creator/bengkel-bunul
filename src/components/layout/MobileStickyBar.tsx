"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, MessageSquare } from "lucide-react";
import { smoothScrollTo } from "@/lib/scroll";
import { BUSINESS_INFO } from "@/lib/site";
import { TrackedLink } from "@/components/ui/TrackedLink";

/**
 * Compact mobile-only sticky action bar (< 640px).
 * Appears after Hero leaves the viewport and hides automatically when
 * ReservationSection or Footer is visible so conversion stays effortless without obstructing forms/footer.
 */
export function MobileStickyBar() {
  const [heroPassed, setHeroPassed] = useState(false);
  const [hideOnTarget, setHideOnTarget] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    const reservationEl = document.getElementById("reservasi");
    const footerEl = document.getElementById("site-footer");

    if (!heroEl) return;

    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setHeroPassed(
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        );
      },
      { threshold: 0.08 }
    );
    heroObserver.observe(heroEl);

    const visibleTargets = new Set<string>();
    const hideObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target.id);
          } else {
            visibleTargets.delete(entry.target.id);
          }
        }
        setHideOnTarget(visibleTargets.size > 0);
      },
      { threshold: 0.05 }
    );

    if (reservationEl) hideObserver.observe(reservationEl);
    if (footerEl) hideObserver.observe(footerEl);

    return () => {
      heroObserver.disconnect();
      hideObserver.disconnect();
    };
  }, []);

  const isVisible = heroPassed && !hideOnTarget;

  return (
    <div
      aria-hidden={!isVisible}
      className={`sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-border-light shadow-[0_-8px_24px_-6px_rgba(30,27,75,0.12)] px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] transition-[transform,opacity] duration-200 ease-[var(--ease-out)] ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <TrackedLink
          href={BUSINESS_INFO.whatsappUrl}
          eventName="whatsapp_click"
          eventLocation="sticky_mobile"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          className="min-h-[44px] px-4 py-2.5 rounded-full bg-whatsapp-green-dark hover:bg-whatsapp-green-deep text-white font-label text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 active:scale-[0.97] transition-[transform,background-color] duration-150 select-none shadow-xs"
        >
          <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Chat WA</span>
        </TrackedLink>

        <button
          type="button"
          tabIndex={isVisible ? 0 : -1}
          onClick={() => smoothScrollTo("reservasi")}
          className="flex-1 min-h-[44px] px-4 py-2.5 rounded-full bg-tertiary-accent hover:bg-tertiary-fixed-dim text-secondary font-label text-xs font-bold inline-flex items-center justify-center gap-1.5 active:scale-[0.97] transition-[transform,background-color] duration-150 select-none shadow-sm cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Reservasi Servis</span>
        </button>
      </div>
    </div>
  );
}
