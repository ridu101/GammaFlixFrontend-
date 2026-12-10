import { movieService } from "@/services/movieService.js";
import { seriesService } from "@/services/seriesService.js";
import ContinueWatchingClient from "@/components/pages/ContinueWatchingClient.jsx";

export const metadata = {
  title: "Continue Watching",
  description: "Resume movies and series episodes right where you left off on GammaFlix.",
};

export default async function ContinueWatchingPage() {
  const [movies, series] = await Promise.all([
    movieService.getMovies(),
    seriesService.getSeries(),
  ]);

  return <ContinueWatchingClient catalog={[...movies, ...series]} />;
}
