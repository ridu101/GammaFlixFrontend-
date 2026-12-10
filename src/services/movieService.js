import { API_CONFIG } from "../config/api.js";
import { MOVIES } from "../data/movies.js";
import { apiRequest } from "./apiClient.js";

export const movieService = {
  async getMovies() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.MOVIES, {
      mockHandler: () => MOVIES,
    });
    return res.data || [];
  },

  async getBanglaClassicMovies() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}?category=bangla-classic`, {
      mockHandler: () =>
        MOVIES.filter((m) => m.isBanglaClassic || m.genres?.includes("Bangla Classic")),
    });
    return res.data || [];
  },

  async getBanglaRomanticMovies() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}?category=bangla-romantic`, {
      mockHandler: () =>
        MOVIES.filter(
          (m) => m.isBanglaRomantic || (m.isBangla && m.genres?.includes("Romance"))
        ),
    });
    return res.data || [];
  },

  async getActionMovies() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}?category=action`, {
      mockHandler: () => MOVIES.filter((m) => m.genres?.includes("Action")),
    });
    return res.data || [];
  },

  async getFeaturedMovies() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}?featured=true`, {
      mockHandler: () => MOVIES.filter((m) => m.featured),
    });
    return res.data || [];
  },

  async getTrendingMovies() {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}?trending=true`, {
      mockHandler: () => MOVIES.filter((m) => m.isTrending),
    });
    return res.data || [];
  },

  async getMovieBySlug(slug) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}/${slug}`, {
      mockHandler: () => MOVIES.find((m) => m.slug === slug || m.id === slug) || null,
    });
    return res.data;
  },

  async getMovieById(id) {
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}/id/${id}`, {
      mockHandler: () => MOVIES.find((m) => m.id === id) || null,
    });
    return res.data;
  },

  async getSimilarMovies(movie) {
    if (!movie) return [];
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.MOVIES}/${movie.id}/similar`, {
      mockHandler: () =>
        MOVIES.filter(
          (m) =>
            m.id !== movie.id &&
            m.genres?.some((g) => movie.genres?.includes(g))
        ).slice(0, 8),
    });
    return res.data || [];
  },
};
