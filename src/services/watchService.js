import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";

function getDeviceId() {
  if (typeof window === "undefined") return "";
  const key = "gammaflix-device-id";
  let deviceId = window.localStorage.getItem(key);
  if (!deviceId) {
    deviceId =
      window.crypto?.randomUUID?.() ||
      `gf-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(key, deviceId);
  }
  return deviceId;
}

function findPlayableUrl(value) {
  if (typeof value === "string") {
    const candidate = value.trim();
    if (/^https?:\/\//i.test(candidate)) {
      return candidate;
    }
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const url = findPlayableUrl(item);
      if (url) return url;
    }
  }
  if (value && typeof value === "object") {
    if (typeof value.url === "string" && /^https?:\/\//i.test(value.url.trim())) {
      return value.url.trim();
    }
    for (const item of Object.values(value)) {
      const url = findPlayableUrl(item);
      if (url) return url;
    }
  }
  return "";
}

function normalizeWatchType(type) {
  if (type === "channel") return "tv";
  if (type === "movie") return "movies";
  if (type === "cartoon") return "kids";
  if (type === "sport") return "sports";
  if (typeof type === "string" && type) return type;
  return "movies";
}

export const watchService = {
  async getVideo(item) {
    if (!item?.slug && !item?.id) {
      return { streamUrl: "", error: "This title does not have a valid watch slug." };
    }
    const res = await apiRequest(API_CONFIG.ENDPOINTS.WATCH_VIDEO, {
      body: {
        lang: "0",
        slug: item.slug || item.id,
        type: normalizeWatchType(item.type),
        device_id: getDeviceId(),
        device_name: "GammaFlix Web",
      },
    });
    return {
      streamUrl: findPlayableUrl(res.data),
      error: res.error || (!findPlayableUrl(res.data) ? "No playable stream was returned." : ""),
      statusCode: res.statusCode,
    };
  },

  async getLive(channel) {
    if (!channel?.slug && !channel?.id) {
      return { streamUrl: "", error: "This channel does not have a valid watch slug." };
    }
    const res = await apiRequest(API_CONFIG.ENDPOINTS.WATCH_LIVE, {
      body: {
        lang: "0",
        slug: channel.slug || channel.id,
        type: "tv",
        device_id: getDeviceId(),
        device_name: "GammaFlix Web",
      },
    });
    return {
      streamUrl: findPlayableUrl(res.data),
      error: res.error || (!findPlayableUrl(res.data) ? "No playable stream was returned." : ""),
      statusCode: res.statusCode,
    };
  },
};
