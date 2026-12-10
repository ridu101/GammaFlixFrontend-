"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchService } from "@/services/searchService.js";
import { useDebounce } from "@/hooks/useDebounce.js";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { TRENDING_SEARCHES } from "@/data/categories.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";

const CATEGORIES = ["All", "Dramas", "Movies", "Sports", "Kids", "Live TV"];

export default function SearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("All");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 220);
  const addRecentSearch = useLibraryStore((s) => s.addRecentSearch);

  useEffect(() => {
    const paramQ = searchParams.get("q");
    if (paramQ !== null && paramQ !== query) {
      setQuery(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    searchService.searchCatalog(debouncedQuery, category).then((list) => {
      if (active) {
        setResults(list);
        setLoading(false);
        if (debouncedQuery.trim()) {
          addRecentSearch(debouncedQuery.trim());
        }
      }
    });
    return () => {
      active = false;
    };
  }, [debouncedQuery, category, addRecentSearch]);

  const handleInputChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      router.replace(`/search?q=${encodeURIComponent(val)}`);
    } else {
      router.replace("/search");
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold text-[#ED1C24] mb-1.5">Catalog Discovery</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Search GammaFlix
          </h1>
          <div className="relative">
            <Search className="w-5 h-5 text-[#A3A3A3] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Search titles, genres, cast, directors, channels..."
              aria-label="Search GammaFlix catalog"
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-[#111111] border border-white/15 focus:border-[#ED1C24] text-white placeholder-[#A3A3A3]/60 outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleInputChange("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#A3A3A3] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {TRENDING_SEARCHES.slice(0, 6).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleInputChange(term)}
                className="px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-[#191919] border border-white/12 hover:border-[#ED1C24]/50 text-xs text-[#A3A3A3] hover:text-white transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto gf-no-scrollbar mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                category === cat
                  ? "bg-[#ED1C24] text-white"
                  : "bg-[#111111] text-[#A3A3A3] hover:text-white border border-white/12"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-video rounded-xl gf-shimmer" />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2 sm:gap-5 pb-8">
            {results.map((item) => (
              <AdvancedMovieCard
                key={item.id}
                item={item}
                variant={item.type === "channel" ? "channel" : "standard"}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 rounded-2xl bg-[#111111] border border-white/12 px-4">
            <p className="font-display text-xl font-bold text-white mb-2">
              No results for &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-[#A3A3A3]">
              Check your spelling or pick a trending search chip above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
