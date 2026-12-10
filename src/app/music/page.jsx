import { musicService } from "@/services/sportsService.js";
import MusicClient from "@/components/pages/MusicClient.jsx";

export const metadata = {
  title: "Music",
  description: "Stream live soundstage sessions, folk acoustics, and studio music videos on GammaFlix.",
};

export default async function MusicPage() {
  const [videos, artists] = await Promise.all([
    musicService.getMusicVideos(),
    musicService.getTrendingArtists(),
  ]);

  return <MusicClient videos={videos} artists={artists} />;
}
