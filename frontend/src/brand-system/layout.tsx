import {
  Box,
  BoxProps,
  Grid,
  GridItem,
  GridItemProps,
  GridProps,
  Stack,
  StackProps,
} from "@chakra-ui/react";
import { forwardRef, useEffect, useState } from "react";
import { brandColor, brandColorVars, brandSemantic } from "./colors";

/**
 * Page, section and surface primitives for brand pages.
 *
 * Spacing is five tokens: the page `margin` (40px), a section's vertical
 * padding `sectionY` (120px), and three gaps (16/24/32px). The margin and
 * section padding step down below desktop (mobile, then tablet at 768px,
 * then desktop at 1024px, matching Chakra's `md` and `lg`): they are CSS
 * variables that `BrandPage` redefines at those widths, so anything inside a
 * `BrandPage` can use `brandSpace.*` and stay responsive. Gaps are fixed.
 * The margin is 32px on tablets and 40px from desktop up, holding at 40px
 * however wide the window, so content runs to the same inset from its edge.
 *
 * Layouts sit on a column grid inside the margin: 12 columns on desktop, 8
 * on tablets and 4 on phones, always with a 20px gutter (`Grid12`,
 * `GridCol`). In development, `?grid=1` or Shift+G draws it over the page.
 */

/** Viewport widths the insets change at (Chakra's `md` and `lg`). */
export const brandBreakpoints = { tablet: "768px", desktop: "1024px" } as const;

/** Desktop values; `margin` and `sectionY` are smaller below desktop. */
export const brandSpaceValues = {
  margin: { mobile: "16px", tablet: "32px", desktop: "40px" },
  sectionY: { mobile: "72px", tablet: "96px", desktop: "120px" },
  gap: { sm: "16px", md: "24px", lg: "32px" },
} as const;

/** The column grid: columns per breakpoint, and the gutter between them. */
export const brandGridValues = {
  columns: { mobile: 4, tablet: 8, desktop: 12 },
  gutter: "20px",
} as const;

const { margin, sectionY, gap } = brandSpaceValues;
const { columns } = brandGridValues;

