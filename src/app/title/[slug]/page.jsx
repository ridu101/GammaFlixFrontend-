import { categoryService } from "@/services/categoryService.js";
import { dramaService } from "@/services/dramaService.js";
import { movieService } from "@/services/movieService.js";
import TitleDetailsClient from "@/components/pages/TitleDetailsClient.jsx";

async function resolveTitle(slug) {
  let item = await movieService.getMovieBySlug(slug);
  if (!item) {
    item = await dramaService.getDramaBySlug(slug);
  }
  if (!item) {
    item = await categoryService.getCartoonBySlug(slug);
  }

  const similar = item ? await movieService.getSimilarMovies(item) : [];
  return { item, episodes: [], similar };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { item } = await resolveTitle(slug);

  if (!item) {
    return { title: "Title Not Found" };
  }

  return {
    title: item.title,
    description: item.description,
  };
}

export default async function TitleDetailsPage({ params }) {
  const { slug } = await params;
  const { item, episodes, similar } = await resolveTitle(slug);

  return <TitleDetailsClient item={item} episodes={episodes} similar={similar} />;
}
