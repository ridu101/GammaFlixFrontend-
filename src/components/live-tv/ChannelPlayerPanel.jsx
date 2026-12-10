"use client";

import { Calendar, Play, Radio, Tv } from "lucide-react";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function ChannelPlayerPanel({
  channel,
  isPlayingDemo = false,
  onStartDemoPlayback,
}) {
  if (!channel) {
    return (
      <aside className="rounded-2xl bg-[#111111] border border-white/12 p-6 sticky top-24 text-center">
        <Tv className="w-8 h-8 text-[#ED1C24] mx-auto mb-2" />
        <p className="text-sm text-[#A3A3A3]">
          Select a Live TV channel to view details and demo broadcast schedule.
        </p>
      </aside>
    );
  }

  return (
    <aside className="rounded-2xl bg-[#111111] border border-white/12 overflow-hidden sticky top-24">
      {/* Demo Channel Player Stage */}
      <div className="relative aspect-video bg-[#080808] border-b border-white/10">
        <PosterArt
          src={channel.backdrop || channel.poster}
          alt={`${channel.name} channel artwork`}
          title={channel.name}
          subtitle={`${channel.category} · ${channel.shortCode}`}
          artTheme={channel.artTheme}
          variant="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-[#080808]/30 flex flex-col items-center justify-center p-5 text-center">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ED1C24] text-white text-[10px] font-bold tracking-wider uppercase mb-3">
            <Radio className="w-3 h-3" />
            {isPlayingDemo ? "DEMO STREAM ACTIVE" : "LIVE CHANNEL PREVIEW"}
          </span>

          <p className="font-display font-bold text-xl text-white">{channel.name}</p>
          <p className="text-xs text-[#A3A3A3] mt-1 max-w-xs">
            {isPlayingDemo
              ? "Demo channel preview active. Live HLS/DASH URL will connect via Laravel API."
              : "Click Watch Now to launch the demo channel preview."}
          </p>

          <button
            type="button"
            onClick={() => onStartDemoPlayback?.(channel)}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-xs font-semibold transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {isPlayingDemo ? "Playing Demo Feed" : "Watch Now"}
          </button>
        </div>
      </div>

      {/* Program Details & Schedule */}
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10 mb-4">
          <div className="min-w-0">
            <p className="text-xs text-[#ED1C24] font-semibold">
              {channel.category} · Demo Program Guide
            </p>
            <h2 className="font-display font-bold text-lg text-white truncate">
              {channel.name}
            </h2>
          </div>
          <Calendar className="w-5 h-5 text-[#A3A3A3] shrink-0" />
        </div>

        <div className="space-y-2.5">
          {(channel.schedule || []).map((slot, i) => (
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
                    On Air (Demo)
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-white">{slot.title}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
