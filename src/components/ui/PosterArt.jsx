"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function MotifVector({ motif = "skyline", primary = "#ED1C24", secondary = "#FFFFFF", title = "" }) {
  const initial = (title || "G").slice(0, 1).toUpperCase();

  switch (motif) {
    case "orbit":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <defs>
            <radialGradient id={`orb-${motif}`} cx="50%" cy="38%" r="55%">
              <stop offset="0%" stopColor={primary} stopOpacity="0.4" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="320" height="420" fill={`url(#orb-${motif})`} />
          <circle cx="160" cy="175" r="92" fill="none" stroke={primary} strokeOpacity="0.38" strokeWidth="1.5" />
          <ellipse
            cx="160"
            cy="175"
            rx="132"
            ry="44"
            transform="rotate(-22 160 175)"
            fill="none"
            stroke={secondary}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle cx="160" cy="175" r="46" fill={primary} fillOpacity="0.16" stroke={primary} strokeOpacity="0.55" />
          <circle cx="242" cy="144" r="5" fill={primary} />
        </svg>
      );

    case "music":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <circle cx="160" cy="165" r="88" fill="none" stroke={primary} strokeOpacity="0.32" strokeWidth="1.2" />
          <circle cx="160" cy="165" r="64" fill="none" stroke={secondary} strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="160" cy="165" r="24" fill={primary} fillOpacity="0.28" />
          {Array.from({ length: 18 }).map((_, idx) => {
            const x = 34 + idx * 14.5;
            const h = 24 + ((idx * 37) % 68);
            return (
              <rect
                key={idx}
                x={x}
                y={305 - h / 2}
                width="6"
                height={h}
                rx="3"
                fill={idx % 2 === 0 ? primary : secondary}
                fillOpacity="0.5"
              />
            );
          })}
        </svg>
      );

    case "stadium":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <polygon points="30,30 140,260 20,260" fill={primary} fillOpacity="0.2" />
          <polygon points="290,30 300,260 180,260" fill={secondary} fillOpacity="0.12" />
          <ellipse cx="160" cy="245" rx="120" ry="48" fill="none" stroke={primary} strokeOpacity="0.5" strokeWidth="1.5" />
          <ellipse cx="160" cy="245" rx="76" ry="26" fill="none" stroke={secondary} strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="160" y1="197" x2="160" y2="293" stroke={secondary} strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      );

    case "kids":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-95" aria-hidden="true">
          <circle cx="95" cy="115" r="56" fill={primary} fillOpacity="0.28" />
          <circle cx="220" cy="165" r="74" fill={secondary} fillOpacity="0.18" />
          <path
            d="M32 290 Q 110 215, 190 275 T 292 245"
            fill="none"
            stroke={secondary}
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
          <polygon points="160,72 170,96 196,98 176,114 182,139 160,126 138,139 144,114 124,98 150,96" fill={secondary} fillOpacity="0.7" />
        </svg>
      );

    case "broadcast":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <circle cx="160" cy="175" r="36" fill={primary} fillOpacity="0.28" stroke={primary} strokeOpacity="0.7" />
          <circle cx="160" cy="175" r="70" fill="none" stroke={secondary} strokeOpacity="0.3" strokeDasharray="6 6" />
          <circle cx="160" cy="175" r="106" fill="none" stroke={primary} strokeOpacity="0.24" />
          <text
            x="160"
            y="186"
            textAnchor="middle"
            fill="#FFFFFF"
            fillOpacity="0.9"
            fontSize="26"
            fontWeight="700"
            fontFamily="Outfit, sans-serif"
          >
            {initial}
          </text>
        </svg>
      );

    case "river":
    case "terrain":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <circle cx="215" cy="110" r="46" fill={primary} fillOpacity="0.34" />
          <path d="M0 245 Q 90 190, 175 235 T 320 215 L 320 420 L 0 420 Z" fill={primary} fillOpacity="0.18" />
          <path d="M0 285 Q 110 245, 200 285 T 320 270 L 320 420 L 0 420 Z" fill={secondary} fillOpacity="0.14" />
        </svg>
      );

    case "kinetic":
    case "cipher":
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <line x1="30" y1="320" x2="245" y2="55" stroke={primary} strokeOpacity="0.6" strokeWidth="2.5" />
          <line x1="80" y1="340" x2="290" y2="85" stroke={secondary} strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="64" y="105" width="192" height="192" transform="rotate(14 160 201)" fill="none" stroke={primary} strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="160" cy="190" r="38" fill={primary} fillOpacity="0.18" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 420" className="w-full h-full opacity-90" aria-hidden="true">
          <rect x="52" y="140" width="38" height="150" fill={primary} fillOpacity="0.24" />
          <rect x="104" y="96" width="52" height="194" fill={secondary} fillOpacity="0.16" />
          <rect x="170" y="122" width="44" height="168" fill={primary} fillOpacity="0.3" />
          <rect x="228" y="158" width="36" height="132" fill={secondary} fillOpacity="0.14" />
          <line x1="28" y1="290" x2="292" y2="290" stroke={primary} strokeOpacity="0.55" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function PosterArt({
  src,
  alt,
  title,
  subtitle,
  artTheme,
  className = "",
  imgClassName = "",
  variant = "poster",
  sizes = "(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw",
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const primary = artTheme?.primary || "#ED1C24";
  const secondary = artTheme?.secondary || "#FFFFFF";
  const bg = artTheme?.bg || "#111111";
  const motif = artTheme?.motif || "skyline";

  const showGeneratedArt = !src || hasError;

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 75% 20%, ${primary}2E 0%, transparent 55%), radial-gradient(circle at 20% 80%, ${secondary}18 0%, transparent 55%), ${bg}`,
      }}
    >
      {!showGeneratedArt ? (
        <>
          {!loaded && <div className="absolute inset-0 z-0 gf-shimmer" aria-hidden="true" />}
          <Image
            ref={imgRef}
            key={src}
            src={src}
            alt={alt || title || "GammaFlix artwork"}
            fill
            sizes={sizes}
            priority={priority}
            unoptimized
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`relative z-[1] object-cover ${imgClassName}`}
          />
        </>
      ) : (
        <div className="relative w-full h-full flex flex-col justify-between p-4">
          <div className="absolute inset-0 pointer-events-none">
            <MotifVector motif={motif} primary={primary} secondary={secondary} title={title} />
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase text-white/60">
            <span className="text-[#ED1C24]">GammaFlix</span>
            {subtitle && <span className="truncate max-w-[120px]">{subtitle}</span>}
          </div>

          {variant !== "hero" && title && (
            <div className="relative z-10 mt-auto pt-8">
              <div
                className="w-8 h-[2px] mb-2 rounded-full"
                style={{ backgroundColor: "#ED1C24" }}
              />
              <p className="font-display font-bold text-white leading-tight text-base sm:text-lg line-clamp-2 drop-shadow-md">
                {title}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
