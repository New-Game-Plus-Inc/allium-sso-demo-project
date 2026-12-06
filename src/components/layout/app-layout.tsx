import { Outlet } from "react-router-dom";
import { AppHeader } from "./app-header";

export const AppLayout = () => (
  <div className="min-h-svh">
    <AppHeader />
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Outlet />
    </main>
  </div>
);
