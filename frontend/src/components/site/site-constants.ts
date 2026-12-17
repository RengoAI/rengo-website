import { colors } from "@/theme/tokens/colors";

/** Height of the site nav bar, px. Heroes that run up behind it add it back. */
export const NAV_H = 60;

/**
 * Tallest the big sections stretch to fill the screen, px. Past this a tall
 * monitor would leave them mostly empty, so they stop there and the next
 * section shows below.
 */
export const FEATURE_BAND_CAP = 900;

/**
 * Minimum height of the landing's sections after the hero (and the careers
 * roles): the screen left under the nav, up to FEATURE_BAND_CAP. One screen
 * each on a laptop, one shared height on a tall monitor. A minimum, so a
 * section whose content needs more room still grows to fit it.
 */
export const FEATURE_BAND_MIN_H = `min(calc(100svh - ${NAV_H}px), ${FEATURE_BAND_CAP}px)`;

/** Where every "Book a call" CTA leads. */
export const CONTACT_HREF = "mailto:sales@rengoai.com";

/** Shared near-black for dark sections, navigation, buttons and photo overlays. */
export const INK_BG = colors.nearBlack.value;

export const PLATFORM_CARD_BG =
  "radial-gradient(ellipse at 55% 24%, #233652, transparent 70%), #111c2b";
