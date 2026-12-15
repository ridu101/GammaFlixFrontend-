"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Flame,
  Play,
  Radio,
  Sparkles,
  Star,
} from "lucide-react";
import { getTitleHref, getWatchHref } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function AdvancedMovieCard({
  item,
  variant = "standard",
  rank = null,
  progress = null,
  badge = null,
  spatialOffset = 0,
  imageOrientation = "landscape",
  overlayRank = null,
}) {
  const [mobileInfoOpen, setMobileInfoOpen] = useState(false);

  const router = useRouter();

  if (!item) return null;

  const title = item.title || item.name;
  const detailHref = getTitleHref(item);
  const isPortrait = imageOrientation === "portrait";
  const primaryImage = isPortrait
    ? item.poster || item.backdrop
    : item.backdrop || item.poster;
  const activeBadge = badge || item.freshBadge || null;

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(getWatchHref(item));
  };

  const handleCardClick = (e) => {
    if (
      typeof window !== "undefined" &&
      !mobileInfoOpen &&
      window.matchMedia("(hover: none)").matches
    ) {
      e.preventDefault();
      setMobileInfoOpen(true);
    }
  };

  return (
    <article
      style={
        spatialOffset !== 0
          ? { marginTop: `${spatialOffset}px` }
          : undefined
      }
      className={`gf-expand-card relative ${
        isPortrait ? "aspect-[2/3]" : "aspect-video"
      } w-full select-none overflow-hidden rounded-xl ${
        mobileInfoOpen ? "is-open" : ""
      }`}
    >
      <div
        className={`gf-expand-card__surface gf-card-running-border relative h-full w-full rounded-xl overflow-hidden bg-[#111111] border ${
          variant === "original" ? "border-[#ED1C24]/30" : "border-white/12"
        } shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)]`}
      >
        <div className="relative h-full w-full overflow-hidden bg-[#0a0a0a]">
          <Link
            href={detailHref}
            onClick={handleCardClick}
            aria-label={`View ${title}`}
            className="block w-full h-full relative"
          >
            <div className="gf-expand-card__art w-full h-full">
              <PosterArt
                src={primaryImage}
                alt={title}
                title={title}
                artTheme={item.artTheme}
                showText={false}
                variant={primaryImage && !isPortrait ? "hero" : "poster"}
                sizes={
                  isPortrait
                    ? "(max-width: 380px) 38vw, (max-width: 640px) 34vw, 225px"
                    : "(max-width: 640px) 44vw, (max-width: 1024px) 48vw, 34vw"
                }
              />
            </div>

            {/* Scrim appears smoothly on hover only */}
            <div
              className="gf-expand-card__hover-only pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#080808]/20 to-transparent"
              aria-hidden="true"
            />
          </Link>

          {/* Hover-only Status / Badge */}
          {activeBadge && (
            <span
              className={`gf-expand-card__hover-only absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase shadow-md ${
                activeBadge === "HOT"
                  ? "bg-[#ED1C24] text-white shadow-[0_4px_12px_rgba(237,28,36,0.5)]"
                  : "bg-white text-[#080808]"
              }`}
            >
              {activeBadge === "HOT" ? (
                <Flame className="w-3 h-3 fill-current" />
              ) : (
                <Sparkles className="w-3 h-3 text-[#ED1C24]" />
              )}
              {activeBadge}
            </span>
          )}

          {!activeBadge && (variant === "channel" || item.status === "LIVE") && (
            <span className="gf-expand-card__hover-only absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#ED1C24] text-white text-[10px] font-bold tracking-wider uppercase shadow-md">
              <Radio className="w-3 h-3" />
              LIVE
            </span>
          )}

          {!activeBadge &&
            (item.status === "HIGHLIGHT" || item.status === "UPCOMING") && (
              <span className="gf-expand-card__hover-only absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#080808]/85 border border-white/15 text-white text-[10px] font-bold tracking-wider uppercase">
                {item.status === "UPCOMING" && <Calendar className="w-3 h-3 text-[#ED1C24]" />}
                {item.status}
              </span>
            )}

          {!activeBadge && variant === "trending" && rank !== null && (
            <span className="gf-expand-card__hover-only absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-[#080808]/85 border border-[#ED1C24]/45 font-mono-num font-extrabold text-xs text-white">
              <span className="text-[#ED1C24]">#</span>
              {String(rank).padStart(2, "0")}
            </span>
          )}

          {item.rating && (
            <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm border border-white/12 text-[11px] font-mono-num font-semibold text-white">
              <Star className="w-3 h-3 text-[#ED1C24] fill-current" />
              {item.rating}
            </span>
          )}

          {/* Continue Watching Progress Bar */}
          {variant === "continue" && progress !== null && (
            <div className="absolute inset-x-0 bottom-0 z-10">
              <div className="h-1 w-full bg-white/20">
                <div className="h-full bg-[#ED1C24]" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handlePlayClick}
          aria-label={`Play ${title}`}
          className="gf-expand-card__hover-only absolute bottom-3 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#ED1C24] px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_5px_14px_rgba(237,28,36,0.42)] transition-transform hover:scale-105 hover:bg-[#B5121B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
          <span>Play Now</span>
        </button>

        {overlayRank !== null && overlayRank !== undefined && (
          <div
            aria-hidden="true"
            style={{ WebkitTextStroke: "2px rgba(255,255,255,0.92)" }}
            className="pointer-events-none absolute bottom-[-0.08em] right-1 z-10 select-none font-display text-[9rem] font-black leading-[0.8] text-transparent opacity-95 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] sm:text-[10rem]"
          >
            {overlayRank}
          </div>
        )}
      </div>
    </article>
  );
}
