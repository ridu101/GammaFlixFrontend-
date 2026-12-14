"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Search,
  Tv,
  UsersRound,
  X,
} from "lucide-react";
import { liveTVService } from "@/services/liveTVService.js";
import ChannelPlayerPanel from "@/components/live-tv/ChannelPlayerPanel.jsx";
import ChannelLogo from "@/components/live-tv/ChannelLogo.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

function ChannelChoice({ channel, selected = false, compact = false, onSelect }) {
  const accent = channel.artTheme?.primary || "#ED1C24";

  return (
    <button
      type="button"
      onClick={() => onSelect(channel)}
      aria-pressed={selected}
      aria-label={`Watch ${channel.name} preview`}
      className={`group flex shrink-0 items-center text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24] ${
        compact
          ? "w-full gap-3 rounded-xl p-2 hover:bg-white/[0.05]"
          : "w-[100px] flex-col gap-2 rounded-2xl p-2 text-center hover:bg-white/[0.05] sm:w-[112px]"
      }`}
    >
      <span
        className={`relative grid shrink-0 place-items-center rounded-full border bg-[#151515] transition-all ${
          compact ? "h-14 w-14" : "h-24 w-24"
        } ${
          selected
            ? "border-[#ED1C24] ring-2 ring-[#ED1C24]/30"
            : "border-white/15 group-hover:border-white/40"
        }`}
        style={{ boxShadow: selected ? `0 0 24px ${accent}3A` : undefined }}
      >
        <ChannelLogo channel={channel} size={compact ? 56 : 96} />
        <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#111] bg-[#FF3942]" />
      </span>
      <span className={`${compact ? "min-w-0 flex-1" : "w-full"}`}>
        <span className="block truncate text-xs font-semibold text-white group-hover:text-[#FF5A60]">
          {channel.name}
        </span>
        <span className="mt-0.5 block truncate text-[10px] text-[#A3A3A3]">
          {channel.category}
          {compact && channel.viewers && ` · ${channel.viewers}`}
        </span>
        {compact && (
          <span className="mt-1 block truncate text-[10px] text-[#D4D4D4]">
            {channel.nowPlaying}
          </span>
        )}
      </span>
      {compact && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[#737373] group-hover:text-white"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

function ChannelList({ channels, selectedChannel, onSelect, compact = false }) {
  return (
    <div className={compact ? "space-y-1" : "grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-10"}>
      {channels.map((channel) => (
        <ChannelChoice
          key={channel.id}
          channel={channel}
          selected={selectedChannel?.id === channel.id}
          compact={compact}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default function LiveTVGrid({
  initialChannels = [],
  categories = [],
}) {
  const [channels, setChannels] = useState(initialChannels);
  const [selectedChannel, setSelectedChannel] = useState(initialChannels[0] || null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("related");
  const [expandedGroups, setExpandedGroups] = useState({});
  const [loadError, setLoadError] = useState("");
  const hasAppliedChannelParam = useRef(false);
  const playerRef = useRef(null);

  useEffect(() => {
    let active = true;

    liveTVService
      .searchChannels(searchQuery)
      .then((result) => {
        if (!active) return;
        setChannels(result);
        setLoadError("");
        setSelectedChannel((current) => {
          if (current && result.some((channel) => channel.id === current.id)) {
            return result.find((channel) => channel.id === current.id);
          }
          return result[0] || null;
        });
      })
      .catch(() => {
        if (active) {
          setLoadError("Channels could not be loaded. Please try again.");
        }
      });

    return () => {
      active = false;
    };
  }, [searchQuery]);

  useEffect(() => {
    if (hasAppliedChannelParam.current || channels.length === 0) return;

    hasAppliedChannelParam.current = true;
    const channelId = new URLSearchParams(window.location.search).get("channel");
    if (!channelId) return;

    const requestedChannel = channels.find(
      (channel) => channel.id === channelId || channel.slug === channelId
    );
    if (requestedChannel) {
      setSelectedChannel(requestedChannel);
      setActiveTab("related");
    }
  }, [channels]);

  const filterCategories = useMemo(
    () => ["All", ...categories.filter((categoryName) => categoryName !== "All")],
    [categories]
  );

  const visibleChannels = useMemo(() => {
    if (selectedCategory === "All") return channels;
    return channels.filter((channel) => channel.category === selectedCategory);
  }, [channels, selectedCategory]);

  const recommendedChannels = useMemo(() => {
    if (!selectedChannel) return channels.slice(0, 6);
    const related = channels.filter(
      (channel) =>
        channel.id !== selectedChannel.id &&
        channel.category === selectedChannel.category
    );
    const others = channels.filter(
      (channel) =>
        channel.id !== selectedChannel.id &&
        channel.category !== selectedChannel.category
    );
    return [...related, ...others].slice(0, 6);
  }, [channels, selectedChannel]);

  const channelGroups = useMemo(() => {
    const orderedCategories = categories.filter((categoryName) => categoryName !== "All");
    const categoryNames = orderedCategories.length
      ? orderedCategories
      : [...new Set(visibleChannels.map((channel) => channel.category))];

    return categoryNames
      .map((name) => ({
        name,
        channels: visibleChannels.filter((channel) => channel.category === name),
      }))
      .filter((group) => group.channels.length > 0);
  }, [categories, visibleChannels]);

  function selectChannel(channel) {
    setSelectedChannel(channel);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-[#080808] px-4 pb-16 pt-24 sm:px-6 lg:px-10 xl:px-14 lg:pb-20 lg:pt-28">
      <div className="w-full">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4 lg:mb-7">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Live TV
            </h1>
          </div>

          <div className="relative hidden w-full max-w-xs sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search channels..."
              aria-label="Search Live TV channels"
              className="h-10 w-full rounded-xl border border-white/10 bg-[#151515] py-2 pl-9 pr-9 text-sm text-white outline-none placeholder:text-[#737373] transition-colors focus:border-[#ED1C24]/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear channel search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A3A3A3] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <div
            ref={playerRef}
            className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:col-span-8 lg:self-start"
          >
            <ChannelPlayerPanel channel={selectedChannel} />
          </div>

          <aside className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111] lg:col-span-4">
            <div className="flex border-b border-white/10 p-1.5" role="tablist" aria-label="Browse channels">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "related"}
                onClick={() => setActiveTab("related")}
                className={`flex-1 rounded-xl border px-3 py-3 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === "related"
                    ? "border-white/20 bg-gradient-to-r from-[#B5121B] to-[#ED1C24] text-white shadow-[0_4px_14px_rgba(237,28,36,0.28),inset_0_1px_0_rgba(255,255,255,0.28)]"
                    : "border-transparent text-[#A3A3A3] hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                Related Channels
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "all"}
                onClick={() => setActiveTab("all")}
                className={`flex-1 rounded-xl border px-3 py-3 text-xs font-bold transition-all sm:text-sm ${
                  activeTab === "all"
                    ? "border-white/20 bg-gradient-to-r from-[#B5121B] to-[#ED1C24] text-white shadow-[0_4px_14px_rgba(237,28,36,0.28),inset_0_1px_0_rgba(255,255,255,0.28)]"
                    : "border-transparent text-[#A3A3A3] hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                All Channels
              </button>
            </div>

            {activeTab === "related" ? (
              <div className="space-y-5 p-4 sm:p-5">
                <section>
                  <div className="mb-3 flex items-center gap-2">
                    <UsersRound className="h-4 w-4 text-[#FF555D]" aria-hidden="true" />
                    <h2 className="font-display text-sm font-bold text-white sm:text-base">
                      Channels you might like
                    </h2>
                  </div>
                  {recommendedChannels.length ? (
                    <ChannelList
                      channels={recommendedChannels}
                      selectedChannel={selectedChannel}
                      onSelect={selectChannel}
                      compact
                    />
                  ) : (
                    <p className="rounded-xl bg-[#181818] px-3 py-3 text-xs text-[#A3A3A3]">
                      No other channels match this search.
                    </p>
                  )}
                </section>
              </div>
            ) : (
              <div className="space-y-4 p-4 sm:p-5">
                <div className="relative sm:hidden">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search channels..."
                    aria-label="Search Live TV channels"
                    className="h-10 w-full rounded-xl border border-white/10 bg-[#181818] py-2 pl-9 pr-9 text-sm text-white outline-none placeholder:text-[#737373] focus:border-[#ED1C24]/70"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear channel search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A3A3A3] hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <CategoryFilterBar
                  options={filterCategories}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  label="Filter live TV by category"
                />
                <ChannelList
                  channels={visibleChannels}
                  selectedChannel={selectedChannel}
                  onSelect={selectChannel}
                  compact
                />
                {!visibleChannels.length && (
                  <p className="py-5 text-center text-sm text-[#A3A3A3]">
                    No matching channels. Try another search or category.
                  </p>
                )}
              </div>
            )}
          </aside>
        </div>

        <section className="mt-9 hidden lg:block" aria-label="Browse all live channels">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white">Explore channels</h2>
              <p className="mt-1 text-xs text-[#A3A3A3]">
                Pick a channel to switch the live preview.
              </p>
            </div>
            <CategoryFilterBar
              options={filterCategories}
              value={selectedCategory}
              onChange={setSelectedCategory}
              label="Filter live TV by category"
            />
          </div>

          {loadError && (
            <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
              {loadError}
            </p>
          )}

          {channelGroups.length ? (
            <div className="space-y-6">
              {channelGroups.map((group) => {
                const isExpanded = Boolean(expandedGroups[group.name]);
                const shownChannels = isExpanded
                  ? group.channels
                  : group.channels.slice(0, 8);

                return (
                  <section key={group.name}>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-4 w-1 rounded-full bg-[#ED1C24]" aria-hidden="true" />
                      <h3 className="font-display text-sm font-bold text-white">{group.name}</h3>
                      <span className="text-[10px] text-[#737373]">
                        {group.channels.length} channels
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (group.channels.length > 8) {
                            setExpandedGroups((current) => ({
                              ...current,
                              [group.name]: !isExpanded,
                            }));
                          } else {
                            setSelectedCategory(group.name);
                            setActiveTab("all");
                          }
                        }}
                        className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-[#FF666C] transition-colors hover:bg-[#ED1C24]/10 hover:text-white"
                      >
                        {group.channels.length > 8 && isExpanded ? "Show less" : "View all"}
                        {group.channels.length > 8 && isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <ChannelList
                      channels={shownChannels}
                      selectedChannel={selectedChannel}
                      onSelect={selectChannel}
                    />
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#111] p-8 text-center">
              <Tv className="mx-auto mb-2 h-7 w-7 text-[#737373]" aria-hidden="true" />
              <p className="font-semibold text-white">No matching channels</p>
              <p className="mt-1 text-xs text-[#A3A3A3]">
                Try another search or category.
              </p>
            </div>
          )}
        </section>

        {loadError && (
          <p role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200 lg:hidden">
            {loadError}
          </p>
        )}

      </div>
    </div>
  );
}
