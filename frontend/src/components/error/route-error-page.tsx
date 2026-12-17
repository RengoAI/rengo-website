import { rootRoute } from "@/app/app-routes";
import {
  brandColor as c,
  brandFonts,
  brandSemantic,
  Button,
} from "@/brand-system";
import { NotFound } from "@/components/empty/not-found";
import { ErrorNotice, ErrorPageFrame } from "@/components/error/error-notice";
import { RouterLink } from "@/features/brand-site/shared";
import {
  isChunkLoadError,
  reloadOnceForStaleChunk,
} from "@/shared/utils/stale-chunks";
import React from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";

/**
 * What shows when a page fails, in place of the router's developer screen:
 * the site's nav and footer around a short note and a way on. A 404 gets
 * the not-found page. A stale build (a tab open across a deploy) reloads
 * itself once onto the new one, so most visitors never see this at all.
 */
export const RouteErrorPage: React.FC = () => {
  const error = useRouteError();
  const stale = isChunkLoadError(error);
  // Reloading: show nothing rather than flash the error page.
  const [reloading] = React.useState(() => stale && reloadOnceForStaleChunk());

  if (reloading) return null;

  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <ErrorPageFrame>
      {notFound ? (
        <NotFound />
      ) : (
        <ErrorNotice
          title="Something went wrong"
          body={
            <>
              This page didn&rsquo;t load properly, and reloading usually fixes
              it.
            </>
          }
        >
          {/* Reload first, the way out second. */}
          <Button onClick={() => window.location.reload()}>
            Reload the page
          </Button>
          <RouterLink
            to={rootRoute({}).$}
            display="inline-flex"
            alignItems="center"
            h="32px"
            px="16px"
            rounded="4px"
            borderWidth="1px"
            borderColor={c.gray[100]}
            fontFamily={brandFonts.sans}
            fontSize="15px"
            lineHeight="20px"
            color={c.blue.void}
            textDecoration="none"
            _hover={{ borderColor: c.blue.void }}
            _focusVisible={{
              outline: `2px solid ${brandSemantic["link-button"]}`,
              outlineOffset: "2px",
            }}
          >
            Go to the homepage
          </RouterLink>
        </ErrorNotice>
      )}
    </ErrorPageFrame>
  );
};
