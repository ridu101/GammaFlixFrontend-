import { categoryService } from "@/services/categoryService.js";
import { dramaService } from "@/services/dramaService.js";
import { movieService } from "@/services/movieService.js";
import { seriesService } from "@/services/seriesService.js";
import { sportsService } from "@/services/sportsService.js";
import HomeClient from "@/components/home/HomeClient.jsx";

export default async function HomePage() {
  const [
    hotAndFresh,
    topTen,
    dramas,
    banglaClassics,
    banglaRomantic,
    actionMovies,
    featuredMovies,
    allMovies,
    featuredSports,
    sportsHighlights,
    cartoons,
    series,
  ] = await Promise.all([
    categoryService.getHotAndFresh(),
    categoryService.getTopTen(),
    dramaService.getDramas(),
    movieService.getBanglaClassicMovies(),
    movieService.getBanglaRomanticMovies(),
    movieService.getActionMovies(),
    movieService.getFeaturedMovies(),
    movieService.getMovies(),
    sportsService.getFeaturedSports(),
    sportsService.getSportsHighlights(),
    categoryService.getTrendingCartoons(),
    seriesService.getSeries(),
  ]);

  const monsoonHeroImage =
    "https://assets-prod.services.toffeelive.com/w_1920,q_75,f_webp/Wi7P9JQBv9knK3AHqSu8/posters/2a4c50bc-0be0-4616-842c-cf9db697eb60.png";
  const heroItems = [...featuredMovies, ...allMovies]
    .filter(
      (movie, index, movies) =>
        movie.id !== "movie-003" &&
        movies.findIndex((candidate) => candidate.id === movie.id) === index
    )
    .slice(0, 4)
    .map((movie) => {
      if (movie.slug === "padma-monsoon-chronicles") {
        return { ...movie, heroBackdrop: monsoonHeroImage };
      }
      return movie;
    });

  return (
    <HomeClient
      heroItems={heroItems}
      hotAndFresh={hotAndFresh}
      topTen={topTen}
      dramas={dramas}
      banglaClassics={banglaClassics}
      banglaRomantic={banglaRomantic}
      actionMovies={actionMovies}
      featuredSports={featuredSports}
      sportsHighlights={sportsHighlights}
      cartoons={cartoons}
      series={series}
    />
  );
}
