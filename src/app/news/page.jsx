import { liveTVService } from "@/services/liveTVService.js";
import { movieService } from "@/services/movieService.js";
import NewsClient from "@/components/pages/NewsClient.jsx";

export const metadata = {
  title: "News",
  description: "Watch live news broadcasts and documentary specials on GammaFlix.",
};

export default async function NewsPage() {
  const [newsChannels, movies] = await Promise.all([
    liveTVService.getChannelsByCategory("News"),
    movieService.getMovies(),
  ]);
  const documentaries = movies.filter((movie) => movie.isDocumentary);

  return <NewsClient newsChannels={newsChannels} documentaries={documentaries} />;
}
