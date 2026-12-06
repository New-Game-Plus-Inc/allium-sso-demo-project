import { Navigate, Outlet, useLocation } from "react-router-dom";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { useAuth } from "@/context/auth/use-auth";
import { paths } from "./paths";

/** Only signed-in users get through; others go to /auth and come back afterwards. */
export const AuthGuard = () => {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") return <FullPageLoader label="Checking your session" />;
  if (status === "unauthenticated") {
    return <Navigate to={paths.auth} replace state={{ from: location }} />;
  }
  return <Outlet />;
};
