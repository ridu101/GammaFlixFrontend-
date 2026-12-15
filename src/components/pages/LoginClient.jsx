"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LogIn, User } from "lucide-react";
import { useAuthStore } from "@/store/authStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { ROUTES } from "@/lib/constants/routes.js";

export default function LoginClient() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const openSignInModal = useUIStore((s) => s.openSignInModal);

  useEffect(() => {
    if (!isAuthenticated) {
      openSignInModal();
    }
  }, [isAuthenticated, openSignInModal]);

  return (
    <div className="min-h-screen bg-[#080808] pt-28 pb-20 px-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-[#111111] border border-white/12 p-6 sm:p-8 text-center shadow-2xl">
        <p className="text-xs font-semibold text-[#ED1C24] mb-1">GammaFlix Account</p>
        <h1 className="font-display font-bold text-2xl text-white">
          {isAuthenticated ? "Already Signed In" : "Phone Number Sign In"}
        </h1>

        {isAuthenticated ? (
          <Link
            href={ROUTES.PROFILE}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
          >
            <User className="w-4 h-4" />
            Go to My Account
          </Link>
        ) : (
          <button
            type="button"
            onClick={openSignInModal}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
          >
            <LogIn className="w-4 h-4" />
            Open Sign In Modal
          </button>
        )}
      </div>
    </div>
  );
}
