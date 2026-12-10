"use client";

import { create } from "zustand";

export const useUIStore = create((set, get) => ({
  searchOpen: false,
  mobileMenuOpen: false,
  signInModalOpen: false,
  trailerItem: null,
  toasts: [],

  openSearch: () => set({ searchOpen: true, mobileMenuOpen: false }),
  closeSearch: () => set({ searchOpen: false }),

  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  openSignInModal: () => set({ signInModalOpen: true, mobileMenuOpen: false }),
  closeSignInModal: () => set({ signInModalOpen: false }),

  openTrailer: (item) => set({ trailerItem: item }),
  closeTrailer: () => set({ trailerItem: null }),

  addToast: (message, tone = "info") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set({
      toasts: [...get().toasts, { id, message, tone }].slice(-3),
    });
    setTimeout(() => {
      set({
        toasts: get().toasts.filter((t) => t.id !== id),
      });
    }, 3200);
  },

  dismissToast: (id) =>
    set({
      toasts: get().toasts.filter((t) => t.id !== id),
    }),
}));
