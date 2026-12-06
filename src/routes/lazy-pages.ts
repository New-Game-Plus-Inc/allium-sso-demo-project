import { lazy } from "react";

/** Each page is its own chunk; heavy ones (model-viewer / three.js) load only where used. */
export const AuthPage = lazy(() => import("@/pages/auth"));
export const HomePage = lazy(() => import("@/pages/home"));
export const ProfilePage = lazy(() => import("@/pages/profile"));
export const MetaHumanSdkPage = lazy(() => import("@/pages/metahuman/metahuman-sdk"));
export const MetaHumanIframePage = lazy(() => import("@/pages/metahuman/metahuman-iframe"));
export const NotFoundPage = lazy(() => import("@/pages/not-found"));
