"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Play, Radio } from "lucide-react";
import { CHANNEL_CATEGORIES } from "@/data/categories.js";
import PosterArt from "@/components/ui/PosterArt.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

export default function LiveTVClient({ initialChannels = [] }) {
  const [category, setCategory] = useState("All");
  const [selectedChannel, setSelectedChannel] = useState(initialChannels[0] || null);

  const filtered =
    category === "All"
      ? initialChannels
      : initialChannels.filter((c) => c.category === category);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Live TV Channels
          </h1>
          <CategoryFilterBar
            options={CHANNEL_CATEGORIES}
            value={category}
            onChange={setCategory}
            label="Filter live TV by category"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filtered.map((ch) => {
              const isSelected = selectedChannel?.id === ch.id;
              return (
                <div
                  key={ch.id}
                  onClick={() => setSelectedChannel(ch)}
                  className={`rounded-2xl overflow-hidden bg-[#111111] border transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#ED1C24] shadow-[0_12px_32px_rgba(237,28,36,0.2)]"
                      : "border-white/12 hover:border-white/30"
                  }`}
                >
                  <div className="relative aspect-video">
                    <PosterArt
                      src={ch.backdrop || ch.poster}
                      alt={`${ch.name} channel artwork`}
                      title={ch.name}
                      subtitle={ch.category}
                      artTheme={ch.artTheme}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ED1C24] text-white text-[10px] font-bold tracking-wider uppercase">
                      <Radio className="w-3 h-3" />
                      LIVE
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/70 text-xs font-mono-num font-bold text-white border border-white/15">
                      {ch.shortCode}
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-base text-white truncate">
                        {ch.name}
                      </h2>
                      <p className="text-xs text-[#ED1C24] mt-0.5 truncate">{ch.nowPlaying}</p>
                      <p className="text-[11px] text-[#A3A3A3] mt-1 font-mono-num">
                        {ch.category} · {ch.viewers}
                      </p>
                    </div>
                    <Link
                      href={`/live-tv?channel=${encodeURIComponent(ch.id)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Watch Live
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 rounded-2xl bg-[#111111] border border-white/12 p-5 sticky top-24">
            {selectedChannel ? (
              <>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10 mb-4">
                  <div>
                    <p className="text-xs text-[#ED1C24] font-semibold">Program Guide (Demo)</p>
                    <h2 className="font-display font-bold text-xl text-white">
                      {selectedChannel.name}
                    </h2>
                  </div>
                  <Calendar className="w-5 h-5 text-[#A3A3A3]" />
                </div>

                <div className="space-y-3 mb-6">
                  {selectedChannel.schedule.map((slot, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border ${
                        slot.live
                          ? "bg-[#ED1C24]/15 border-[#ED1C24]/50"
                          : "bg-[#080808]/70 border-white/8"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-mono-num text-[#ED1C24] font-semibold">
                          {slot.time}
                        </span>
                        {slot.live && (
                          <span className="text-[10px] font-bold text-white uppercase">
                            On Air Now
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-white">{slot.title}</p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/live-tv?channel=${encodeURIComponent(selectedChannel.id)}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Launch {selectedChannel.shortCode} Stream
                </Link>
              </>
            ) : (
              <p className="text-sm text-[#A3A3A3]">Select a channel to view its program schedule.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
