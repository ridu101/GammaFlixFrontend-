"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Apple,
  Info,
  LayoutGrid,
  Mail,
  Play,
  Share2,
  Tv,
  X,
} from "lucide-react";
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
  faq: {
    title: "Frequently Asked Questions",
    body: "GammaFlix offers a demo catalog of movies, dramas, sports highlights, kids content, and live TV. Playback availability depends on each title's current stream.",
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
    if (!navigator.clipboard?.writeText) {
      addToast("Clipboard sharing isn't available in this browser.", "info");
      return;
    }

    try {
      await navigator.clipboard.writeText(window.location.origin);
      addToast("GammaFlix link copied to clipboard", "success");
    } catch {
      addToast("Could not copy the GammaFlix link. Check clipboard permissions.", "info");
    }
  };

  return (
    <footer className="relative mt-12 border-t border-white/10 bg-[#151515] text-white lg:mt-16 md:overflow-hidden md:border-y md:border-[#ED1C24]/40 md:bg-[#050505]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-px bg-gradient-to-r from-transparent via-[#ED1C24] to-transparent shadow-[0_0_18px_2px_rgba(237,28,36,0.75)] md:block"
      />
      <div className="mx-auto hidden max-w-[1440px] px-6 md:block lg:px-10">
        <div className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-2 xl:grid-cols-[1.25fr_0.7fr_0.8fr_1.5fr] xl:gap-0">
          <section className="space-y-4 xl:pr-8">
            <Link href={ROUTES.HOME} aria-label="GammaFlix Home" className="inline-flex">
              <GammaFlixLogo className="h-8 w-auto" />
            </Link>
            <h2 className="font-display text-sm font-semibold text-white">
              Your Ultimate Entertainment Destination
            </h2>
            <p className="max-w-[280px] text-sm leading-relaxed text-white/60">
              Movies, dramas, live TV and more — all in one place. Anytime. Anywhere.
            </p>
            <Link
              href={ROUTES.PLANS}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-gradient-to-r from-[#B5121B] to-[#ED1C24] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-[0_4px_14px_rgba(237,28,36,0.28),inset_0_1px_0_rgba(255,255,255,0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_5px_18px_rgba(237,28,36,0.4),inset_0_1px_0_rgba(255,255,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              Explore GammaFlix
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          <nav aria-label="Quick Links" className="xl:px-8">
            <h2 className="mb-4 flex items-center gap-2 font-display text-sm font-bold text-white">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-[#ED1C24]/15 text-[#ED1C24]">
                <LayoutGrid className="h-4 w-4" />
              </span>
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-white/65">
              {[
                ["Home", ROUTES.HOME],
                ["Movies", ROUTES.MOVIES],
                ["Dramas", ROUTES.DRAMAS],
                ["Live TV", ROUTES.LIVE_TV],
                ["Sports", ROUTES.SPORTS],
                ["Subscription Plans", ROUTES.PLANS],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center justify-between gap-3 transition-colors hover:text-white"
                  >
                    {label}
                    <ArrowRight className="h-3.5 w-3.5 text-white/0 transition-all group-hover:translate-x-0.5 group-hover:text-[#ED1C24]" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support" className="xl:px-8">
            <h2 className="mb-4 flex items-center gap-2 font-display text-sm font-bold text-white">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-[#ED1C24]/15 text-[#ED1C24]">
                <Info className="h-4 w-4" />
              </span>
              Support
            </h2>
            <ul className="space-y-2.5 text-sm text-white/65">
              {[
                ["Help Center", "contact"],
                ["FAQ", "faq"],
                ["Contact Us", "contact"],
                ["Terms of Service", "terms"],
                ["Privacy Policy", "privacy"],
                ["About GammaFlix", "about"],
              ].map(([label, doc]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className="text-left transition-colors hover:text-white"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <section className="relative overflow-hidden md:col-span-2 xl:col-span-1 xl:pl-8">
            <h2 className="mb-2 flex items-center gap-2 font-display text-sm font-bold text-white">
              <Mail className="h-5 w-5 text-[#ED1C24]" />
              Stay Connected
            </h2>
            <p className="mb-4 text-sm text-white/55">
              Get in touch or share GammaFlix with friends.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:support@gammaflix.com"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-sm text-white/75 transition-colors hover:border-[#ED1C24]/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-white/55" />
                support@gammaflix.com
              </a>
              <button
                type="button"
                onClick={handleSharePlatform}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#ED1C24] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#B5121B]"
              >
                <Share2 className="h-4 w-4" />
                Share
              </button>
            </div>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/55">
                Download our apps
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Google Play", Icon: Play },
                  { label: "App Store", Icon: Apple },
                  { label: "TV App", Icon: Tv },
                ].map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex min-w-0 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-2.5"
                    aria-label={`${label}, coming soon`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#ED1C24]" />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-white">{label}</p>
                      <p className="text-[9px] text-white/45">Coming soon</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-4 text-xs text-white/55 md:flex-row">
          <p>© {new Date().getFullYear()} GammaFlix. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <p>
            Developed by{" "}
            <a
              href="https://gammasoftbd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#ED1C24] transition-colors hover:text-white"
            >
              GammaSoft
            </a>
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-2 font-semibold text-white transition-colors hover:bg-[#ED1C24]"
            >
              <ArrowUp className="h-4 w-4 text-[#ED1C24] group-hover:text-white" />
              Back to Top
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 px-4 pt-6 pb-20 text-center md:hidden">
        <Link href={ROUTES.HOME} aria-label="GammaFlix Home" className="inline-flex">
          <GammaFlixLogo className="h-6 w-auto" />
        </Link>
        <p className="text-xs font-semibold text-white/70">
          Copyright © {new Date().getFullYear()} GAMMAFLIX. All rights reserved.
        </p>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-px bg-gradient-to-r from-transparent via-[#ED1C24] to-transparent shadow-[0_0_18px_2px_rgba(237,28,36,0.75)] md:block"
      />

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
