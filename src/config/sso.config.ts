import SSO from "@alliumcloud/avatar-sso-internal";

const sso = new SSO({
  sdkKey: import.meta.env.VITE_SSO_SDK_KEY,
});

export default sso;
