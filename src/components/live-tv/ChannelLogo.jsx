"use client";

import Image from "next/image";
import { Crown } from "lucide-react";
import { useEffect, useId, useState } from "react";

export default function ChannelLogo({ channel, size = 48 }) {
  const accent = channel.artTheme?.primary || "#ED1C24";
  const logoId = `channel-logo-${useId().replace(/:/g, "")}`;
  const code = channel.shortCode || channel.name.slice(0, 3).toUpperCase();
  const codeSize = code.length > 4 ? "text-[8px] sm:text-[9px]" : "text-[10px] sm:text-[11px]";
  const imageUrl = [
    channel.logoUrl,
    channel.logo_url,
    channel.iconUrl,
    channel.icon_url,
    channel.logo,
    channel.icon,
    channel.image,
    channel.poster,
    channel.backdrop,
  ].find((value) => typeof value === "string" && value.trim());
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl]);

  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${channel.name} channel icon`}
    >
      <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-full border border-white/25 bg-[#111]">
        {imageUrl && !imageError ? (
          <Image
            src={imageUrl}
            alt=""
            fill
            unoptimized
            sizes={`${size}px`}
            onError={() => setImageError(true)}
            className="object-contain bg-white p-1"
          />
        ) : (
          <>
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={logoId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={accent} />
                  <stop offset="100%" stopColor="#111111" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="49" fill={`url(#${logoId})`} />
              <circle
                cx="50"
                cy="50"
                r="39"
                fill="none"
                stroke="white"
                strokeOpacity=".24"
                strokeWidth="1.5"
              />
              <path
                d="M12 67 Q50 48 88 67"
                fill="none"
                stroke="white"
                strokeOpacity=".22"
                strokeWidth="2"
              />
              <circle cx="76" cy="24" r="4" fill="white" fillOpacity=".75" />
            </svg>
            <span className={`relative z-10 max-w-full truncate px-1 text-center font-extrabold tracking-tight text-white drop-shadow ${codeSize}`}>
              {code}
            </span>
          </>
        )}
      </span>
      {channel.isPremium && (
        <span
          className="absolute -left-1 -top-1 z-20 grid h-6 w-6 place-items-center rounded-full border-2 border-[#111] bg-[#ED1C24] text-white shadow-md"
          aria-label="Premium channel"
          title="Premium channel"
        >
          <Crown className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        </span>
      )}
    </span>
  );
}
