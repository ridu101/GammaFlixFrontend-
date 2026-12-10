"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore.js";
import { getWatchHref } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function TrailerModal() {
  const trailerItem = useUIStore((s) => s.trailerItem);
  const closeTrailer = useUIStore((s) => s.closeTrailer);

  useEffect(() => {
    if (!trailerItem) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeTrailer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [trailerItem, closeTrailer]);

  return (
    <AnimatePresence>
      {trailerItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={closeTrailer}
          role="dialog"
          aria-modal="true"
          aria-label={`Trailer preview for ${trailerItem.title}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-[#111111] border border-white/15 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-xs text-[#ED1C24] font-semibold">Official Trailer Preview</p>
                <h3 className="font-display font-semibold text-base sm:text-lg text-white truncate">
                  {trailerItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeTrailer}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close trailer modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              {trailerItem.videoUrl ? (
                <video
                  src={trailerItem.videoUrl}
                  poster={trailerItem.backdrop || trailerItem.poster || undefined}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <PosterArt
                  src={trailerItem.backdrop || trailerItem.poster}
                  title={trailerItem.title}
                  artTheme={trailerItem.artTheme}
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-[#111111]">
              <p className="text-sm text-[#A3A3A3] line-clamp-2 max-w-2xl">
                {trailerItem.description}
              </p>
              <Link
                href={getWatchHref(trailerItem)}
                onClick={closeTrailer}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Full Feature
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
