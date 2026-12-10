import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";

/**
 * Documented demo OTP code for Phase-1 frontend verification.
 * Real SMS delivery will be handled by the Laravel backend in Phase 2.
 */
export const DEMO_TEST_OTP = "123456";

/**
 * Normalizes a Bangladesh phone input into "+880 1XXXXXXXXX" format.
 * Accepts "01XXXXXXXXX" (11 digits) or "1XXXXXXXXX" (10 digits).
 */
export function normalizeBDPhoneNumber(rawInput) {
  const digits = String(rawInput || "").replace(/\D/g, "");
  let subscriber = digits;

  if (subscriber.startsWith("880")) {
    subscriber = subscriber.slice(3);
  }
  if (subscriber.startsWith("0")) {
    subscriber = subscriber.slice(1);
  }

  if (!/^1[3-9]\d{8}$/.test(subscriber)) {
    return { valid: false, normalized: "", local: "" };
  }

  return {
    valid: true,
    normalized: `+880 ${subscriber}`,
    local: `0${subscriber}`,
  };
}

export const authService = {
  async sendOtp(phoneNumber) {
    const parsed = normalizeBDPhoneNumber(phoneNumber);
    return apiRequest(API_CONFIG.ENDPOINTS.AUTH_SEND_OTP, {
      method: "POST",
      body: { phone: parsed.normalized || phoneNumber },
      mockHandler: () => {
        if (!parsed.valid) {
          throw new Error("Enter a valid Bangladesh number (e.g. 017XXXXXXXX).");
        }
        return {
          phone: parsed.normalized,
          localPhone: parsed.local,
          otpSent: true,
          demoMode: true,
          demoOtpHint: DEMO_TEST_OTP,
        };
      },
    });
  },

  async verifyOtp(phoneNumber, otp) {
    const parsed = normalizeBDPhoneNumber(phoneNumber);
    const cleanOtp = String(otp || "").trim();

    return apiRequest(API_CONFIG.ENDPOINTS.AUTH_VERIFY_OTP, {
      method: "POST",
      body: { phone: parsed.normalized || phoneNumber, otp: cleanOtp },
      mockHandler: () => {
        if (!parsed.valid) {
          throw new Error("Invalid Bangladesh phone number.");
        }
        if (cleanOtp !== DEMO_TEST_OTP) {
          throw new Error(`Invalid OTP. Use demo code ${DEMO_TEST_OTP} to sign in.`);
        }
        return {
          user: {
            id: `gf-user-${parsed.local.slice(-4)}`,
            name: "GammaFlix Member",
            phone: parsed.normalized,
            localPhone: parsed.local,
            status: "Active (Demo)",
            membership: "Free Tier",
            avatarInitials: "GF",
            avatarAccent: "#ED1C24",
          },
          token: "demo-session-token",
        };
      },
    });
  },

  async logout() {
    return apiRequest(API_CONFIG.ENDPOINTS.AUTH_LOGOUT, {
      method: "POST",
      mockHandler: () => ({ success: true }),
    });
  },
};
