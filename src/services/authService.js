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
    if (!parsed.valid) {
      return {
        data: null,
        error: "Enter a valid Bangladesh number (e.g. 017XXXXXXXX)",
      };
    }

    const deviceId = window.localStorage.getItem("gammaflix-device-id") ||
      (window.crypto?.randomUUID?.() || `gf-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    window.localStorage.setItem("gammaflix-device-id", deviceId);

    const res = await apiRequest(API_CONFIG.ENDPOINTS.AUTH_LOGIN, {
      method: "POST",
      body: {
        phone: parsed.local,
        device_id: deviceId,
        device_name: "GammaFlix Web",
        ip_address: "127.0.0.1",
        longitude: "0",
        latitude: "0",
      },
    });
    if (res.error) return res;

    const loginData = res.data?.data || res.data;
    const token = loginData?.access_token || "";
    if (token) {
      window.localStorage.setItem("gammaflix-pending-auth-token", token);
    }
    return {
      data: {
        phone: parsed.normalized,
        localPhone: parsed.local,
        otpSent: loginData?.is_verified === false,
        isVerified: loginData?.is_verified === true,
        token,
      },
      error: null,
    };
  },

  async verifyOtp(phoneNumber, otp) {
    const parsed = normalizeBDPhoneNumber(phoneNumber);
    const cleanOtp = String(otp || "").trim();
    if (!parsed.valid) return { data: null, error: "Invalid Bangladesh phone number." };
    if (!/^\d{6}$/.test(cleanOtp)) return { data: null, error: "Enter a 6-digit OTP." };

    const pendingToken = window.localStorage.getItem("gammaflix-pending-auth-token");
    if (!pendingToken) return { data: null, error: "OTP login session expired. Request a new code." };

    const res = await apiRequest(API_CONFIG.ENDPOINTS.AUTH_VERIFY_OTP, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${pendingToken}` },
      body: {
        otp: Number(cleanOtp),
        device_id: window.localStorage.getItem("gammaflix-device-id"),
        device_name: "GammaFlix Web",
      },
    });
    if (res.error) return res;

    const verifyData = res.data?.data || res.data;
    const token =
      verifyData?.access_token ||
      verifyData?.token ||
      pendingToken;
    if (token) window.localStorage.setItem("gammaflix-pending-auth-token", "");

    return {
      data: {
        user: {
          id: verifyData?.id || `gf-user-${parsed.local.slice(-4)}`,
          name: verifyData?.name || "GammaFlix Member",
          phone: parsed.normalized,
          localPhone: parsed.local,
          status: "Active",
          membership: verifyData?.subscription_name || "Member",
          avatarInitials: "GF",
          avatarAccent: "#ED1C24",
        },
        token,
      },
      error: null,
    };
  },

  async logout() {
    return apiRequest(API_CONFIG.ENDPOINTS.AUTH_LOGOUT, {
      method: "POST",
      mockHandler: () => ({ success: true }),
    });
  },
};
