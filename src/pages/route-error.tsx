import { useRouteError } from "react-router-dom";
import { Icon } from "@/components/shared/icon";
import { StatusPage } from "@/components/shared/status-page";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/errors";
import { basename, paths } from "@/routes/paths";

/** Shown when a page throws while rendering or its chunk fails to load. */
const RouteErrorPage = () => {
  const error = useRouteError();

  return (
    <StatusPage
      label="Unexpected error"
      title="Something went wrong"
      description="This page could not be shown. Reloading usually fixes it."
      detail={
        <p
          role="alert"
          className="max-h-40 overflow-y-auto rounded-lg border bg-background px-4 py-3 text-center text-xs wrap-anywhere text-muted-foreground"
        >
          {getErrorMessage(error)}
        </p>
      }
      actions={
        <>
          <Button size="lg" onClick={() => window.location.reload()}>
            <Icon name="refresh" /> Reload page
          </Button>
          {/* a full page load, so nothing from the failed page is kept */}
          <Button asChild size="lg" variant="outline">
            <a href={`${basename}${paths.home}`}>Go home</a>
          </Button>
        </>
      }
    />
  );
};

export default RouteErrorPage;
