import {
  brandColor as c,
  brandSpace,
  responsiveType,
  Section,
} from "@/brand-system";
import { useLetterReveal } from "@/features/landing/letter-reveal";
import { Text } from "@chakra-ui/react";

const INTRO =
  "We combine our platform, engineering, and strategic expertise to change the economics of how organizations operate";

export const LandingIntro = () => {
  const { ref: heading, reveal } = useLetterReveal<HTMLHeadingElement>();

  return (
    <Section
      name="statement"
      pad="none"
      py={`calc(${brandSpace.sectionY} + ${brandSpace.gap.lg} + 60px)`}
      align="center"
    >
      <Text
        as="h2"
        ref={heading}
        aria-label={INTRO}
        {...responsiveType({ base: "h3", md: "h2" })}
        color={c.blue.ink}
        textWrap="balance"
        textAlign="center"
        maxW={{ md: "75%", lg: "906px" }}
      >
        {reveal(INTRO)}
      </Text>
    </Section>
  );
};
