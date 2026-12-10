"use client";

import Link from "next/link";
import { useState } from "react";
import { Play, Radio } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

const NEWS_FILTERS = ["All", "Live Channels", "Documentaries"];

export default function NewsClient({ newsChannels = [], documentaries = [] }) {
  const [filter, setFilter] = useState("All");
  const heroItems = [...newsChannels, ...documentaries].slice(0, 4);
  const visibleNewsChannels = filter === "Documentaries" ? [] : newsChannels;
  const visibleDocumentaries = filter === "Live Channels" ? [] : documentaries;

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="news" items={heroItems} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            News &amp; Documentaries
          </h1>
          <CategoryFilterBar
            options={NEWS_FILTERS}
            value={filter}
            onChange={setFilter}
            label="Filter news by type"
          />
        </div>

        {visibleNewsChannels.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display font-bold text-lg text-white mb-4">
              Live Broadcast Desks
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
              {visibleNewsChannels.map((ch) => (
                <div
                  key={ch.id}
                  className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-white/12 bg-[#111111] transition-all hover:border-[#ED1C24]/60"
                >
                  <div className="relative aspect-[2/1] sm:aspect-video">
                    <PosterArt
                      src={ch.backdrop || ch.poster}
                      alt={`${ch.name} channel artwork`}
                      title={ch.name}
                      subtitle={ch.category}
                      artTheme={ch.artTheme}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ED1C24] text-white text-[10px] font-bold tracking-wider uppercase">
                      <Radio className="w-3 h-3" />
                      LIVE
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/70 text-xs font-mono-num font-bold text-white border border-white/15">
                      {ch.shortCode}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-3 sm:gap-4 sm:p-4">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                        {ch.name}
                      </h3>
                      <p className="text-xs text-[#ED1C24] mt-0.5 truncate">{ch.nowPlaying}</p>
                      <p className="text-[11px] text-[#A3A3A3] mt-1 font-mono-num">
                        Next: {ch.nextProgram}
                      </p>
                    </div>
                    <Link
                      href={`/live-tv?channel=${encodeURIComponent(ch.id)}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Watch Live
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {visibleDocumentaries.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-lg text-white mb-4">
              Documentary &amp; Current Affairs Specials
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5 pb-8">
              {visibleDocumentaries.map((item) => (
                <AdvancedMovieCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}

        {visibleNewsChannels.length === 0 && visibleDocumentaries.length === 0 && (
          <p className="rounded-xl border border-white/10 bg-[#111111] px-4 py-8 text-center text-sm text-white/60">
            No news content available.
          </p>
        )}
      </div>
    </div>
  );
}
