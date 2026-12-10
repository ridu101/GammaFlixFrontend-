"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/lib/animations/gsapConfig.js";
import { ROUTES } from "@/lib/constants/routes.js";
import AdvancedMovieCard from "@/components/movie/AdvancedMovieCard.jsx";

export default function SpatialShowcase({ items = [] }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const glowRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current || prefersReducedMotion() || items.length === 0) {
      return;
    }

    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;

      const updateSpatialCards = () => {
        const vwCenter = window.innerWidth * 0.5;
        let closestIdx = 0;
        let minDistance = Infinity;

        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.left + rect.width * 0.5;
          const dist = cardCenter - vwCenter;
          const absDist = Math.abs(dist);
          const norm = Math.max(-1, Math.min(1, dist / (window.innerWidth * 0.45)));

          if (absDist < minDistance) {
            minDistance = absDist;
            closestIdx = idx;
          }

          const scale = 1.08 - Math.min(0.2, Math.abs(norm) * 0.2);
          const rotateY = norm * -16;
          const rotateZ = norm * 2.2;
          const yOffset = (idx % 2 === 0 ? -14 : 14) * Math.abs(norm);
          const opacity = 1 - Math.min(0.38, Math.abs(norm) * 0.35);

          el.style.transform = `perspective(1200px) translate3d(0, ${yOffset.toFixed(
            1
          )}px, 0) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(
            2
          )}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(2);
          el.style.zIndex = String(Math.round(30 - Math.abs(norm) * 20));
        });

        setActiveSlideIdx(closestIdx);
      };

      const getDistance = () => Math.max(400, track.scrollWidth - window.innerWidth + 160);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.min(1850, getDistance() * 0.9)}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            updateSpatialCards();
            if (glowRef.current) {
              const shift = -20 + self.progress * 45;
              glowRef.current.style.transform = `translate3d(${shift}%, 0, 0)`;
            }
          },
        },
      });

      updateSpatialCards();

      return () => {
        tween.kill();
      };
    });

    return () => {
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, [items]);

  if (!items || items.length === 0) return null;

  const activeItem = items[activeSlideIdx] || items[0];

  return (
    <section
      ref={sectionRef}
      className="relative py-16 lg:py-24 overflow-hidden bg-[#080808] border-y border-white/10"
      aria-label="Featured on GammaFlix Spatial Showcase"
    >
      {/* Dynamic Red Ambient Spotlight */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full bg-[#ED1C24]/14 blur-[140px] transition-transform duration-300"
        aria-hidden="true"
      />

      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10 mb-8 lg:mb-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#ED1C24] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Featured on GammaFlix
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
              Cinematic Spatial Showcase
            </h2>
            <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1 max-w-xl">
              {activeItem
                ? `Spotlight: ${activeItem.title} · ${activeItem.language} · ${activeItem.releaseYear}`
                : "Scroll horizontally through flagship premieres and curated stories."}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-block font-mono-num text-sm text-[#A3A3A3]">
              <span className="text-white font-semibold">
                {String(activeSlideIdx + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(items.length).padStart(2, "0")}
            </span>
            <Link
              href={ROUTES.MOVIES}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#ED1C24] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Explore Full Vault</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Scrubbed Track / Mobile Touch Horizontal Scroll */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-16 overflow-x-auto lg:overflow-visible gf-no-scrollbar snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="flex items-center gap-2 sm:gap-7 lg:gap-10 w-max py-4"
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="w-[44vw] max-w-[190px] sm:max-w-none sm:w-[360px] md:w-[410px] lg:w-[480px] shrink-0 snap-center will-change-transform transition-opacity duration-200"
            >
              <AdvancedMovieCard
                item={item}
                variant="original"
                spatialOffset={idx % 2 === 0 ? 0 : 12}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
