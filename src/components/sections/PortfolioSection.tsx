"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import videosData from "@/data/videos.json";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { parseVideoEmbed, type ParsedVideoEmbed } from "@/lib/video-embed";

interface VideoItem {
  id: string;
  vehicle: string;
  title: string;
  description: string;
  platform: string;
  platformUrl: string;
  thumbnail?: string;
}

const FALLBACK_POSTER = "/images/hero/hero-workshop.webp";

function IframePlayer({
  video,
  parsed,
  iframeSrc,
  imgSrc,
  onImgError,
  onEmbedError,
  onClose,
}: {
  video: VideoItem;
  parsed: ParsedVideoEmbed;
  iframeSrc: string;
  imgSrc: string;
  onImgError: () => void;
  onEmbedError: () => void;
  onClose: () => void;
}) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <div className="relative w-full h-full bg-[#0f0d26]">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md text-white flex items-center justify-center border border-white/20 shadow-md transition-[background-color,transform] duration-150 active:scale-[0.97] cursor-pointer"
        aria-label={`Tutup pemutar ${video.title}`}
      >
        <X className="w-4 h-4" />
      </button>

      <div
        className={`absolute inset-0 flex flex-col items-center justify-center p-5 text-center transition-opacity duration-300 ${
          iframeLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Image
          src={imgSrc}
          alt={video.title}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 78vw, 280px"
          className="object-cover opacity-35"
          onError={onImgError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-3 text-white">
          <span className="font-label text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/50">
            {parsed.platformLabel}
          </span>
          <p className="font-body text-xs text-white/90 max-w-[200px]">
            Memuat pemutar {parsed.platformLabel}...
          </p>
          <a
            href={video.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-tertiary-accent hover:bg-tertiary-fixed-dim text-secondary font-label text-xs font-bold shadow-md transition-[transform,background-color] duration-150 active:scale-[0.97] select-none"
          >
            <span>Tonton di {parsed.platformLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      <iframe
        src={iframeSrc}
        title={video.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setIframeLoaded(true)}
        onError={onEmbedError}
        className="relative z-10 w-full h-full border-0 bg-transparent"
      />
    </div>
  );
}

function VideoPortfolioCard({
  video,
  index,
  total,
  isActive,
  onActivate,
  onDeactivate,
}: {
  video: VideoItem;
  index: number;
  total: number;
  isActive: boolean;
  onActivate: (id: string) => void;
  onDeactivate: () => void;
}) {
  const [embedError, setEmbedError] = useState(false);

  const parsed = parseVideoEmbed(video.platformUrl);
  const initialThumbnail = video.thumbnail || parsed.defaultThumbnail || "";
  const [imgSrc, setImgSrc] = useState(initialThumbnail || FALLBACK_POSTER);

  const activeEmbedUrl = parsed.autoplayEmbedUrl || parsed.embedUrl;
  const shouldRenderIframe = isActive && !embedError && Boolean(activeEmbedUrl);

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} dari ${total}: ${video.title}`}
      className="w-[78vw] sm:w-[280px] lg:w-[calc((100%-72px)/4)] shrink-0 snap-start group relative rounded-xl overflow-hidden bg-white shadow-md border border-border-light flex flex-col hover-industrial-card hover:border-primary-container/50"
    >
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#0f0d26]">
        {shouldRenderIframe && activeEmbedUrl ? (
          <IframePlayer
            video={video}
            parsed={parsed}
            iframeSrc={activeEmbedUrl}
            imgSrc={imgSrc}
            onImgError={() => setImgSrc(FALLBACK_POSTER)}
            onEmbedError={() => setEmbedError(true)}
            onClose={onDeactivate}
          />
        ) : (
          <>
            <Image
              src={imgSrc}
              alt={video.title}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 78vw, 280px"
              className="object-cover pointer-hover-zoom transition-transform duration-300 ease-industrial"
              onError={() => setImgSrc(FALLBACK_POSTER)}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-black/40 pointer-events-none" />

            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-accent-amber-deep" />
              <span>{video.platform}</span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              {parsed.embedUrl && !embedError ? (
                <button
                  type="button"
                  onClick={() => onActivate(video.id)}
                  className="w-14 h-14 rounded-full bg-tertiary-accent hover:bg-tertiary-fixed-dim text-secondary flex items-center justify-center shadow-lg pointer-hover-scale active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] cursor-pointer select-none"
                  aria-label={`Putar video ${video.title}`}
                >
                  <Play className="w-7 h-7 translate-x-0.5 fill-secondary" />
                </button>
              ) : (
                <a
                  href={video.platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-tertiary-accent hover:bg-tertiary-fixed-dim text-secondary font-label text-xs font-bold shadow-lg transition-[transform,background-color] duration-150 pointer-hover-scale active:scale-[0.97] select-none"
                  aria-label={`Tonton video ${video.title} di ${video.platform}`}
                >
                  <Play className="w-4 h-4 fill-secondary shrink-0" />
                  <span>Tonton di {parsed.platformLabel}</span>
                </a>
              )}
            </div>

            <div className="absolute bottom-3 inset-x-3 text-white pointer-events-none">
              <div className="font-label text-[10px] text-tertiary-fixed-dim uppercase tracking-wider mb-1 font-extrabold">
                {video.vehicle}
              </div>
              <h3 className="font-headline text-sm sm:text-base font-bold text-white leading-snug line-clamp-2">
                {video.title}
              </h3>
              <p className="font-body text-xs text-surface-container-highest mt-1 line-clamp-1">
                {video.description}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="px-3 py-2 bg-white flex items-center justify-between gap-2 border-t border-border-light">
        <span className="font-label text-[11px] font-bold text-outline uppercase truncate">
          {video.platform}
        </span>
        <a
          href={video.platformUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-2 font-label text-xs text-primary hover:text-accent-amber-deep font-bold inline-flex items-center gap-1 group/btn shrink-0"
        >
          <span>Tonton di {parsed.platformLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 arrow-nudge shrink-0" />
        </a>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const settledIndexRef = useRef(0);
  const pendingTargetRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const videos = (videosData as VideoItem[]).slice(0, 6);
  const totalSlides = videos.length;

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
            `Menampilkan video ${normalizedIndex + 1} dari ${slides.length}`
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
        setAnnouncement(`Menampilkan video ${nearest + 1} dari ${totalSlides}`);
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

  const handleScrollTrack = (direction: "left" | "right") => {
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
  };

  return (
    <section
      id="portofolio"
      aria-roledescription="carousel"
      aria-label="Portofolio video pengerjaan Bengkel Mobil Bunul"
      className="w-full py-16 sm:py-24 bg-surface"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Navigation Controls */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-1 font-label text-xs font-bold bg-primary-fixed text-primary px-3 py-1 rounded tracking-wider uppercase mb-2">
              <Sparkles
                className="w-3.5 h-3.5 text-accent-amber-deep"
                aria-hidden="true"
              />
              <span>PORTOFOLIO DIGITAL</span>
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl text-primary font-extrabold tracking-tight">
              Lihat Langsung Hasil Kerja Kami
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl mt-1.5 leading-relaxed">
              Dokumentasi pengerjaan teknis, uji performa, dan transparansi
              overhaul nyata dari bay bengkel kami di media sosial resmi.
            </p>
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            <span className="font-label text-xs font-bold uppercase tracking-wider text-on-surface-variant tabular-nums">
              {activeIndex + 1} / {totalSlides}
            </span>

            <div className="flex items-center gap-1.5 ml-1">
              <button
                type="button"
                onClick={() => handleScrollTrack("left")}
                className="w-11 h-11 rounded-full bg-surface-container border border-border-medium flex items-center justify-center text-primary hover:bg-primary hover:text-white pointer-hover-scale active:scale-[0.97] transition-[transform,background-color,color] duration-150 cursor-pointer select-none touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label="Video portofolio sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollTrack("right")}
                className="w-11 h-11 rounded-full bg-surface-container border border-border-medium flex items-center justify-center text-primary hover:bg-primary hover:text-white pointer-hover-scale active:scale-[0.97] transition-[transform,background-color,color] duration-150 cursor-pointer select-none touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label="Video portofolio selanjutnya"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* 9:16 Video Cards Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Daftar video portofolio"
          className="w-full flex gap-5 sm:gap-6 overflow-x-auto overflow-y-hidden pb-4 pt-1 snap-x snap-mandatory md:snap-none overscroll-x-contain touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {videos.map((video, idx) => (
            <VideoPortfolioCard
              key={video.id}
              video={video}
              index={idx}
              total={totalSlides}
              isActive={activeVideoId === video.id}
              onActivate={(id) => setActiveVideoId(id)}
              onDeactivate={() => setActiveVideoId(null)}
            />
          ))}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>

        {/* Accessible Pagination Dots (44x44px hit target) */}
        <nav
          aria-label="Pilih video portofolio"
          className="mt-4 flex items-center justify-center gap-1"
        >
          {videos.map((video, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Video ${idx + 1} dari ${totalSlides}: ${video.title}`}
                className="min-w-11 min-h-11 flex items-center justify-center rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span
                  className={`block h-2 rounded-full transition-[width,background-color] duration-200 ${
                    isActive
                      ? "w-6 bg-primary"
                      : "w-2 bg-border-medium hover:bg-primary/50"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
