import { Link } from "react-router-dom";
import { Icon } from "@/components/shared/icon";
import { StatusPage } from "@/components/shared/status-page";
import { Button } from "@/components/ui/button";
import { paths } from "@/routes/paths";

const NotFoundPage = () => (
  <StatusPage
    label="Error 404"
    title="Page not found"
    description="The page you are looking for does not exist or has moved."
    actions={
      <Button asChild size="lg">
        <Link to={paths.home}>
          Go home <Icon name="arrow_forward" />
        </Link>
      </Button>
    }
  />
);

export default NotFoundPage;
