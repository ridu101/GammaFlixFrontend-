"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, Maximize, Minimize, Radio, Tv } from "lucide-react";
import PosterArt from "@/components/ui/PosterArt.jsx";

export default function ChannelPlayerPanel({ channel }) {
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playerError, setPlayerError] = useState("");

  const streamUrl =
    channel?.hlsUrl ||
    channel?.hls_url ||
    channel?.streamUrl ||
    channel?.stream_url ||
    channel?.videoUrl ||
    "";

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === playerRef.current);
    };

    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    setPlayerError("");
  }, [channel?.id]);

  useEffect(() => {
    const video = videoRef.current;
    if (!streamUrl || !video) return undefined;

    let active = true;
    let hls;
    const isHlsStream = /\.m3u8(?:$|[?#])/i.test(streamUrl);

    async function attachHlsStream() {
      try {
        const { default: Hls } = await import("hls.js");
        if (!active) return;

        if (Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(streamUrl);
          hls.attachMedia(video);
          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (data.fatal) {
              setPlayerError("Live stream playback failed. Check the API stream URL or availability.");
            }
          });
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = streamUrl;
          video.load();
        } else {
          setPlayerError("This browser cannot play the channel's HLS stream.");
        }
      } catch (error) {
        if (active) {
          setPlayerError(
            error instanceof Error
              ? `Could not initialize HLS playback: ${error.message}`
              : "Could not initialize HLS playback."
          );
        }
      }
    }

    if (isHlsStream) {
      attachHlsStream();
    } else {
      video.src = streamUrl;
      video.load();
    }

    return () => {
      active = false;
      hls?.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [channel?.id, streamUrl]);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await playerRef.current?.requestFullscreen();
      }
    } catch (error) {
      setPlayerError(
        error instanceof Error
          ? `Fullscreen is unavailable: ${error.message}`
          : "Fullscreen is unavailable in this browser."
      );
    }
  }

  if (!channel) {
    return (
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
        <div className="grid aspect-video place-items-center bg-[#151515] p-6 text-center">
          <div>
            <Tv className="mx-auto mb-3 h-9 w-9 text-[#ED1C24]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">Choose a live channel</h2>
            <p className="mt-1 text-sm text-[#A3A3A3]">
              Select a channel to see its preview and schedule.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const liveProgram = channel.schedule?.find((slot) => slot.live);
  const upcomingProgram = channel.schedule?.find((slot) => !slot.live);

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-[0_24px_70px_rgba(0,0,0,0.3)]">
      <div
        ref={playerRef}
        className="gf-live-player relative aspect-video overflow-hidden bg-black"
        aria-label={`${channel.name} live player`}
      >
        {streamUrl ? (
          <video
            key={channel.id}
            ref={videoRef}
            poster={channel.backdrop || channel.poster || undefined}
            controls
            autoPlay
            muted
            playsInline
            onError={() =>
              setPlayerError("This channel stream could not be played. Check its API stream URL.")
            }
            className="absolute inset-0 h-full w-full bg-black object-contain"
          />
        ) : (
          <>
            <PosterArt
              src={channel.backdrop || channel.poster}
              alt={`${channel.name} channel artwork`}
              title={channel.name}
              subtitle={`${channel.category} · ${channel.shortCode}`}
              artTheme={channel.artTheme}
              variant="hero"
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />
            <div className="absolute inset-x-4 bottom-5 text-center sm:bottom-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Radio className="h-3.5 w-3.5 text-[#FF555D]" aria-hidden="true" />
                Live stream unavailable
              </span>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
                {channel.name} will play here when its stream URL is provided by the channel API.
              </p>
            </div>
          </>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-5">
          <span className="inline-flex items-center gap-2 rounded-md bg-[#E11D2E] px-2.5 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-white sm:text-xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            LIVE
          </span>
          <span className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1.5 text-[10px] font-semibold text-white/85 backdrop-blur sm:text-xs">
            {channel.shortCode}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          className="absolute right-3 top-14 z-10 rounded-lg border border-white/15 bg-black/55 p-2 text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ED1C24] sm:right-5 sm:top-[4.5rem]"
        >
          {isFullscreen ? (
            <Minimize className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Maximize className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="p-4 sm:p-5">
        {playerError && (
          <p
            role="alert"
            className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200"
          >
            {playerError}
          </p>
        )}

        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-[#1D1D1D] text-[10px] font-extrabold text-white">
            {channel.shortCode}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate font-display text-base font-bold text-white sm:text-lg">
                {channel.name}
              </h2>
              <span className="hidden rounded bg-[#ED1C24]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#FF666C] sm:inline-flex">
                Live channel
              </span>
            </div>
            <p className="truncate text-[11px] text-[#A3A3A3] sm:text-xs">
              {channel.category} · {channel.viewers || "Live"}
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-[#191919] p-3">
            <Radio className="mt-0.5 h-4 w-4 shrink-0 text-[#FF555D]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF656B]">
                On air now
              </p>
              <p className="mt-1 truncate text-xs font-semibold text-white sm:text-sm">
                {liveProgram?.title || channel.nowPlaying}
              </p>
            </div>
          </div>
          <div className="flex min-w-0 items-start gap-2.5 rounded-xl bg-[#191919] p-3">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A3A3]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A3A3A3]">
                Up next
              </p>
              <p className="mt-1 truncate text-xs font-semibold text-white sm:text-sm">
                {upcomingProgram?.title || channel.nextProgram || "Check the channel guide"}
              </p>
              {upcomingProgram?.time && (
                <p className="mt-0.5 text-[10px] text-[#A3A3A3]">{upcomingProgram.time}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
