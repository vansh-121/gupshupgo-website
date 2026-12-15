import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/**
 * Local-dev middleware that emulates Vercel's `/api/region` edge function so
 * testing with a VPN on `localhost` detects the active outbound country.
 * Production builds ignore `configureServer` and use `api/region.ts` on Vercel.
 */
function devRegionApiPlugin(): Plugin {
  return {
    name: "dev-region-api",
    configureServer(server) {
      server.middlewares.use("/api/region", async (req, res) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        const queryCountry = url.searchParams.get("country");
        const headerCountry =
          req.headers["x-vercel-ip-country"] ?? req.headers["cf-ipcountry"];

        const direct =
          queryCountry ??
          (Array.isArray(headerCountry) ? headerCountry[0] : headerCountry);

        let country: string | null =
          typeof direct === "string" && /^[A-Z]{2}$/i.test(direct.trim())
            ? direct.trim().toUpperCase()
            : null;

        if (!country) {
          try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 2500);
            const traceRes = await fetch("https://www.cloudflare.com/cdn-cgi/trace", {
              signal: controller.signal,
            });
            clearTimeout(timer);
            if (traceRes.ok) {
              const text = await traceRes.text();
              const match = text.match(/^loc=([A-Z]{2})$/m);
              if (match) country = match[1].toUpperCase();
            }
          } catch {
            // Offline or blocked — fall back to browser timezone on the client.
          }
        }

        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.end(JSON.stringify({ country }));
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), devRegionApiPlugin()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 300,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          // Normalize Windows path separators so the matches below work everywhere.
          const p = id.replace(/\\/g, "/");

          if (/\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(p)) {
            return "react-vendor";
          }
          if (p.includes("/node_modules/@tanstack/")) {
            return "query";
          }
          if (p.includes("/node_modules/@supabase/")) {
            return "supabase";
          }
          if (p.includes("/node_modules/@radix-ui/")) {
            return "ui";
          }
          return undefined;
        },
      },
    },
  },
}));
