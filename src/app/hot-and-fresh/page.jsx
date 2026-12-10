import { Flame } from "lucide-react";
import { categoryService } from "@/services/categoryService.js";
import { HotAndFreshCard } from "@/components/category/HotAndFreshSection.jsx";

export const metadata = {
  title: "Hot and Fresh",
  description:
    "Explore newly released and trending movies, dramas, and entertainment premieres on GammaFlix.",
};

export default async function HotAndFreshPage() {
  const items = await categoryService.getHotAndFresh();

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ED1C24] mb-1.5">
            <Flame className="w-3.5 h-3.5 fill-current" />
            Fresh Arrivals
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Hot and Fresh
          </h1>
          <p className="text-sm text-[#A3A3A3] mt-1">
            Newly released and trending movies, dramas, and entertainment content.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-5 pb-8">
          {items.map((item) => (
            <HotAndFreshCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
