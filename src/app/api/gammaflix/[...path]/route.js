const BASE_URL = "https://soft.gammaflix.tv/api";

export async function POST(request, { params }) {
  const { path } = await params;
  const endpoint = `/${path.join("/")}`;

  if (!endpoint.startsWith("/web/") && !endpoint.startsWith("/auth/")) {
    return Response.json({ status: false, message: "Only Web APIs and authentication endpoints are allowed", data: [] }, { status: 403 });
  }

  let body;
  try {
    body = await request.text();
  } catch {
    body = "{}";
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "X-PLATFORM": "0",
      "X-API-SECRET-KEY": process.env.GAMMAFLIX_WEB_API_KEY || "",
      "X-CLIENT-API-ID": process.env.GAMMAFLIX_CLIENT_API_ID || "",
      "X-CLIENT-API-KEY": process.env.GAMMAFLIX_CLIENT_API_KEY || "",
      ...(request.headers.get("authorization")
        ? { Authorization: request.headers.get("authorization") }
        : {}),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: body || "{}",
  });

  const text = await response.text();
  return new Response(text, {
    status: response.status,
    headers: { "Content-Type": "application/json" },
  });
}
