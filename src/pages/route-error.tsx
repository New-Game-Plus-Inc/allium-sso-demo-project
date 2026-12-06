import { AlertTriangle, RotateCw } from "lucide-react";
import { useRouteError } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/errors";

/** Shown when a page throws while rendering or its chunk fails to load. */
const RouteErrorPage = () => {
  const error = useRouteError();

  return (
    <main className="grid min-h-svh place-items-center p-6 text-center">
      <div className="max-w-sm space-y-4">
        <AlertTriangle className="mx-auto size-10 text-destructive" />
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="text-sm text-muted-foreground">{getErrorMessage(error)}</p>
        <Button onClick={() => window.location.reload()}>
          <RotateCw /> Reload
        </Button>
      </div>
    </main>
  );
};

export default RouteErrorPage;
