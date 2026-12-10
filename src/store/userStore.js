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

export const useUserStore = create(
  persist(
    (set) => ({
      selectedPlanId: null,
      selectedPlanName: "Free Demo Access",

      setActiveMembership: (plan) =>
        set({
          selectedPlanId: plan?.id || null,
          selectedPlanName: plan?.name || "Free Demo Access",
        }),

      clearMembership: () =>
        set({
          selectedPlanId: null,
          selectedPlanName: "Free Demo Access",
        }),
    }),
    {
      name: "gammaflix-user-phase1",
      storage: createJSONStorage(() => safeStorage),
    }
  )
);
