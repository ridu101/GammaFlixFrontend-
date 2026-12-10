"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, CreditCard, LogOut, Save, ShieldCheck, Users } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore.js";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { ROUTES } from "@/lib/constants/routes.js";

export default function ProfileClient() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const profiles = useAuthStore((s) => s.profiles);
  const activeProfile = useAuthStore((s) => s.activeProfile);
  const selectProfile = useAuthStore((s) => s.selectProfile);
  const updateProfileInfo = useAuthStore((s) => s.updateProfileInfo);
  const logoutUser = useAuthStore((s) => s.logoutUser);

  const playerPrefs = useLibraryStore((s) => s.playerPrefs);
  const updatePlayerPrefs = useLibraryStore((s) => s.updatePlayerPrefs);
  const addToast = useUIStore((s) => s.addToast);
  const router = useRouter();

  const [name, setName] = useState(user?.name || "Rafiul Islam");
  const [email, setEmail] = useState(user?.email || "rafiul@gammaflix.demo");
  const [languagePref, setLanguagePref] = useState(
    user?.languagePreference || "Bangla & English"
  );

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-[#080808] pt-32 pb-20 text-center px-4">
        <h1 className="font-display text-3xl font-bold text-white mb-3">
          Sign In to Manage Profile
        </h1>
        <p className="text-sm text-[#A3A3A3] mb-6">
          Access your viewer profiles, playback preferences, and subscription tier.
        </p>
        <Link
          href={ROUTES.LOGIN}
          className="inline-flex px-6 py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateProfileInfo({ name, email, languagePreference: languagePref });
    addToast("Profile preferences saved", "success");
  };

  const handleLogout = () => {
    logoutUser();
    addToast("Signed out", "info");
    router.push(ROUTES.HOME);
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
        <div className="rounded-2xl bg-[#111111] border border-white/12 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-white shrink-0"
              style={{ backgroundColor: activeProfile?.accent || "#ED1C24" }}
            >
              {user.avatarInitials}
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {user.name}
              </h1>
              <p className="text-sm text-[#A3A3A3]">{user.email}</p>
              <p className="text-xs text-[#ED1C24] mt-1 font-semibold">
                {user.plan || "Standard HD"} · Demo Account
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={ROUTES.PLANS}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 border border-white/12 text-sm text-white font-medium transition-colors"
            >
              <CreditCard className="w-4 h-4 text-[#ED1C24]" />
              Manage Plan
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ED1C24]/15 hover:bg-[#ED1C24]/25 border border-[#ED1C24]/35 text-sm text-[#ED1C24] font-medium transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        <section className="rounded-2xl bg-[#111111] border border-white/12 p-6">
          <h2 className="font-display font-bold text-xl text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#ED1C24]" />
            Manage Viewer Profiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {profiles.map((prof) => {
              const isSelected = activeProfile?.id === prof.id;
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => {
                    selectProfile(prof.id);
                    addToast(`Active profile: ${prof.name}`, "success");
                  }}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3.5 ${
                    isSelected
                      ? "bg-[#ED1C24]/15 border-[#ED1C24]"
                      : "bg-[#080808]/70 border-white/12 hover:border-white/25"
                  }`}
                >
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                    style={{ backgroundColor: prof.accent }}
                  >
                    {prof.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-semibold text-white truncate">{prof.name}</p>
                    <p className="text-xs text-[#A3A3A3]">{prof.role}</p>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#ED1C24] shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleSave}
            className="rounded-2xl bg-[#111111] border border-white/12 p-6 space-y-4"
          >
            <h2 className="font-display font-bold text-xl text-white">Edit Profile</h2>

            <div>
              <label htmlFor="prof-name" className="block text-xs text-[#A3A3A3] mb-1.5">
                Username
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-email" className="block text-xs text-[#A3A3A3] mb-1.5">
                Email
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-lang" className="block text-xs text-[#A3A3A3] mb-1.5">
                Language Preference
              </label>
              <select
                id="prof-lang"
                value={languagePref}
                onChange={(e) => setLanguagePref(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              >
                <option value="Bangla & English">Bangla & English</option>
                <option value="Bangla">Bangla</option>
                <option value="English">English</option>
                <option value="International Mix">International Mix</option>
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] text-white text-sm font-semibold transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </form>

          <div className="rounded-2xl bg-[#111111] border border-white/12 p-6 space-y-5">
            <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#ED1C24]" />
              Playback Preferences
            </h2>

            <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#080808]/70 border border-white/10">
              <div>
                <p className="text-sm font-medium text-white">Autoplay Next Episode</p>
                <p className="text-xs text-[#A3A3A3]">
                  Automatically advance when watching multi-episode series.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updatePlayerPrefs({ autoplayNext: !playerPrefs.autoplayNext })
                }
                aria-pressed={playerPrefs.autoplayNext}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  playerPrefs.autoplayNext
                    ? "bg-[#ED1C24] text-white"
                    : "bg-white/10 text-[#A3A3A3]"
                }`}
              >
                {playerPrefs.autoplayNext ? "Enabled" : "Disabled"}
              </button>
            </div>

            <div>
              <label htmlFor="pref-quality" className="block text-xs text-[#A3A3A3] mb-1.5">
                Preferred Streaming Quality (Demo)
              </label>
              <select
                id="pref-quality"
                value={playerPrefs.defaultQuality}
                onChange={(e) => updatePlayerPrefs({ defaultQuality: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              >
                <option value="Auto (4K)">Auto (4K UHD)</option>
                <option value="1080p HD">1080p Full HD</option>
                <option value="720p">720p Data Saver</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
