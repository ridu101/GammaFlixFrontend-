import { categoryService } from "@/services/categoryService.js";
import { liveTVService } from "@/services/liveTVService.js";
import LiveTVGrid from "@/components/live-tv/LiveTVGrid.jsx";

export const metadata = {
  title: "Live TV",
  description:
    "Browse Sports, Music, News, Movies, Entertainment, Documentary, and Kids Live TV channels on GammaFlix.",
};

export default async function LiveTVPage() {
  const [channels, categories] = await Promise.all([
    liveTVService.getChannels(),
    categoryService.getChannelCategories(),
  ]);

  return <LiveTVGrid initialChannels={channels} categories={categories} />;
}
