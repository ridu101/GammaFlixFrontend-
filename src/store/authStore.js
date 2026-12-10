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

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      token: null,

      loginWithOtp: (userPayload, token = "demo-session-token") =>
        set({
          user: userPayload,
          isAuthenticated: true,
          token,
        }),

      loginUser: (userPayload) =>
        set({
          user: userPayload,
          isAuthenticated: true,
        }),

      logoutUser: () =>
        set({
          user: null,
          isAuthenticated: false,
          token: null,
        }),

      updateProfileInfo: (updates) => {
        const current = get().user;
        if (!current) return;
        const nextName = updates.name ?? current.name ?? "GammaFlix Member";
        set({
          user: {
            ...current,
            ...updates,
            avatarInitials: nextName.trim().slice(0, 2).toUpperCase() || "GF",
          },
        });
      },
    }),
    {
      name: "gammaflix-auth-phase1",
      storage: createJSONStorage(() => safeStorage),
    }
  )
);
