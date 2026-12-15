"use client";

import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function SignatureSection({ items = [] }) {
  if (items.length === 0) return null;

  const marqueeItems = [...items, ...items];
  const backgroundItems = items.slice(0, 12);

  return (
    <section className="relative isolate overflow-hidden px-4 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-9 xl:px-14">
      <div className="gf-signature-marquee relative isolate min-h-[300px] overflow-hidden rounded-2xl border border-white/[0.04] bg-[#080B24] sm:min-h-[360px] lg:min-h-[430px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid scale-[1.02] grid-cols-4 opacity-70 sm:grid-cols-6 lg:grid-cols-10"
        >
          {backgroundItems.map((item, index) => (
            <div
              key={`${item.id}-signature-backdrop-${index}`}
              className="relative min-w-0 overflow-hidden"
            >
              <PosterArt
                src={item.backdrop || item.poster}
                alt=""
                title=""
                artTheme={item.artTheme}
                variant="hero"
                sizes="(max-width: 640px) 25vw, 10vw"
              />
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,36,0.62)_0%,rgba(12,18,58,0.48)_44%,rgba(8,8,8,0.92)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_32%,rgba(47,150,255,0.28),transparent_58%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[#080B24] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[#080B24] to-transparent sm:w-20"
        />

        <div className="relative z-10 flex min-h-[300px] flex-col items-center justify-between px-3 pt-7 pb-5 sm:min-h-[360px] sm:px-5 sm:pt-9 sm:pb-7 lg:min-h-[430px] lg:pt-10 lg:pb-8">
          <div className="flex flex-col items-center text-center">
            <GammaFlixLogo className="mb-1 h-6 w-auto sm:h-7" />
            <h2
              style={{ fontFamily: '"Segoe Script", "Brush Script MT", cursive' }}
              className="-rotate-2 bg-gradient-to-r from-cyan-100 via-sky-300 to-blue-100 bg-clip-text text-5xl font-medium italic leading-none text-transparent drop-shadow-[0_0_24px_rgba(56,189,248,0.58)] sm:text-6xl lg:text-7xl"
            >
              Signature
            </h2>
          </div>

          <div className="gf-signature-marquee__viewport relative z-10 mt-5">
            <div className="gf-signature-marquee__track">
              {marqueeItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="gf-signature-marquee__card"
                >
                  <AdvancedMovieCard item={item} variant="wide" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
