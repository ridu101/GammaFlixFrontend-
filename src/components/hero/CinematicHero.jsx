"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations/gsapConfig.js";
import { getWatchHref } from "@/utils/formatters.js";
import PosterArt from "@/components/ui/PosterArt.jsx";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";

const HERO_LABELS = {
  home: "Featured Cinema Spotlight",
  "live-tv": "Live TV Featured Channels",
  sports: "Featured Sports Events",
  dramas: "Featured Bangladeshi Dramas",
  movies: "Featured Movies",
  series: "Web Series and Originals",
  kids: "Featured Kids and Family",
  news: "Live News and Documentaries",
};

function getInitials(value = "") {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function getTeams(item) {
  const teams = item.teams || item.participants;
  if (Array.isArray(teams) && teams.length) {
    return teams.map((team) =>
      typeof team === "string"
        ? { name: team, code: getInitials(team) }
        : { name: team.name, code: team.code || getInitials(team.name || "") }
    );
  }

  const sides = String(item.title || "").split(/\s+vs\.?\s+/i);
  if (sides.length !== 2) return [];
  return sides.map((name) => ({ name, code: getInitials(name) }));
}

function cleanDemoLabel(value = "") {
  return value.replace(/\s*[—–-]\s*Demo(?:\s+.*)?$/i, "").trim();
}

function getArtTheme(item, category, index) {
  const theme = item.artTheme || {};
  const routeThemes = {
    "live-tv": {
      primary: "#ED1C24",
      secondary: "#60A5FA",
      bg: theme.bg || "#07111C",
      motif: index === 0 && theme.motif === "stadium" ? "broadcast" : theme.motif,
    },
    sports: {
      primary: "#ED1C24",
      secondary: "#F59E0B",
      bg: theme.bg || "#100809",
      motif: theme.motif || "stadium",
    },
    series: {
      primary: "#ED1C24",
      secondary: "#A78BFA",
      bg: theme.bg || "#100B14",
      motif: theme.motif || "cipher",
    },
    kids: {
      primary: "#FBBF24",
      secondary: "#ED1C24",
      bg: theme.bg || "#161009",
      motif: theme.motif || "kids",
    },
    news: {
      primary: "#E5E7EB",
      secondary: "#ED1C24",
      bg: theme.bg || "#0A0D11",
      motif: theme.motif || "broadcast",
    },
  };

  return { ...theme, ...(routeThemes[category] || {}) };
}

function toHeroSlide(item, category, index) {
  const isChannel = item.type === "channel";
  const isSport = item.type === "sport" || category === "sports";
  const isLive = isChannel ? item.isLive : item.status === "LIVE";
  const channelName = isChannel
    ? item.name
    : isSport
      ? item.broadcastChannel || (isLive ? "T Sports" : "GammaFlix Sports")
      : "";
  const channelCode = isChannel
    ? item.shortCode
    : channelName
      ? getInitials(channelName)
      : "";
  const channelProgram = cleanDemoLabel(item.nowPlaying || "");
  const title =
    isChannel && (category === "live-tv" || category === "news")
      ? channelProgram || item.name
      : item.title || item.name || "Featured";

  let eyebrow = "Featured on GammaFlix";
  if (category === "live-tv") {
    eyebrow = `LIVE CHANNEL · ${item.category || "ENTERTAINMENT"}`;
  } else if (category === "news" && isChannel) {
    eyebrow = `LIVE NEWS · ${item.name}`;
  } else if (isSport) {
    eyebrow = `${item.status || "SPORTS"} · ${item.category || "SPORTS"}`;
  } else if (category === "dramas") {
    eyebrow = item.isOriginal ? "BANGLADESHI DRAMA · GAMMAFLIX ORIGINAL" : "BANGLADESHI DRAMA";
  } else if (category === "movies") {
    eyebrow = item.isOriginal ? "FEATURED MOVIE · GAMMAFLIX ORIGINAL" : "FEATURED MOVIE";
  } else if (category === "series") {
    eyebrow = item.isOriginal ? "WEB SERIES · GAMMAFLIX ORIGINAL" : "WEB SERIES & ORIGINALS";
  } else if (category === "kids") {
    eyebrow = "KIDS & FAMILY · ANIMATED ADVENTURES";
  } else if (item.isOriginal) {
    eyebrow = "GAMMAFLIX ORIGINAL";
  }

  const description = isChannel
    ? item.description ||
      `${item.name} is on air now. ${item.nextProgram ? `Up next: ${item.nextProgram}.` : ""}`
    : item.description || "";

  const metadata = isChannel
    ? [item.category, item.shortCode, item.viewers]
    : isSport
      ? [item.category, item.startTime, item.venue, item.score]
      : [
          item.releaseYear,
          item.duration,
          item.language,
          (item.genres || []).slice(0, 2).join(" / "),
        ];

  const backdrop =
    item.heroBackdrop === false
      ? ""
      : item.heroBackdrop || item.backdrop || "";

  return {
    id: item.id || `${category}-${index}`,
    item,
    title,
    eyebrow,
    description,
    metadata: metadata.filter(Boolean),
    rating: item.rating,
    cast: (item.cast || []).slice(0, 3),
    teams: isSport ? getTeams(item) : [],
    score: isSport ? item.score : "",
    isChannel,
    channelName,
    channelCode,
    isLive,
    actionLabel: isChannel
      ? "Watch Live"
      : isSport && item.status === "LIVE"
        ? "Watch Live"
        : "Watch Now",
    artTheme: getArtTheme(item, category, index),
    backdrop,
    href: getWatchHref(item),
  };
}

export default function CinematicHero({ items = [], category = "home" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = items.map((item, index) => toHeroSlide(item, category, index));
  const featured = slides[activeIndex] || slides[0];

  useEffect(() => {
    setActiveIndex(0);
    setPaused(false);
  }, [category, items.length]);

  useEffect(() => {
    if (slides.length <= 1 || paused || prefersReducedMotion()) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length, paused]);

  if (!featured) return null;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group relative isolate mt-0 h-[72svh] min-h-[500px] max-h-[780px] w-full overflow-hidden bg-[#080808] sm:h-[76svh] sm:min-h-[540px] lg:h-[78svh] lg:min-h-[560px] lg:max-h-[820px]"
      aria-label={HERO_LABELS[category] || "Featured GammaFlix Content"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`background-${category}-${featured.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <PosterArt
            src={featured.backdrop}
            alt={`${featured.title} promotional artwork`}
            title={featured.title}
            artTheme={featured.artTheme}
            variant="hero"
            sizes="100vw"
            priority={activeIndex === 0}
          />
        </motion.div>
      </AnimatePresence>

      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[78%] bg-black/10 backdrop-blur-none lg:backdrop-blur-lg [mask-image:linear-gradient(to_right,#000_0%,#000_58%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(8,8,8,0.9)_0%,rgba(8,8,8,0.54)_25%,rgba(8,8,8,0.16)_52%,transparent_74%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#080808]/60 via-transparent to-[#080808]/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_78%_48%,rgba(237,28,36,0.12),transparent_44%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid h-full w-full grid-cols-12 items-center px-5 pb-20 pt-24 sm:px-8 lg:px-[8%] lg:pb-16 lg:pt-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`panel-${category}-${featured.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute bottom-12 left-7 right-7 p-4 sm:bottom-14 sm:left-12 sm:right-12 sm:p-6 lg:relative lg:top-1/4 lg:col-span-7 lg:max-w-[660px] lg:p-0"
          >
            <div className="mb-3">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-[#080808]/65 px-2.5 py-1 shadow-[0_4px_14px_rgba(0,0,0,0.22)] backdrop-blur-md">
                <GammaFlixLogo className="h-4 w-auto shrink-0 sm:h-5" />
              </span>
            </div>

            <h1 className="mb-4 line-clamp-2 max-w-2xl font-display text-2xl font-bold leading-[1.05] tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
              {featured.title}
            </h1>

            <Link
              href={featured.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-[#B5121B] to-[#ED1C24] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_6px_20px_rgba(237,28,36,0.3)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(237,28,36,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] sm:text-sm"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_2px_6px_rgba(0,0,0,0.2)]">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current text-[#ED1C24]" />
              </span>
              {featured.actionLabel}
            </Link>
          </motion.div>
        </AnimatePresence>

      </div>

      {slides.length > 1 && (
        <>
          <div
            className={`absolute bottom-5 right-5 z-20 flex items-center gap-1.5 sm:right-8 ${
              category === "live-tv" ? "" : "lg:bottom-[calc(15%_-_14px)] lg:right-[8%]"
            }`}
            role="tablist"
            aria-label="Featured titles"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show ${slide.title}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-5 bg-[#ED1C24] shadow-[0_0_10px_rgba(237,28,36,0.65)]"
                    : "w-1.5 bg-white/55 hover:bg-white"
                }`}
              />
            ))}
          </div>

          {category !== "live-tv" && (
            <div className="absolute bottom-[15%] right-[8%] z-20 hidden max-w-[54%] items-center gap-2 lg:flex">
              <div
                className="flex min-w-0 items-center gap-2 overflow-hidden"
                role="tablist"
                aria-label="Featured title previews"
              >
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Show ${slide.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`relative h-[72px] w-[126px] shrink-0 overflow-hidden rounded-lg border transition-all duration-200 xl:h-[84px] xl:w-[150px] ${
                      index === activeIndex
                        ? "border-white ring-2 ring-white/70 shadow-[0_0_16px_rgba(255,255,255,0.3)]"
                        : "border-white/25 opacity-75 hover:border-white/70 hover:opacity-100"
                    }`}
                  >
                    <PosterArt
                      src={slide.backdrop || slide.item.poster}
                      alt=""
                      title={slide.title}
                      artTheme={slide.artTheme}
                      variant="hero"
                      sizes="(min-width: 1280px) 150px, 126px"
                      className="absolute inset-0"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
