import { Grid, GridCol } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Image, Text } from "@chakra-ui/react";

const SOLUTIONS = [
  {
    title: "Operational Value Creation",
    photo: "value-creation",
    position: "89% center",
  },
  { title: "Portfolio Management", photo: "portfolio-management" },
  { title: "Investor Relations", photo: "investor-relations" },
  {
    title: "Legal & Compliance",
    photo: "legal-compliance",
    position: "center 55%",
  },
];

export const SolutionsSection = () => (
  <Section bg="site.bg.surface">
    <Text as="h2" {...SECTION_TITLE} color="site.fg.heading">
      Built for fund managers{" "}
      <Box as="span" color="site.highlight">
        and operators
      </Box>
    </Text>
    <Grid as="ul" mt={{ base: "32px", lg: "56px" }} rowGap="32px">
      {SOLUTIONS.map(({ title, photo, position }) => (
        <GridCol as="li" key={photo} span={{ base: 16, md: 8, lg: 4 }}>
          <Box
            position="relative"
            _after={{
              content: '""',
              position: "absolute",
              inset: 0,
              backdropFilter: "blur(3px)",
              maskImage:
                "radial-gradient(ellipse, transparent 55%, black 100%)",
            }}
          >
            <Image
              src={`/img/rebrand/use-case-${photo}.webp`}
              alt=""
              loading="lazy"
              w="full"
              aspectRatio={1.55}
              maxH="220px"
              objectFit="cover"
              objectPosition={position}
            />
          </Box>
          <Text as="h3" textStyle="h6" mt="16px" color="site.fg">
            {title}
          </Text>
        </GridCol>
      ))}
    </Grid>
  </Section>
);
