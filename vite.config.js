import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Serves the Vercel functions in /api during `vite dev` and `vite preview`,
 * so the AI agent and contact form work locally without the Vercel CLI.
 */
function localApiPlugin() {
  let handlersPromise = null;

  const loadHandlers = () => {
    handlersPromise ??= Promise.all([import("./api/agent.js"), import("./api/contact.js")]).then(
      ([agentModule, contactModule]) => ({
        "/api/agent": agentModule.default,
        "/api/contact": contactModule.default,
      })
    );
    return handlersPromise;
  };

  const attach = (server) => {
    server.middlewares.use(async (req, res, next) => {
      const pathname = new URL(req.url || "/", "http://127.0.0.1").pathname.replace(/\/+$/, "");
      if (pathname !== "/api/agent" && pathname !== "/api/contact") return next();

      try {
        const handlers = await loadHandlers();
        await handlers[pathname](req, res);
      } catch (error) {
        console.error("[local-api]", error);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
        }
        res.end(JSON.stringify({ ok: false, error: "Local API request failed." }));
      }
    });
  };

  return {
    name: "local-portfolio-api",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiPlugin()],
  resolve: {
    alias: [
      {
        // Resolve icons through a narrow local re-export instead of lucide-react's
        // ~1,700-module barrel entry (cold builds and tests stay fast). The regex
        // only matches the bare package name, not deep icon-file imports.
        find: /^lucide-react$/,
        replacement: fileURLToPath(new URL("./src/lib/icons.js", import.meta.url)),
      },
    ],
  },
  server: {
    watch: {
      // Playwright writes these during test runs; ignoring them avoids page reloads mid-test.
      ignored: ["**/playwright-report/**", "**/test-results/**"],
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/scheduler")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "icons-vendor";
          }
        },
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    css: false,
    exclude: ["**/node_modules/**", "**/e2e/**", "**/dist/**"],
  },
});
