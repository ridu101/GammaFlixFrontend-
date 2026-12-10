"use client";

import { useState } from "react";
import Link from "next/link";
import { Bookmark, Trash2 } from "lucide-react";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { ROUTES } from "@/lib/constants/routes.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";

export default function MyListClient({ catalog = [] }) {
  const [filterType, setFilterType] = useState("all");

  const myListIds = useLibraryStore((s) => s.myListIds);
  const removeFromMyList = useLibraryStore((s) => s.removeFromMyList);
  const addToast = useUIStore((s) => s.addToast);

  const savedItems = myListIds
    .map((id) => catalog.find((item) => item.id === id))
    .filter(Boolean)
    .filter((item) => filterType === "all" || item.type === filterType);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#ED1C24] mb-1.5">Saved Watchlist</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">My List</h1>
            <p className="text-sm text-[#A3A3A3] mt-1">
              Movies and series saved locally for quick streaming.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-xl bg-[#111111] border border-white/12">
            {[
              { id: "all", label: "All" },
              { id: "movie", label: "Movies" },
              { id: "series", label: "Series" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterType === tab.id
                    ? "bg-[#ED1C24] text-white"
                    : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {savedItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5 pb-8">
            {savedItems.map((item) => (
              <div key={item.id} className="space-y-2">
                <AdvancedMovieCard item={item} variant="standard" />
                <button
                  type="button"
                  onClick={() => {
                    removeFromMyList(item.id);
                    addToast(`Removed "${item.title}" from My List`, "info");
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#111111] hover:bg-[#ED1C24]/15 border border-white/12 hover:border-[#ED1C24]/40 text-xs text-[#A3A3A3] hover:text-[#ED1C24] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-4 rounded-2xl bg-[#111111] border border-white/12">
            <Bookmark className="w-10 h-10 text-[#ED1C24] mx-auto mb-3" />
            <h2 className="font-display text-xl font-bold text-white mb-1">
              Your Watchlist is Empty
            </h2>
            <p className="text-sm text-[#A3A3A3] mb-6">
              Bookmark any movie or web series across GammaFlix to save it here.
            </p>
            <Link
              href={ROUTES.MOVIES}
              className="inline-flex px-5 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
            >
              Browse Movies & Series
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
