"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";
import ChannelLogo from "@/components/live-tv/ChannelLogo.jsx";
import CinematicHero from "@/components/hero/CinematicHero.jsx";
import CategoryFilterBar from "@/components/category/CategoryFilterBar.jsx";

const DEMO_NEWS_CATEGORIES = ["Bangladesh", "World", "Politics", "Business", "Sports"];
const NEWS_FILTERS = ["All", "Live Channels", "Documentaries", ...DEMO_NEWS_CATEGORIES];

const DEMO_NEWS = [
  {
    id: "demo-news-bangladesh",
    category: "Bangladesh",
    title: "Bangladesh Daily Briefing",
    description:
      "A demo preview of national headlines and community updates from Bangladesh.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjXiv9j6EeiwrJuYey7fyxl_iHwhAhCPPqZ09gKeA6FGvXEJdTrZLIAXiN&s=10",
  },
  {
    id: "demo-news-world",
    category: "World",
    title: "World News Roundup",
    description:
      "A sample roundup of international headlines and current events.",
    image:
      "https://www.tbsnews.net/sites/default/files/styles/social_share/public/images/2025/01/13/473235387_567802396250122_3281938817183638234_n.jpg",
  },
  {
    id: "demo-news-politics",
    category: "Politics",
    title: "National Affairs Update",
    description:
      "A demo overview of public policy and national affairs headlines.",
    image:
      "https://i.ytimg.com/vi/eteUjklm-tI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCLG67hdH1MarjytIs32rlZWvHWdQ",
  },
  {
    id: "demo-news-business",
    category: "Business",
    title: "Business & Economy Desk",
    description:
      "A sample update covering business, markets, and economic topics.",
    image: "https://i.ytimg.com/vi/vUryv4EUEAw/hqdefault.jpg?v=6b10e029",
  },
  {
    id: "demo-news-sports",
    category: "Sports",
    title: "Sports Headlines",
    description:
      "A demo recap of sports headlines, fixtures, and match updates.",
    image: "https://i.ytimg.com/vi/YT2i1VZVm6Y/mqdefault.jpg",
  },
];

export default function NewsClient({ newsChannels = [], documentaries = [] }) {
  const [filter, setFilter] = useState("All");
  const [selectedNews, setSelectedNews] = useState(null);
  const heroItems = [...newsChannels, ...documentaries].slice(0, 4);
  const visibleNewsChannels =
    filter === "All" || filter === "Live Channels" ? newsChannels : [];
  const visibleDocumentaries =
    filter === "All" || filter === "Documentaries" ? documentaries : [];
  const visibleDemoNews =
    filter === "All"
      ? DEMO_NEWS
      : DEMO_NEWS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selectedNews) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedNews(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNews]);

  return (
    <div className="min-h-screen bg-[#080808] pb-20">
      <CinematicHero category="news" items={heroItems} />
      <div className="w-full px-4 pt-8 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            News &amp; Documentaries
          </h1>
          <CategoryFilterBar
            options={NEWS_FILTERS}
            value={filter}
            onChange={setFilter}
            label="Filter news by type"
          />
        </div>

        {visibleNewsChannels.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 font-display text-lg font-bold text-white">
              Live Broadcast Desks
            </h2>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-8">
              {visibleNewsChannels.map((ch) => (
                <Link
                  key={ch.id}
                  href={`/live-tv?channel=${encodeURIComponent(ch.id)}`}
                  aria-label={`Watch ${ch.name} live`}
                  className="group flex min-w-0 flex-col items-center justify-start rounded-2xl text-center transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                >
                  <span className="relative grid h-24 w-24 place-items-center rounded-full bg-transparent transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_8px_24px_rgba(237,28,36,0.22)] sm:h-28 sm:w-28">
                    <ChannelLogo channel={ch} size={112} />
                  </span>
                  <h3 className="mt-2 max-w-full truncate font-display text-xs font-bold text-white sm:text-sm">
                    {ch.name}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}

        {visibleDemoNews.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 font-display text-lg font-bold text-white">
              Latest News
            </h2>
            <div className="gf-video-card-grid">
              {visibleDemoNews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  aria-label={`Open ${item.title} news preview`}
                  className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/12 bg-[#111111] text-left transition-colors hover:border-[#ED1C24]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]"
                >
                  <PosterArt
                    src={item.image}
                    alt={`${item.category} news`}
                    title={item.title}
                    variant="hero"
                    sizes="(max-width: 640px) 44vw, 268px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/20 to-transparent" />
                  <span className="absolute left-2.5 top-2.5 rounded-md bg-black/70 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-2.5">
                    <h3 className="line-clamp-1 font-display text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#ED1C24]">
                      Demo News
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {visibleDocumentaries.length > 0 && (
          <section>
            <h2 className="mb-4 font-display text-lg font-bold text-white">
              Documentary &amp; Current Affairs Specials
            </h2>
            <div className="gf-video-card-grid pb-8">
              {visibleDocumentaries.map((item) => (
                <AdvancedMovieCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}

        {visibleNewsChannels.length === 0 &&
          visibleDocumentaries.length === 0 &&
          visibleDemoNews.length === 0 && (
            <p className="rounded-xl border border-white/10 bg-[#111111] px-4 py-8 text-center text-sm text-white/60">
              No news content available.
            </p>
          )}
      </div>
      {selectedNews && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedNews(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-preview-title"
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-video">
              <PosterArt
                src={selectedNews.image}
                alt={`${selectedNews.category} news`}
                title={selectedNews.title}
                variant="hero"
                sizes="(max-width: 640px) 100vw, 672px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/20" />
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="Close news preview"
                className="absolute right-3 top-3 z-10 rounded-lg bg-black/70 p-2 text-white transition-colors hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#ED1C24]">
                {selectedNews.category} · Demo News
              </p>
              <h2
                id="news-preview-title"
                className="font-display text-xl font-bold text-white sm:text-2xl"
              >
                {selectedNews.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {selectedNews.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
