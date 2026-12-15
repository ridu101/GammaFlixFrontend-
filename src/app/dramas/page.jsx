import { dramaService } from "@/services/dramaService.js";
import DramasClient from "@/components/pages/DramasClient.jsx";

export const metadata = {
  title: "Dramas",
  description:
    "Stream Bangla family dramas, romantic telefilms, and mystery specials on GammaFlix.",
};

export default async function DramasPage() {
  const [dramas, rakkhosNatok, paglaHawaOriginals] = await Promise.all([
    dramaService.getDramas(),
    dramaService.getRakkhosNatok(),
    dramaService.getPaglaHawaOriginals(),
  ]);
  return (
    <DramasClient
      initialItems={dramas}
      rakkhosNatok={rakkhosNatok}
      paglaHawaOriginals={paglaHawaOriginals}
    />
  );
}
