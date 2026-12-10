"use client";

import { ROUTES } from "@/lib/constants/routes.js";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import ContentCarousel from "@/components/carousel/ContentCarousel.jsx";
import HotAndFreshSection from "@/components/category/HotAndFreshSection.jsx";
import TopTenSection from "@/components/category/TopTenSection.jsx";
import SportsSection from "@/components/category/SportsSection.jsx";
import EmptyCategoryState from "@/components/category/EmptyCategoryState.jsx";
import SignatureSection from "@/components/home/SignatureSection.jsx";

export default function HomeClient({
  heroItems = [],
  hotAndFresh = [],
  topTen = [],
  dramas = [],
  banglaClassics = [],
  banglaRomantic = [],
  actionMovies = [],
  featuredSports = [],
  sportsHighlights = [],
  cartoons = [],
  series = [],
}) {
  const signatureItems = [
    ...series.filter((item) => item.isOriginal),
    ...dramas,
  ];

  return (
    <div className="min-h-screen bg-[#080808]">
      <CinematicHero category="home" items={heroItems} />

      <div className="relative z-10 space-y-0">
        {/* 1. Hot and Fresh */}
        <HotAndFreshSection items={hotAndFresh} />

        {/* 2. GammaFlix Top 10 */}
        <TopTenSection items={topTen} />

        <SignatureSection items={signatureItems} />

        {/* A. Dramas */}
        <ContentCarousel
          title="Dramas"
          cardSize="compact"
          items={dramas}
          viewAllHref={ROUTES.DRAMAS}
          variant="standard"
        />

        {/* B. Movies — Bangla Classic Movies */}
        <ContentCarousel
          title="Bangla Classic Movies"
          cardSize="compact"
          items={banglaClassics}
          viewAllHref={`${ROUTES.MOVIES}?genre=Bangla+Classic`}
          variant="compact"
        />

        {/* B. Movies — Bangla Romantic Movies */}
        <ContentCarousel
          title="Bangla Romantic Movies"
          cardSize="compact"
          items={banglaRomantic}
          viewAllHref={`${ROUTES.MOVIES}?genre=Bangla+Romantic`}
          variant="standard"
        />

        {/* B. Movies — Action Movies */}
        <ContentCarousel
          title="Action Movies"
          cardSize="compact"
          items={actionMovies}
          viewAllHref={`${ROUTES.MOVIES}?genre=Action`}
          variant="wide"
        />

        {/* C. Sports — Featured Sports Content & Sports Highlights */}
        <SportsSection
          featuredSports={featuredSports}
          highlights={sportsHighlights}
        />

        {/* D. Web Series */}
        <ContentCarousel
          title="Web Series & Originals"
          cardSize="compact"
          items={series}
          viewAllHref={ROUTES.SERIES}
          variant="standard"
        />

        {/* E. Kids — Trending Cartoons */}
        <ContentCarousel
          title="Trending Cartoons"
          cardSize="compact"
          items={cartoons}
          viewAllHref={ROUTES.KIDS}
          variant="floating"
        />

        {/* F. News — Content Not Available */}
        <EmptyCategoryState
          title="News"
          categoryKey="news"
          description=""
          actionHref={ROUTES.LIVE_TV}
          actionLabel="Go to Live TV"
          compact
        />
      </div>
    </div>
  );
}
