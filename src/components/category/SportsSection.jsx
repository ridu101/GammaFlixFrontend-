"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes.js";
import PosterArt from "@/components/ui/PosterArt.jsx";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";

export default function SportsSection({ featuredSports = [], highlights = [] }) {
  const lead = featuredSports[0] || highlights[0];
  const cards = highlights.length > 0 ? highlights : featuredSports;

  if (!lead && cards.length === 0) return null;

  return (
    <section className="py-3 sm:py-4 relative z-10 hover:z-40 focus-within:z-40 overflow-x-clip">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex items-end justify-between gap-4 mb-3">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
              Sports Highlights &amp; Featured
            </h2>
          </div>

          <Link
            href={ROUTES.SPORTS}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#ED1C24] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured Sports Content */}
        {lead && (
          <div className="rounded-2xl overflow-hidden bg-[#111111] border border-white/12 grid grid-cols-1 lg:grid-cols-12 items-stretch mb-4">
            <div className="lg:col-span-7 p-4 sm:p-6 flex items-center justify-center">
              <Link
                href={`/watch/${lead.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#ED1C24] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B5121B] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Highlights
              </Link>
            </div>
            <div className="lg:col-span-5 min-h-[200px] relative">
              <PosterArt
                src={lead.backdrop || lead.poster}
                alt="Featured sports highlights"
                title="Sports Highlights"
                artTheme={lead.artTheme}
              />
            </div>
          </div>
        )}

        {/* Sports Highlights Horizontal Expanding Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2 sm:gap-5">
          {cards.slice(0, 4).map((item) => (
            <AdvancedMovieCard key={item.id} item={item} variant="wide" />
          ))}
        </div>
      </div>
    </section>
  );
}
