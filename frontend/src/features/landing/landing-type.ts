import {
  type BrandTone,
  type BrandTypeVariant,
  brandTypeStyle,
} from "@/brand-system";

/**
 * Type that steps through the scale by breakpoint, e.g. `{ base: "d3", lg:
 * "d2" }`, in the face and weight of its largest step.
 */
export const responsiveType = (
  steps: Partial<Record<"base" | "md" | "lg", BrandTypeVariant>>,
  tone?: BrandTone,
) => {
  const styles = Object.entries(steps).map(
    ([bp, v]) => [bp, brandTypeStyle(v, tone)] as const,
  );
  const largest = styles[styles.length - 1][1];
  const at = (k: "fontSize" | "lineHeight" | "letterSpacing") =>
    Object.fromEntries(styles.map(([bp, style]) => [bp, style[k]]));
  return {
    fontFamily: largest.fontFamily,
    fontWeight: largest.fontWeight,
    fontSize: at("fontSize"),
    lineHeight: at("lineHeight"),
    letterSpacing: at("letterSpacing"),
  };
};

/** The landing page's section titles: Geist Header 3 at every width. */
export const sectionTitleType = brandTypeStyle("h3");
