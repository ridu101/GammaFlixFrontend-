"use client";

import { useId } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Keyboard, Mousewheel, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";
import useCarouselNavigation from "@/hooks/useCarouselNavigation.js";

export default function SignatureSection({ items = [] }) {
  const uid = useId().replace(/:/g, "");
  const prevClass = `gf-signature-prev-${uid}`;
  const nextClass = `gf-signature-next-${uid}`;
  const { canGoPrevious, canGoNext, updateNavigation } = useCarouselNavigation();
  const backgroundItems = items.slice(0, 12);

  if (items.length === 0) return null;

  return (
    <section className="relative isolate px-4 py-3 sm:px-6 sm:py-4 lg:px-10 xl:px-14">
      <div className="relative min-h-[520px] overflow-hidden rounded-2xl bg-[#080B24] sm:rounded-3xl">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid scale-105 grid-cols-4 blur-[1px] sm:grid-cols-6 lg:grid-cols-10"
        >
          {backgroundItems.map((item, index) => (
            <div
              key={`${item.id}-backdrop-${index}`}
              className="relative min-w-0 overflow-hidden opacity-55"
            >
              <PosterArt
                src={item.backdrop || item.poster}
                alt=""
                title={item.title}
                artTheme={item.artTheme}
                variant="hero"
                sizes="(max-width: 640px) 25vw, 10vw"
              />
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,36,0.55)_0%,rgba(13,20,66,0.44)_38%,rgba(8,8,8,0.94)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_32%,rgba(47,150,255,0.3),transparent_60%)]"
        />

        <div className="relative z-10 flex min-h-[520px] flex-col">
          <div className="flex flex-1 flex-col items-center justify-center px-4 pt-10 pb-6 text-center">
            <GammaFlixLogo className="mb-2 h-8 w-auto sm:h-10" />
            <h2
              style={{ fontFamily: '"Segoe Script", "Brush Script MT", cursive' }}
              className="-rotate-2 bg-gradient-to-r from-cyan-100 via-sky-300 to-blue-100 bg-clip-text text-[clamp(3.5rem,12vw,9rem)] font-medium italic leading-none tracking-normal text-transparent drop-shadow-[0_0_28px_rgba(56,189,248,0.65)]"
            >
              Signature
            </h2>
          </div>

          <div className="relative z-10 w-full pb-5">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                GammaFlix Signatures
              </h3>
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
                {items.map((item, index) => (
                  <SwiperSlide
                    key={`${item.id}-${index}`}
                    className="!w-[44vw] max-w-[190px] sm:!max-w-none sm:!w-[300px] md:!w-[320px] lg:!w-[340px]"
                  >
                    <AdvancedMovieCard item={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <button
                type="button"
                aria-label="Previous GammaFlix Signatures"
                aria-hidden={!canGoPrevious}
                tabIndex={canGoPrevious ? 0 : -1}
                className={`${prevClass} gf-carousel-arrow absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white shadow-lg backdrop-blur-md transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] sm:flex ${canGoPrevious ? "" : "invisible pointer-events-none opacity-0"}`}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next GammaFlix Signatures"
                aria-hidden={!canGoNext}
                tabIndex={canGoNext ? 0 : -1}
                className={`${nextClass} gf-carousel-arrow absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white shadow-lg backdrop-blur-md transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] sm:flex ${canGoNext ? "" : "invisible pointer-events-none opacity-0"}`}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
