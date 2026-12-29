import { Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { PageLoader } from "@/components/shared/page-loader";
import RouteErrorPage from "@/pages/route-error";
import { AuthGuard } from "./auth-guard";
import {
  AuthPage,
  HomePage,
  MetaHumanIframePage,
  MetaHumanSdkPage,
  NotFoundPage,
  ProfilePage,
} from "./lazy-pages";
import { NoAuthGuard } from "./no-auth-guard";
import { basename, paths } from "./paths";

const page = (Page: LazyExoticComponent<ComponentType>, fullScreen = false) => (
  <Suspense fallback={fullScreen ? <FullPageLoader /> : <PageLoader />}>
    <Page />
  </Suspense>
);

// The router only matches the base with its trailing slash, so add it to a bare /avatar-sso.
if (window.location.pathname === basename) {
  const { search, hash } = window.location;
  window.history.replaceState(null, "", `${import.meta.env.BASE_URL}${search}${hash}`);
}

export const router = createBrowserRouter([
  {
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <NoAuthGuard />,
        children: [{ path: paths.auth, element: page(AuthPage, true) }],
      },
      {
        element: <AuthGuard />,
        children: [
          {
            element: <AppLayout />,
            children: [
              { path: paths.home, element: page(HomePage) },
              { path: paths.profile, element: page(ProfilePage) },
              { path: paths.metahumanSdk, element: page(MetaHumanSdkPage) },
              { path: paths.metahumanIframe, element: page(MetaHumanIframePage) },
            ],
          },
        ],
      },
      { path: "*", element: page(NotFoundPage, true) },
    ],
  },
], { basename: import.meta.env.BASE_URL });
