import {
  brandColor,
  brandSpace,
  Grid12,
  GridCol,
  responsiveType,
} from "@/brand-system";
import { PLATFORM_DESCRIPTION } from "@/app/page-meta";
import { Section } from "@/components/layout/section";
import { useLetterReveal } from "@/features/landing/letter-reveal";
import { Box, Image, Text } from "@chakra-ui/react";

/**
 * The platform page's statement (its description, as the title, revealed
 * letter by letter like the landing intro) on the left, with the
 * layered-stack artwork beside it on the right (below it on phones and
 * tablets).
 */
export const FoundationSection = () => {
  const { ref: heading, reveal } = useLetterReveal<HTMLHeadingElement>();

  return (
    <Section
      display="flex"
      alignItems="center"
      py={{ base: "12px", md: "56px", lg: "80px" }}
    >
      <Grid12 w="full" rowGap={brandSpace.gap.lg} alignItems="center">
        <GridCol span={{ base: "full", lg: 7 }}>
          <Box maxW="780px">
            <Text
              as="h2"
              ref={heading}
              aria-label={PLATFORM_DESCRIPTION}
              {...responsiveType({ base: "h3", md: "h2" })}
              textWrap="balance"
              color={brandColor.blue.ink}
            >
              {reveal(PLATFORM_DESCRIPTION)}
            </Text>
          </Box>
        </GridCol>
        <GridCol start={{ base: 1, lg: 8 }} span={{ base: "full", lg: 5 }}>
          {/* The stack, cropped to its own bounds (1200 × 1621), at the size it
            had in the square: 633px tall on desktop, its right edge on the
            page's right margin like the nav's; centred below the title on
            smaller screens. */}
          <Image
            src="/img/rebrand/platform/operating-layer-stack.webp"
            alt=""
            aria-hidden
            loading="lazy"
            display="block"
            ml="auto"
            mr={{ base: "auto", lg: 0 }}
            w="full"
            maxW={{ base: "328px", lg: "469px" }}
            aspectRatio="1200 / 1621"
          />
        </GridCol>
      </Grid12>
    </Section>
  );
};
