"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Clock, Search, TrendingUp, X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore.js";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useDebounce } from "@/hooks/useDebounce.js";
import { searchService } from "@/services/searchService.js";
import { TRENDING_SEARCHES } from "@/data/categories.js";
import { getTitleHref } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";

const SEARCH_TABS = ["All", "Dramas", "Movies", "Sports", "Kids", "Live TV"];

export default function SearchOverlay() {
  const searchOpen = useUIStore((s) => s.searchOpen);
  const closeSearch = useUIStore((s) => s.closeSearch);
  const recentSearches = useLibraryStore((s) => s.recentSearches);
  const addRecentSearch = useLibraryStore((s) => s.addRecentSearch);
  const clearRecentSearches = useLibraryStore((s) => s.clearRecentSearches);

  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 220);
  const inputRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useUIStore.getState().openSearch();
      } else if (e.key === "Escape" && useUIStore.getState().searchOpen) {
        closeSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeSearch]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    let active = true;
    const runSearch = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      const list = await searchService.searchCatalog(debouncedQuery, activeTab);
      if (active) {
        setResults(list.slice(0, 8));
        setLoading(false);
      }
    };
    runSearch();
    return () => {
      active = false;
    };
  }, [debouncedQuery, activeTab]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query);
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handlePickItem = (item) => {
    if (query.trim()) addRecentSearch(query);
    closeSearch();
    router.push(getTitleHref(item));
  };

  const handleChipClick = (term) => {
    setQuery(term);
    addRecentSearch(term);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search GammaFlix"
        >
          <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 pt-6 pb-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-display text-sm font-semibold text-[#A3A3A3]">
                Search GammaFlix Catalog
              </span>
              <button
                type="button"
                onClick={closeSearch}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="relative mb-5">
              <Search className="w-5 h-5 text-[#A3A3A3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies, Bangla classics, series, live channels, sports..."
                aria-label="Search titles, genres, cast, or channels"
                className="w-full pl-12 pr-24 py-4 rounded-2xl bg-[#111111] border border-white/15 focus:border-[#ED1C24] text-white placeholder-[#A3A3A3]/60 text-base sm:text-lg outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-14 top-1/2 -translate-y-1/2 px-2.5 py-1 text-xs text-[#A3A3A3] hover:text-white"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                aria-label="Go to search results page"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center gap-2 overflow-x-auto gf-no-scrollbar pb-2 mb-6">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeTab === tab
                      ? "bg-[#ED1C24] text-white"
                      : "bg-[#111111] text-[#A3A3A3] hover:text-white border border-white/12"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {!query.trim() ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Clock className="w-4 h-4 text-[#ED1C24]" />
                      Recent Searches
                    </h3>
                    {recentSearches.length > 0 && (
                      <button
                        type="button"
                        onClick={clearRecentSearches}
                        className="text-xs text-[#A3A3A3] hover:text-white transition-colors"
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                  {recentSearches.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => handleChipClick(term)}
                          className="px-3.5 py-2 rounded-xl bg-[#111111] hover:bg-[#191919] border border-white/12 text-sm text-white/90 transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#A3A3A3]">No recent searches yet.</p>
                  )}
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-white mb-3">
                    <TrendingUp className="w-4 h-4 text-[#ED1C24]" />
                    Trending Now
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleChipClick(term)}
                        className="px-3.5 py-2 rounded-xl bg-[#111111] hover:bg-[#191919] border border-white/12 text-sm text-white/90 transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-20 rounded-xl gf-shimmer" />
                ))}
              </div>
            ) : results.length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-[#A3A3A3]">
                    Showing top matches for <span className="text-white font-medium">"{query}"</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="text-xs font-medium text-[#ED1C24] hover:underline"
                  >
                    View full results page
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePickItem(item)}
                      className="flex items-center gap-3.5 p-2.5 rounded-xl bg-[#111111] hover:bg-[#191919] border border-white/12 hover:border-[#ED1C24]/60 text-left transition-all group"
                    >
                      <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0">
                        <PosterArt
                          src={item.poster || item.backdrop}
                          title={item.title || item.name}
                          artTheme={item.artTheme}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-semibold text-white group-hover:text-[#ED1C24] truncate transition-colors">
                          {item.title || item.name}
                        </p>
                        <p className="text-xs text-[#A3A3A3] mt-1 truncate">
                          {[
                            item.type?.toUpperCase(),
                            item.releaseYear || item.category,
                            item.language,
                            item.duration || item.nowPlaying,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-14 px-4 rounded-2xl bg-[#111111] border border-white/12">
                <p className="font-display text-lg font-semibold text-white mb-1">
                  No titles matched "{query}"
                </p>
                <p className="text-sm text-[#A3A3A3]">
                  Try searching by genre, language (Bangla, English, Korean), or channel name.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
