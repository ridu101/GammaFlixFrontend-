import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

async function getDramaList() {
  const res = await apiRequest(API_CONFIG.ENDPOINTS.TYPE_WISE_ITEMS, {
    body: { lang: "0", type: "drama", category: "", per_page: "100", page: "1", order_by: "ASC" },
  });
  return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
}

export const dramaService = {
  async getDramas() {
    return getDramaList();
  },

  async getRakkhosNatok() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: {
        lang: "0",
        home_playlist: "1bd061732dc281d5ebd39db1df7960",
        order_by: "ASC",
      },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean);
  },

  async getPaglaHawaOriginals() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: {
        lang: "0",
        home_playlist: "f1c6fc9e51f19f92a02c14b8633e6c",
        order_by: "ASC",
      },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean);
  },

  async getDramaBySlug(slug) {
    const dramas = await getDramaList();
    return dramas.find((drama) => drama.slug === slug || drama.id === slug) || null;
  },

  async getDramaById(id) {
    const dramas = await getDramaList();
    return dramas.find((drama) => String(drama.id) === String(id)) || null;
  },
};
