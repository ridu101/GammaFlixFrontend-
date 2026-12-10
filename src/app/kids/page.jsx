import { categoryService } from "@/services/categoryService.js";
import KidsClient from "@/components/pages/KidsClient.jsx";

export const metadata = {
  title: "Kids — Trending Cartoons",
  description: "Colorful trending cartoons and animated adventures for kids on GammaFlix.",
};

export default async function KidsPage() {
  const cartoons = await categoryService.getTrendingCartoons();
  return <KidsClient items={cartoons} />;
}
