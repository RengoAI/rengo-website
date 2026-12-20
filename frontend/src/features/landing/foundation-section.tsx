import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { Statement } from "@/features/landing/statement";
import { Image } from "@chakra-ui/react";

export const FoundationSection = () => (
  <Section
    bg="site.bg.page"
    display="grid"
    gridTemplateColumns={{ lg: "7fr 5fr" }}
    alignItems="center"
    columnGap="gridGutter"
    rowGap="32px"
    py={{ base: "52px", md: "80px", lg: "100px" }}
  >
    <Statement maxW="780px" color="site.bg.ink">
      {PLATFORM_DESCRIPTION}
    </Statement>
    <Image
      src="/img/rebrand/platform/operating-layer-stack.webp"
      alt="Platform layers from top to bottom: Applications, Agents, Ontology, and Infrastructure"
      loading="lazy"
      justifySelf={{ base: "center", lg: "end" }}
      w="full"
      maxW={{ base: "328px", lg: "469px" }}
      aspectRatio="1200 / 1621"
    />
  </Section>
);
