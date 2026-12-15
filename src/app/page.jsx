import { categoryService } from "@/services/categoryService.js";
import { dramaService } from "@/services/dramaService.js";
import { movieService } from "@/services/movieService.js";
import { seriesService } from "@/services/seriesService.js";
import { sportsService } from "@/services/sportsService.js";
import HomeClient from "@/components/home/HomeClient.jsx";

export default async function HomePage() {
  const [
    heroItems,
    hotAndFresh,
    topTen,
    rakkhosNatok,
    paglaHawaOriginals,
    dramas,
    banglaClassics,
    banglaRomantic,
    actionMovies,
    featuredSports,
    sportsHighlights,
    cartoons,
    series,
  ] = await Promise.all([
    categoryService.getHeroItems(),
    categoryService.getHotAndFresh(),
    categoryService.getTopTen(),
    dramaService.getRakkhosNatok(),
    dramaService.getPaglaHawaOriginals(),
    dramaService.getDramas(),
    movieService.getBanglaClassicMovies(),
    movieService.getBanglaRomanticMovies(),
    movieService.getActionMovies(),
    sportsService.getFeaturedSports(),
    sportsService.getSportsHighlights(),
    categoryService.getTrendingCartoons(),
    seriesService.getSeries(),
  ]);

  return (
    <HomeClient
      heroItems={heroItems}
      hotAndFresh={hotAndFresh}
      topTen={topTen}
      rakkhosNatok={rakkhosNatok}
      paglaHawaOriginals={paglaHawaOriginals}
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