const layoutVars = {
  "--brand-margin": margin.mobile,
  "--brand-section-y": sectionY.mobile,
  "--brand-gap-sm": gap.sm,
  "--brand-gap-md": gap.md,
  "--brand-gap-lg": gap.lg,
  "--brand-grid-columns": columns.mobile,
  "--brand-gutter": brandGridValues.gutter,
  [`@media screen and (min-width: ${brandBreakpoints.tablet})`]: {
    "--brand-margin": margin.tablet,
    "--brand-section-y": sectionY.tablet,
    "--brand-grid-columns": columns.tablet,
  },
  [`@media screen and (min-width: ${brandBreakpoints.desktop})`]: {
    "--brand-margin": margin.desktop,
    "--brand-section-y": sectionY.desktop,
    "--brand-grid-columns": columns.desktop,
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
 * Grid tokens, valid inside a `BrandPage`: the live column count (12, 8 or
 * 4) and the gutter.
 */
export const brandGrid = {
  columns: "var(--brand-grid-columns)",
  gutter: "var(--brand-gutter)",
} as const;

/**
 * The width of `span` columns and the gutters between them, in a box
 * `within` wide: for something sized to the grid but laid out outside it,
 * such as a card in a marquee.
 */
export const brandGridSpanWidth = (span: number, within: string) =>
  `calc((${within} - (${brandGrid.columns} - 1) * ${brandGrid.gutter}) / ${brandGrid.columns} * ${span} + ${span - 1} * ${brandGrid.gutter})`;

/**
 * The column grid, as wide as its parent (inside a `Section`, the content
 * area between the margins). Rows are a gutter apart unless `rowGap` says
 * otherwise. Named for the desktop grid; it has 8 columns on tablets and 4
 * on phones.
 */
export const Grid12 = forwardRef<HTMLDivElement, GridProps>((props, ref) => (
  <Grid
    ref={ref}
    templateColumns={`repeat(${brandGrid.columns}, minmax(0, 1fr))`}
    columnGap={brandGrid.gutter}
    rowGap={brandGrid.gutter}
    w="full"
    {...props}
  />
));
Grid12.displayName = "Grid12";

type Breakpoint = "base" | "md" | "lg";
type Responsive<T> = T | Partial<Record<Breakpoint, T>>;
const BREAKPOINTS: Breakpoint[] = ["base", "md", "lg"];

const at = <T,>(
  v: Responsive<T> | undefined,
  bp: Breakpoint,
): T | undefined => {
  if (v === undefined || typeof v !== "object" || v === null) return v as T;
  // A breakpoint without its own value takes the nearest smaller one's.
  for (let i = BREAKPOINTS.indexOf(bp); i >= 0; i--) {
    const own = (v as Partial<Record<Breakpoint, T>>)[BREAKPOINTS[i]];
    if (own !== undefined) return own;
  }
  return undefined;
};

type GridColProps = Omit<GridItemProps, "colSpan" | "colStart" | "colEnd"> & {
  /** First column, from 1; omit to follow the previous cell. */
  start?: Responsive<number>;
  /** Columns spanned, or "full" for the whole row. Defaults to 1. */
  span?: Responsive<number | "full">;
};

/** A cell of `Grid12`, placed by start column and span per breakpoint. */
export const GridCol = forwardRef<HTMLDivElement, GridColProps>(
  ({ start, span, ...props }, ref) => {
    const gridColumn = Object.fromEntries(
      BREAKPOINTS.map((bp) => {
        const s = at(span, bp) ?? 1;
        const st = at(start, bp);
        return [bp, s === "full" ? "1 / -1" : `${st ?? "auto"} / span ${s}`];
      }),
    );
    return <GridItem ref={ref} gridColumn={gridColumn} minW="0" {...props} />;
  },
);
GridCol.displayName = "GridCol";

const OVERLAY_FILL = `color-mix(in srgb, ${brandColor.blue.signal} 9%, transparent)`;
const OVERLAY_EDGE = `color-mix(in srgb, ${brandColor.blue.signal} 45%, transparent)`;

/**
 * Development only: the column grid drawn over the page, to check alignment.
 * On with `?grid=1`; Shift+G toggles it.
 */
const GridOverlay = () => {
  const [on, setOn] = useState(
    () =>
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("grid") === "1",
  );
  useEffect(() => {
    const toggle = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest(
        "input, textarea, select, [contenteditable]",
      );
      if (e.shiftKey && e.key.toLowerCase() === "g" && !typing)
        setOn((o) => !o);
    };
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, []);
  if (!on) return null;
  return (
    <Box
      aria-hidden
      data-grid-overlay
      // Over the whole page, so a full-page capture shows it on every section.
      position="absolute"
      inset="0"
      zIndex={1000}
      pointerEvents="none"
      px={MARGIN}
    >
      <Grid12 h="full">
        {Array.from({ length: columns.desktop }, (_, i) => (
          <Box
            key={i}
            bg={OVERLAY_FILL}
            borderInlineWidth="1px"
            borderColor={OVERLAY_EDGE}
            display={{
              base: i < columns.mobile ? "block" : "none",
              md: i < columns.tablet ? "block" : "none",
              lg: "block",
            }}
          />
        ))}
      </Grid12>
    </Box>
  );
};

/**
 * A page's root: sets the color tokens, the responsive spacing and the grid,
 * and paints the page ground (paper).
 */
export const BrandPage = ({ children, ...props }: BoxProps) => (
  <Box
    style={brandColorVars}
    css={layoutVars}
    bg={brandColor.neutral.paper}
    minH="100vh"
    overflowX="clip"
    position="relative"
    {...props}
  >
    {children}
    {import.meta.env.DEV && <GridOverlay />}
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

export type { GridColProps, SectionProps, SurfaceProps };
