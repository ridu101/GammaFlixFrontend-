import { movieService } from "@/services/movieService.js";
import { seriesService } from "@/services/seriesService.js";
import MyListClient from "@/components/pages/MyListClient.jsx";

export const metadata = {
  title: "My List",
  description: "Your saved movies and web series watchlist on GammaFlix.",
};

export default async function MyListPage() {
  const [movies, series] = await Promise.all([
    movieService.getMovies(),
    seriesService.getSeries(),
  ]);

  return <MyListClient catalog={[...movies, ...series]} />;
}
