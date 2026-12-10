"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { authService } from "@/services/authService.js";
import { useAuthStore } from "@/store/useAuthStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import { ROUTES } from "@/lib/constants/routes.js";

export default function RegisterClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const loginUser = useAuthStore((s) => s.loginUser);
  const addToast = useUIStore((s) => s.addToast);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    const res = await authService.register({ name, email, password });
    setLoading(false);

    if (res.error || !res.data) {
      setError(res.error || "Registration failed.");
      return;
    }

    loginUser(res.data);
    addToast("Demo account created! Welcome to GammaFlix.", "success");
    router.push(ROUTES.HOME);
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20 px-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-[#111111] border border-white/12 p-6 sm:p-8 shadow-2xl">
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#ED1C24] mb-1">Start Streaming</p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Create Account
          </h1>
          <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1">
            Frontend demo registration — no real payment or server credentials required.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#ED1C24]/15 border border-[#ED1C24]/40 text-xs text-white">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-xs font-medium text-[#A3A3A3] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#A3A3A3] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Nadia Rahman"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-medium text-[#A3A3A3] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A3A3A3] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-medium text-[#A3A3A3] mb-1.5">
              Password (6+ characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#A3A3A3] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#080808] border border-white/12 focus:border-[#ED1C24] text-sm text-white outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A3A3A3] hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            {loading ? "Creating account..." : "Create Demo Account"}
          </button>
        </form>

        <p className="text-center text-xs text-[#A3A3A3] mt-6">
          Already have an account?{" "}
          <Link href={ROUTES.LOGIN} className="text-[#ED1C24] font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
