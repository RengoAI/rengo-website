import {
  metaForPath,
  normalizePath,
  PAGE_META,
  SITE_URL,
} from "@/app/page-meta";
import React from "react";
import { useLocation, useMatches } from "react-router";

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/**
 * Keeps the tab title, description and canonical URL in step with the page
 * as the app navigates. The build writes the same values into each page's
 * HTML for crawlers; see `src/scripts/prerender-routes.ts`.
 *
 * A page that `PAGE_META` leaves out (one not published to the sitemap, such
 * as the brand-site mockups and the labs) takes its route's
 * `handle.pageTitle` as its tab title, the deepest match's first, rather than
 * reading as not found.
 */
export const usePageMeta = () => {
  const { pathname } = useLocation();
  const matches = useMatches();
  const routeTitle = matches
    .map((m) => (m.handle as Handle | undefined)?.pageTitle)
    .findLast(Boolean);
  React.useEffect(() => {
    const meta = metaForPath(pathname);
    const listed = normalizePath(pathname) in PAGE_META;
    const title = !listed && routeTitle ? routeTitle : meta.title;
    const { description } = meta;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    const url = `${SITE_URL}${normalizePath(pathname)}`;
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [pathname, routeTitle]);
};
