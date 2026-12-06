import { RouterProvider } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/auth/auth-provider";
import { LoaderProvider } from "@/context/loader/loader-provider";
import { router } from "@/routes/router";

const App = () => (
  <LoaderProvider>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
    <Toaster richColors />
  </LoaderProvider>
);

export default App;
