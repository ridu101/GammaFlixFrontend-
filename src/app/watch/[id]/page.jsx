import { categoryService } from "@/services/categoryService.js";
import { dramaService } from "@/services/dramaService.js";
import { movieService } from "@/services/movieService.js";
import { sportsService } from "@/services/sportsService.js";
import { seriesService } from "@/services/seriesService.js";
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
    found = await seriesService.getSeriesBySlug(id);
  }

  const catalog =
    found?.type === "drama"
      ? await dramaService.getDramas()
      : found?.type === "cartoon"
        ? await categoryService.getTrendingCartoons()
        : found?.type === "sport"
          ? await sportsService.getSportsMatches()
          : await movieService.getMovies();
  const genres = new Set(found?.genres || []);
  const related = catalog.filter((item) => item.id !== found?.id);

  if (related.length < 12 && found?.type !== "movie") {
    const relatedIds = new Set(related.map((item) => item.id));
    const movies = await movieService.getMovies();
    related.push(
      ...movies.filter(
        (item) => item.id !== found?.id && !relatedIds.has(item.id)
      )
    );
  }

  related.sort(
    (a, b) =>
      (b.genres || []).filter((genre) => genres.has(genre)).length -
      (a.genres || []).filter((genre) => genres.has(genre)).length
  );

  return {
    media: found,
    parentSeries: null,
    seriesEpisodes: [],
    relatedMovies: related.slice(0, 12),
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
