import { API_CONFIG } from "../config/api.js";
import { apiRequest } from "./apiClient.js";
import { unwrapApiItems } from "./apiAdapters.js";

export const subscriptionService = {
  async getPlans() {
    const res = await apiRequest(API_CONFIG.ENDPOINTS.PLANS, {
      body: { lang: "0" },
    });
    return unwrapApiItems(res.data).map((plan, index) => ({
      id: plan.slug,
      slug: plan.slug,
      name: plan.name,
      description: plan.desc || "",
      price: plan.amount,
      currency: "৳",
      period: `${plan.duration || 30} days`,
      duration: plan.duration,
      image: plan.image || "",
      badge: index === 0 ? "TV Package" : "Popular",
      highlight: index === 1,
      quality: index === 1 ? "Full HD / 4K" : "HD",
      screens: index === 1 ? 4 : 1,
      devices: index === 1 ? "TV, Mobile, Tablet" : "TV & Mobile",
      benefits: plan.desc ? [plan.desc] : [],
    }));
  },

  async selectDemoPlan(planId) {
    const plans = await this.getPlans();
    const plan = plans.find((item) => item.id === planId) || null;
    return { plan, demoActivated: Boolean(plan) };
  },
};
