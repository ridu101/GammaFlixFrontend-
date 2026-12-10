import { API_CONFIG } from "../config/api.js";
import { SERIES } from "../data/series.js";
import { EPISODES } from "../data/episodes.js";
import { apiRequest } from "./apiClient.js";

export const seriesService = {
  async getSeries() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.SERIES, {
      mockHandler: () => SERIES,
    });
    return res.data || [];
  },

  async getSeriesBySlug(slug) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SERIES}/${slug}`, {
      mockHandler: () => SERIES.find((s) => s.slug === slug || s.id === slug) || null,
    });
    return res.data;
  },

  async getEpisodesBySeries(seriesId, season = null) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SERIES}/${seriesId}/episodes`, {
      mockHandler: () =>
        EPISODES.filter(
          (ep) => ep.seriesId === seriesId && (season === null || ep.season === season)
        ),
    });
    return res.data || [];
  },

  async getEpisodeById(episodeId) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SERIES}/episodes/${episodeId}`, {
      mockHandler: () => EPISODES.find((ep) => ep.id === episodeId) || null,
    });
    return res.data;
  },

  async getLatestEpisodes() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SERIES}/episodes/latest`, {
      mockHandler: () =>
        EPISODES.map((ep) => {
          const parent = SERIES.find((s) => s.id === ep.seriesId);
          return { ...ep, seriesTitle: parent?.title, seriesSlug: parent?.slug };
        }),
    });
    return res.data || [];
  },
};
