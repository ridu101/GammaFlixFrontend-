"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function Error({ reset }) {
  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-20 px-4 flex items-center justify-center text-center">
      <div className="max-w-md">
        <p className="text-xs font-semibold text-[#ED1C24] mb-2">Playback Interrupt</p>
        <h1 className="font-display font-bold text-3xl text-white mb-3">
          Something Went Wrong
        </h1>
        <p className="text-sm text-[#A3A3A3] mb-6">
          An unexpected error occurred while loading this GammaFlix screen.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex px-5 py-2.5 rounded-xl bg-[#111111] border border-white/15 text-white text-sm font-medium"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
