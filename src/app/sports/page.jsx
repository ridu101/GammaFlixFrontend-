import { sportsService } from "@/services/sportsService.js";
import SportsClient from "@/components/pages/SportsClient.jsx";

export const metadata = {
  title: "Sports",
  description: "Stream live cricket, football, motorsport, and athletics match hubs on GammaFlix.",
};

export default async function SportsPage() {
  const [matches, playlists] = await Promise.all([
    sportsService.getSportsMatches(),
    sportsService.getSportsPlaylists(),
  ]);
  return (
    <SportsClient
      initialMatches={matches}
      playlists={playlists}
    />
  );
}
