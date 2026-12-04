import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createRequire } from "node:module";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Windows workspace symlinks need explicit transitive dependency resolution.
// Netlify's Linux build uses Vite's normal dependency resolution.
const require = createRequire(import.meta.url);
const windows = process.platform === "win32";
const routerRequire = windows
  ? createRequire(realpathSync(require.resolve("react-router/package.json")))
  : null;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    preserveSymlinks: windows,
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      ...(windows ? {
        "set-cookie-parser": routerRequire.resolve("set-cookie-parser"),
        cookie: routerRequire.resolve("cookie"),
        scheduler: createRequire(realpathSync(require.resolve("react-dom/package.json"))).resolve("scheduler"),
      } : {}),
    },
  },
});
