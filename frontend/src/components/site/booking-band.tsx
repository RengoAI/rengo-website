import {
  CONTACT_HREF,
  CLOSE_BAND_MIN_H,
} from "@/components/site/site-constants";
import { brandFonts } from "@/brand-system";
import { DotForms } from "@/components/site/dot-forms";
import { SingleFold } from "@/components/site/single-fold";
import { SolidCta } from "@/components/site/solid-cta";
import { StatementBand } from "@/components/site/statement-band";
import { StippleGlow } from "@/components/site/stipple-glow";

/**
 * The close's artwork: the particle ribbon on ink (every page's), three dot
 * forms on ink (the landing page's), or stippled light on French blue.
 */
export type OutroVariant = "ribbon" | "forms" | "stipple";

const ARTWORK: Record<OutroVariant, () => React.ReactElement> = {
  ribbon: () => <SingleFold />,
  forms: () => <DotForms />,
  stipple: () => <StippleGlow />,
};

export const BookingBand = ({
  variant = "ribbon",
}: {
  variant?: OutroVariant;
}) => (
  <StatementBand
    id="outro-heading"
    lead="Ready to change the"
    point="economics of how you operate?"
    tone="dark"
    staticBackground={ARTWORK[variant]()}
    minH={CLOSE_BAND_MIN_H}
    titleFont={{ fontFamily: brandFonts.display, fontWeight: 300 }}
  >
    <SolidCta tone="light" href={CONTACT_HREF}>
      Book a call
    </SolidCta>
  </StatementBand>
);
