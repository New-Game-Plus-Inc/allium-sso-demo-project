/** Where the app is mounted on the domain, without the trailing slash (Vite's `base`). */
export const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Relative to `basename`; the router adds it. Prefix it by hand outside the router. */
export const paths = {
  home: "/",
  auth: "/auth",
  profile: "/profile",
  metahumanSdk: "/metahuman/sdk",
  metahumanIframe: "/metahuman/iframe",
} as const;
