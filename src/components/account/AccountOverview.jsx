"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, LogIn, LogOut, Phone, ShieldCheck, User } from "lucide-react";
import { authService } from "@/services/authService.js";
import { userService } from "@/services/userService.js";
import { useAuthStore } from "@/store/authStore.js";
import { useUserStore } from "@/store/userStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { ROUTES } from "@/lib/constants/routes.js";

export default function AccountOverview() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logoutUser = useAuthStore((s) => s.logoutUser);

  const selectedPlanName = useUserStore((s) => s.selectedPlanName);
  const openSignInModal = useUIStore((s) => s.openSignInModal);
  const addToast = useUIStore((s) => s.addToast);

  const [profile, setProfile] = useState(user);

  useEffect(() => {
    let active = true;
    userService.getProfile(user).then((res) => {
      if (active) {
        setProfile(res.data || user);
      }
    });
    return () => {
      active = false;
    };
  }, [user]);

  const handleLogout = async () => {
    await authService.logout();
    logoutUser();
    addToast("Signed out of demo session", "info");
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#ED1C24] mb-1">Account Overview</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              My Account
            </h1>
            <p className="text-sm text-[#A3A3A3] mt-1">
              Basic viewer information, sign-in status, and demo membership details.
            </p>
          </div>

          {/* Sign-In Status Card */}
          <section className="rounded-2xl bg-[#111111] border border-white/12 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-bold text-xl text-white shrink-0 border border-white/15"
                  style={{
                    backgroundColor: isAuthenticated ? profile?.avatarAccent || "#ED1C24" : "#191919",
                  }}
                >
                  {isAuthenticated ? (
                    profile?.avatarInitials || "GF"
                  ) : (
                    <User className="w-7 h-7 text-[#A3A3A3]" />
                  )}
                </div>

                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                    {isAuthenticated ? profile?.name || "GammaFlix Member" : "Guest Viewer"}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold ${
                        isAuthenticated
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "bg-white/8 text-[#A3A3A3] border border-white/12"
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {isAuthenticated ? "Signed In (Demo)" : "Not Signed In"}
                    </span>
                  </div>
                </div>
              </div>

              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#ED1C24]/15 hover:bg-[#ED1C24]/25 border border-[#ED1C24]/40 text-sm font-semibold text-[#ED1C24] transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Demo Logout
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openSignInModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold shadow-[0_6px_20px_rgba(237,28,36,0.35)] transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In with Phone
                </button>
              )}
            </div>

            {/* Basic Information */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#080808] border border-white/10">
                <p className="text-xs text-[#A3A3A3] flex items-center gap-1.5 mb-1">
                  <User className="w-3.5 h-3.5 text-[#ED1C24]" />
                  User Name
                </p>
                <p className="text-sm font-semibold text-white">
                  {isAuthenticated ? profile?.name || "GammaFlix Member" : "Not signed in"}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#080808] border border-white/10">
                <p className="text-xs text-[#A3A3A3] flex items-center gap-1.5 mb-1">
                  <Phone className="w-3.5 h-3.5 text-[#ED1C24]" />
                  Phone Number
                </p>
                <p className="text-sm font-semibold text-white font-mono-num">
                  {isAuthenticated ? profile?.phone || "+880 1XXXXXXXXX" : "Sign in to link phone"}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#080808] border border-white/10">
                <p className="text-xs text-[#A3A3A3] flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#ED1C24]" />
                  Account Status
                </p>
                <p className="text-sm font-semibold text-white">
                  {isAuthenticated ? profile?.status || "Active (Demo)" : "Guest Session"}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#080808] border border-white/10">
                <p className="text-xs text-[#A3A3A3] flex items-center gap-1.5 mb-1">
                  <CreditCard className="w-3.5 h-3.5 text-[#ED1C24]" />
                  Membership Information
                </p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-white truncate">
                    {selectedPlanName}
                  </p>
                  <Link
                    href={ROUTES.PLANS}
                    className="text-xs font-semibold text-[#ED1C24] hover:underline shrink-0"
                  >
                    View Plans
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
