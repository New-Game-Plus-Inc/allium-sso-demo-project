import SSO from "@alliumcloud/avatar-sso";

// Import SDK types and helpers from this file, so the package name lives only here.
export * from "@alliumcloud/avatar-sso";

const sdkKey = import.meta.env.VITE_SSO_SDK_KEY;
if (!sdkKey) throw new Error("VITE_SSO_SDK_KEY is not set");

/** The only way this app talks to the backend. */
const sso = new SSO({ sdkKey });

export default sso;
