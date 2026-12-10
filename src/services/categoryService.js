import { API_CONFIG } from "../config/api.js";
import { CARTOONS } from "../data/cartoons.js";
import { CHANNEL_CATEGORIES, HOMEPAGE_CATEGORIES } from "../data/categories.js";
import { HOT_AND_FRESH } from "../data/hotAndFresh.js";
import { TOP_TEN } from "../data/topTen.js";
import { apiRequest } from "./apiClient.js";

export const categoryService = {
  async getHomepageCategories() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.CATEGORIES, {
      mockHandler: () => HOMEPAGE_CATEGORIES,
    });
    return res.data || [];
  },

  async getChannelCategories() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.CATEGORIES}?scope=live-tv`, {
      mockHandler: () => CHANNEL_CATEGORIES,
    });
    return res.data || [];
  },

  async getTrendingCartoons() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.CARTOONS, {
      mockHandler: () => CARTOONS,
    });
    return res.data || [];
  },

  async getCartoonBySlug(slug) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.CARTOONS}/${slug}`, {
      mockHandler: () =>
        CARTOONS.find((c) => c.slug === slug || c.id === slug) || null,
    });
    return res.data;
  },

  async getCartoonById(id) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.CARTOONS}/id/${id}`, {
      mockHandler: () => CARTOONS.find((c) => c.id === id) || null,
    });
    return res.data;
  },

  async getHotAndFresh() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOT_AND_FRESH, {
      mockHandler: () => HOT_AND_FRESH,
    });
    return res.data || [];
  },

  async getTopTen() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.TOP_TEN, {
      mockHandler: () => TOP_TEN,
    });
    return res.data || [];
  },
};
