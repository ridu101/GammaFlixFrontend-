import { API_CONFIG } from "../config/api.js";
import { DRAMAS } from "../data/dramas.js";
import { apiRequest } from "./apiClient.js";

export const dramaService = {
  async getDramas() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.DRAMAS, {
      mockHandler: () => DRAMAS,
    });
    return res.data || [];
  },

  async getDramaBySlug(slug) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.DRAMAS}/${slug}`, {
      mockHandler: () => DRAMAS.find((d) => d.slug === slug || d.id === slug) || null,
    });
    return res.data;
  },

  async getDramaById(id) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.DRAMAS}/id/${id}`, {
      mockHandler: () => DRAMAS.find((d) => d.id === id) || null,
    });
    return res.data;
  },
};
