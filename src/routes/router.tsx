import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import AuthPage from "@/pages/auth";
import HomePage from "@/pages/home";
import MetaHumanIframePage from "@/pages/metahuman/metahuman-iframe";
import MetaHumanSdkPage from "@/pages/metahuman/metahuman-sdk";
import NotFoundPage from "@/pages/not-found";
import ProfilePage from "@/pages/profile";
import { AuthGuard } from "./auth-guard";
import { NoAuthGuard } from "./no-auth-guard";
import { paths } from "./paths";

export const router = createBrowserRouter([
  {
    element: <NoAuthGuard />,
    children: [{ path: paths.auth, element: <AuthPage /> }],
  },
  {
    element: <AuthGuard />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: paths.home, element: <HomePage /> },
          { path: paths.profile, element: <ProfilePage /> },
          { path: paths.metahumanSdk, element: <MetaHumanSdkPage /> },
          { path: paths.metahumanIframe, element: <MetaHumanIframePage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
