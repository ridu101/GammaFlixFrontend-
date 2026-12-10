import { API_CONFIG } from "../config/api.js";
import { SPORTS } from "../data/sports.js";
import { MUSIC, TRENDING_ARTISTS } from "../data/music.js";
import { apiRequest } from "./apiClient.js";

export const sportsService = {
  async getSportsMatches() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.SPORTS, {
      mockHandler: () => SPORTS,
    });
    return res.data || [];
  },

  async getFeaturedSports() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SPORTS}?featured=true`, {
      mockHandler: () => SPORTS.filter((s) => s.status === "LIVE").slice(0, 2),
    });
    return res.data || [];
  },

  async getSportsHighlights() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SPORTS}?type=highlight`, {
      mockHandler: () => SPORTS.filter((s) => s.status === "HIGHLIGHT" || s.status === "LIVE"),
    });
    return res.data || [];
  },

  async getSportById(id) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SPORTS}/${id}`, {
      mockHandler: () => SPORTS.find((s) => s.id === id || s.slug === id) || null,
    });
    return res.data;
  },
};

export const musicService = {
  async getMusicVideos() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.MUSIC || "/api/music", {
      mockHandler: () => MUSIC,
    });
    return res.data || [];
  },

  async getMusicById(id) {
    const res = await apiRequest(`/api/music/${id}`, {
      mockHandler: () => MUSIC.find((m) => m.id === id || m.slug === id) || null,
    });
    return res.data;
  },

  async getTrendingArtists() {
    const res = await apiRequest("/api/music/artists", {
      mockHandler: () => TRENDING_ARTISTS,
    });
    return res.data || [];
  },
};
