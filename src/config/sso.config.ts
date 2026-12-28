// import SSO from "@alliumcloud/avatar-sso";
// export * from "@alliumcloud/avatar-sso";
import SSO from "@alliumcloud/avatar-sso-internal";
export * from "@alliumcloud/avatar-sso-internal";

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
