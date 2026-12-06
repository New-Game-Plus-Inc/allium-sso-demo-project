import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { paths } from "@/routes/paths";

const NotFoundPage = () => (
  <main className="grid min-h-svh place-items-center p-6 text-center">
    <div className="space-y-4">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      <Button asChild>
        <Link to={paths.home}>Go home</Link>
      </Button>
    </div>
  </main>
);

export default NotFoundPage;
