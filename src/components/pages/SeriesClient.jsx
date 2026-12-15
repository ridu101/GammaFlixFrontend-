"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Play, Tv } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";
import { getCatalogCategories } from "@/services/apiAdapters.js";

export default function SeriesClient({ initialSeries = [], latestEpisodes = [] }) {
  const [genre, setGenre] = useState("All");
  const genreOptions = useMemo(
    () => ["All", ...getCatalogCategories(initialSeries)],
    [initialSeries]
  );

  const filtered = useMemo(() => {
    if (genre === "All") return initialSeries;
    return initialSeries.filter((item) =>
      [...(item.genres || []), item.category].some(
        (category) => typeof category === "string" && category.trim() === genre
      )
    );
  }, [initialSeries, genre]);
  const heroItems = initialSeries.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="series" items={heroItems} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Web Series & Originals
          </h1>
          {genreOptions.length > 1 && (
            <CategoryFilterBar
              options={genreOptions}
              value={genre}
              onChange={setGenre}
              label="Filter series by API category"
            />
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="gf-video-card-grid pb-8">
            {filtered.map((item) => (
              <AdvancedMovieCard key={item.id} item={item} variant="original" />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-[#111111] border border-white/12 text-center mb-14">
            <Tv className="w-8 h-8 text-[#ED1C24] mx-auto mb-2" />
            <p className="text-white font-semibold">No series matched "{genre}"</p>
          </div>
        )}

        <section>
          <h2 className="font-display font-bold text-2xl text-white mb-4">Latest Episodes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestEpisodes.map((ep) => (
              <Link
                key={ep.id}
                href={`/watch/${ep.id}`}
                className="group flex gap-3.5 p-3 rounded-2xl bg-[#111111] hover:bg-[#191919] border border-white/12 hover:border-[#ED1C24]/60 transition-all"
              >
                <div className="relative w-32 aspect-video rounded-xl overflow-hidden shrink-0">
                  <PosterArt
                    src={ep.backdrop || ep.poster || ep.seriesBackdrop}
                    alt={`${ep.title} episode artwork`}
                    title={`S${ep.season}:E${ep.episodeNumber}`}
                    artTheme={ep.artTheme}
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5 text-white fill-current" />
                  </span>
                </div>
                <div className="min-w-0 flex-1 flex flex-col justify-center">
                  <p className="text-[11px] font-medium text-[#ED1C24] truncate">
                    {ep.seriesTitle} · S{ep.season} E{ep.episodeNumber}
                  </p>
                  <h3 className="font-display font-semibold text-sm text-white truncate mt-0.5">
                    {ep.title}
                  </h3>
                  <p className="text-xs text-[#A3A3A3] font-mono-num mt-1">{ep.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
