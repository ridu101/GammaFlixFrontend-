"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Clapperboard,
  CreditCard,
  Crown,
  Film,
  Home,
  LogOut,
  Menu,
  Radio,
  Search,
  User,
  X,
} from "lucide-react";
import { PRIMARY_NAV_ITEMS, ROUTES } from "@/lib/constants/routes.js";
import { authService } from "@/services/authService.js";
import { useAuthStore } from "@/store/authStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";

const MOBILE_BAR_ITEMS = [
  { label: "Home", path: ROUTES.HOME, Icon: Home },
  { label: "Dramas", path: ROUTES.DRAMAS, Icon: Clapperboard },
  { label: "Live TV", path: ROUTES.LIVE_TV, Icon: Radio, featured: true },
  { label: "Movies", path: ROUTES.MOVIES, Icon: Film },
  { label: "Profile", path: ROUTES.PROFILE, Icon: User },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const pathname = usePathname();

  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logoutUser = useAuthStore((s) => s.logoutUser);

  const openSearch = useUIStore((s) => s.openSearch);
  const openSignInModal = useUIStore((s) => s.openSignInModal);
  const mobileMenuOpen = useUIStore((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useUIStore((s) => s.setMobileMenuOpen);
  const addToast = useUIStore((s) => s.addToast);

  const profileRef = useRef(null);
  const hasCinematicHero =
    pathname === ROUTES.HOME || PRIMARY_NAV_ITEMS.some((item) => pathname === item.path);
  const isFloatingNavbar = hasCinematicHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    logoutUser();
    setProfileMenuOpen(false);
    addToast("Signed out of demo session.", "info");
  };

  return (
    <>
      <header
        className={`gf-navbar-glass gf-navbar-shell fixed left-1/2 top-0 z-40 h-16 -translate-x-1/2 lg:h-[68px] ${
          isFloatingNavbar
            ? "gf-navbar-glass--hero"
            : "gf-navbar-glass--scrolled"
        }`}
      >
        <div className="relative z-10 flex h-full w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* GammaFlix Brand Logo */}
          <Link
            href={ROUTES.HOME}
            className="flex items-center whitespace-nowrap shrink-0"
            aria-label="GammaFlix Home"
          >
            <GammaFlixLogo className="h-7 sm:h-8 w-auto" priority />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
            aria-label="Primary Navigation"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-3.5 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 rounded-full transition-all duration-200 hover:-translate-y-0.5 ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute left-3.5 right-3.5 bottom-2 h-[2px] rounded-full bg-gradient-to-r from-[#FF646B] to-[#ED1C24] shadow-[0_0_12px_rgba(237,28,36,0.75)]"
                    />
                  )}
                </Link>
              );
            })}

            <Link
              href={ROUTES.PLANS}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#B5121B] to-[#ED1C24] text-white text-xs font-bold tracking-wide whitespace-nowrap shrink-0 border border-white/20 shadow-[0_4px_14px_rgba(237,28,36,0.28),inset_0_1px_0_rgba(255,255,255,0.32)] hover:shadow-[0_5px_18px_rgba(237,28,36,0.4),inset_0_1px_0_rgba(255,255,255,0.4)] hover:-translate-y-0.5 transition-all ${
                pathname.startsWith(ROUTES.PLANS) ? "ring-2 ring-white/45" : ""
              }`}
            >
              <Crown className="w-3.5 h-3.5 shrink-0" />
              <span>SUBSCRIBE</span>
            </Link>
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              className="w-9 h-9 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-all hover:-translate-y-0.5"
              aria-label="Open search overlay"
              title="Search (Ctrl+K)"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {isAuthenticated && user ? (
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-2 p-1 pr-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_3px_10px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all"
                  aria-label="Account menu"
                  aria-expanded={profileMenuOpen}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ backgroundColor: user.avatarAccent || "#ED1C24" }}
                  >
                    {user.avatarInitials || "GF"}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#A3A3A3] hidden sm:block" />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#111111]/95 backdrop-blur-xl border border-white/12 shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <p className="text-sm font-semibold text-white truncate">
                          {user.name || "GammaFlix Member"}
                        </p>
                        <p className="text-xs text-[#A3A3A3] font-mono-num truncate">
                          {user.phone}
                        </p>
                      </div>

                      <div className="p-2 space-y-0.5 text-sm">
                        <Link
                          href={ROUTES.PROFILE}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#A3A3A3] hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          My Account
                        </Link>
                        <Link
                          href={ROUTES.PLANS}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#A3A3A3] hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <CreditCard className="w-4 h-4" />
                          Subscription Plans
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#ED1C24] hover:bg-[#ED1C24]/10 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out (Demo)
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                type="button"
                onClick={openSignInModal}
                className="hidden lg:inline-flex px-4 sm:px-5 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/30 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_3px_12px_rgba(0,0,0,0.2)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_14px_rgba(0,0,0,0.26)] transition-all"
              >
                Sign In
              </button>
            )}

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden rounded-full border border-white/12 bg-white/[0.035] p-2 text-white/90 backdrop-blur-md transition-colors hover:border-[#ED1C24]/35 hover:bg-[#ED1C24]/10 hover:text-white"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 flex w-72 flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#080808]/60 p-5 shadow-[-24px_0_64px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <GammaFlixLogo className="h-6 w-auto" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg text-[#A3A3A3] hover:text-white hover:bg-white/10"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1">
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const active = pathname.startsWith(item.path);
                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#ED1C24]/18 text-white border border-[#ED1C24]/50"
                            : "text-[#A3A3A3] hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <Link
                  href={ROUTES.PLANS}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#ED1C24] to-[#C81018] text-white text-xs font-bold tracking-wider uppercase shadow-[0_4px_16px_rgba(237,28,36,0.35)]"
                >
                  <Crown className="w-4 h-4" />
                  <span>SUBSCRIBE</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <Link
                  href={ROUTES.PROFILE}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 text-sm text-white"
                >
                  <User className="w-4 h-4 text-[#ED1C24]" />
                  <span>{isAuthenticated ? user?.phone || "My Account" : "My Account"}</span>
                </Link>
                {!isAuthenticated && (
                  <button
                    type="button"
                    onClick={openSignInModal}
                    className="w-full text-center py-2.5 rounded-full bg-[#ED1C24] text-white text-sm font-semibold"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Compact Bottom Navigation Bar */}
      <nav
        className="gf-navbar-glass lg:hidden fixed inset-x-0 bottom-0 z-30 h-[calc(4rem+env(safe-area-inset-bottom))] max-w-none rounded-none border-x-0 border-b-0 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_rgba(0,0,0,0.42)]"
        aria-label="Mobile Bottom Navigation"
      >
        <div className="relative z-10 flex h-full items-center">
        {MOBILE_BAR_ITEMS.map(({ label, path, Icon, featured }) => {
          const active = path === ROUTES.HOME
            ? pathname === path
            : pathname.startsWith(path);
          return (
            <Link
              key={path}
              href={path}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              className={`relative flex h-full flex-1 flex-col items-center justify-center gap-1 text-[9px] font-medium transition-colors ${
                featured
                  ? "text-white"
                  : active
                    ? "font-extrabold text-white"
                    : "text-white/60 hover:text-white"
              }`}
            >
              {featured ? (
                <span
                  className="absolute top-[-9px] grid h-[52px] w-[52px] place-items-center rounded-2xl border border-white/40 bg-gradient-to-br from-[#FF747A] via-[#ED1C24] to-[#A70E17] text-white shadow-[0_0_0_3px_rgba(237,28,36,0.12),0_7px_20px_rgba(237,28,36,0.5)]"
                >
                  <span className="absolute inset-x-2 top-1 h-3 rounded-full bg-white/25 blur-sm" />
                  <Icon className="relative z-10 h-5 w-5 drop-shadow-[0_1px_3px_rgba(255,255,255,0.65)]" />
                </span>
              ) : (
                <Icon
                  className={`h-[18px] w-[18px] transition-all ${
                    active ? "scale-110 text-[#FF555C] drop-shadow-[0_0_8px_rgba(237,28,36,0.7)]" : ""
                  }`}
                  strokeWidth={active ? 2.75 : 1.8}
                />
              )}
              <span
                className={
                  featured
                    ? "absolute bottom-1 font-bold"
                    : active
                      ? "font-extrabold"
                      : ""
                }
              >
                {label}
              </span>
            </Link>
          );
        })}
        </div>
      </nav>
    </>
  );
}
