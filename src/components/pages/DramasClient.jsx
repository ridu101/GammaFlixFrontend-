"use client";

import { useMemo, useState } from "react";
import { Clapperboard } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

const DRAMA_FILTERS = ["All", "Family", "Romance", "Mystery"];

export default function DramasClient({ initialItems = [] }) {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return initialItems;
    return initialItems.filter((item) => (item.genres || []).includes(filter));
  }, [initialItems, filter]);
  const heroItems = initialItems.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="dramas" items={heroItems} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Dramas
          </h1>
          <CategoryFilterBar
            options={DRAMA_FILTERS}
            value={filter}
            onChange={setFilter}
            label="Filter dramas by genre"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5 pb-8">
            {filtered.map((item) => (
              <AdvancedMovieCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-[#111111] border border-white/12 text-center">
            <Clapperboard className="w-8 h-8 text-[#ED1C24] mx-auto mb-2" />
            <p className="text-white font-semibold">No dramas matched &ldquo;{filter}&rdquo;</p>
          </div>
        )}
      </div>
    </div>
  );
}
