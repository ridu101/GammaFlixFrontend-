import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";

export const userService = {
  async getProfile(currentUser) {
    return apiRequest(API_CONFIG.ENDPOINTS.USER_PROFILE, {
      mockHandler: () => currentUser || null,
    });
  },

  async updateProfile(data, currentUser) {
    return apiRequest(API_CONFIG.ENDPOINTS.USER_PROFILE, {
      method: "PUT",
      body: data,
      mockHandler: () => ({
        ...(currentUser || {}),
        ...(data || {}),
      }),
    });
  },
};
