"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  FastForward,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Settings,
  SkipBack,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { formatTimecode } from "@/utils/formatters.js";

const SPEED_OPTIONS = [0.5, 1, 1.25, 1.5, 2];
const QUALITY_OPTIONS = ["Auto (4K UHD)", "1080p HD", "720p", "480p"];
const SUBTITLE_OPTIONS = ["Off", "English", "Bangla"];

export default function GammaVideoPlayer({
  title,
  subtitle = "",
  videoUrl,
  poster,
  initialProgressSeconds = 0,
  skipIntroStart = 8,
  skipIntroEnd = 24,
  hasPrevEpisode = false,
  hasNextEpisode = false,
  onPrevEpisode = null,
  onNextEpisode = null,
  autoplayNext = true,
  onToggleAutoplayNext = null,
  onProgressUpdate = null,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialProgressSeconds || 0);
  const [duration, setDuration] = useState(240);
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [quality, setQuality] = useState("Auto (4K UHD)");
  const [subtitleLang, setSubtitleLang] = useState("Off");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [useSyntheticStream, setUseSyntheticStream] = useState(!videoUrl);
  const [activeMenu, setActiveMenu] = useState(null);
  const [controlsVisible, setControlsVisible] = useState(true);

  const hideTimerRef = useRef(null);
  const syntheticRafRef = useRef(null);

  useEffect(() => {
    setLoading(!useSyntheticStream && Boolean(videoUrl));
    setCurrentTime(initialProgressSeconds || 0);
    setUseSyntheticStream(!videoUrl);
  }, [videoUrl, initialProgressSeconds]);

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setLoading(false);
    if (Number.isFinite(vid.duration) && vid.duration > 0) {
      setDuration(vid.duration);
      if (initialProgressSeconds > 2 && initialProgressSeconds < vid.duration - 5) {
        vid.currentTime = initialProgressSeconds;
      }
    }
  };

  useEffect(() => {
    if (!useSyntheticStream) return;
    setLoading(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let lastTs = performance.now();

    const drawFrame = (now) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt * playbackRate;
          if (next >= duration) {
            if (autoplayNext && onNextEpisode) {
              onNextEpisode();
            }
            return 0;
          }
          return next;
        });
      }

      const w = canvas.width;
      const h = canvas.height;
      const t = now * 0.001;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#080808");
      grad.addColorStop(0.5, "#1A0B0D");
      grad.addColorStop(1, "#0D0D0D");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = "#ED1C24";
      ctx.beginPath();
      ctx.arc(w * 0.35 + Math.sin(t * 0.7) * 80, h * 0.45 + Math.cos(t * 0.5) * 35, 190, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#B5121B";
      ctx.beginPath();
      ctx.arc(w * 0.68 + Math.cos(t * 0.6) * 70, h * 0.55 + Math.sin(t * 0.4) * 40, 160, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "rgba(0,0,0,0.72)";
      ctx.fillRect(0, 0, w, 48);
      ctx.fillRect(0, h - 48, w, 48);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 24px Outfit, sans-serif";
      ctx.fillText(title || "GammaFlix Stream", 44, h / 2 - 8);
      ctx.fillStyle = "#ED1C24";
      ctx.font = "600 13px Plus Jakarta Sans, sans-serif";
      ctx.fillText(
        `DEMO STREAM REEL · ${quality} · ${isPlaying ? "PLAYING" : "PAUSED"}`,
        44,
        h / 2 + 22
      );

      syntheticRafRef.current = requestAnimationFrame(drawFrame);
    };

    syntheticRafRef.current = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(syntheticRafRef.current);
  }, [useSyntheticStream, isPlaying, playbackRate, duration, title, quality, autoplayNext, onNextEpisode]);

  useEffect(() => {
    if (!onProgressUpdate || currentTime <= 2) return;
    const id = setInterval(() => {
      onProgressUpdate(currentTime, duration);
    }, 4000);
    return () => clearInterval(id);
  }, [currentTime, duration, onProgressUpdate]);

  const togglePlay = () => {
    if (useSyntheticStream) {
      setIsPlaying((p) => !p);
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const seekBy = (delta) => {
    const next = Math.max(0, Math.min(duration, currentTime + delta));
    setCurrentTime(next);
    if (videoRef.current && !useSyntheticStream) {
      videoRef.current.currentTime = next;
    }
  };

  const handleSeekBar = (e) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
    if (videoRef.current && !useSyntheticStream) {
      videoRef.current.currentTime = val;
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  const handleSpeedChange = (spd) => {
    setPlaybackRate(spd);
    if (videoRef.current) {
      videoRef.current.playbackRate = spd;
    }
    setActiveMenu(null);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen unavailable in iframe context
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const key = e.key.toLowerCase();
      if (key === " " || key === "k") {
        e.preventDefault();
        togglePlay();
      } else if (key === "f") {
        e.preventDefault();
        toggleFullscreen();
      } else if (key === "m") {
        e.preventDefault();
        toggleMute();
      } else if (key === "arrowright") {
        e.preventDefault();
        seekBy(10);
      } else if (key === "arrowleft") {
        e.preventDefault();
        seekBy(-10);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleMouseActivity = () => {
    setControlsVisible(true);
    clearTimeout(hideTimerRef.current);
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => setControlsVisible(false), 3200);
    }
  };

  const showSkipIntro = currentTime >= skipIntroStart && currentTime <= skipIntroEnd;
  const showSkipRecap = currentTime >= 1 && currentTime <= 7;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseActivity}
      onMouseLeave={() => isPlaying && setControlsVisible(false)}
      className="relative w-full aspect-video max-h-[82vh] bg-black rounded-2xl overflow-hidden border border-white/15 shadow-2xl select-none group"
    >
      {!useSyntheticStream ? (
        <video
          ref={videoRef}
          src={videoUrl}
          poster={poster || undefined}
          playsInline
          onClick={togglePlay}
          onLoadedMetadata={handleLoadedMetadata}
          onWaiting={() => setLoading(true)}
          onCanPlay={() => setLoading(false)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={() => {
            if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
          }}
          onEnded={() => {
            setIsPlaying(false);
            if (autoplayNext && onNextEpisode) onNextEpisode();
          }}
          onError={() => {
            setUseSyntheticStream(true);
            setLoading(false);
          }}
          className="w-full h-full object-contain bg-black cursor-pointer"
        />
      ) : (
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer"
        />
      )}

      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 backdrop-blur-sm pointer-events-none">
          <div className="w-11 h-11 rounded-full border-2 border-white/20 border-t-[#ED1C24] animate-spin mb-3" />
          <span className="text-xs text-white/80">Buffering stream...</span>
        </div>
      )}

      {subtitleLang !== "Off" && (
        <div className="pointer-events-none absolute bottom-24 inset-x-0 flex justify-center px-6">
          <p className="px-4 py-1.5 rounded-lg bg-black/80 text-white text-sm sm:text-base font-medium text-center max-w-xl">
            {subtitleLang === "Bangla"
              ? "[ডেমো সাবটাইটেল] শহরের আলো নিভে যাওয়ার আগেই সত্যটা খুঁজে বের করতে হবে।"
              : "[Demo Subtitle] Before the city grid goes dark, the truth has to surface."}
          </p>
        </div>
      )}

      <div className="absolute right-5 bottom-24 z-20 flex flex-col gap-2">
        {showSkipRecap && (
          <button
            type="button"
            onClick={() => seekBy(8 - currentTime)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111111]/90 hover:bg-[#ED1C24] border border-white/25 text-white text-xs font-semibold backdrop-blur-md transition-colors shadow-lg"
          >
            <FastForward className="w-3.5 h-3.5" />
            Skip Recap (Demo)
          </button>
        )}
        {showSkipIntro && (
          <button
            type="button"
            onClick={() => seekBy(skipIntroEnd - currentTime + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111111]/90 hover:bg-[#ED1C24] border border-white/25 text-white text-xs font-semibold backdrop-blur-md transition-colors shadow-lg"
          >
            <FastForward className="w-3.5 h-3.5" />
            Skip Intro (Demo)
          </button>
        )}
      </div>

      {!isPlaying && !loading && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play video"
          className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#ED1C24]/95 hover:bg-[#B5121B] text-white flex items-center justify-center shadow-[0_0_40px_rgba(237,28,36,0.55)] transition-transform hover:scale-105 z-10"
        >
          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
        </button>
      )}

      <div
        className={`absolute top-0 inset-x-0 p-4 sm:p-5 bg-gradient-to-b from-black/85 to-transparent flex items-center justify-between gap-4 transition-opacity duration-300 z-20 ${
          controlsVisible || !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-w-0">
          <h2 className="font-display font-semibold text-sm sm:text-lg text-white truncate">
            {title}
          </h2>
          {subtitle && <p className="text-xs text-[#A3A3A3] truncate">{subtitle}</p>}
        </div>

        <button
          type="button"
          onClick={() => setUseSyntheticStream((s) => !s)}
          className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-medium text-white/90 whitespace-nowrap shrink-0"
        >
          {useSyntheticStream ? "Demo Canvas Stream" : "HTML5 Video Stream"}
        </button>
      </div>

      <div
        className={`absolute bottom-0 inset-x-0 px-3 sm:px-5 pt-10 pb-3 sm:pb-4 bg-gradient-to-t from-black/95 via-black/80 to-transparent transition-opacity duration-300 z-20 ${
          controlsVisible || !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-3 mb-2.5">
          <span className="text-[11px] sm:text-xs font-mono-num text-white/90 w-12">
            {formatTimecode(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.5}
            value={currentTime}
            onChange={handleSeekBar}
            aria-label="Seek video timeline"
            className="flex-1 accent-[#ED1C24] h-1.5 bg-white/20 rounded-full cursor-pointer"
          />
          <span className="text-[11px] sm:text-xs font-mono-num text-[#A3A3A3] w-12 text-right">
            {formatTimecode(duration)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            <button
              type="button"
              onClick={() => seekBy(-10)}
              aria-label="Rewind 10 seconds"
              className="p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => seekBy(10)}
              aria-label="Forward 10 seconds"
              className="p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {hasPrevEpisode && (
              <button
                type="button"
                onClick={onPrevEpisode}
                aria-label="Previous episode"
                className="hidden sm:inline-flex p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10"
              >
                <SkipBack className="w-4 h-4" />
              </button>
            )}
            {hasNextEpisode && (
              <button
                type="button"
                onClick={onNextEpisode}
                aria-label="Next episode"
                className="hidden sm:inline-flex p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            )}

            <div className="flex items-center gap-1.5 ml-1">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-[#ED1C24]" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Volume"
                className="hidden md:block w-20 accent-[#ED1C24] h-1 cursor-pointer"
              />
            </div>
          </div>

          <div className="relative flex items-center gap-1 sm:gap-2">
            {onToggleAutoplayNext && (
              <button
                type="button"
                onClick={onToggleAutoplayNext}
                className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  autoplayNext
                    ? "border-[#ED1C24]/60 bg-[#ED1C24]/15 text-white"
                    : "border-white/15 text-[#A3A3A3]"
                }`}
              >
                Autoplay {autoplayNext ? "On" : "Off"}
              </button>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "speed" ? null : "speed")}
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono-num text-white/90 hover:bg-white/10"
                aria-label="Playback speed"
              >
                {playbackRate}x
              </button>
              {activeMenu === "speed" && (
                <div className="absolute right-0 bottom-10 w-28 rounded-xl bg-[#111111] border border-white/15 p-1.5 shadow-2xl">
                  {SPEED_OPTIONS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => handleSpeedChange(spd)}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-white hover:bg-white/10"
                    >
                      <span className="font-mono-num">{spd}x</span>
                      {playbackRate === spd && <Check className="w-3.5 h-3.5 text-[#ED1C24]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "subtitles" ? null : "subtitles")}
                className={`p-2 rounded-lg hover:bg-white/10 transition-colors ${
                  subtitleLang !== "Off" ? "text-[#ED1C24]" : "text-white/85"
                }`}
                aria-label="Subtitles selector"
              >
                <Subtitles className="w-4 h-4" />
              </button>
              {activeMenu === "subtitles" && (
                <div className="absolute right-0 bottom-10 w-40 rounded-xl bg-[#111111] border border-white/15 p-1.5 shadow-2xl">
                  <p className="px-2.5 py-1 text-[10px] text-[#A3A3A3]">Subtitles (Demo UI)</p>
                  {SUBTITLE_OPTIONS.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setSubtitleLang(sub);
                        setActiveMenu(null);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-white hover:bg-white/10"
                    >
                      <span>{sub}</span>
                      {subtitleLang === sub && <Check className="w-3.5 h-3.5 text-[#ED1C24]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "quality" ? null : "quality")}
                className="p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Quality selector"
              >
                <Settings className="w-4 h-4" />
              </button>
              {activeMenu === "quality" && (
                <div className="absolute right-0 bottom-10 w-44 rounded-xl bg-[#111111] border border-white/15 p-1.5 shadow-2xl">
                  <p className="px-2.5 py-1 text-[10px] text-[#A3A3A3]">Video Quality (Demo UI)</p>
                  {QUALITY_OPTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => {
                        setQuality(q);
                        setActiveMenu(null);
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-white hover:bg-white/10"
                    >
                      <span>{q}</span>
                      {quality === q && <Check className="w-3.5 h-3.5 text-[#ED1C24]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="p-2 rounded-lg text-white/85 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
