import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";
import { normalizeCatalogItem, unwrapApiItems } from "./apiAdapters.js";

function normalizeChannel(item) {
  const channel = normalizeCatalogItem(item);
  if (!channel) return null;
  return {
    ...channel,
    isPremium: Number(item.is_paid) === 1,
    shortCode: item.short_code || item.shortCode || "",
    viewers: item.viewers || "Live channel",
    nowPlaying: item.now_playing || item.nowPlaying || "",
    schedule: item.schedule || [],
  };
}

async function getChannelList() {
  const res = await apiRequest(API_CONFIG.ENDPOINTS.CHANNELS, {
    body: { lang: "0", order_by: "ASC", per_page: "100", page: "1" },
  });
  return unwrapApiItems(res.data).map(normalizeChannel).filter(Boolean);
}

export const liveTVService = {
  async getChannels() {
    return getChannelList();
  },

  async getChannelById(id) {
    const channels = await getChannelList();
    return channels.find((channel) => String(channel.id) === String(id) || channel.slug === id) || null;
  },

  async getChannelsByCategory(category) {
    if (!category || category === "All") return getChannelList();
    const res = await apiRequest(API_CONFIG.ENDPOINTS.CHANNELS_BY_CATEGORY, {
      body: { lang: "0", tv_category: "", order_by: "ASC" },
    });
    const groups = unwrapApiItems(res.data);
    const selectedGroup = groups.find(
      (group) =>
        group.name?.toLowerCase() === category.toLowerCase() ||
        group.slug === category
    );
    if (!selectedGroup) return [];
    return (selectedGroup.channels || [])
      .map((channel) =>
        normalizeChannel({
          ...channel,
          category_name: selectedGroup.name,
          category_slug: selectedGroup.slug,
        })
      )
      .filter(Boolean);
  },

  async searchChannels(query, category = "All") {
    const channels =
      category && category !== "All"
        ? await this.getChannelsByCategory(category)
        : await this.getChannels();
    const q = (query || "").trim().toLowerCase();
    if (!q) return channels;
    return channels.filter((channel) =>
      `${channel.name || ""} ${channel.category || ""}`.toLowerCase().includes(q)
    );
  },
};
