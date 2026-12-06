/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENV: string;
  readonly VITE_SSO_SDK_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
