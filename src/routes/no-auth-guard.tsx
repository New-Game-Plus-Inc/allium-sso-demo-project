import { Navigate, Outlet, useLocation, type Location } from "react-router-dom";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { useAuth } from "@/context/auth/use-auth";
import { paths } from "./paths";

/** Only signed-out users get through; signed-in users go back where they came from. */
export const NoAuthGuard = () => {
  const { status } = useAuth();
  const from = (useLocation().state as { from?: Location } | null)?.from;

  if (status === "loading") return <FullPageLoader label="Checking your session" />;
  if (status === "authenticated") return <Navigate to={from ?? paths.home} replace />;
  return <Outlet />;
};
