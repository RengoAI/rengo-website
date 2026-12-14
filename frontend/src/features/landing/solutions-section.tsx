import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
  Surface,
} from "@/brand-system";
import { photos, type SitePhoto } from "@/components/site/photos";
import { Text } from "@/features/brand-site/shared";
import { RevealGroup, duration, ease } from "@/motion";
import { Box, chakra } from "@chakra-ui/react";
import { motion } from "motion/react";
import { forwardRef } from "react";

import { sectionTitleType } from "./landing-type";

const SOLUTIONS = [
  { title: "Operational Value Creation", photo: photos.valueCreation },
  { title: "Portfolio Management", photo: photos.portfolioManagement },
  { title: "Investor Relations", photo: photos.investorRelations },
  { title: "Legal & Compliance", photo: photos.legalCompliance },
];

const Img = chakra("img");
const MotionBox = chakra(motion.div);

/**
 * A photo card with its title inside, in paper type along the bottom, over a
 * soft dark fade that keeps it legible on any photo.
 */
const SolutionCard = ({
  title,
  photo,
}: {
  title: string;
  photo: SitePhoto;
}) => (
  <Surface
    as="article"
    bg="transparent"
    flex="1"
    position="relative"
    overflow="hidden"
  >
    <Box flexShrink={0} h="339px">
      <Img
        src={photo.src}
        alt=""
        loading="lazy"
        w="full"
        h="full"
        objectFit="cover"
        objectPosition={photo.position ?? "center"}
        display="block"
      />
    </Box>
    <Box
      aria-hidden
      position="absolute"
      inset="0"
      top="auto"
      h="45%"
      bgImage={`linear-gradient(180deg, transparent, color-mix(in srgb, ${c.blue.void} 70%, transparent))`}
      pointerEvents="none"
    />
    <Text
      as="h3"
      position="absolute"
      left="16px"
      right="16px"
      bottom="16px"
      {...brandTypeStyle("bodyLg", "dark")}
      color={c.neutral.paper}
    >
      {title}
    </Text>
  </Surface>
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
 * The solutions as a grid of photo cards. Heading 1–5 / 1–6 / 1–4; cards 3
 * each / 4 each / 4 each. Takes a ref as `SiteNav`'s trigger, being the
 * section after the hero.
 */
export const SolutionsSection = forwardRef<HTMLDivElement>((_, ref) => (
  <Section ref={ref} name="solutions" gap="60px">
    <Grid12>
      <GridCol span={{ base: "full", md: 6, lg: 5 }}>
        <Text
          as="h2"
          {...sectionTitleType}
          color={brandSemantic["primary-text"]}
        >
          Bringing AI to the heart of your business
        </Text>
      </GridCol>
    </Grid12>
    <RevealGroup>
      <Grid12 rowGap={brandSpace.gap.lg}>
        {SOLUTIONS.map((card, i) => (
          <GridCol key={card.title} span={{ base: "full", md: 4, lg: 3 }}>
            <MotionBox variants={cardFade(i)} display="flex" h="full">
              <SolutionCard {...card} />
            </MotionBox>
          </GridCol>
        ))}
      </Grid12>
    </RevealGroup>
  </Section>
));
SolutionsSection.displayName = "SolutionsSection";
