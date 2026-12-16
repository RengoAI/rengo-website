import { PageHero } from "@/components/site/editorial";

/** A policy's opening: its effective date over its title, set over the
 * reading column the text runs in. */
export const LegalHeader = ({
  title,
  effective,
}: {
  title: string;
  effective: string;
}) => (
  <PageHero
    title={title}
    meta={["Legal", `Effective: ${effective}`]}
    layout="reading"
  />
);
