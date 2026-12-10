"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Keyboard, Mousewheel, Navigation } from "swiper/modules";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { animateSectionReveal } from "@/lib/animations/gsapConfig.js";
import { ROUTES } from "@/lib/constants/routes.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import useCarouselNavigation from "@/hooks/useCarouselNavigation.js";

export function TopTenCard({ item, rank, spatialOffset = 0 }) {
  if (!item) return null;

  return (
    <AdvancedMovieCard
      item={item}
      variant="trending"
      categoryLabel={item.categoryLabel}
      imageOrientation="portrait"
      overlayRank={rank ?? item.rank ?? 1}
      spatialOffset={spatialOffset}
    />
  );
}

export default function TopTenSection({ items = [] }) {
  const sectionRef = useRef(null);
  const uid = useId().replace(/:/g, "");
  const prevClass = `gf-top10-prev-${uid}`;
  const nextClass = `gf-top10-next-${uid}`;
  const { canGoPrevious, canGoNext, updateNavigation } = useCarouselNavigation();

  useEffect(() => {
    const anim = animateSectionReveal(sectionRef.current);
    return () => {
      if (anim) anim.kill();
    };
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="py-3 sm:py-4 relative z-10 hover:z-40 focus-within:z-40 overflow-x-clip"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex items-end justify-between gap-4 mb-3">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight truncate">
              GammaFlix Top 10
            </h2>
          </div>

          <Link
            href={ROUTES.TOP_TEN}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#ED1C24] hover:text-white transition-colors mr-1 whitespace-nowrap"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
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
            {items.slice(0, 10).map((item, idx) => (
              <SwiperSlide
                key={`${item.id}-${idx}`}
                className="!w-[33vw] min-w-[120px] max-w-[138px] sm:!max-w-none sm:!w-[210px] md:!w-[220px] lg:!w-[225px]"
              >
                <TopTenCard
                  item={item}
                  rank={item.rank || idx + 1}
                  spatialOffset={idx % 2 === 0 ? 0 : 14}
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <button
            type="button"
            aria-label="Previous GammaFlix Top 10"
            aria-hidden={!canGoPrevious}
            tabIndex={canGoPrevious ? 0 : -1}
            className={`${prevClass} gf-carousel-arrow absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white shadow-lg backdrop-blur-md transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] sm:flex ${canGoPrevious ? "" : "invisible pointer-events-none opacity-0"}`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next GammaFlix Top 10"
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
