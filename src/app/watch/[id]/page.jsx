import { categoryService } from "@/services/categoryService.js";
import { dramaService } from "@/services/dramaService.js";
import { liveTVService } from "@/services/liveTVService.js";
import { movieService } from "@/services/movieService.js";
import { sportsService } from "@/services/sportsService.js";
import WatchClient from "@/components/pages/WatchClient.jsx";

async function resolveWatchMedia(id) {
  let found = await movieService.getMovieById(id);

  if (!found) {
    found = await dramaService.getDramaById(id);
  }
  if (!found) {
    found = await categoryService.getCartoonById(id);
  }
  if (!found) {
    found = await sportsService.getSportById(id);
  }
  if (!found) {
    found = await liveTVService.getChannelById(id);
  }

  const related = await movieService.getMovies();

  return {
    media: found,
    parentSeries: null,
    seriesEpisodes: [],
    relatedMovies: related.slice(0, 6),
  };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { media } = await resolveWatchMedia(id);

  return {
    title: media ? `Watch ${media.title || media.name}` : "Watch Stream",
    description: media?.description || media?.nowPlaying || "GammaFlix Streaming Player",
  };
}

export default async function WatchPage({ params }) {
  const { id } = await params;
  const { media, parentSeries, seriesEpisodes, relatedMovies } = await resolveWatchMedia(id);

  return (
    <WatchClient
      media={media}
      parentSeries={parentSeries}
      seriesEpisodes={seriesEpisodes}
      relatedMovies={relatedMovies}
    />
  );
}
