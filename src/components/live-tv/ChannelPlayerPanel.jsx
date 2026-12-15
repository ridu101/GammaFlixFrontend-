"use client";

import { useEffect, useRef, useState } from "react";
import { Radio, Tv } from "lucide-react";
import ChannelLogo from "@/components/live-tv/ChannelLogo.jsx";
import PosterArt from "@/components/ui/PosterArt.jsx";
import { watchService } from "@/services/watchService.js";

export default function ChannelPlayerPanel({ channel }) {
  const videoRef = useRef(null);
  const [playerError, setPlayerError] = useState("");
  const [streamUrl, setStreamUrl] = useState("");
  const [streamLoading, setStreamLoading] = useState(false);

  useEffect(() => {
    setPlayerError("");
    setStreamUrl("");
    if (!channel) return undefined;
    let active = true;
    setStreamLoading(true);
    watchService
      .getLive(channel)
      .then((result) => {
        if (!active) return;
        setStreamUrl(result.streamUrl);
        if (result.error) setPlayerError(result.error);
        setStreamLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setPlayerError(error?.message || "The live stream request failed.");
        setStreamLoading(false);
      });
    return () => {
      active = false;
    };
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

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-[0_24px_70px_rgba(0,0,0,0.3)]">
      <div
        className="gf-live-player relative h-[260px] max-h-[68svh] overflow-hidden bg-black sm:h-[360px] lg:h-[480px] xl:h-[520px]"
        aria-label={`${channel.name} live player`}
      >
        {streamUrl ? (
          <video
            key={channel.id}
            ref={videoRef}
            poster={channel.backdrop || channel.poster || undefined}
            controls
            autoPlay
            loop
            muted
            playsInline
            onCanPlay={() => {
              videoRef.current?.play().catch(() => {
                setPlayerError("Press play to start the live stream.");
              });
            }}
            onError={() =>
              setPlayerError("This video stream could not be played. Check its availability or API URL.")
            }
            className="absolute inset-0 h-full w-full bg-black object-contain"
          />
        ) : (
          <>
            <PosterArt
              src={channel.backdrop || channel.poster}
              alt={`${channel.name} channel artwork`}
              title={channel.name}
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

        {streamLoading && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-black/55">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-[#ED1C24]" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-5">
          <span
            className="inline-flex items-center gap-2 rounded-md bg-[#E11D2E] px-2.5 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-white sm:text-xs"
          >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              LIVE
          </span>
          <span className="rounded-md border border-white/15 bg-black/50 px-2.5 py-1.5 text-[10px] font-semibold text-white/85 backdrop-blur sm:text-xs">
            {channel.shortCode}
          </span>
        </div>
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
          <ChannelLogo channel={channel} size={44} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate font-display text-base font-bold text-white sm:text-lg">
                {channel.name}
              </h2>
              <span className="hidden rounded bg-[#ED1C24]/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#FF666C] sm:inline-flex">
                Live channel
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
