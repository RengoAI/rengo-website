import {
  SiteFooter as BrandSiteFooter,
  type FooterTone,
} from "@/features/brand-site/shared";
import { ChartOutro } from "@/features/landing/chart-outro";

/** Every page's close: the landing page's pale call to action, then the
 * light footer. */
export const SiteFooter = ({
  outro = true,
  tone = "light",
}: {
  outro?: boolean;
  tone?: FooterTone;
}) => (
  <>
    {outro && <ChartOutro />}
    <BrandSiteFooter tone={tone} />
  </>
);
