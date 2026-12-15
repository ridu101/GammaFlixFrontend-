import { API_CONFIG } from "../config/api.js";
import { SERIES } from "../data/series.js";
import { EPISODES } from "../data/episodes.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

async function getWebSeriesList() {
  const res = await apiRequest(API_CONFIG.ENDPOINTS.TYPE_WISE_ITEMS, {
    body: {
      lang: "0",
      type: "series",
      category: "",
      per_page: "100",
      page: "1",
      order_by: "ASC",
    },
  });
  return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
}

export const seriesService = {
  async getSeries() {
    return getWebSeriesList();
  },

  async getSeriesBySlug(slug) {
    const series = await getWebSeriesList();
    return series.find((item) => item.slug === slug || item.id === slug) || null;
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
