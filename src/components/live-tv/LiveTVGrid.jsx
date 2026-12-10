"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { liveTVService } from "@/services/liveTVService.js";
import ChannelCard from "@/components/live-tv/ChannelCard.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

export default function LiveTVGrid({
  initialChannels = [],
  categories = [],
}) {
  const [channels, setChannels] = useState(initialChannels);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    let active = true;
    liveTVService.searchChannels(searchQuery).then((result) => {
      if (active) {
        setChannels(result);
      }
    });
    return () => {
      active = false;
    };
  }, [searchQuery]);

  const channelGroups = useMemo(() => {
    const matchingChannels =
      selectedCategory === "All"
        ? channels
        : channels.filter((channel) => channel.category === selectedCategory);
    const categoryOrder = categories.filter((categoryName) => categoryName !== "All");
    const orderedCategories = categoryOrder.length
      ? categoryOrder
      : [...new Set(matchingChannels.map((channel) => channel.category))];

    return orderedCategories
      .map((categoryName) => ({
        name: categoryName,
        channels: matchingChannels.filter((channel) => channel.category === categoryName),
      }))
      .filter((group) => group.channels.length > 0);
  }, [categories, channels, selectedCategory]);

  const filterCategories = useMemo(
    () => ["All", ...categories.filter((categoryName) => categoryName !== "All")],
    [categories]
  );

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="live-tv" items={initialChannels.slice(0, 4)} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <h1 className="shrink-0 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Live TV
          </h1>
          <CategoryFilterBar
            options={filterCategories}
            value={selectedCategory}
            onChange={setSelectedCategory}
            label="Filter live TV by category"
            className="md:flex-1"
          />
          <div className="relative w-full sm:w-64 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search channels..."
              aria-label="Search Live TV channels"
              className="h-9 w-full rounded-lg border border-white/12 bg-[#111111] py-2 pl-9 pr-9 text-xs text-white outline-none placeholder:text-[#A3A3A3] focus:border-[#ED1C24] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear channel search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A3A3A3] hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-7">
          {channelGroups.map((group) => (
            <section key={group.name}>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-4 w-1 rounded-full bg-[#ED1C24]" aria-hidden="true" />
                <h2 className="font-display text-sm font-bold text-white">{group.name}</h2>
                <span className="text-[10px] font-mono-num text-[#737373]">
                  {String(group.channels.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex gap-3 overflow-x-auto gf-no-scrollbar pb-2">
                {group.channels.map((channel) => (
                  <ChannelCard key={channel.id} channel={channel} />
                ))}
              </div>
            </section>
          ))}

          {channelGroups.length === 0 && (
            <div className="rounded-2xl bg-[#111111] border border-white/12 p-10 text-center">
              <p className="font-display font-bold text-lg text-white">
                No matching channels
              </p>
              <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1">
                Try another search or clear the current query.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-4 px-4 py-2 rounded-xl bg-[#ED1C24] text-white text-xs font-semibold"
              >
                Show All Channels
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
