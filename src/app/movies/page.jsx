import { Suspense } from "react";
import { movieService } from "@/services/movieService.js";
import MoviesClient from "@/components/pages/MoviesClient.jsx";

export const metadata = {
  title: "Movies",
  description: "Explore Bangla cinema, international thrillers, documentaries, and 4K originals on GammaFlix.",
};

export default async function MoviesPage() {
  const movies = await movieService.getMovies();

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <MoviesClient initialMovies={movies} />
    </Suspense>
  );
}
