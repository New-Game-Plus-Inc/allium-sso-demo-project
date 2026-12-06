import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { AuthProvider } from "@/context/auth/auth-provider";
import { useAuth } from "@/context/auth/use-auth";
import { LoaderProvider } from "@/context/loader/loader-provider";
import { useLoader } from "@/context/loader/use-loader";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Temporary screen to check the contexts; replaced by routes in Task 4. */
const Status = () => {
  const { status, user, signOut } = useAuth();
  const { run } = useLoader();

  if (status === "loading") return <FullPageLoader label="Checking your session" />;

  return (
    <main className="grid min-h-svh place-items-center p-6">
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">SSO Demo</h1>
        <p className="text-muted-foreground">
          {user ? `Signed in as ${user.email}` : "Not signed in"}
        </p>
        <div className="flex justify-center gap-2">
          <Button variant="secondary" onClick={() => run(wait(1500), "Working")}>
            Test loader
          </Button>
          {user && <Button onClick={() => run(signOut(), "Signing out")}>Sign out</Button>}
        </div>
      </div>
    </main>
  );
};

const App = () => (
  <LoaderProvider>
    <AuthProvider>
      <Status />
    </AuthProvider>
    <Toaster richColors />
  </LoaderProvider>
);

export default App;
