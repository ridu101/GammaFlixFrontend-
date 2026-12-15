import { API_CONFIG } from "../config/api.js";
import { HOT_AND_FRESH } from "../data/hotAndFresh.js";
import { TOP_TEN } from "../data/topTen.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

async function getKidsList() {
  const res = await apiRequest(API_CONFIG.ENDPOINTS.TYPE_CATEGORY_WISE_ITEMS, {
    body: { lang: "0", type: "kids", category: "", order_by: "ASC" },
  });
  return unwrapApiItems(res.data)
    .flatMap((group) =>
      (group.videos || []).map((video) =>
        normalizeCatalogItem({
          ...video,
          category_name: group.name || video.category_name,
        })
      )
    )
    .filter(Boolean);
}

export const categoryService = {
  async getHomePlaylistBySlug(slug) {
    if (!slug) return { name: "Playlist", slug: "", videos: [] };
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: { lang: "0", home_playlist: slug, order_by: "ASC" },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return {
      name: playlist?.name || "Playlist",
      slug: playlist?.slug || slug,
      videos: (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean),
    };
  },

  async getHeroItems() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HERO_BANNER, {
      body: { lang: "0", type: "", category_id: "", order_by: "DESC", per_page: 10, page: 1 },
    });
    return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
  },

  async getChannelCategories() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.TV_CATEGORIES, {
      body: { lang: "0", order_by: "ASC", per_page: "10", page: "1" },
    });
    return unwrapApiItems(res.data).map((item) => item.name || item.slug).filter(Boolean);
  },

  async getTrendingCartoons() {
    return getKidsList();
  },

  async getCartoonBySlug(slug) {
    const cartoons = await getKidsList();
    return cartoons.find((cartoon) => cartoon.slug === slug || cartoon.id === slug) || null;
  },

  async getCartoonById(id) {
    const cartoons = await getKidsList();
    return cartoons.find((cartoon) => String(cartoon.id) === String(id)) || null;
  },

  async getHotAndFresh() {
    return HOT_AND_FRESH;
  },

  async getTopTen() {
    return TOP_TEN;
  },
};
