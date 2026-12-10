import { TrendingUp } from "lucide-react";
import { categoryService } from "@/services/categoryService.js";
import { TopTenCard } from "@/components/category/TopTenSection.jsx";

export const metadata = {
  title: "GammaFlix Top 10",
  description: "The Top 10 most popular dramas, movies, and entertainment titles on GammaFlix.",
};

export default async function TopTenPage() {
  const items = await categoryService.getTopTen();

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ED1C24] mb-1.5">
            <TrendingUp className="w-3.5 h-3.5" />
            01 — 10 Chart
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            GammaFlix Top 10
          </h1>
          <p className="text-sm text-[#A3A3A3] mt-1">
            Most popular content items ranked 01 to 10 across GammaFlix.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-8">
          {items.slice(0, 10).map((item, idx) => (
            <TopTenCard key={item.id} item={item} rank={item.rank || idx + 1} />
          ))}
        </div>
      </div>
    </div>
  );
}
