import { BookingBand, type OutroVariant } from "@/components/site/booking-band";
import {
  SiteFooter as BrandSiteFooter,
  type FooterTone,
} from "@/features/brand-site/shared";

/** Every page's close: the dark call to action, then the footer. */
export const SiteFooter = ({
  outro = true,
  variant,
  tone,
}: {
  outro?: boolean;
  variant?: OutroVariant;
  /** The footer's tone; dark unless a page asks for light. */
  tone?: FooterTone;
}) => (
  <>
    {outro && <BookingBand variant={variant} />}
    <BrandSiteFooter tone={tone} />
  </>
);
