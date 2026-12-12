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
    tone="dark"
    // Held part-way: the dots scattered loosely round the line.
    still={0.55}
    minH={CLOSE_BAND_MIN_H}
  >
    <SolidCta
      tone="light"
      h="48px"
      px="24px"
      borderRadius="full"
      href={CONTACT_HREF}
      labelProps={{ gap: "12px", fontSize: "16px", fontWeight: 400 }}
    >
      Book a call
    </SolidCta>
  </StatementBand>
);
