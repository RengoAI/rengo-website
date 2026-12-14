import { NAV_H } from "@/components/site/site-constants";
import { SiteNav as BrandSiteNav } from "@/features/brand-site/shared";
import { Box } from "@chakra-ui/react";
import React from "react";

/**
 * The site nav, in the brand system's look. The bar is fixed; `overlay` lays
 * it over the page's first section (a hero that runs up behind it), and
 * without it a spacer keeps the page's content clear of the bar. `darkHero`
 * sets paper type over a dark hero until `trigger`'s top reaches the bar.
 */
export const SiteNav: React.FC<{
  overlay?: boolean;
  darkHero?: boolean;
  trigger?: React.RefObject<HTMLElement | null>;
}> = ({ overlay = false, darkHero = false, trigger }) => (
  <>
    <BrandSiteNav hero={darkHero ? "dark" : "light"} trigger={trigger} />
    {!overlay && <Box h={`${NAV_H}px`} flexShrink={0} />}
  </>
);
