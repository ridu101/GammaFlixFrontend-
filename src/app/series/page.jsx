import { seriesService } from "@/services/seriesService.js";
import SeriesClient from "@/components/pages/SeriesClient.jsx";

export const metadata = {
  title: "Series",
  description: "Explore GammaFlix web series, original stories, and latest episodes.",
};

export default async function SeriesPage() {
  const [series, latestEpisodes] = await Promise.all([
    seriesService.getSeries(),
    seriesService.getLatestEpisodes(),
  ]);

  return <SeriesClient initialSeries={series} latestEpisodes={latestEpisodes} />;
}
