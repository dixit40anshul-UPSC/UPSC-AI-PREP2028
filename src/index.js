
const ALLOWED_ORIGIN = "https://dixit40anshul-upsc.github.io";

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin");

    const headers = {
      "Access-Control-Allow-Origin":
        origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);

    if (url.pathname === "/health" && request.method === "GET") {
      return Response.json({
        status: "online",
        project: "PRELIMS28",
        message: "API connection successful"
      }, { headers });
    }

    return Response.json(
      { error: "Endpoint not found" },
      { status: 404, headers }
    );
  }
};
