"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Film, RotateCcw, Search } from "lucide-react";
import { GENRES, LANGUAGES, YEARS } from "@/data/categories.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

const PAGE_SIZE = 12;

export default function MoviesClient({ initialMovies = [] }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [genre, setGenre] = useState(searchParams.get("genre") || "All");
  const [language, setLanguage] = useState(searchParams.get("lang") || "All");
  const [year, setYear] = useState("All");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "popularity");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const g = searchParams.get("genre");
    const l = searchParams.get("lang");
    const s = searchParams.get("sort");
    if (g) setGenre(g);
    if (l) setLanguage(l);
    if (s) setSortBy(s);
  }, [searchParams]);

  const filteredMovies = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = initialMovies.filter((m) => {
      if (genre === "Bangla Romantic") {
        if (!(m.isBanglaRomantic || (m.isBangla && (m.genres || []).includes("Romance")))) {
          return false;
        }
      } else if (genre !== "All" && !(m.genres || []).includes(genre)) {
        return false;
      }
      if (language !== "All" && m.language !== language) return false;
      if (year === "Classic (Pre-2000)" && m.releaseYear >= 2000) return false;
      if (year !== "All" && year !== "Classic (Pre-2000)" && String(m.releaseYear) !== year) {
        return false;
      }
      if (q) {
        const hay = `${m.title} ${m.description} ${(m.genres || []).join(" ")} ${m.director || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "latest") return b.releaseYear - a.releaseYear;
      return (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0) || b.rating - a.rating;
    });
  }, [initialMovies, genre, language, year, sortBy, query]);

  const displayed = filteredMovies.slice(0, visibleCount);
  const featuredBanner = initialMovies.find((movie) => movie.id === "movie-003");
  const supportingMovies = initialMovies
    .filter((movie) => movie.id !== "movie-003" && !movie.featured)
    .slice(0, 3);
  const heroItems = [featuredBanner, ...supportingMovies, ...initialMovies]
    .filter(
      (movie, index, movies) =>
        movie &&
        movies.findIndex((candidate) => candidate?.id === movie.id) === index
    )
    .slice(0, 4);

  const resetFilters = () => {
    setGenre("All");
    setLanguage("All");
    setYear("All");
    setSortBy("popularity");
    setQuery("");
    setVisibleCount(PAGE_SIZE);
    router.replace("/movies");
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="movies" items={heroItems} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-5">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Explore Movies
          </h1>
        </div>

        <div className="mb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-12 md:gap-3">
            <div className="relative col-span-2 md:col-span-5">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search movie title or director..."
                aria-label="Filter movies by search query"
                className="h-9 w-full rounded-lg border border-white/12 bg-[#111111] py-2 pl-9 pr-3 text-xs text-white outline-none placeholder:text-[#A3A3A3]/60 focus:border-[#ED1C24]"
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by language"
                className="h-9 w-full rounded-lg border border-white/12 bg-[#111111] px-3 text-xs text-white outline-none focus:border-[#ED1C24]"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l === "All" ? "All Languages" : l}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <select
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Filter by release year"
                className="h-9 w-full rounded-lg border border-white/12 bg-[#111111] px-3 text-xs text-white outline-none focus:border-[#ED1C24]"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y === "All" ? "All Years" : y}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2 md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                aria-label="Sort movies"
                className="h-9 w-full rounded-lg border border-white/12 bg-[#111111] px-3 text-xs text-white outline-none focus:border-[#ED1C24]"
              >
                <option value="popularity">Sort: Popularity</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="latest">Sort: Latest Releases</option>
              </select>
            </div>
          </div>

          <CategoryFilterBar
            options={GENRES}
            value={genre}
            onChange={(nextGenre) => {
              setGenre(nextGenre);
              setVisibleCount(PAGE_SIZE);
            }}
            label="Filter movies by genre"
          />
        </div>

        <div className="flex items-center justify-between mb-5 text-xs sm:text-sm text-[#A3A3A3]">
          <span className="font-mono-num">{filteredMovies.length} titles available</span>
          {(genre !== "All" || language !== "All" || year !== "All" || sortBy !== "popularity" || query) && (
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
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5 pb-8">
              {displayed.map((movie) => (
                <AdvancedMovieCard key={movie.id} item={movie} variant="standard" />
              ))}
            </div>

            {visibleCount < filteredMovies.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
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
            <h2 className="font-display text-xl font-bold text-white mb-1">No Movies Found</h2>
            <p className="text-sm text-[#A3A3A3] mb-5">
              Try clearing one of your active language, year, or genre filters.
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
  );
}
