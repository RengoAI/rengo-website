import {
  CONTACT_HREF,
  CLOSE_BAND_MIN_H,
} from "@/components/site/site-constants";
import { SolidCta } from "@/components/site/solid-cta";
import { StatementBand } from "@/components/site/statement-band";

export const BookingBand = () => (
  <StatementBand
    id="outro-heading"
    lead="Ready to change the"
    point="economics of how you operate?"
    tone="plain"
    // Held part-way: the dots scattered loosely round the line.
    still={0.55}
    // With the footer under it, one screen.
    minH={CLOSE_BAND_MIN_H}
  >
    <SolidCta h="27px" href={CONTACT_HREF} labelProps={{ gap: "8px" }}>
      Book a call
    </SolidCta>
  </StatementBand>
);
