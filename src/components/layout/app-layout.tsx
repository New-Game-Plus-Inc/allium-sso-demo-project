import { Outlet } from "react-router-dom";

/** Shell for signed-in pages; the header and avatar menu arrive in Task 6. */
export const AppLayout = () => (
  <div className="min-h-svh">
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Outlet />
    </main>
  </div>
);
