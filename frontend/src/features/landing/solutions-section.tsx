import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { Text } from "@/features/brand-site/shared";
import { RevealGroup, duration, ease } from "@/motion";
import { Box, chakra } from "@chakra-ui/react";
import { motion } from "motion/react";
import { forwardRef } from "react";

import { sectionTitleType } from "./landing-type";

const ART = "/img/rebrand/home";

/**
 * Each card's photo, already cropped to the card as the brand mockup frames
 * it, and the warm dark fade under its title. The investor relations photo
 * is light at the bottom, so its fade sits lower and runs darker.
 */
const SOLUTIONS = [
  {
    title: "Portfolio management",
    src: `${ART}/solution-portfolio-management.webp`,
    fade: "card-fade.svg",
    fadeTop: "57.2%",
  },
  {
    title: "Value creation",
    src: `${ART}/solution-value-creation.webp`,
    fade: "card-fade.svg",
    fadeTop: "57.2%",
  },
  {
    title: "Investor relations",
    src: `${ART}/solution-investor-relations.webp`,
    fade: "card-fade-deep.svg",
    fadeTop: "72.3%",
  },
  {
    title: "Legal & compliance",
    src: `${ART}/solution-legal-compliance.webp`,
    fade: "card-fade.svg",
    fadeTop: "57.2%",
  },
];

const Img = chakra("img");
const MotionBox = chakra(motion.div);

/**
 * A photo card, 329 × 397 in the mockup, with its title in white at the
 * bottom left over a blurred warm-dark ellipse that keeps it legible on any
 * photo.
 */
const SolutionCard = ({
  title,
  src,
  fade,
  fadeTop,
}: (typeof SOLUTIONS)[number]) => (
  <Box
    as="article"
    position="relative"
    overflow="hidden"
    borderRadius="8px"
    aspectRatio="329 / 397"
    bg={c.blue.ink}
  >
    <Img
      src={src}
      alt=""
      loading="lazy"
      position="absolute"
      inset="0"
      w="full"
      h="full"
      objectFit="cover"
    />
    {/* The mockup's ellipse, 646 × 178 at (-179, top); its SVG carries the
        blur, so it bleeds 33.71% / 9.29% past that box. */}
    <Box
      aria-hidden
      position="absolute"
      left="-54.4%"
      top={fadeTop}
      w="196.4%"
      h="44.8%"
    >
      <Box position="absolute" inset="-33.71% -9.29%">
        <Img
          src={`${ART}/${fade}`}
          alt=""
          display="block"
          w="full"
          h="full"
          maxW="none"
        />
      </Box>
    </Box>
    <Text
      as="h3"
      position="absolute"
      left="22px"
      right="22px"
      bottom="17px"
      maxW="145px"
      {...brandTypeStyle("bodyLg", "dark")}
      fontSize="24px"
      fontWeight={400}
      lineHeight="1.1"
      letterSpacing="-0.44px"
      color={c.neutral.white}
    >
      {title}
    </Text>
  </Box>
);

/** A card's entrance: opacity only, slow, one after another. */
const cardFade = (i: number) => ({
  hidden: { opacity: 0 },
  shown: {
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: ease.out,
      delay: duration.base + i * 0.15,
    },
  },
});

/**
 * The solutions as four photo cards in a row on desktop (two on tablet, one
 * on mobile). Takes a ref as `SiteNav`'s trigger, being the section after
 * the hero.
 */
export const SolutionsSection = forwardRef<HTMLDivElement>((_, ref) => (
  <Section ref={ref} name="solutions" gap="40px">
    <Text as="h2" {...sectionTitleType} color={brandSemantic["primary-text"]}>
      Bringing AI to the heart of your business
    </Text>
    <RevealGroup>
      <Grid12 rowGap={brandSpace.gap.lg}>
        {SOLUTIONS.map((card, i) => (
          <GridCol key={card.title} span={{ base: "full", md: 4, lg: 3 }}>
            <MotionBox variants={cardFade(i)}>
              <SolutionCard {...card} />
            </MotionBox>
          </GridCol>
        ))}
      </Grid12>
    </RevealGroup>
  </Section>
));
SolutionsSection.displayName = "SolutionsSection";
