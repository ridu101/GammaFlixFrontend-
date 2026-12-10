import { API_CONFIG } from "../config/api.js";

export async function apiRequest(endpoint, { method = "GET", body, mockHandler } = {}) {
  try {
    if (API_CONFIG.USE_MOCK_DATA || !API_CONFIG.BASE_URL) {
      if (typeof mockHandler === "function") {
        const result = await mockHandler();
        return { data: result, error: null, source: "mock" };
      }
      return { data: null, error: "No mock handler provided", source: "mock" };
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.REQUEST_TIMEOUT_MS);

    const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        data: null,
        error: `Request failed with status ${response.status}`,
        source: "api",
      };
    }

    const json = await response.json();
    return { data: json, error: null, source: "api" };
  } catch (err) {
    return {
      data: null,
      error: err?.message || "Unexpected network error",
      source: API_CONFIG.USE_MOCK_DATA ? "mock" : "api",
    };
  }
}
