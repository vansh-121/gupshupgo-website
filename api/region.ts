export const config = {
  runtime: "edge",
};

/**
 * First-party edge endpoint that reads the visitor's ISO-3166-1 alpha-2 country
 * code directly from the hosting platform's request headers (`x-vercel-ip-country`
 * or `cf-ipcountry`). No IP address is logged, stored, or sent to any third party.
 */
export default function handler(request: Request): Response {
  const rawCountry =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    "";

  const country = /^[A-Z]{2}$/i.test(rawCountry.trim())
    ? rawCountry.trim().toUpperCase()
    : null;

  return new Response(JSON.stringify({ country }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      Vary: "x-vercel-ip-country, cf-ipcountry",
    },
  });
}
