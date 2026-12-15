"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Film, RotateCcw, Search } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";
import ContentCarousel from "@/components/carousel/ContentCarousel.jsx";
import { ROUTES } from "@/lib/constants/routes.js";
import { getCatalogCategories } from "@/services/apiAdapters.js";

const PAGE_SIZE = 12;

export default function MoviesClient({
  initialMovies = [],
  banglaClassics = [],
  banglaRomantic = [],
  actionMovies = [],
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [genre, setGenre] = useState(searchParams.get("genre") || "All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const g = searchParams.get("genre");
    if (g) setGenre(g);
  }, [searchParams]);

  const featuredKeys = useMemo(
    () =>
      new Set(
        [...banglaClassics, ...banglaRomantic, ...actionMovies].map(
          (item) => item.slug || item.id
        )
      ),
    [banglaClassics, banglaRomantic, actionMovies]
  );

  const allMovies = useMemo(
    () =>
      initialMovies.filter(
        (item, index, items) =>
          !featuredKeys.has(item.slug || item.id) &&
          items.findIndex(
            (candidate) =>
              (candidate.slug || candidate.id) === (item.slug || item.id)
          ) === index
      ),
    [initialMovies, featuredKeys]
  );

  const genreOptions = useMemo(
    () => ["All", ...getCatalogCategories(allMovies)],
    [allMovies]
  );

  const filteredMovies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allMovies.filter((movie) => {
      if (
        genre !== "All" &&
        ![...(movie.genres || []), movie.category].some(
          (category) =>
            typeof category === "string" && category.trim() === genre
        )
      ) {
        return false;
      }
      if (!q) return true;
      return `${movie.title || ""} ${movie.description || ""} ${
        (movie.genres || []).join(" ")
      } ${movie.director || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [allMovies, genre, query]);

  const displayed = filteredMovies.slice(0, visibleCount);
  const heroItems = [
    ...banglaClassics,
    ...banglaRomantic,
    ...actionMovies,
    ...initialMovies,
  ]
    .filter(
      (movie, index, movies) =>
        movie &&
        movies.findIndex(
          (candidate) =>
            candidate &&
            (candidate.slug || candidate.id) === (movie.slug || movie.id)
        ) === index
    )
    .slice(0, 4);

  const resetFilters = () => {
    setGenre("All");
    setQuery("");
    setVisibleCount(PAGE_SIZE);
    router.replace("/movies");
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="movies" items={heroItems} />

      <div className="relative z-10 flex flex-col pt-2">
        <div className="order-2">
          <ContentCarousel
            title="Bangla Classic Movies"
            cardSize="compact"
            items={banglaClassics}
            viewAllHref={`${ROUTES.PLAYLIST}/f78673d9b6f260098638731bea6e3f`}
            variant="standard"
          />
          <ContentCarousel
            title="Bangla Romantic Movies"
            cardSize="compact"
            items={banglaRomantic}
            viewAllHref={`${ROUTES.PLAYLIST}/845171d4512649937ec69499dc615b`}
            variant="standard"
          />
          <ContentCarousel
            title="Action Movies"
            cardSize="compact"
            items={actionMovies}
            viewAllHref={`${ROUTES.PLAYLIST}/b183c7077d8b5fd32d604a09cf55eb`}
            variant="wide"
          />
        </div>

        <div className="order-1 w-full px-4 pt-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-5">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              All Movies
            </h1>
          </div>

          <div className="mb-6 space-y-3">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-3">
              <div className="relative md:col-span-8">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search movie title or director..."
                  aria-label="Filter movies by search query"
                  className="h-10 w-full rounded-lg border border-white/12 bg-[#111111] py-2 pl-9 pr-3 text-xs text-white outline-none placeholder:text-[#A3A3A3]/60 focus:border-[#ED1C24]"
                />
              </div>
            </div>

            {genreOptions.length > 1 && (
              <CategoryFilterBar
                options={genreOptions}
                value={genre}
                onChange={(nextGenre) => {
                  setGenre(nextGenre);
                  setVisibleCount(PAGE_SIZE);
                  router.replace(
                    nextGenre === "All"
                      ? "/movies"
                      : `/movies?genre=${encodeURIComponent(nextGenre)}`
                  );
                }}
                label="Filter movies by API category"
              />
            )}
          </div>

          <div className="flex items-center justify-between mb-5 text-xs sm:text-sm text-[#A3A3A3]">
            <span className="font-mono-num">{filteredMovies.length} titles available</span>
            {(genre !== "All" || query) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-[#ED1C24] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset filters
              </button>
            )}
          </div>

          {displayed.length > 0 ? (
            <>
              <div className="gf-video-card-grid pb-8">
                {displayed.map((movie) => (
                  <AdvancedMovieCard key={movie.id} item={movie} variant="standard" />
                ))}
              </div>

              {visibleCount < filteredMovies.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    className="px-6 py-3 rounded-xl bg-[#111111] hover:bg-[#ED1C24] border border-white/15 text-sm font-semibold text-white transition-colors"
                  >
                    Load More Movies
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 px-4 rounded-2xl bg-[#111111] border border-white/12">
              <Film className="w-10 h-10 text-[#ED1C24] mx-auto mb-3" />
              <h2 className="font-display text-xl font-bold text-white mb-1">
                No Movies Found
              </h2>
              <p className="text-sm text-[#A3A3A3] mb-5">
                Try clearing one of the active filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#ED1C24] text-white text-sm font-semibold"
              >
                Show All Movies
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
