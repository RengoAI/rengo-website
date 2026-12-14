import { BookingBand } from "@/components/site/booking-band";
import { SiteFooter as BrandSiteFooter } from "@/features/brand-site/shared";

/** Every page's close: the dark call to action, then the footer. */
export const SiteFooter = ({ outro = true }: { outro?: boolean }) => (
  <>
    {outro && <BookingBand />}
    <BrandSiteFooter />
  </>
);
