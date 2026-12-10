"use client";

import Link from "next/link";
import { Disc3, Music2, Play } from "lucide-react";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function MusicClient({ videos = [], artists = [] }) {
  const featured = videos[0];

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-8">
          <p className="text-xs font-semibold text-[#ED1C24] mb-1.5">GammaFlix Soundstage</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Music Videos & Live Sessions
          </h1>
          <p className="text-sm text-[#A3A3A3] mt-1">
            Concert films, Bangla indie acoustics, folk fusion, and spatial audio performances.
          </p>
        </div>

        {featured && (
          <section className="rounded-2xl overflow-hidden bg-[#111111] border border-white/12 grid grid-cols-1 lg:grid-cols-12 items-stretch mb-12">
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#ED1C24] mb-2">
                <Disc3 className="w-4 h-4" />
                Featured Performance
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-white mb-2">
                {featured.title}
              </h2>
              <p className="text-sm text-[#A3A3A3] mb-5">
                {featured.artist} · {featured.genre} · {featured.duration} · {featured.views}
              </p>
              <div>
                <Link
                  href={`/watch/${featured.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Stream Music Film
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[240px]">
              <PosterArt
                src={featured.backdrop || featured.poster}
                alt={`${featured.title} performance artwork`}
                title={featured.title}
                subtitle={featured.artist}
                artTheme={featured.artTheme}
              />
            </div>
          </section>
        )}

        <section className="mb-12">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-4 flex items-center gap-2">
            <Music2 className="w-5 h-5 text-[#ED1C24]" />
            Trending Artists
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {artists.map((art) => (
              <div
                key={art.id}
                className="p-4 rounded-2xl bg-[#111111] border border-white/12 hover:border-[#ED1C24]/60 transition-colors"
              >
                <div
                  className="relative mb-3 h-12 w-12 overflow-hidden rounded-full border"
                  style={{ borderColor: art.color }}
                >
                  <PosterArt
                    src={art.backdrop || art.poster}
                    alt={`${art.name} artwork`}
                    title={art.name}
                    artTheme={{ primary: art.color, bg: "#111111" }}
                    variant="hero"
                  />
                </div>
                <h3 className="font-display font-semibold text-sm text-white truncate">
                  {art.name}
                </h3>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  {art.genre} · {art.tracks}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-4">
            Popular Music Videos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((v) => (
              <Link
                key={v.id}
                href={`/watch/${v.id}`}
                className="group rounded-2xl overflow-hidden bg-[#111111] hover:bg-[#191919] border border-white/12 hover:border-[#ED1C24]/60 transition-all"
              >
                <div className="relative aspect-video">
                  <PosterArt
                    src={v.backdrop || v.poster}
                    alt={`${v.title} artwork`}
                    title={v.title}
                    subtitle={v.artist}
                    artTheme={v.artTheme}
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="w-12 h-12 rounded-full bg-[#ED1C24] text-white flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-base text-white group-hover:text-[#ED1C24] truncate">
                    {v.title}
                  </h3>
                  <p className="text-xs text-[#A3A3A3] mt-1 truncate">
                    {v.artist} · {v.genre} · <span className="font-mono-num">{v.duration}</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
