import { rootRoute } from "@/app/app-routes";
import { Button } from "@/brand-system";
import { ErrorNotice } from "@/components/error/error-notice";
import { Link } from "react-router";

export const NotFound = () => (
  <ErrorNotice
    code="404"
    title="Page not found"
    body={
      <>The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.</>
    }
  >
    {/* The site's button: one way out. */}
    <Button as={Link} to={rootRoute({}).$}>
      Go to the homepage
    </Button>
  </ErrorNotice>
);
