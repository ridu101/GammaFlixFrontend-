import { API_CONFIG } from "../config/api.js";

function getWebApiHeaders() {
  return {
    "X-PLATFORM": "0",
    "X-API-SECRET-KEY": process.env.GAMMAFLIX_WEB_API_KEY || "",
    "X-CLIENT-API-ID": process.env.GAMMAFLIX_CLIENT_API_ID || "",
    "X-CLIENT-API-KEY": process.env.GAMMAFLIX_CLIENT_API_KEY || "",
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

export async function apiRequest(endpoint, { method = "POST", body, headers: customHeaders, mockHandler } = {}) {
  try {
    if (
      API_CONFIG.USE_MOCK_DATA ||
      !endpoint ||
      typeof endpoint !== "string" ||
      endpoint.startsWith("/api/") ||
      !API_CONFIG.BASE_URL
    ) {
      if (typeof mockHandler === "function") {
        const result = await mockHandler();
        return { data: result, error: null, source: "mock" };
      }
      return { data: null, error: "No mock handler provided", source: "mock" };
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.REQUEST_TIMEOUT_MS);
    const url =
      typeof window === "undefined"
        ? `${API_CONFIG.BASE_URL}${endpoint}`
        : `/api/gammaflix${endpoint}`;
    let authorization = "";
    if (typeof window !== "undefined") {
      try {
        const storedAuth = JSON.parse(
          window.localStorage.getItem("gammaflix-auth-phase1") || "{}"
        );
        const token = storedAuth?.state?.token;
        if (token && token !== "demo-session-token") {
          authorization = `Bearer ${token}`;
        }
      } catch {
        authorization = "";
      }
    }

    const response = await fetch(url, {
      method,
      headers:
        typeof window === "undefined"
          ? getWebApiHeaders()
          : {
              "Content-Type": "application/json",
              Accept: "application/json",
              ...(authorization ? { Authorization: authorization } : {}),
              ...(customHeaders || {}),
            },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const json = await response.json().catch(() => null);
    if (!response.ok) {
      return {
        data: json,
        error:
          json?.message ||
          `Request failed with status ${response.status}`,
        source: "api",
        statusCode: response.status,
      };
    }

    return { data: json, error: null, source: "api", statusCode: response.status };
  } catch (err) {
    return {
      data: null,
      error: err?.message || "Unexpected network error",
      source: API_CONFIG.USE_MOCK_DATA ? "mock" : "api",
    };
  }
}
