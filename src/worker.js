const EXPIRES_AT = "2026-12-19T18:00:00-04:00"; // Activo hasta el sábado 19 dic 2026, 6:00 PM (Venezuela)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // Endpoint de cálculo con Gemini (la llave GEMINI_API_KEY vive oculta en Cloudflare Secrets)
    if (url.pathname.startsWith("/api/") || request.method === "POST") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: corsHeaders });
      }

      if (Date.now() > new Date(EXPIRES_AT).getTime()) {
        return new Response(
          JSON.stringify({
            error: { message: "El periodo de demostración de la calculadora ha finalizado." }
          }),
          { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      if (!env.GEMINI_API_KEY) {
        return new Response(
          JSON.stringify({
            error: {
              message:
                "Falta configurar la variable secreta GEMINI_API_KEY en Cloudflare (Settings -> Variables and Secrets)."
            }
          }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const body = await request.text();
      const models = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-2.5-flash"];
      let lastResp = null;

      for (const model of models) {
        lastResp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": env.GEMINI_API_KEY
            },
            body
          }
        );
        if (lastResp.ok) break;
      }

      return new Response(await lastResp.text(), {
        status: lastResp.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    // Servir los archivos estáticos de la aplicación (index.html, styles.css, app.js, etc.)
    return env.ASSETS.fetch(request);
  }
};
