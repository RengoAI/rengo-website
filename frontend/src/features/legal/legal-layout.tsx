import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { Box } from "@chakra-ui/react";
import React from "react";
import { Outlet } from "react-router";

/** The policies: the site's nav and footer, with no closing call to action. */
export const LegalLayout: React.FC = () => (
  <>
    <SiteNav />
    <Box as="main" id="main">
      <Outlet />
    </Box>
    <SiteFooter outro={false} />
  </>
);
