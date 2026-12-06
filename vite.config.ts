import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// LOCAL_SDK=1 npm run dev: use the SDK source next door instead of the npm package
const localSdk = process.env.LOCAL_SDK === "1";
const sdkSrc = fileURLToPath(new URL("../2. sso-sdk/src/main.ts", import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      ...(localSdk && { "@alliumcloud/avatar-sso-internal": sdkSrc }),
    },
  },
  build: {
    // The SDK and React share the entry chunk, and model-viewer (three.js) sits in the
    // MetaHuman SDK page's chunk; both are expected to be past the 500 kB default.
    chunkSizeWarningLimit: 1000,
  },
  server: localSdk ? { fs: { allow: [".."] } } : undefined,
  define: {
    "process.env.SSO_CLIENT_URL": JSON.stringify("https://app-dev.2x22.com"),
    "process.env.SSO_SERVER_URL": JSON.stringify(
      "https://api-gw-dev.2x22.com/sso/api/v1",
    ),
  },
});
