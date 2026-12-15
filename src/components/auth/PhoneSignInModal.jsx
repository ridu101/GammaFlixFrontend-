"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Phone, RotateCw, X } from "lucide-react";
import {
  authService,
  normalizeBDPhoneNumber,
} from "@/services/authService.js";
import { useAuthStore } from "@/store/authStore.js";
import { useUIStore } from "@/store/useUIStore.js";
import GammaFlixLogo from "@/components/ui/GammaFlixLogo.jsx";

export default function PhoneSignInModal() {
  const isOpen = useUIStore((s) => s.signInModalOpen);
  const closeModal = useUIStore((s) => s.closeSignInModal);
  const addToast = useUIStore((s) => s.addToast);
  const loginWithOtp = useAuthStore((s) => s.loginWithOtp);

  const [step, setStep] = useState("phone"); // "phone" | "otp"
  const [phoneInput, setPhoneInput] = useState("");
  const [confirmedPhone, setConfirmedPhone] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  const phoneRef = useRef(null);
  const otpRefs = useRef([]);

  useEffect(() => {
    if (!isOpen) return;
    setStep("phone");
    setError("");
    setOtpDigits(["", "", "", "", "", ""]);
    setSubmitting(false);
    const timer = setTimeout(() => {
      phoneRef.current?.focus();
    }, 80);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeModal]);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = setTimeout(() => setResendSeconds((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendSeconds]);

  const handlePhoneChange = (e) => {
    const cleaned = e.target.value.replace(/[^\d]/g, "").slice(0, 11);
    setPhoneInput(cleaned);
    if (error) setError("");
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    const parsed = normalizeBDPhoneNumber(phoneInput);
    if (!parsed.valid) {
      setError("Enter a valid Bangladesh mobile number.");
      return;
    }

    setSubmitting(true);
    const res = await authService.sendOtp(phoneInput);
    setSubmitting(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    if (res.data?.isVerified) {
      loginWithOtp(
        {
          id: `gf-user-${res.data.localPhone?.slice(-4) || "member"}`,
          name: "GammaFlix Member",
          phone: res.data.phone,
          localPhone: res.data.localPhone,
          status: "Active",
          membership: "Member",
          avatarInitials: "GF",
          avatarAccent: "#ED1C24",
        },
        res.data.token
      );
      addToast("Signed in successfully", "success");
      closeModal();
      return;
    }

    if (!res.data?.otpSent) {
      setError("Unable to send verification code.");
      return;
    }

    setConfirmedPhone(res.data.phone);
    const demoOtp =
      res.data.demoMode &&
      typeof res.data.demoOtpHint === "string" &&
      /^\d{6}$/.test(res.data.demoOtpHint)
        ? res.data.demoOtpHint
        : "";
    setOtpDigits(demoOtp ? demoOtp.split("") : ["", "", "", "", "", ""]);
    setResendSeconds(30);
    setStep("otp");
    setTimeout(() => {
      otpRefs.current[0]?.focus();
    }, 80);
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (error) setError("");
    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] || "");
    setOtpDigits(next);
    const focusIdx = Math.min(pasted.length, 5);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const code = otpDigits.join("");
    if (code.length < 6) {
      setError("Enter the 6-digit code.");
      return;
    }

    setSubmitting(true);
    const res = await authService.verifyOtp(confirmedPhone, code);
    setSubmitting(false);

    if (res.error || !res.data?.user) {
      setError(res.error || "Verification failed.");
      return;
    }

    loginWithOtp(res.data.user, res.data.token);
    addToast(`Signed in as ${res.data.user.phone}`, "success");
    closeModal();
  };

  const handleResendOtp = async () => {
    if (resendSeconds > 0 || submitting) return;
    setError("");
    setSubmitting(true);
    const res = await authService.sendOtp(confirmedPhone);
    setSubmitting(false);
    if (res.error || !res.data?.otpSent) {
      setError(res.error || "Unable to resend verification code.");
      return;
    }

    const demoOtp =
      res.data.demoMode &&
      typeof res.data.demoOtpHint === "string" &&
      /^\d{6}$/.test(res.data.demoOtpHint)
        ? res.data.demoOtpHint
        : "";
    setOtpDigits(demoOtp ? demoOtp.split("") : ["", "", "", "", "", ""]);
    setResendSeconds(30);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gf-signin-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-[#111111] border border-white/12 shadow-[0_28px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Subtle top accent rim */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#ED1C24] to-transparent" />

            <button
              type="button"
              onClick={closeModal}
              aria-label="Close sign in modal"
              className="absolute top-4 right-4 p-2 rounded-full text-[#A3A3A3] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="mb-5">
                <GammaFlixLogo className="h-7 w-auto" />
              </div>

              {step === "phone" ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <h2
                    id="gf-signin-title"
                    className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight"
                  >
                    Sign in
                  </h2>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-[#ED1C24]/15 border border-[#ED1C24]/40 text-xs text-white"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="gf-phone-input"
                      className="block text-xs font-medium text-[#A3A3A3] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <div className="flex items-stretch rounded-xl bg-[#080808] border border-white/12 focus-within:border-[#ED1C24] transition-colors overflow-hidden">
                      <span className="inline-flex items-center gap-1.5 px-3.5 bg-[#191919] border-r border-white/10 text-xs sm:text-sm font-mono-num font-semibold text-white shrink-0">
                        <Phone className="w-3.5 h-3.5 text-[#ED1C24]" />
                        +880
                      </span>
                      <input
                        ref={phoneRef}
                        id="gf-phone-input"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        value={phoneInput}
                        onChange={handlePhoneChange}
                        placeholder="01XXXXXXXXX"
                        className="w-full px-3.5 py-3 bg-transparent text-sm text-white placeholder:text-white/30 font-mono-num outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] disabled:opacity-60 text-white text-sm font-semibold shadow-[0_6px_22px_rgba(237,28,36,0.35)] transition-colors"
                  >
                    {submitting ? "Preparing OTP..." : "Continue"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <h2
                    id="gf-signin-title"
                    className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight"
                  >
                    Verify OTP
                  </h2>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-[#ED1C24]/15 border border-[#ED1C24]/40 text-xs text-white"
                    >
                      {error}
                    </div>
                  )}

                  <div
                    role="group"
                    aria-label="Verification code"
                    className="grid grid-cols-6 gap-2"
                    onPaste={handleOtpPaste}
                  >
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        aria-label={`OTP digit ${idx + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="h-12 rounded-xl bg-[#080808] border border-white/15 focus:border-[#ED1C24] text-center font-mono-num font-bold text-lg text-white outline-none transition-colors"
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-[#ED1C24] hover:bg-[#B5121B] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_6px_22px_rgba(237,28,36,0.35)] transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{submitting ? "Verifying..." : "Verify"}</span>
                  </button>

                  <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setStep("phone");
                        setError("");
                      }}
                      className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Change phone number
                    </button>

                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendSeconds > 0 || submitting}
                      className="inline-flex items-center gap-1 text-[#ED1C24] disabled:text-[#A3A3A3] hover:underline font-medium"
                    >
                      <RotateCw className="w-3 h-3" />
                      {resendSeconds > 0 ? `Resend in ${resendSeconds}s` : "Resend OTP"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
