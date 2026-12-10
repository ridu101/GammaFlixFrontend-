"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Keyboard, Mousewheel, Navigation } from "swiper/modules";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { animateSectionReveal } from "@/lib/animations/gsapConfig.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import useCarouselNavigation from "@/hooks/useCarouselNavigation.js";

export default function ContentCarousel({
  title,
  subtitle = "",
  items = [],
  viewAllHref = "",
  variant = "standard",
  cardSize = "standard",
  onRemoveHistory = null,
}) {
  const sectionRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const prevClass = `gf-prev-${uid}`;
  const nextClass = `gf-next-${uid}`;
  const { canGoPrevious, canGoNext, updateNavigation } = useCarouselNavigation();

  useEffect(() => {
    const anim = animateSectionReveal(sectionRef.current);
    return () => {
      if (anim) anim.kill();
    };
  }, []);

  if (!items || items.length === 0) return null;

  const isWide = variant === "wide" || variant === "continue" || variant === "channel";
  const isFloating = variant === "floating";
  const isCompact = cardSize === "compact";
  const slideSize =
    cardSize === "compact"
      ? "!w-[44vw] max-w-[190px] sm:!max-w-none sm:!w-[300px] md:!w-[280px] lg:!w-[268px]"
      : "!w-[44vw] max-w-[190px] sm:!max-w-none sm:!w-[360px] md:!w-[410px] lg:!w-[480px]";

  return (
    <section
      ref={sectionRef}
      className={`${isCompact ? "py-3 sm:py-4" : "py-6 sm:py-8"} relative z-10 hover:z-40 focus-within:z-40 overflow-x-clip`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className={`flex items-end justify-between gap-4 ${isCompact ? "mb-3" : "mb-5"}`}>
          <div className="min-w-0">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>

          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#ED1C24] hover:text-white transition-colors mr-1 whitespace-nowrap"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        <div className="relative overflow-x-clip">
          <Swiper
            modules={[Navigation, FreeMode, Keyboard, Mousewheel]}
            navigation={{
              prevEl: `.${prevClass}`,
              nextEl: `.${nextClass}`,
            }}
            onSwiper={updateNavigation}
            onSlideChange={updateNavigation}
            onProgress={updateNavigation}
            onResize={updateNavigation}
            onUpdate={updateNavigation}
            onLock={updateNavigation}
            onUnlock={updateNavigation}
            slidesPerView="auto"
            spaceBetween={8}
            breakpoints={{
              640: { spaceBetween: 14 },
              1024: { spaceBetween: 16 },
            }}
            freeMode={{ enabled: true, sticky: false }}
            keyboard={{ enabled: true }}
            mousewheel={{ forceToAxis: true, sensitivity: 1 }}
            className="gf-swiper"
          >
            {items.map((entry, idx) => {
              const actualItem = entry.item || entry;
              const progress = entry.progressPercent ?? null;
              const offset = isFloating ? (idx % 3 === 0 ? 0 : idx % 3 === 1 ? 14 : -6) : 0;
              return (
                <SwiperSlide
                  key={`${actualItem.id}-${idx}`}
                  className={slideSize}
                >
                  <AdvancedMovieCard
                    item={actualItem}
                    variant={variant === "floating" ? "original" : variant}
                    rank={variant === "trending" ? idx + 1 : null}
                    progress={progress}
                    onRemoveHistory={onRemoveHistory}
                    spatialOffset={offset}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
          <button
            type="button"
            aria-label={`Previous ${title}`}
            aria-hidden={!canGoPrevious}
            tabIndex={canGoPrevious ? 0 : -1}
            className={`${prevClass} gf-carousel-arrow absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white shadow-lg backdrop-blur-md transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] sm:flex ${canGoPrevious ? "" : "invisible pointer-events-none opacity-0"}`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={`Next ${title}`}
            aria-hidden={!canGoNext}
            tabIndex={canGoNext ? 0 : -1}
            className={`${nextClass} gf-carousel-arrow absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white shadow-lg backdrop-blur-md transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] sm:flex ${canGoNext ? "" : "invisible pointer-events-none opacity-0"}`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
