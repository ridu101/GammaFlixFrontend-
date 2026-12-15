import { categoryService } from "@/services/categoryService.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import BackButton from "@/components/ui/BackButton.jsx";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const playlist = await categoryService.getHomePlaylistBySlug(slug);
  return {
    title: playlist.name,
    description: `Explore all ${playlist.name} titles on GammaFlix.`,
  };
}

export default async function PlaylistPage({ params }) {
  const { slug } = await params;
  const playlist = await categoryService.getHomePlaylistBySlug(slug);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1.5 text-xs font-semibold text-[#ED1C24]">
              GammaFlix Playlist
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {playlist.name}
            </h1>
            <p className="mt-1 text-sm text-[#A3A3A3]">
              {playlist.videos.length} {playlist.videos.length === 1 ? "title" : "titles"} available
            </p>
          </div>
          <BackButton />
        </div>

        {playlist.videos.length > 0 ? (
          <div className="gf-playlist-card-grid pb-8">
            {playlist.videos.map((item) => (
              <AdvancedMovieCard
                key={item.id}
                item={item}
                variant={item.type === "drama" ? "wide" : "standard"}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/12 bg-[#111111] px-4 py-16 text-center">
            <h2 className="font-display text-xl font-bold text-white">
              No playlist items available
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
