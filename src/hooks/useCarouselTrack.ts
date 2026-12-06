"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseCarouselTrackOptions {
  totalSlides: number;
  shouldReduceMotion: boolean | null;
  formatAnnouncement: (index: number, total: number) => string;
}

/**
 * Shared horizontal snap-carousel state and scroll synchronization for
 * PortfolioSection and TestimonialsSection.
 */
export function useCarouselTrack({
  totalSlides,
  shouldReduceMotion,
  formatAnnouncement,
}: UseCarouselTrackOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const settledIndexRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formatAnnouncementRef = useRef(formatAnnouncement);

  useEffect(() => {
    formatAnnouncementRef.current = formatAnnouncement;
  }, [formatAnnouncement]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  const getNearestSlideIndex = useCallback((track: HTMLDivElement): number => {
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return 0;

    const currentScroll = track.scrollLeft;
    let nearestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < slides.length; i++) {
      const distance = Math.abs(slides[i].offsetLeft - currentScroll);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIdx = i;
      }
    }

    return nearestIdx;
  }, []);

  const scrollToSlide = useCallback(
    (targetIndex: number, announceMove = true) => {
      const track = trackRef.current;
      if (!track) return;

      const slides = Array.from(track.children) as HTMLElement[];
      if (slides.length === 0) return;

      const normalizedIndex =
        ((targetIndex % slides.length) + slides.length) % slides.length;
      const targetSlide = slides[normalizedIndex];
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(targetSlide.offsetLeft, maxScroll);

      pendingTargetRef.current = normalizedIndex;
      activeIndexRef.current = normalizedIndex;
      setActiveIndex(normalizedIndex);

      const behavior: ScrollBehavior = shouldReduceMotion ? "auto" : "smooth";
      track.scrollTo({ left: targetLeft, behavior });

      if (behavior === "auto" || Math.abs(track.scrollLeft - targetLeft) < 2) {
        pendingTargetRef.current = null;
        if (announceMove && settledIndexRef.current !== normalizedIndex) {
          settledIndexRef.current = normalizedIndex;
          setAnnouncement(
            formatAnnouncementRef.current(normalizedIndex, slides.length)
          );
        }
      }
    },
    [shouldReduceMotion]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleSettled = () => {
      const nearest = pendingTargetRef.current ?? getNearestSlideIndex(track);
      pendingTargetRef.current = null;

      if (activeIndexRef.current !== nearest) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
      }

      if (settledIndexRef.current !== nearest) {
        settledIndexRef.current = nearest;
        setAnnouncement(formatAnnouncementRef.current(nearest, totalSlides));
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current !== null) {
        if (!("onscrollend" in window)) {
          if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
          settleTimerRef.current = setTimeout(handleSettled, 150);
        }
        return;
      }

      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        const nearest = getNearestSlideIndex(track);
        if (activeIndexRef.current !== nearest) {
          activeIndexRef.current = nearest;
          setActiveIndex(nearest);
        }
      });

      if (!("onscrollend" in window)) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(handleSettled, 150);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", handleSettled);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if ("onscrollend" in window) {
        track.removeEventListener("scrollend", handleSettled);
      }
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
      }
    };
  }, [getNearestSlideIndex, totalSlides]);

  const scrollByDirection = useCallback(
    (direction: "left" | "right") => {
      const track = trackRef.current;
      if (!track) return;

      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      const current = pendingTargetRef.current ?? activeIndexRef.current;
      if (direction === "right") {
        const isAtEnd = track.scrollLeft >= maxScroll - 10;
        scrollToSlide(isAtEnd ? 0 : current + 1);
        return;
      }

      const isAtStart = track.scrollLeft <= 10;
      scrollToSlide(isAtStart ? totalSlides - 1 : current - 1);
    },
    [scrollToSlide, totalSlides]
  );

  return {
    trackRef,
    activeIndexRef,
    pendingTargetRef,
    activeIndex,
    announcement,
    scrollToSlide,
    scrollByDirection,
  };
}
