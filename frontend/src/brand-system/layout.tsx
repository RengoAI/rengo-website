import { Box, BoxProps, Stack, StackProps } from "@chakra-ui/react";
import React, { forwardRef } from "react";
import { brandColor, brandColorVars, brandSemantic } from "./colors";

/**
 * Page, section and surface primitives for brand pages.
 *
 * Spacing is five tokens: the page `margin` (60px), a section's vertical
 * padding `sectionY` (120px), and three gaps (16/24/32px). The margin and
 * section padding step down below desktop (mobile, then tablet at 768px,
 * then desktop at 1024px, matching Chakra's `md` and `lg`): they are CSS
 * variables that `BrandPage` redefines at those widths, so anything inside a
 * `BrandPage` can use `brandSpace.*` and stay responsive. Gaps are fixed.
 * Past `BRAND_CONTENT_MAX` the margin grows instead of the content, so
 * content holds at that width and centres while backgrounds run edge to edge.
 */

/** Width the mockups are drawn at; content stops growing past it. */
export const BRAND_CONTENT_MAX = "1440px";

/** Viewport widths the insets change at (Chakra's `md` and `lg`). */
export const brandBreakpoints = { tablet: "768px", desktop: "1024px" } as const;

/** Desktop values; `margin` and `sectionY` are smaller below desktop. */
export const brandSpaceValues = {
  margin: { mobile: "16px", tablet: "32px", desktop: "60px" },
  sectionY: { mobile: "72px", tablet: "96px", desktop: "120px" },
  gap: { sm: "16px", md: "24px", lg: "32px" },
} as const;

const { margin, sectionY, gap } = brandSpaceValues;

const layoutVars = {
  "--brand-margin": margin.mobile,
  "--brand-section-y": sectionY.mobile,
  "--brand-gap-sm": gap.sm,
  "--brand-gap-md": gap.md,
  "--brand-gap-lg": gap.lg,
  [`@media screen and (min-width: ${brandBreakpoints.tablet})`]: {
    "--brand-margin": margin.tablet,
    "--brand-section-y": sectionY.tablet,
  },
  [`@media screen and (min-width: ${brandBreakpoints.desktop})`]: {
    "--brand-margin": margin.desktop,
    "--brand-section-y": sectionY.desktop,
  },
  [`@media screen and (min-width: ${BRAND_CONTENT_MAX})`]: {
    "--brand-margin": `calc((100vw - ${BRAND_CONTENT_MAX}) / 2 + ${margin.desktop})`,
  },
};

const MARGIN = "var(--brand-margin)";
const SECTION_Y = "var(--brand-section-y)";

/**
 * Spacing tokens, valid inside a `BrandPage`: `margin` is the page's left and
 * right inset, `sectionY` a section's top and bottom padding, `gap.*` the
 * space between items.
 */
export const brandSpace = {
  margin: MARGIN,
  sectionY: SECTION_Y,
  gap: {
    sm: "var(--brand-gap-sm)",
    md: "var(--brand-gap-md)",
    lg: "var(--brand-gap-lg)",
  },
} as const;

/**
 * A page's root: sets the color tokens and the responsive spacing, and
 * paints the page ground (paper).
 */
export const BrandPage = ({ children, ...props }: BoxProps) => (
  <Box
    style={brandColorVars}
    css={layoutVars}
    bg={brandColor.neutral.paper}
    minH="100vh"
    overflowX="clip"
    {...props}
  >
    {children}
  </Box>
);

type SectionProps = StackProps & {
  /** Becomes `data-motion`, the hook the motion layer targets. */
  name: string;
  /**
   * Top and bottom padding: `section` (the default, `brandSpace.sectionY`)
   * or `none`, which leaves it to the caller.
   */
  pad?: "section" | "none";
  /**
   * Side inset: `page` (the default, `brandSpace.margin`) or `none` (full
   * bleed).
   */
  gutter?: "page" | "none";
  /** A hairline across the top: `true` for the hairline-divider token, or a color. */
  rule?: boolean | string;
};

/**
 * One band of a page. Takes a ref so it can be `SiteNav`'s `trigger`. Gap
 * defaults to 0; pass one (`brandSpace.gap.*`).
 */
export const Section = forwardRef<HTMLDivElement, SectionProps>(
  (
    { name, pad = "section", gutter = "page", rule, children, ...props },
    ref,
  ) => (
    <Stack
      ref={ref}
      as="section"
      data-motion={name}
      gap="0"
      px={gutter === "none" ? "0" : MARGIN}
      py={pad === "none" ? undefined : SECTION_Y}
      {...(rule
        ? {
            borderTopWidth: "1px",
            borderColor:
              rule === true ? brandSemantic["hairline-divider"] : rule,
          }
        : {})}
      {...props}
    >
      {children}
    </Stack>
  ),
);
Section.displayName = "Section";

/** A shadow in void at an alpha, so shadows also come from a primitive. */
export const brandShadow = (geometry: string, alpha: number) =>
  `${geometry} color-mix(in srgb, ${brandColor.blue.void} ${alpha}%, transparent)`;

/** The mockups' elevations: product cards on a panel, and a hero dashboard. */
export const brandElevation = {
  none: "none",
  raised: brandShadow("0px 15px 35px -7px", 10),
  floating: brandShadow("0px 40px 80px -20px", 16),
} as const;

/** Surface fills the mockups use, light to dark. */
export const brandSurfaceTone = {
  white: brandColor.neutral.white,
  subtle: brandColor.neutral.paper,
  muted: brandColor.gray[100],
  panel: brandColor.gray[375],
  dark: brandColor.night[750],
  night: brandColor.gray[900],
} as const;

type SurfaceProps = StackProps & {
  tone?: keyof typeof brandSurfaceTone;
  elevation?: keyof typeof brandElevation;
};

/**
 * A card or panel: a filled, 4px-rounded box that clips its content. Padding
 * and gap are the caller's.
 */
export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(
  ({ tone = "white", elevation = "none", children, ...props }, ref) => (
    <Stack
      ref={ref}
      gap="0"
      bg={brandSurfaceTone[tone]}
      rounded="4px"
      boxShadow={brandElevation[elevation]}
      overflow="hidden"
      {...props}
    >
      {children}
    </Stack>
  ),
);
Surface.displayName = "Surface";

export type { SectionProps, SurfaceProps };
export type BrandPageProps = React.ComponentProps<typeof BrandPage>;
