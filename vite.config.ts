import { defineConfig, type Plugin } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** The host publishes dist/ at the domain root and falls back to dist/index.html for unknown paths. */
const rootIndexFallback = (): Plugin => ({
  name: "root-index-fallback",
  apply: "build",
  writeBundle: () => copyFileSync("dist/avatar-sso/index.html", "dist/index.html"),
});

// https://vite.dev/config/
export default defineConfig({
  // The app is served from <domain>/avatar-sso; the router and redirects read this as BASE_URL.
  base: "/avatar-sso/",
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    rootIndexFallback(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    // Matches `base`, so /avatar-sso/assets/* exists as real files on the host.
    outDir: "dist/avatar-sso",
    // The SDK and React share the entry chunk, and model-viewer (three.js) sits in the
    // MetaHuman SDK page's chunk; both are expected to be past the 500 kB default.
    chunkSizeWarningLimit: 1000,
  },
});
