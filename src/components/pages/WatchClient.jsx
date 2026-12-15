"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import GammaVideoPlayer from "@/components/player/GammaVideoPlayer.jsx";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import { watchService } from "@/services/watchService.js";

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
  const [streamUrl, setStreamUrl] = useState("");
  const [streamError, setStreamError] = useState("");
  const [streamLoading, setStreamLoading] = useState(Boolean(media));

  useEffect(() => {
    if (!media) return undefined;
    let active = true;
    setStreamUrl("");
    setStreamError("");
    setStreamLoading(true);

    watchService
      .getVideo(media)
      .then((result) => {
        if (!active) return;
        setStreamUrl(result.streamUrl);
        setStreamError(result.error);
        setStreamLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setStreamError(error?.message || "The watch API request failed.");
        setStreamLoading(false);
      });

    return () => {
      active = false;
    };
  }, [media?.id, media?.slug]);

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
  const recommendations = relatedMovies.filter((item) => item.id !== media.id);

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
          videoUrl={streamUrl}
          externalError={streamLoading ? "" : streamError}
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

      </div>
      {recommendations.length > 0 && (
        <section className="relative z-10 py-3 sm:py-4">
          <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
            <h2 className="mb-3 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              More Like This
            </h2>
            <div className="gf-video-card-grid">
              {recommendations.map((item) => (
                <AdvancedMovieCard key={item.id} item={item} variant="standard" />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
