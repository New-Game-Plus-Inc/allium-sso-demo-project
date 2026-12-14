import { Outlet } from "react-router-dom";
import { AppHeader } from "./app-header";

export const AppLayout = () => (
  <div className="min-h-svh">
    <AppHeader />
    <main className="page-container py-8 xl:py-10">
      <Outlet />
    </main>
  </div>
);
