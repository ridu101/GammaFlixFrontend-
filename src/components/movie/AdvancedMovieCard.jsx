"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Check,
  Flame,
  Info,
  Play,
  Plus,
  Radio,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { getTitleHref, getWatchHref } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function AdvancedMovieCard({
  item,
  variant = "standard",
  rank = null,
  progress = null,
  badge = null,
  categoryLabel = null,
  onRemoveHistory = null,
  spatialOffset = 0,
  imageOrientation = "landscape",
  overlayRank = null,
}) {
  const [mobileInfoOpen, setMobileInfoOpen] = useState(false);

  const router = useRouter();
  const myListIds = useLibraryStore((s) => s.myListIds);
  const toggleMyList = useLibraryStore((s) => s.toggleMyList);
  const addToast = useUIStore((s) => s.addToast);

  if (!item) return null;

  const title = item.title || item.name;
  const inList = myListIds.includes(item.id);
  const detailHref = getTitleHref(item);
  const isPortrait = imageOrientation === "portrait";
  const primaryImage = isPortrait
    ? item.poster || item.backdrop
    : item.backdrop || item.poster;
  const activeBadge = badge || item.freshBadge || null;

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleMyList(item.id);
    addToast(
      added ? `Added "${title}" to My List` : `Removed "${title}" from My List`,
      added ? "success" : "info"
    );
  };

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(getWatchHref(item));
  };

  const handleRemoveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onRemoveHistory) onRemoveHistory(item.id);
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

  const resolvedCategory =
    categoryLabel ||
    item.categoryLabel ||
    item.category ||
    item.genres?.[0] ||
    (item.type === "series"
      ? "Series"
      : item.type === "drama"
      ? "Drama"
      : item.type === "cartoon"
      ? "Kids"
      : item.type === "sport"
      ? "Sports"
      : "Movie");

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
                subtitle={resolvedCategory}
                artTheme={item.artTheme}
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

        {overlayRank !== null && overlayRank !== undefined && (
          <div
            aria-hidden="true"
            style={{ WebkitTextStroke: "2px rgba(255,255,255,0.92)" }}
            className="pointer-events-none absolute bottom-[-0.08em] right-1 z-10 select-none font-display text-[9rem] font-black leading-[0.8] text-transparent opacity-95 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] sm:text-[10rem]"
          >
            {overlayRank}
          </div>
        )}

        <div className="gf-expand-card__drawer">
          <div className="gf-expand-card__drawer-inner bg-gradient-to-t from-[#080808]/95 via-[#080808]/70 to-transparent px-1.5 py-2 sm:px-3.5 sm:py-2.5">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <button
                  type="button"
                  onClick={handlePlayClick}
                  aria-label={`Play ${title}`}
                  className="inline-flex items-center gap-1 h-6 px-2 rounded-full bg-[#ED1C24] hover:bg-[#B5121B] text-white text-[10px] font-semibold shadow-[0_4px_14px_rgba(237,28,36,0.4)] transition-all hover:scale-105 sm:gap-1.5 sm:h-8 sm:px-3.5 sm:text-xs"
                >
                  <Play className="w-3 h-3 fill-current sm:w-3.5 sm:h-3.5" />
                  <span className="max-[380px]:hidden sm:inline">Play</span>
                </button>

                {variant === "continue" && onRemoveHistory ? (
                  <button
                    type="button"
                    onClick={handleRemoveClick}
                    aria-label={`Remove ${title} from Continue Watching`}
                    className="w-6 h-6 rounded-full bg-white/10 hover:bg-[#ED1C24] text-white flex items-center justify-center border border-white/18 transition-colors sm:w-8 sm:h-8"
                  >
                    <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                ) : (
                  item.type !== "channel" && (
                    <button
                      type="button"
                      onClick={handleWatchlistClick}
                      aria-label={inList ? `Remove ${title} from My List` : `Add ${title} to My List`}
                      title={inList ? "In My List" : "Add to My List"}
                      className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors sm:w-8 sm:h-8 ${
                        inList
                          ? "bg-[#ED1C24]/20 border-[#ED1C24] text-white"
                          : "bg-white/10 hover:bg-white/18 border-white/20 text-white hover:border-[#ED1C24]"
                      }`}
                    >
                      {inList ? (
                        <Check className="w-3 h-3 text-[#ED1C24] sm:w-3.5 sm:h-3.5" />
                      ) : (
                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                      )}
                    </button>
                  )
                )}

                <Link
                  href={detailHref}
                  aria-label={`More details about ${title}`}
                  title="Details"
                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 hover:border-[#ED1C24] text-white flex items-center justify-center transition-colors sm:w-8 sm:h-8"
                >
                  <Info className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </Link>
              </div>

              <div className="flex items-center">
                {mobileInfoOpen && (
                  <button
                    type="button"
                    onClick={() => setMobileInfoOpen(false)}
                    aria-label={`Close ${title} preview`}
                    className="lg:hidden w-7 h-7 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <Link href={detailHref} className="block">
              <h3 className="font-display font-bold text-sm sm:text-[15px] text-white leading-snug line-clamp-1 hover:text-[#ED1C24] transition-colors">
                {title}
              </h3>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
