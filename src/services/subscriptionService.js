import { API_CONFIG } from "../config/api.js";
import { SUBSCRIPTION_PLANS } from "../data/subscriptionPlans.js";
import { apiRequest } from "./apiClient.js";

export const subscriptionService = {
  async getPlans() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.PLANS, {
      mockHandler: () => SUBSCRIPTION_PLANS,
    });
    return res.data || [];
  },

  async selectDemoPlan(planId) {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.SUBSCRIBE_DEMO, {
      method: "POST",
      body: { planId },
      mockHandler: () => {
        const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId) || null;
        return { plan, demoActivated: Boolean(plan) };
      },
    });
    return res.data;
  },
};
