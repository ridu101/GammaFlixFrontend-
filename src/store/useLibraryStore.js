"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const safeStorage =
  typeof window !== "undefined"
    ? window.localStorage
    : {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {},
      };

const DEFAULT_CONTINUE_WATCHING = [
  {
    id: "movie-001",
    type: "movie",
    progressSeconds: 3120,
    durationSeconds: 8280,
    progressPercent: 38,
    updatedAt: "2026-12-08T19:00:00Z",
  },
  {
    id: "movie-002",
    type: "movie",
    progressSeconds: 5100,
    durationSeconds: 8760,
    progressPercent: 58,
    updatedAt: "2026-12-08T18:00:00Z",
  },
  {
    id: "series-001",
    episodeId: "ep-s1-02",
    type: "series",
    progressSeconds: 1450,
    durationSeconds: 2700,
    progressPercent: 54,
    updatedAt: "2026-12-08T17:00:00Z",
  },
  {
    id: "movie-003",
    type: "movie",
    progressSeconds: 1920,
    durationSeconds: 7920,
    progressPercent: 24,
    updatedAt: "2026-12-08T15:00:00Z",
  },
];

export const useLibraryStore = create(
  persist(
    (set, get) => ({
      myListIds: ["movie-001", "movie-004", "series-001", "series-002"],
      watchHistory: DEFAULT_CONTINUE_WATCHING,
      recentSearches: ["Dhaka Noir", "Monsoon Chronicles", "Syndicate of Fog"],
      selectedPlanId: "plan-standard",
      playerPrefs: {
        autoplayNext: true,
        defaultQuality: "Auto (4K)",
        subtitleLang: "English",
        volume: 0.85,
      },

      toggleMyList: (itemId) => {
        const list = get().myListIds;
        const exists = list.includes(itemId);
        const next = exists ? list.filter((id) => id !== itemId) : [itemId, ...list];
        set({ myListIds: next });
        return !exists;
      },

      isInMyList: (itemId) => get().myListIds.includes(itemId),

      removeFromMyList: (itemId) =>
        set({
          myListIds: get().myListIds.filter((id) => id !== itemId),
        }),

      upsertWatchProgress: ({ id, episodeId = null, type = "movie", progressSeconds, durationSeconds }) => {
        const safeDuration = durationSeconds > 0 ? durationSeconds : 5400;
        const pct = Math.min(98, Math.max(2, Math.round((progressSeconds / safeDuration) * 100)));
        const existing = get().watchHistory.filter((item) => item.id !== id);
        set({
          watchHistory: [
            {
              id,
              episodeId,
              type,
              progressSeconds: Math.round(progressSeconds),
              durationSeconds: Math.round(safeDuration),
              progressPercent: pct,
              updatedAt: new Date().toISOString(),
            },
            ...existing,
          ].slice(0, 20),
        });
      },

      removeWatchHistoryItem: (id) =>
        set({
          watchHistory: get().watchHistory.filter((item) => item.id !== id),
        }),

      clearWatchHistory: () => set({ watchHistory: [] }),

      addRecentSearch: (term) => {
        const clean = (term || "").trim();
        if (!clean) return;
        const filtered = get().recentSearches.filter(
          (t) => t.toLowerCase() !== clean.toLowerCase()
        );
        set({ recentSearches: [clean, ...filtered].slice(0, 6) });
      },

      clearRecentSearches: () => set({ recentSearches: [] }),

      setSelectedPlanId: (planId) => set({ selectedPlanId: planId }),

      updatePlayerPrefs: (prefs) =>
        set({
          playerPrefs: {
            ...get().playerPrefs,
            ...prefs,
          },
        }),
    }),
    {
      name: "gammaflix-library-v2",
      storage: createJSONStorage(() => safeStorage),
    }
  )
);
