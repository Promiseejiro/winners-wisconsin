"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

import content from "@/content/home.json";
import { useCmsPageData } from "@/hooks/useCmsPageData";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

type HeroSlide = {
  id: string | number;
  image?: string;
  videoUrl?: string;
  title?: string;
  tagline?: string;
  badge?: string;
  subtitle?: string;
  verse?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
};

type VideoInfo =
  | {
      platform: "youtube" | "vimeo" | "facebook" | "tiktok" | "instagram";
      embedUrl: string;
    }
  | { platform: "file"; embedUrl: string }
  | { platform: "invalid"; embedUrl: "" };

function getVideoInfo(value?: string): VideoInfo {
  if (!value?.trim()) return { platform: "invalid", embedUrl: "" };

  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return { platform: "invalid", embedUrl: "" };
    }

    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    const path = url.pathname;

    if (
      host === "youtu.be" ||
      host === "youtube.com" ||
      host.endsWith(".youtube.com")
    ) {
      let id = "";
      if (host === "youtu.be") id = path.split("/").filter(Boolean)[0] || "";
      else if (path === "/watch") id = url.searchParams.get("v") || "";
      else {
        const parts = path.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1] || "";
      }
      if (id && /^[a-zA-Z0-9_-]{6,}$/.test(id)) {
        return {
          platform: "youtube",
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?playsinline=1&rel=0`,
        };
      }
    }

    if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const parts = path.split("/").filter(Boolean);
      const id = parts[0] === "video" ? parts[1] : parts[0];
      if (id && /^\d+$/.test(id))
        return {
          platform: "vimeo",
          embedUrl: `https://player.vimeo.com/video/${id}`,
        };
    }

    if (
      host === "facebook.com" ||
      host.endsWith(".facebook.com") ||
      host === "fb.watch"
    ) {
      return {
        platform: "facebook",
        embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url.toString())}&show_text=false`,
      };
    }

    if (host === "tiktok.com" || host.endsWith(".tiktok.com")) {
      const match = path.match(/\/video\/(\d+)/);
      if (match?.[1])
        return {
          platform: "tiktok",
          embedUrl: `https://www.tiktok.com/player/v1/${match[1]}`,
        };
    }

    if (host === "instagram.com" || host.endsWith(".instagram.com")) {
      const match = path.match(/^\/(reel|reels|p|tv)\/([^/]+)/);
      if (match?.[1] && match?.[2]) {
        const kind = match[1] === "reels" ? "reel" : match[1];
        return {
          platform: "instagram",
          embedUrl: `https://www.instagram.com/${kind}/${match[2]}/embed/`,
        };
      }
    }

    if (
      [".mp4", ".webm", ".ogg"].some((ext) => path.toLowerCase().endsWith(ext))
    ) {
      return { platform: "file", embedUrl: url.toString() };
    }
  } catch {
    return { platform: "invalid", embedUrl: "" };
  }

  return { platform: "invalid", embedUrl: "" };
}

function isExternalUrl(href: string) {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href);
}

function SlideButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const className =
    "inline-flex min-h-12 items-center justify-center rounded-full bg-[#ef2b34] px-8 py-3 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#d9232c] focus:outline-none focus:ring-2 focus:ring-[#ef2b34] focus:ring-offset-2 sm:px-10 sm:text-base";

  if (isExternalUrl(href)) {
    return (
      <a
        href={href}
        target={/^https?:\/\//i.test(href) ? "_blank" : undefined}
        rel={/^https?:\/\//i.test(href) ? "noopener noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function HeroVideo({
  url,
  title,
  isActive,
  onPlaybackChange,
}: {
  url: string;
  title: string;
  isActive: boolean;
  onPlaybackChange: (playing: boolean) => void;
}) {
  const video = useMemo(() => getVideoInfo(url), [url]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isActive) {
      videoRef.current?.pause();
      onPlaybackChange(false);
    }
  }, [isActive, onPlaybackChange]);

  if (video.platform === "invalid") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black text-white">
        Unsupported video URL
      </div>
    );
  }

  if (video.platform === "file") {
    return (
      <video
        ref={videoRef}
        src={video.embedUrl}
        controls
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full bg-black object-contain"
        onPlay={() => onPlaybackChange(true)}
        onPause={() => onPlaybackChange(false)}
        onEnded={() => onPlaybackChange(false)}
      />
    );
  }

  return (
    <iframe
      src={video.embedUrl}
      title={title || "Church video"}
      className="absolute inset-0 h-full w-full border-0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      loading={isActive ? "eager" : "lazy"}
    />
  );
}

