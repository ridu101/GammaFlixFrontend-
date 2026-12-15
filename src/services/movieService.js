import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

async function getTypeWiseMovies(options = {}) {
  const res = await apiRequest(API_CONFIG.ENDPOINTS.TYPE_WISE_ITEMS, {
    body: {
      lang: "0",
      type: "movies",
      category: options.category || "",
      per_page: "100",
      page: "1",
      order_by: "ASC",
    },
  });
  return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
}

export const movieService = {
  async getMovies() {
    return getTypeWiseMovies();
  },

  async getBanglaClassicMovies() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: { lang: "0", home_playlist: "f78673d9b6f260098638731bea6e3f", order_by: "ASC" },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean);
  },

  async getBanglaRomanticMovies() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: { lang: "0", home_playlist: "845171d4512649937ec69499dc615b", order_by: "ASC" },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean);
  },

  async getActionMovies() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.HOME_PLAYLIST_ITEMS, {
      body: { lang: "0", home_playlist: "b183c7077d8b5fd32d604a09cf55eb", order_by: "ASC" },
    });
    const playlist = unwrapApiItems(res.data)[0];
    return (playlist?.videos || []).map(normalizeCatalogItem).filter(Boolean);
  },

  async getFeaturedMovies() {
    const movies = await getTypeWiseMovies();
    return movies.slice(0, 4);
  },

  async getTrendingMovies() {
    return getTypeWiseMovies();
  },

  async getMovieBySlug(slug) {
    const movies = await getTypeWiseMovies();
    return movies.find((movie) => movie.slug === slug || movie.id === slug) || null;
  },

  async getMovieById(id) {
    const movies = await getTypeWiseMovies();
    return movies.find((movie) => String(movie.id) === String(id)) || null;
  },

  async getSimilarMovies(movie) {
    if (!movie) return [];
    const res = await apiRequest(API_CONFIG.ENDPOINTS.RECOMMEND_VIDEO, {
      body: {
        lang: "0",
        type: "movies",
        courrent_item: movie.slug || movie.id,
        per_page: "10",
        page: "1",
        order_by: "DESC",
      },
    });
    return unwrapApiItems(res.data).map(normalizeCatalogItem).filter(Boolean);
  },
};
