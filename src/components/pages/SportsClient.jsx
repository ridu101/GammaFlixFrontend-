"use client";

import { useMemo, useState } from "react";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import ContentCarousel from "@/components/carousel/ContentCarousel.jsx";
import { ROUTES } from "@/lib/constants/routes.js";

export default function SportsClient({ initialMatches = [], playlists = [] }) {
  const heroItems = useMemo(
    () => playlists.flatMap((playlist) => playlist.videos).slice(0, 4),
    [playlists]
  );

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="sports" items={heroItems.length ? heroItems : initialMatches.slice(0, 4)} />
      <div className="relative z-10 pt-2">
        {playlists.map((playlist) => (
          <ContentCarousel
            key={playlist.slug}
            title={playlist.name}
            cardSize="compact"
            items={playlist.videos}
            viewAllHref={`${ROUTES.SPORTS}/playlist/${playlist.slug}`}
            variant="wide"
          />
        ))}
      </div>
    </div>
  );
}