const HeroSlider = () => {
  const pageContent = useCmsPageData("home", content);
  const slides: HeroSlide[] = Array.isArray(pageContent?.hero?.slides)
    ? pageContent.hero.slides
    : [];
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePlaybackChange = useCallback(
    (playing: boolean) => {
      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed) return;
      if (playing) swiper.autoplay.stop();
      else if (!slides[swiper.realIndex]?.videoUrl?.trim())
        swiper.autoplay.start();
    },
    [slides],
  );

  const handleSlideChange = useCallback(
    (swiper: SwiperInstance) => {
      setActiveIndex(swiper.realIndex);
      if (slides[swiper.realIndex]?.videoUrl?.trim()) swiper.autoplay.stop();
      else swiper.autoplay.start();
    },
    [slides],
  );

  useEffect(
    () => () => {
      swiperRef.current = null;
    },
    [],
  );

  if (!slides.length) return null;

  return (
    <section
      className="relative isolate w-full overflow-hidden bg-[#101010]"
      aria-label="Church featured content"
    >
      <div className="pt-[70px] sm:pt-[80px] lg:pt-[120px]">
        <div className="relative">
          <Swiper
            modules={[Autoplay, EffectFade, Navigation, Pagination]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveIndex(swiper.realIndex);
              if (slides[swiper.realIndex]?.videoUrl?.trim())
                swiper.autoplay.stop();
            }}
            onSlideChange={handleSlideChange}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{
              delay: 7000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={900}
            loop={slides.length > 1}
            autoHeight
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            pagination={{
              el: ".swiper-pagination-custom",
              clickable: true,
              bulletClass: "swiper-pagination-bullet-custom",
              bulletActiveClass: "swiper-pagination-bullet-custom-active",
            }}
            className="hero-swiper relative w-full"
          >
            {slides.map((slide, index) => {
              const videoInfo = getVideoInfo(slide.videoUrl);
              const hasVideo = videoInfo.platform !== "invalid";
              const isActive = activeIndex === index;
              const hasBadge = Boolean(slide.badge?.trim());
              const hasTagline = Boolean(slide.tagline?.trim());
              const hasTitle = Boolean(slide.title?.trim());
              const hasSubtitle = Boolean(slide.subtitle?.trim());
              const hasDescription = Boolean(slide.description?.trim());
              const hasVerse = Boolean(slide.verse?.trim());
              const hasButton = Boolean(
                slide.buttonText?.trim() && slide.buttonHref?.trim(),
              );
              const hasText =
                hasBadge ||
                hasTagline ||
                hasTitle ||
                hasSubtitle ||
                hasDescription ||
                hasVerse;
              const hasContent = hasText || hasButton;
              const contentSpacing = !hasText
                ? "py-3 sm:py-4"
                : "py-5 sm:py-7 lg:py-10";

              return (
                <SwiperSlide key={slide.id ?? index}>
                  <div
                    className={`relative flex w-full flex-col overflow-hidden bg-[#101010] ${hasContent ? "lg:min-h-[700px]" : ""}`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#101010] ${hasContent ? "min-h-[300px] sm:min-h-[420px] lg:absolute lg:inset-0 lg:h-full lg:min-h-[700px]" : "min-h-[300px] sm:min-h-[420px] lg:min-h-[700px]"}`}
                    >
                      {!hasVideo && slide.image && (
                        <>
                          <Image
                            src={slide.image}
                            alt=""
                            fill
                            priority={index === 0}
                            unoptimized
                            sizes="100vw"
                            className="absolute inset-0 scale-110 object-cover opacity-50 blur-2xl"
                          />
                          <div className="absolute inset-0 bg-black/20" />
                          <Image
                            src={slide.image}
                            alt={slide.title || "Winners Chapel Wisconsin"}
                            fill
                            priority={index === 0}
                            unoptimized
                            sizes="100vw"
                            className="relative z-[1] object-contain object-center"
                          />
                        </>
                      )}
                      {hasVideo && (
                        <div className="absolute inset-0 bg-black">
                          <HeroVideo
                            url={slide.videoUrl || ""}
                            title={slide.title || "Winners Chapel Wisconsin"}
                            isActive={isActive}
                            onPlaybackChange={handlePlaybackChange}
                          />
                        </div>
                      )}
                      {!hasVideo && !slide.image && (
                        <div className="flex min-h-[300px] items-center justify-center text-white sm:min-h-[420px]">
                          No image or video has been added to this slide.
                        </div>
                      )}
                    </div>

                    {hasContent && (
                      <div className="pointer-events-none absolute inset-0 z-[2] hidden bg-gradient-to-r from-black/70 via-black/30 to-transparent lg:block" />
                    )}

                    {hasContent && (
                      <div
                        className={`relative z-[3] w-full bg-[#101010] px-6 text-white sm:px-10 ${contentSpacing} lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[58%] lg:items-center lg:bg-transparent lg:px-16 xl:px-24`}
                      >
                        <div className="w-full max-w-2xl">
                          {hasBadge && (
                            <span className="mb-3 inline-flex rounded-full border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white sm:mb-4 sm:text-sm">
                              {slide.badge}
                            </span>
                          )}
                          {hasTagline && (
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ef4444] sm:mb-3 sm:text-sm">
                              {slide.tagline}
                            </p>
                          )}
                          {hasTitle && (
                            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
                              {slide.title}
                            </h1>
                          )}
                          {hasSubtitle && (
                            <h2 className="mt-3 max-w-2xl text-lg font-semibold leading-snug text-white sm:mt-4 sm:text-xl md:text-2xl">
                              {slide.subtitle}
                            </h2>
                          )}
                          {hasDescription && (
                            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
                              {slide.description}
                            </p>
                          )}
                          {hasVerse && (
                            <p className="mt-4 max-w-2xl border-l-2 border-[#ef2b34] pl-4 text-sm italic leading-7 text-white/90 sm:mt-5 sm:text-base">
                              {slide.verse}
                            </p>
                          )}
                          {hasButton && (
                            <div className={hasText ? "mt-5 sm:mt-7" : ""}>
                              <SlideButton href={slide.buttonHref!}>
                                {slide.buttonText}
                              </SlideButton>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {slides.length > 1 && (
            <button
              type="button"
              aria-label="Previous slide"
              className="swiper-button-prev-custom absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition hover:scale-110 hover:bg-black sm:left-5 sm:h-12 sm:w-12"
            >
              <svg
                className="h-5 w-5 sm:h-6 sm:w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}
          {slides.length > 1 && (
            <button
              type="button"
              aria-label="Next slide"
              className="swiper-button-next-custom absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition hover:scale-110 hover:bg-black sm:right-5 sm:h-12 sm:w-12"
            >
              <svg
                className="h-5 w-5 sm:h-6 sm:w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
          {slides.length > 1 && (
            <div className="swiper-pagination-custom absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center gap-3 lg:bottom-7" />
          )}
        </div>
      </div>

      <style jsx global>{`
        .hero-swiper,
        .hero-swiper .swiper-wrapper {
          width: 100%;
        }
        .hero-swiper .swiper-slide {
          width: 100%;
          height: auto;
          overflow: hidden;
        }
        .swiper-pagination-bullet-custom {
          display: inline-block;
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-custom-active {
          width: 28px;
          background: #ef2b34;
        }
        .swiper-button-prev-custom.swiper-button-disabled,
        .swiper-button-next-custom.swiper-button-disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
