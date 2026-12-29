import { defineConfig, type Plugin } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { cpSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The host publishes the build output at the domain root, but `base` makes the page request
 * /avatar-sso/*. Copy the output into <outDir>/avatar-sso so those URLs are real files.
 * Keep `outDir` at its default: the host publishes whichever folder it names as the root.
 */
const nestUnderBase = (): Plugin => {
  let outDir = "";
  return {
    name: "nest-under-base",
    apply: "build",
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle: () => {
      const nested = path.join(outDir, "avatar-sso");
      for (const entry of readdirSync(outDir)) {
        if (entry === "avatar-sso") continue;
        cpSync(path.join(outDir, entry), path.join(nested, entry), { recursive: true });
      }
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  // The app is served from <domain>/avatar-sso; the router and redirects read this as BASE_URL.
  base: "/avatar-sso/",
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    nestUnderBase(),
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
