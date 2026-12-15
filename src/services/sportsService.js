import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

async function getTypeWise(type) {
  const res = await apiRequest(API_CONFIG.ENDPOINTS.TYPE_WISE_ITEMS, {
    body: { lang: "0", type, category: "", per_page: "100", page: "1", order_by: "ASC" },
  });
  return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
}

export const sportsService = {
  async getSportsMatches() {
    return getTypeWise("sports");
  },

  async getSportsPlaylists(category = "") {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.TYPE_CATEGORY_WISE_ITEMS, {
      body: { lang: "0", type: "sports", category, order_by: "ASC" },
    });
    return unwrapApiItems(res.data).map((playlist) => ({
      id: playlist.id,
      name: playlist.name,
      slug: playlist.slug,
      image: playlist.image,
      videos: (playlist.videos || [])
        .map((video) => normalizeCatalogItem({
          ...video,
          category_name: playlist.name,
        }))
        .filter(Boolean),
    }));
  },

  async getFeaturedSports() {
    const highlights = await this.getSportsHighlights();
    return highlights.slice(0, 2);
  },

  async getSportsHighlights() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: {
        lang: "0",
        home_playlist: "452e53b66d8efc4f9bb3599e36e596",
        order_by: "ASC",
      },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean);
  },

  async getSportById(id) {
    const sports = await getTypeWise("sports");
    return sports.find((sport) => String(sport.id) === String(id) || sport.slug === id) || null;
  },
};

export const musicService = {
  async getMusicVideos() {
    return getTypeWise("music");
  },

  async getMusicById(id) {
    const music = await getTypeWise("music");
    return music.find((item) => String(item.id) === String(id) || item.slug === id) || null;
  },

  async getTrendingArtists() {
    const res = await apiRequest("/api/music/artists", {
      mockHandler: () => TRENDING_ARTISTS,
    });
    return res.data || [];
  },
};
