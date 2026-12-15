"use client";

import { useMemo, useState } from "react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";
import { getCatalogCategories } from "@/services/apiAdapters.js";

export default function KidsClient({ items = [] }) {
  const [category, setCategory] = useState("All");
  const categoryOptions = useMemo(
    () => ["All", ...getCatalogCategories(items)],
    [items]
  );

  const filtered =
    category === "All"
      ? items
      : items.filter((item) =>
          [...(item.genres || []), item.category].some(
            (itemCategory) =>
              typeof itemCategory === "string" &&
              itemCategory.trim() === category
          )
        );

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="kids" items={items.slice(0, 4)} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Cartoons, Wonder &amp; Adventure
          </h1>
          {categoryOptions.length > 1 && (
            <CategoryFilterBar
              options={categoryOptions}
              value={category}
              onChange={setCategory}
              label="Filter kids content by API category"
            />
          )}
        </div>

        <div className="gf-video-card-grid pb-8">
          {filtered.map((item) => (
            <AdvancedMovieCard key={item.id} item={item} variant="standard" />
          ))}
        </div>
      </div>
    </div>
  );
}
