import { API_CONFIG } from "../config/api.js";
import { MOVIES } from "../data/movies.js";
import { DRAMAS } from "../data/dramas.js";
import { CARTOONS } from "../data/cartoons.js";
import { CHANNELS } from "../data/channels.js";
import { SPORTS } from "../data/sports.js";
import { TRENDING_SEARCHES } from "../data/categories.js";
import { apiRequest } from "./apiClient.js";

export const searchService = {
  async searchCatalog(query, category = "All") {
    const q = (query || "").trim().toLowerCase();
    const res = await apiRequest(`${API_CONFIG.ENDPOINTS.SEARCH}?q=${encodeURIComponent(q)}`, {
      mockHandler: () => {
        const pool = [...MOVIES, ...DRAMAS, ...CARTOONS, ...CHANNELS, ...SPORTS];

        return pool.filter((item) => {
          const matchesType =
            category === "All" ||
            (category === "Movies" && item.type === "movie") ||
            (category === "Dramas" && item.type === "drama") ||
            (category === "Kids" && item.type === "cartoon") ||
            (category === "Live TV" && item.type === "channel") ||
            (category === "Sports" && item.type === "sport");

          if (!matchesType) return false;
          if (!q) return true;

          const haystack = [
            item.title,
            item.name,
            item.description,
            item.language,
            item.category,
            item.director,
            ...(item.genres || []),
            ...(item.cast || []),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          return haystack.includes(q);
        });
      },
    });
    return res.data || [];
  },

  async getTrendingSearches() {
    return TRENDING_SEARCHES;
  },
};
