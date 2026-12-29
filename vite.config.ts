import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  // The app is served from <domain>/avatar-sso; the router and redirects read this as BASE_URL.
  base: "/avatar-sso/",
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    // The SDK and React share the entry chunk, and model-viewer (three.js) sits in the
    // MetaHuman SDK page's chunk; both are expected to be past the 500 kB default.
    chunkSizeWarningLimit: 1000,
  },
});
