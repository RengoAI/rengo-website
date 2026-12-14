import {
  CONTACT_HREF,
  CLOSE_BAND_MIN_H,
} from "@/components/site/site-constants";
import { brandFonts } from "@/brand-system";
import { SingleFold } from "@/components/site/single-fold";
import { SolidCta } from "@/components/site/solid-cta";
import { StatementBand } from "@/components/site/statement-band";

export const BookingBand = () => (
  <StatementBand
    id="outro-heading"
    lead="Ready to change the"
    point="economics of how you operate?"
    tone="dark"
    staticBackground={<SingleFold />}
    minH={CLOSE_BAND_MIN_H}
    titleFont={{ fontFamily: brandFonts.display, fontWeight: 300 }}
  >
    <SolidCta tone="light" href={CONTACT_HREF}>
      Book a call
    </SolidCta>
  </StatementBand>
);
