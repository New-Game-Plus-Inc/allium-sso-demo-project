import SSO from "@alliumcloud/avatar-sso-internal";
export * from "@alliumcloud/avatar-sso-internal";

const sdkKey = import.meta.env.VITE_SSO_SDK_KEY;
if (!sdkKey) throw new Error("VITE_SSO_SDK_KEY is not set");

/** The only way this app talks to the backend. */
const sso = new SSO({ sdkKey });

export default sso;
