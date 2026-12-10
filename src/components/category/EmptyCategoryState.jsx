"use client";

import Link from "next/link";
import { FolderClock, Newspaper, Tv } from "lucide-react";

const CATEGORY_ICONS = {
  series: Tv,
  news: Newspaper,
};

export default function EmptyCategoryState({
  title,
  subtitle = "",
  categoryKey = "series",
  description = "Content Not Available",
  actionHref = "",
  actionLabel = "",
  compact = false,
}) {
  const Icon = CATEGORY_ICONS[categoryKey] || FolderClock;

  return (
    <section className={compact ? "py-6 sm:py-8" : "py-4"}>
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {title && (
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs sm:text-sm text-[#A3A3A3] mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
        )}

        <div className="rounded-2xl bg-[#111111] border border-white/12 px-6 py-10 sm:py-12 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#191919] border border-white/10 flex items-center justify-center mb-4">
            <Icon className="w-5 h-5 text-[#ED1C24]" />
          </div>
          <p className="font-display font-bold text-lg sm:text-xl text-white">
            Content Not Available
          </p>
          {description && (
            <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1.5 max-w-md">
              {description}
            </p>
          )}
          {actionHref && actionLabel && (
            <Link
              href={actionHref}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#191919] hover:bg-[#ED1C24] border border-white/12 hover:border-[#ED1C24] text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              {actionLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
