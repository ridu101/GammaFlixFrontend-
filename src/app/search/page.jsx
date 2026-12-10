import { Suspense } from "react";
import SearchClient from "@/components/pages/SearchClient.jsx";

export const metadata = {
  title: "Search",
  description: "Search across GammaFlix movies, web series, live TV channels, sports, and music.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <SearchClient />
    </Suspense>
  );
}
