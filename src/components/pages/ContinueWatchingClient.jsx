"use client";

import Link from "next/link";
import { History, Play, Trash2 } from "lucide-react";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { ROUTES } from "@/lib/constants/routes.js";
import { formatTimecode } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function ContinueWatchingClient({ catalog = [] }) {
  const watchHistory = useLibraryStore((s) => s.watchHistory);
  const removeWatchHistoryItem = useLibraryStore((s) => s.removeWatchHistoryItem);
  const clearWatchHistory = useLibraryStore((s) => s.clearWatchHistory);
  const addToast = useUIStore((s) => s.addToast);

  const items = watchHistory
    .map((entry) => {
      const media = catalog.find((c) => c.id === entry.id);
      return media ? { ...entry, media } : null;
    })
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#ED1C24] mb-1.5">Watch History</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Continue Watching
            </h1>
            <p className="text-sm text-[#A3A3A3] mt-1">
              Resume playback right where you paused across movies and episodes.
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearWatchHistory();
                addToast("Watch history cleared", "info");
              }}
              className="px-4 py-2 rounded-xl bg-[#111111] hover:bg-[#ED1C24]/15 border border-white/12 text-xs font-semibold text-[#A3A3A3] hover:text-[#ED1C24] transition-colors"
            >
              Clear All History
            </button>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((entry) => (
              <div
                key={entry.id}
                className="rounded-2xl overflow-hidden bg-[#111111] border border-white/12 flex flex-col"
              >
                <div className="relative aspect-video">
                  <PosterArt
                    src={entry.media.backdrop || entry.media.poster}
                    title={entry.media.title}
                    artTheme={entry.media.artTheme}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/20">
                    <div
                      className="h-full bg-[#ED1C24]"
                      style={{ width: `${entry.progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display font-bold text-lg text-white truncate">
                      {entry.media.title}
                    </h2>
                    <p className="text-xs text-[#A3A3A3] mt-1 font-mono-num">
                      {entry.progressPercent}% completed · Resumes at{" "}
                      {formatTimecode(entry.progressSeconds)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 mt-4">
                    <Link
                      href={`/watch/${entry.episodeId || entry.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-xs font-semibold transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Resume
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        removeWatchHistoryItem(entry.id);
                        addToast(`Removed "${entry.media.title}" from history`, "info");
                      }}
                      aria-label={`Remove ${entry.media.title}`}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-[#ED1C24]/20 border border-white/12 text-[#A3A3A3] hover:text-[#ED1C24] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-4 rounded-2xl bg-[#111111] border border-white/12">
            <History className="w-10 h-10 text-[#ED1C24] mx-auto mb-3" />
            <h2 className="font-display text-xl font-bold text-white mb-1">
              No Watch History Yet
            </h2>
            <p className="text-sm text-[#A3A3A3] mb-6">
              Start streaming any movie or series and your progress will appear here.
            </p>
            <Link
              href={ROUTES.HOME}
              className="inline-flex px-5 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
            >
              Explore GammaFlix
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
