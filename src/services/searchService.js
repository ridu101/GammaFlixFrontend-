import { API_CONFIG } from "../config/api.js";
import { TRENDING_SEARCHES } from "../data/categories.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

export const searchService = {
  async searchCatalog(query, category = "All") {
    const q = (query || "").trim();
    const typeMap = {
      Movies: ["movies"],
      Dramas: ["drama"],
      Kids: ["kids"],
      Sports: ["sports"],
    };
    const res = await apiRequest(API_CONFIG.ENDPOINTS.SEARCH, {
      body: {
        lang: "0",
        search: q,
        type: typeMap[category] || [],
        page: "1",
        per_page: "100",
      },
    });
    return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
  },

  async getTrendingSearches() {
    return TRENDING_SEARCHES;
  },
};
