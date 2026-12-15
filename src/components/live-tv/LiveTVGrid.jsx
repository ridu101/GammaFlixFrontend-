"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Tv, X } from "lucide-react";
import { liveTVService } from "@/services/liveTVService.js";
import ChannelPlayerPanel from "@/components/live-tv/ChannelPlayerPanel.jsx";
import ChannelLogo from "@/components/live-tv/ChannelLogo.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

function ChannelChoice({
  channel,
  selected = false,
  iconOnly = false,
  onSelect,
}) {
  const accent = channel.artTheme?.primary || "#ED1C24";

  return (
    <button
      type="button"
      onClick={() => onSelect(channel)}
      aria-pressed={selected}
      aria-label={`Watch ${channel.name} preview`}
      className={`group flex shrink-0 cursor-pointer items-center text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24] ${
        iconOnly
          ? "h-20 w-20 justify-center rounded-full"
          : "h-36 w-36 flex-col rounded-full hover:bg-white/[0.05]"
      }`}
    >
      <span
        className={`relative grid shrink-0 place-items-center rounded-full border bg-[#151515] transition-all ${
          iconOnly ? "h-20 w-20" : "h-36 w-36"
        } ${
          selected
            ? "border-[#ED1C24] ring-2 ring-[#ED1C24]/30"
            : "border-white/15 group-hover:border-white/40"
        } group-hover:scale-105 group-hover:shadow-[0_8px_24px_rgba(237,28,36,0.22)]`}
        style={{ boxShadow: selected ? `0 0 24px ${accent}3A` : undefined }}
      >
        <ChannelLogo
          channel={channel}
          size={iconOnly ? 80 : 144}
        />
      </span>
    </button>
  );
}

function ChannelList({ channels, selectedChannel, onSelect, iconOnly = false }) {
  return (
    <div
      className={
        iconOnly
          ? "grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-6"
          : "flex flex-wrap items-start gap-1.5 sm:gap-2"
      }
    >
      {channels.map((channel) => (
        <ChannelChoice
          key={channel.id}
          channel={channel}
          selected={selectedChannel?.id === channel.id}
          iconOnly={iconOnly}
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

  const channelGroups = useMemo(() => {
    const categoryNames = categories.filter((categoryName) => categoryName !== "All");
    const orderedCategories = categoryNames.length
      ? categoryNames
      : [...new Set(visibleChannels.map((channel) => channel.category))];

    return orderedCategories
      .map((name) => ({
        name,
        channels: visibleChannels.filter((channel) => channel.category === name),
      }))
      .filter((group) => group.channels.length > 0);
  }, [categories, visibleChannels]);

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

        <div className="grid items-start gap-6">
          <div
            ref={playerRef}
            className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:self-start"
          >
            <ChannelPlayerPanel channel={selectedChannel} />
          </div>

          <aside className="lg:hidden min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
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
              <div className="p-4 sm:p-5">
                <div>
                  {recommendedChannels.length ? (
                    <ChannelList
                      channels={recommendedChannels}
                      selectedChannel={selectedChannel}
                      onSelect={selectChannel}
                      iconOnly
                    />
                  ) : (
                    <p className="rounded-xl bg-[#181818] px-3 py-3 text-xs text-[#A3A3A3]">
                      No other channels match this search.
                    </p>
                  )}
                </div>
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
                  wrap
                />
                <ChannelList
                  channels={visibleChannels}
                  selectedChannel={selectedChannel}
                  onSelect={selectChannel}
                  iconOnly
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
            <div className="space-y-7">
              {channelGroups.map((group) => (
                <section key={group.name} aria-label={`${group.name} channels`}>
                  <h3 className="mb-3 font-display text-lg font-bold text-white">
                    {group.name}
                  </h3>
                  <ChannelList
                    channels={group.channels}
                    selectedChannel={selectedChannel}
                    onSelect={selectChannel}
                  />
                </section>
              ))}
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
