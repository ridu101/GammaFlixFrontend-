"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  Check,
  Film,
  Play,
  Share2,
  Star,
  UserCheck,
} from "lucide-react";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { getWatchHref } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import MagneticButton from "@/components/ui/MagneticButton.jsx";

export default function TitleDetailsClient({
  item,
  episodes = [],
  similar = [],
}) {
  const router = useRouter();
  const [selectedSeason, setSelectedSeason] = useState(1);

  const myListIds = useLibraryStore((s) => s.myListIds);
  const toggleMyList = useLibraryStore((s) => s.toggleMyList);
  const openTrailer = useUIStore((s) => s.openTrailer);
  const addToast = useUIStore((s) => s.addToast);

  if (!item) {
    return (
      <div className="min-h-screen bg-[#080808] pt-32 pb-20 text-center px-4">
        <h1 className="font-display text-3xl font-bold text-white mb-3">Title Not Found</h1>
        <p className="text-[#A3A3A3] mb-6">
          The requested movie or series is unavailable in the catalog.
        </p>
        <Link
          href="/"
          className="inline-flex px-5 py-2.5 rounded-xl bg-[#ED1C24] text-white text-sm font-semibold"
        >
          Back to GammaFlix Home
        </Link>
      </div>
    );
  }

  const inList = myListIds.includes(item.id);
  const seasons =
    item.type === "series"
      ? Array.from(new Set(episodes.map((e) => e.season))).sort((a, b) => a - b)
      : [];
  const seasonEpisodes = episodes.filter((e) => e.season === selectedSeason);

  const handleToggleList = () => {
    const added = toggleMyList(item.id);
    addToast(
      added ? `Added "${item.title}" to My List` : `Removed "${item.title}" from My List`,
      added ? "success" : "info"
    );
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
      addToast("Title link copied to clipboard", "success");
    } catch {
      addToast("Share link ready!", "info");
    }
  };

  const firstEpisode = seasonEpisodes[0] || episodes[0];

  return (
    <div className="min-h-screen bg-[#080808] pb-16">
      <section className="relative isolate h-[78svh] min-h-[560px] max-h-[820px] overflow-hidden sm:h-[78svh] lg:h-[78svh]">
        <div className="absolute inset-0">
          <PosterArt
            src={item.backdrop || item.poster}
            alt={item.title}
            title={item.title}
            artTheme={item.artTheme}
            variant="hero"
            priority
          />
          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(8,8,8,0.82)_0%,rgba(8,8,8,0.48)_38%,rgba(8,8,8,0.12)_72%,transparent_100%),linear-gradient(0deg,rgba(8,8,8,0.72)_0%,rgba(8,8,8,0.24)_32%,transparent_68%)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-center px-4 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28 lg:px-8 lg:pb-16 lg:pt-32 xl:px-10">
            <div className="w-full max-w-2xl lg:translate-y-8">
              <span className="mb-2 inline-flex items-center rounded-full border border-white/15 bg-[#080808]/45 px-2 py-0.5 shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
                <GammaFlixLogo className="h-3.5 w-auto sm:h-4" />
              </span>

              <h1 className="mb-3 max-w-2xl font-display text-xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-2xl lg:text-3xl">
                {item.title}
              </h1>

              <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#D4D4D4] sm:text-xs">
                <span className="inline-flex items-center gap-1 text-white font-semibold font-mono-num">
                  <Star className="w-4 h-4 text-[#F59E0B] fill-current" />
                  {item.rating}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{item.releaseYear}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{item.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{item.language}</span>
                <span aria-hidden="true">·</span>
                <span>{(item.genres || []).join(" / ")}</span>
              </div>

              <p className="mb-4 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
                {item.description}
              </p>

              <div className="mb-4 flex flex-wrap items-center gap-1.5 sm:mb-5 sm:gap-2">
                <MagneticButton
                  onClick={() =>
                    router.push(
                      firstEpisode ? `/watch/${firstEpisode.id}` : getWatchHref(item)
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#ED1C24] px-3 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(237,28,36,0.32)] whitespace-nowrap hover:bg-[#B5121B]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {firstEpisode
                    ? `Play S${firstEpisode.season}:E${firstEpisode.episodeNumber}`
                    : "Play Now"}
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => openTrailer(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap hover:bg-white/16"
                >
                  <Film className="h-3.5 w-3.5 text-[#ED1C24]" />
                  Watch Trailer
                </button>

                <button
                  type="button"
                  onClick={handleToggleList}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    inList
                      ? "bg-[#ED1C24]/15 border-[#ED1C24]/50 text-white"
                      : "bg-[#111111] border-white/15 text-white hover:border-white/35"
                  }`}
                >
                  {inList ? <Check className="w-4 h-4 text-[#ED1C24]" /> : <Bookmark className="w-4 h-4" />}
                  {inList ? "In My List" : "Add to My List"}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share this title"
                  className="rounded-lg border border-white/15 bg-[#111111] p-2 text-white/80 transition-colors hover:border-white/35 hover:text-white"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid max-w-3xl grid-cols-1 gap-4 border-t border-white/20 pt-5 text-sm sm:grid-cols-2">
                <div>
                  <span className="text-xs text-[#A3A3A3] block mb-1">Director / Creator</span>
                  <span className="text-white font-medium inline-flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-[#ED1C24]" />
                    {item.director || "GammaFlix Studios"}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#A3A3A3] block mb-1">Cast & Ensemble</span>
                  <span className="text-[#F2F2F2]/90">
                    {(item.cast || []).join(", ") || "Featured Cast"}
                  </span>
                </div>
              </div>
            </div>
        </div>
      </section>

      {item.type === "series" && episodes.length > 0 && (
        <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display font-bold text-2xl text-white">Episodes</h2>
            </div>

            {seasons.length > 0 && (
              <div className="flex items-center gap-2 p-1 rounded-xl bg-[#111111] border border-white/12">
                {seasons.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSeason(s)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      selectedSeason === s
                        ? "bg-[#ED1C24] text-white"
                        : "text-[#A3A3A3] hover:text-white"
                    }`}
                  >
                    Season {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seasonEpisodes.map((ep, idx) => {
              const nextEp = seasonEpisodes[idx + 1];
              return (
                <Link
                  key={ep.id}
                  href={`/watch/${ep.id}`}
                  className="group flex flex-col sm:flex-row gap-4 p-3.5 rounded-2xl bg-[#111111] hover:bg-[#191919] border border-white/12 hover:border-[#ED1C24]/50 transition-all"
                >
                  <div className="relative w-full sm:w-44 aspect-video rounded-xl overflow-hidden shrink-0">
                    <PosterArt
                      src={item.backdrop}
                      title={`E${ep.episodeNumber} · ${ep.title}`}
                      artTheme={ep.artTheme || item.artTheme}
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-10 h-10 rounded-full bg-[#ED1C24] text-white flex items-center justify-center">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#A3A3A3] mb-1">
                        <span className="font-mono-num text-[#ED1C24] font-semibold">
                          S{ep.season} · E{ep.episodeNumber}
                        </span>
                        <span className="font-mono-num">{ep.duration}</span>
                      </div>
                      <h3 className="font-display font-semibold text-base text-white group-hover:text-[#ED1C24] transition-colors truncate">
                        {ep.title}
                      </h3>
                      <p className="text-xs text-[#A3A3A3] mt-1 line-clamp-2 leading-relaxed">
                        {ep.description}
                      </p>
                    </div>
                    {nextEp && (
                      <p className="text-[11px] text-white/50 mt-2 truncate">
                        Next: E{nextEp.episodeNumber} · {nextEp.title}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {similar.length > 0 && (
        <section className="relative z-10 py-3 sm:py-4">
          <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
            <div className="mb-3">
              <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                More Like This
              </h2>
            </div>
            <div className="gf-video-card-grid">
              {similar.map((similarItem) => (
                <AdvancedMovieCard
                  key={similarItem.id}
                  item={similarItem}
                  variant="standard"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
