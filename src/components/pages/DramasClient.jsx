"use client";

import { useMemo, useState } from "react";
import { Clapperboard } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";
import ContentCarousel from "@/components/carousel/ContentCarousel.jsx";
import { ROUTES } from "@/lib/constants/routes.js";
import { getCatalogCategories } from "@/services/apiAdapters.js";

export default function DramasClient({
  initialItems = [],
  rakkhosNatok = [],
  paglaHawaOriginals = [],
}) {
  const [filter, setFilter] = useState("All");

  const featuredKeys = useMemo(() => {
    return new Set(
      [...rakkhosNatok, ...paglaHawaOriginals].map((item) => item.slug || item.id)
    );
  }, [rakkhosNatok, paglaHawaOriginals]);

  const commonDramas = useMemo(
    () =>
      initialItems.filter(
        (item, index, items) =>
          !featuredKeys.has(item.slug || item.id) &&
          items.findIndex((candidate) =>
            (candidate.slug || candidate.id) === (item.slug || item.id)
          ) === index
      ),
    [initialItems, featuredKeys]
  );

  const filtered = useMemo(() => {
    if (filter === "All") return commonDramas;
    return commonDramas.filter((item) =>
      [...(item.genres || []), item.category].some(
        (category) => typeof category === "string" && category.trim() === filter
      )
    );
  }, [commonDramas, filter]);
  const filterOptions = useMemo(
    () => ["All", ...getCatalogCategories(commonDramas)],
    [commonDramas]
  );
  const heroItems = [...paglaHawaOriginals, ...rakkhosNatok, ...commonDramas].slice(0, 4);

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="dramas" items={heroItems} />
      <div className="relative z-10 flex flex-col pt-2">
        <div className="order-2">
          <ContentCarousel
            title="Pagla Hawa Originals"
            cardSize="compact"
            items={paglaHawaOriginals}
            viewAllHref={`${ROUTES.PLAYLIST}/f1c6fc9e51f19f92a02c14b8633e6c`}
            variant="wide"
          />
          <ContentCarousel
            title="Rakkhos Natok"
            cardSize="compact"
            items={rakkhosNatok}
            viewAllHref={`${ROUTES.PLAYLIST}/1bd061732dc281d5ebd39db1df7960`}
            variant="wide"
          />
        </div>

        <div className="order-1 w-full px-4 pt-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                All Dramas
              </h1>
            </div>
            {filterOptions.length > 1 && (
              <CategoryFilterBar
                options={filterOptions}
                value={filter}
                onChange={setFilter}
                label="Filter dramas by API category"
              />
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="gf-video-card-grid pb-8">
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
    </div>
  );
}
