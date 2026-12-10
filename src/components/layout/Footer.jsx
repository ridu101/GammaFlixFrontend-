"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Share2, X } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes.js";
import { useUIStore } from "@/store/useUIStore.js";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";

const INFO_DOCS = {
  about: {
    title: "About GammaFlix",
    body: "GammaFlix 2.0 is a cinematic OTT streaming platform built for Bangla cinema, dramas, sports highlights, kids cartoons, and Live TV channel discovery.",
  },
  contact: {
    title: "Contact GammaFlix",
    body: "Studio & Licensing Inquiries: studio@gammaflix.com · Viewer Support: support@gammaflix.com",
  },
  terms: {
    title: "Terms & Conditions",
    body: "This GammaFlix 2.0 frontend demonstrates first-phase catalog discovery, phone modal UI, and subscription tiers with demo data.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "Demo session state and package selections are persisted locally in your browser until backend API integration.",
  },
};

export default function Footer() {
  const [activeDoc, setActiveDoc] = useState(null);
  const addToast = useUIStore((s) => s.addToast);

  const handleSharePlatform = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.origin);
      addToast("GammaFlix link copied to clipboard", "success");
    } catch {
      addToast("Ready to share GammaFlix!", "info");
    }
  };

  return (
    <footer className="relative mt-12 border-t border-white/10 bg-[#151515] text-white lg:mt-16">
      <div className="mx-auto hidden max-w-6xl px-6 lg:block">
        <div className="grid gap-7 border-b border-white/10 py-8 md:grid-cols-3 md:items-center">
          <div className="space-y-3">
            <Link href={ROUTES.HOME} aria-label="GammaFlix Home" className="inline-flex">
              <GammaFlixLogo className="h-6 w-auto" />
            </Link>
            <p className="max-w-[260px] text-xs leading-relaxed text-white/55">
              Bangla dramas, movies, and live TV—all in one place.
            </p>
            <a
              href="mailto:support@gammaflix.com"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#ED1C24]" />
              support@gammaflix.com
            </a>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-center">
            <h2 className="text-[11px] font-bold tracking-[0.14em] text-white/75">STAY CONNECTED</h2>
            <button
              type="button"
              onClick={handleSharePlatform}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
            >
              <Share2 className="h-4 w-4 text-[#ED1C24]" />
              Share GammaFlix
            </button>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <h2 className="text-[11px] font-bold tracking-[0.14em] text-white/75">START WATCHING</h2>
            <div className="flex items-center gap-4 text-sm font-semibold text-white/90">
              <Link href={ROUTES.LIVE_TV} className="transition-colors hover:text-white">
                Live TV
              </Link>
              <Link
                href={ROUTES.PLANS}
                className="inline-flex items-center gap-1 text-[#F04A50] transition-colors hover:text-white"
              >
                View plans
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-white/10 py-5 text-xs font-medium text-white/60"
        >
          <button type="button" onClick={() => setActiveDoc("about")} className="transition-colors hover:text-white">
            About Us
          </button>
          <button type="button" onClick={() => setActiveDoc("privacy")} className="transition-colors hover:text-white">
            Privacy Policy
          </button>
          <button type="button" onClick={() => setActiveDoc("terms")} className="transition-colors hover:text-white">
            Terms of Use
          </button>
          <button type="button" onClick={() => setActiveDoc("contact")} className="transition-colors hover:text-white">
            Contact Us
          </button>
        </nav>

        <p className="py-4 text-center text-xs text-white/45">
          © {new Date().getFullYear()} GammaFlix. All rights reserved.
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 px-4 pt-6 pb-20 text-center lg:hidden">
        <Link href={ROUTES.HOME} aria-label="GammaFlix Home" className="inline-flex">
          <GammaFlixLogo className="h-6 w-auto" />
        </Link>
        <p className="text-xs font-semibold text-white/70">
          Copyright © {new Date().getFullYear()} GAMMAFLIX. All rights reserved.
        </p>
      </div>

      {activeDoc && INFO_DOCS[activeDoc] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveDoc(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#111111] border border-white/15 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-white">
                {INFO_DOCS[activeDoc].title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="p-1.5 rounded-lg text-[#A3A3A3] hover:text-white hover:bg-white/10"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6">
              {INFO_DOCS[activeDoc].body}
            </p>
            <button
              type="button"
              onClick={() => setActiveDoc(null)}
              className="px-4 py-2 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
