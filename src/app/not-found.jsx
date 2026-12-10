import Link from "next/link";
import { Film, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-20 px-4 flex items-center justify-center text-center">
      <div className="max-w-md">
        <p className="font-mono-num text-sm font-semibold text-[#ED1C24] mb-2">404</p>
        <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-3">
          Scene Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#A3A3A3] mb-8 leading-relaxed">
          The stream, title, or page you requested could not be located in the GammaFlix catalog.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
          >
            <Film className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111111] hover:bg-[#191919] border border-white/15 text-white text-sm font-medium transition-colors"
          >
            <Search className="w-4 h-4 text-[#ED1C24]" />
            Search Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
