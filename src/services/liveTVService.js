import { API_CONFIG } from "../config/api.js";
import { CHANNELS } from "../data/channels.js";
import { apiRequest } from "./apiClient.js";

export const liveTVService = {
  async getChannels() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.CHANNELS, {
      mockHandler: () => CHANNELS,
    });
    return res.data || [];
  },

  async getChannelById(id) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.CHANNELS}/${id}`, {
      mockHandler: () => CHANNELS.find((c) => c.id === id || c.slug === id) || null,
    });
    return res.data;
  },

  async getChannelsByCategory(category) {
    const res = await apiRequest(
      `${API_CONFIG.ENDPOINTS.CHANNELS}?category=${encodeURIComponent(category || "All")}`,
      {
        mockHandler: () =>
          !category || category === "All"
            ? CHANNELS
            : CHANNELS.filter((c) => c.category === category),
      }
    );
    return res.data || [];
  },

  async searchChannels(query, category = "All") {
    const q = (query || "").trim().toLowerCase();
    const res = await apiRequest(
      `${API_CONFIG.ENDPOINTS.CHANNELS}?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`,
      {
        mockHandler: () =>
          CHANNELS.filter((ch) => {
            const catMatch = !category || category === "All" || ch.category === category;
            if (!catMatch) return false;
            if (!q) return true;
            const hay = `${ch.name} ${ch.category} ${ch.shortCode} ${ch.nowPlaying || ""}`.toLowerCase();
            return hay.includes(q);
          }),
      }
    );
    return res.data || [];
  },
};
