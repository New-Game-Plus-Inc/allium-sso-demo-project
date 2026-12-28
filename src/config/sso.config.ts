import SSO from "@alliumcloud/avatar-sso";

// Import SDK types and helpers from this file, so the package name lives only here.
export * from "@alliumcloud/avatar-sso";

const sdkKey = import.meta.env.VITE_SSO_SDK_KEY;
if (!sdkKey) throw new Error("VITE_SSO_SDK_KEY is not set");

const urls = {
  dev: "https://api.dev.allium.cloud/sso/api/v1",
  test: "https://api.test.allium.cloud/sso/api/v1",
};

const serverUrl: string | undefined =
  urls[
    (import.meta.env.DEPLOYMENT_ENV as string)
      ?.trim()
      ?.toLowerCase() as keyof typeof urls
  ];

/** The only way this app talks to the backend. */
const sso = new SSO({ sdkKey, serverUrl });

export default sso;
