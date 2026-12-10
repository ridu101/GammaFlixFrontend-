"use client";

import { useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Info, ListVideo, Play } from "lucide-react";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import GammaVideoPlayer from "@/components/player/GammaVideoPlayer.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function WatchClient({
  media,
  parentSeries = null,
  seriesEpisodes = [],
  relatedMovies = [],
}) {
  const router = useRouter();

  const watchHistory = useLibraryStore((s) => s.watchHistory);
  const upsertWatchProgress = useLibraryStore((s) => s.upsertWatchProgress);
  const playerPrefs = useLibraryStore((s) => s.playerPrefs);
  const updatePlayerPrefs = useLibraryStore((s) => s.updatePlayerPrefs);

  const savedEntry = watchHistory.find(
    (item) => item.id === (parentSeries?.id || media?.id)
  );

  const handleProgressUpdate = useCallback(
    (progressSeconds, durationSeconds) => {
      if (!media) return;
      upsertWatchProgress({
        id: parentSeries?.id || media.id,
        episodeId: parentSeries ? media.id : null,
        type: parentSeries ? "series" : media.type || "movie",
        progressSeconds,
        durationSeconds,
      });
    },
    [media, parentSeries, upsertWatchProgress]
  );

  if (!media) {
    return (
      <div className="min-h-screen bg-[#080808] pt-32 pb-20 text-center px-4">
        <h1 className="font-display text-3xl font-bold text-white mb-3">Stream Unavailable</h1>
        <p className="text-[#A3A3A3] mb-6">Could not locate the requested stream ID.</p>
        <Link
          href="/"
          className="inline-flex px-5 py-2.5 rounded-xl bg-[#ED1C24] text-white text-sm font-semibold"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const currentEpIdx = seriesEpisodes.findIndex((e) => e.id === media.id);
  const prevEp = currentEpIdx > 0 ? seriesEpisodes[currentEpIdx - 1] : null;
  const nextEp =
    currentEpIdx >= 0 && currentEpIdx < seriesEpisodes.length - 1
      ? seriesEpisodes[currentEpIdx + 1]
      : null;

  return (
    <div className="min-h-screen bg-[#080808] pt-20 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {parentSeries && (
            <Link
              href={`/title/${parentSeries.slug}`}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#ED1C24] hover:underline font-medium"
            >
              <Info className="w-4 h-4" />
              All Seasons & Series Details
            </Link>
          )}
        </div>

        <GammaVideoPlayer
          title={media.title || media.name}
          subtitle={
            media.nowPlaying ||
            (media.artist ? `${media.artist} · ${media.genre}` : media.genres?.join(" · "))
          }
          videoUrl={media.videoUrl}
          poster={media.backdrop || media.poster}
          initialProgressSeconds={savedEntry?.progressSeconds || 0}
          skipIntroStart={media.skipIntroStart || 8}
          skipIntroEnd={media.skipIntroEnd || 24}
          hasPrevEpisode={Boolean(prevEp)}
          hasNextEpisode={Boolean(nextEp)}
          onPrevEpisode={prevEp ? () => router.push(`/watch/${prevEp.id}`) : null}
          onNextEpisode={nextEp ? () => router.push(`/watch/${nextEp.id}`) : null}
          autoplayNext={playerPrefs.autoplayNext}
          onToggleAutoplayNext={() =>
            updatePlayerPrefs({ autoplayNext: !playerPrefs.autoplayNext })
          }
          onProgressUpdate={handleProgressUpdate}
        />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
              {media.title || media.name}
            </h1>
            <p className="text-sm text-[#A3A3A3] leading-relaxed mb-4">
              {media.description || media.nowPlaying}
            </p>
            <div className="p-3.5 rounded-xl bg-[#111111] border border-white/12 text-xs text-[#A3A3A3] leading-relaxed">
              Demo Playback Notice: Streams use public demo video reels or the offline Canvas fallback reel. Quality, subtitle tracks, Skip Intro, and DRM licensing tiers are interactive demo controls prepared for adaptive HLS/DASH integration.
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#111111] border border-white/12 p-4">
              <h2 className="flex items-center gap-2 font-display font-semibold text-base text-white mb-3">
                <ListVideo className="w-4 h-4 text-[#ED1C24]" />
                {seriesEpisodes.length > 0 ? "Up Next in Series" : "Up Next on GammaFlix"}
              </h2>

              <div className="space-y-2.5">
                {seriesEpisodes.length > 0
                  ? seriesEpisodes.map((ep) => (
                      <Link
                        key={ep.id}
                        href={`/watch/${ep.id}`}
                        className={`flex items-center gap-3 p-2 rounded-xl transition-colors ${
                          ep.id === media.id
                            ? "bg-[#ED1C24]/18 border border-[#ED1C24]/45"
                            : "hover:bg-white/5"
                        }`}
                      >
                        <div className="w-20 aspect-video rounded-lg overflow-hidden shrink-0">
                          <PosterArt
                            src={parentSeries?.backdrop}
                            title={`E${ep.episodeNumber}`}
                            artTheme={ep.artTheme}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-white truncate">
                            S{ep.season}:E{ep.episodeNumber} · {ep.title}
                          </p>
                          <p className="text-[11px] text-[#A3A3A3] font-mono-num mt-0.5">
                            {ep.duration}
                          </p>
                        </div>
                        <Play className="w-3.5 h-3.5 text-[#ED1C24] shrink-0" />
                      </Link>
                    ))
                  : relatedMovies.map((rm) => (
                      <Link
                        key={rm.id}
                        href={`/watch/${rm.id}`}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors"
                      >
                        <div className="w-20 aspect-video rounded-lg overflow-hidden shrink-0">
                          <PosterArt
                            src={rm.backdrop || rm.poster}
                            title={rm.title}
                            artTheme={rm.artTheme}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-white truncate">{rm.title}</p>
                          <p className="text-[11px] text-[#A3A3A3] mt-0.5">
                            {rm.language} · {rm.duration}
                          </p>
                        </div>
                        <Play className="w-3.5 h-3.5 text-[#ED1C24] shrink-0" />
                      </Link>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
