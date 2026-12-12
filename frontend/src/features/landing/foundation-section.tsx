import { Grid, GridCol } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { INK_BG } from "@/components/site/site-constants";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { chakra, Image, Text } from "@chakra-ui/react";

const ART = "/img/rebrand/";

/** The four layers of the foundation, top to bottom. */
const FOUNDATION_LAYERS = [
  {
    title: "Applications",
    description: "Software built around how your business works",
  },
  {
    title: "Agents",
    description: "AI that handles work across systems",
  },
  {
    title: "Ontology",
    description: "A map of your data and how it’s used",
  },
  {
    title: "Infrastructure",
    description: "A secure foundation that connects data and powers AI",
  },
] as const;

export const FoundationSection = () => (
  <Section
    bg="site.bg.surface"
    px={0}
    pb={{ base: "gutterY", md: "50px", lg: "60px" }}
  >
    <Text
      as="h2"
      {...SECTION_TITLE}
      px="gutter"
      maxW="full"
      color="site.fg.strong"
    >
      The operating layer for enterprise AI
    </Text>
    <chakra.ul
      display="grid"
      listStyleType="none"
      mt={{ base: "gutterY", md: "50px", lg: "60px" }}
      gap={{ base: "72px", md: 0 }}
    >
      {FOUNDATION_LAYERS.map(({ title, description }, i) => (
        <Grid
          as="li"
          key={title}
          alignItems="start"
          rowGap="20px"
          px="gutter"
          py={{ md: "50px", lg: "60px" }}
          transition="background-color 200ms ease"
          _motionReduce={{ transition: "none" }}
          _hover={{ bg: "blackAlpha.50" }}
        >
          <GridCol span={{ base: 16, md: 6, lg: 7 }}>
            <Text
              as="h3"
              {...CARD_TITLE}
              fontSize={{ base: "24px", lg: "28px" }}
              color="site.fg.strong"
            >
              {title}
            </Text>
          </GridCol>
          <GridCol
            span={{ base: 16, md: 5, lg: 4 }}
            start={{ md: 12, lg: 13 }}
            gridRow={{ md: 1 }}
          >
            <Text
              fontSize="16px"
              lineHeight="1.5"
              color="site.fg.muted"
              textWrap="pretty"
            >
              {description}
            </Text>
          </GridCol>
          <GridCol
            span={{ base: 16, md: 5, lg: 4 }}
            start={{ md: 7, lg: 8 }}
            gridRow={{ md: 1 }}
            mt={{ base: "16px", md: 0 }}
            bg={INK_BG}
            aspectRatio={1.58}
            borderRadius="6px"
            display="grid"
            placeItems="center"
          >
            <Image
              src={`${ART}foundation-layer-${i + 1}.webp`}
              alt=""
              w="76%"
              filter="invert(1) brightness(3)"
              mixBlendMode="screen"
            />
          </GridCol>
        </Grid>
      ))}
    </chakra.ul>
  </Section>
);
