import { Suspense } from "react";
import { movieService } from "@/services/movieService.js";
import MoviesClient from "@/components/pages/MoviesClient.jsx";

export const metadata = {
  title: "Movies",
  description: "Explore Bangla cinema, international thrillers, documentaries, and 4K originals on GammaFlix.",
};

export default async function MoviesPage() {
  const [movies, banglaClassics, banglaRomantic, actionMovies] =
    await Promise.all([
      movieService.getMovies(),
      movieService.getBanglaClassicMovies(),
      movieService.getBanglaRomanticMovies(),
      movieService.getActionMovies(),
    ]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <MoviesClient
        initialMovies={movies}
        banglaClassics={banglaClassics}
        banglaRomantic={banglaRomantic}
        actionMovies={actionMovies}
      />
    </Suspense>
  );
}
