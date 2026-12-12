"use client";

import { useState } from "react";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

const SPORT_CATEGORIES = ["All", "Cricket", "Football", "Motorsport", "Badminton", "Athletics"];

export default function SportsClient({ initialMatches = [] }) {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? initialMatches
      : initialMatches.filter((m) => m.category === category);

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="sports" items={initialMatches.slice(0, 4)} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Matches & Highlights
          </h1>
          <CategoryFilterBar
            options={SPORT_CATEGORIES}
            value={category}
            onChange={setCategory}
            label="Filter sports by category"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5 pb-8">
          {filtered.map((item) => (
            <AdvancedMovieCard key={item.id} item={item} variant="wide" />
          ))}
        </div>
      </div>
    </div>
  );
}
