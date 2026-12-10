"use client";

import Link from "next/link";
import { Play, Radio } from "lucide-react";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function ChannelCard({ channel }) {
  if (!channel) return null;

  const accent = channel.artTheme?.primary || "#ED1C24";
  const background = channel.artTheme?.bg || "#111111";

  return (
    <Link
      href={`/live-tv?channel=${encodeURIComponent(channel.id)}`}
      aria-label={`Watch ${channel.name} live`}
      className="group flex w-[112px] shrink-0 flex-col items-center gap-2 rounded-2xl p-2.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED1C24]"
    >
      <span
        className="relative grid h-[80px] w-[80px] place-items-center rounded-full border border-white/20 p-1 transition-all duration-200 group-hover:scale-105 group-hover:border-[#ED1C24]/70"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${accent}55, ${background} 78%)`,
          boxShadow: `0 0 18px ${accent}22`,
        }}
      >
        <span
          className="relative block h-full w-full overflow-hidden rounded-full bg-[#080808]"
          aria-hidden="true"
        >
          <PosterArt
            src={channel.backdrop || channel.poster}
            alt={`${channel.name} channel artwork`}
            title={channel.name}
            artTheme={channel.artTheme}
            variant="hero"
          />
          <span className="absolute inset-0 bg-black/40" />
          <span className="absolute inset-0 grid place-items-center text-[11px] font-extrabold tracking-wide text-white">
            {channel.shortCode}
          </span>
          <span className="absolute inset-0 grid place-items-center rounded-full bg-black/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Play className="h-5 w-5 fill-current text-white" aria-hidden="true" />
          </span>
        </span>
        <span className="absolute right-1.5 top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#080808]">
          <Radio className="h-2 w-2 text-[#FF3942]" aria-hidden="true" />
        </span>
      </span>

      <span className="w-full truncate text-xs font-semibold text-white transition-colors group-hover:text-[#FF5A60]">
        {channel.name}
      </span>
      <span className="text-[10px] text-[#A3A3A3]">{channel.category}</span>
    </Link>
  );
}
